export interface RunResult {
  logs: { level: string; text: string }[];
  error?: string;
}

export function runInWorker(code: string, timeoutMs = 1600): Promise<RunResult> {
  return new Promise((resolve) => {
    const source = `
      const logs = [];
      const send = (level, args) => {
        const text = args.map((value) => {
          if (typeof value === 'string') return value;
          if (value === undefined) return 'undefined';
          if (typeof value === 'function') return value.toString();
          try { return JSON.stringify(value); }
          catch { return String(value); }
        }).join(' ');
        logs.push({ level, text });
      };
      console.log = (...args) => send('log', args);
      console.info = (...args) => send('log', args);
      console.warn = (...args) => send('warn', args);
      console.error = (...args) => send('error', args);
      self.onmessage = async (event) => {
        try {
          const produced = await (async () => {
            return await eval(event.data);
          })();
          if (produced !== undefined) send('result', [produced]);
          await new Promise((done) => setTimeout(done, 80));
          self.postMessage({ logs });
        } catch (error) {
          self.postMessage({ logs, error: String(error) });
        }
      };
    `;
    const worker = new Worker(URL.createObjectURL(new Blob([source], { type: 'text/javascript' })));
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({
        logs: [],
        error: 'Stopped after 1.6s. If this was a loop, break it into a smaller example.',
      });
    }, timeoutMs);
    worker.onmessage = (event: MessageEvent<RunResult>) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = () => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ logs: [], error: 'The worker failed to start that code.' });
    };
    worker.postMessage(code);
  });
}

export function explainLines(code: string): { line: number; say: string; memory: string }[] {
  return code.split('\n').map((raw, index) => {
    const line = raw.trim();
    let say = 'This line runs in order, on the current turn of the call stack.';
    let memory = 'No new queue.';
    if (!line || line.startsWith('//')) {
      say = 'A comment. The engine skips it.';
      memory = 'Nothing is allocated for the comment.';
    } else if (line.startsWith('function') || line.includes('=>')) {
      say = 'Creates a function. The body does not run until something calls it.';
      memory = 'A function object. A closure if it uses outer bindings.';
    } else if (/^(const|let|var)\b/.test(line)) {
      say = 'Creates a binding in this scope.';
      memory = 'The value is stored for later lines to read.';
    } else if (line.includes('await')) {
      say = 'Pauses this async function and lets the caller continue. The rest resumes as a microtask.';
      memory = 'The caller already holds the returned promise.';
    } else if (line.includes('setTimeout') || line.includes('setInterval')) {
      say = 'Asks the browser to run a callback later, as a task. Delay 0 is still not “now”.';
      memory = 'Macrotask queue.';
    } else if (line.includes('Promise') || line.includes('.then')) {
      say = 'Schedules a microtask. It runs after the stack clears and before the next timer.';
      memory = 'Microtask queue.';
    } else if (line.includes('console.')) {
      say = 'Writes a side effect to the console. It does not change your data.';
      memory = 'Output only.';
    } else if (line.startsWith('return')) {
      say = 'Hands a value back and leaves this function.';
      memory = 'The frame can pop.';
    }
    return { line: index + 1, say, memory };
  });
}

export const DOM_SRCDOC = `<!doctype html>
<html>
  <head>
    <style>
      body { font: 16px/1.4 Outfit, sans-serif; margin: 16px; color: #1e1a17; }
      button { font: inherit; padding: 8px 12px; border-radius: 999px; border: 0; background: #ff6a2c; color: white; }
    </style>
  </head>
  <body>
    <script>
      const snapshot = () => [...document.body.childNodes]
        .filter((node) => node.nodeName !== 'SCRIPT')
        .map((node) => node.nodeType === 1 ? node.outerHTML : node.textContent)
        .join('');
      const emit = (payload) => parent.postMessage(payload, '*');
      for (const level of ['log', 'info', 'warn', 'error']) {
        console[level] = (...args) => emit({ type: 'log', level, text: args.map(String).join(' ') });
      }
      window.addEventListener('message', (event) => {
        if (!event.data || event.data.type !== 'run') return;
        try {
          const fn = new Function(event.data.code);
          fn();
          emit({ type: 'dom', html: snapshot() });
        } catch (error) {
          emit({ type: 'error', text: String(error), html: snapshot() });
        }
      });
      new MutationObserver(() => emit({ type: 'dom', html: snapshot() }))
        .observe(document.body, { childList: true, subtree: true, characterData: true });
    </script>
  </body>
</html>`;
