// The home page is a nerd window: each ability is a pane with its title in the border. The ways out in the log pane are
// the register in README "What leaves nerd".
(() => {
  // README "What leaves nerd" marks each way out <!-- egress:name -->; each has its line or pane here (build.mjs checks)
  const EGRESS = { 'git-fetch': 'git', 'release-check': 'release', brew: 'brew', ssh: 'ssh', 'plugin-network': 'proxy', 'pane-network': 'panenet', link: 'link', clipboard: 'clip', 'agent-inbox': 'inbox', pane: 'prog', 'sandbox-off': 'key' };

  (globalThis.NERD_HOMES ||= {}).home = (rt, api) => {
    const { esc, all, INSTALL, BREW, copyBtn, pluginHref, sketchHtml } = api;
    const cmd = (t, cls = '') => `<div class="cmd ${cls}"><code>${esc(t).replace(/\//g, '/<wbr>').replace(/([^/>]+ \| \S+)$/, '<span class="nw">$1</span>')}</code>${copyBtn(t)}</div>`;
    const eg = (k) => { const m = Object.keys(EGRESS).find((x) => EGRESS[x] === k); return m ? ` data-egress="${m}"` : ''; };
    // a pane: its name in the border, on the right a fact where there is one, a heading and its body; the one under the pointer is the active one
    const pane = (cls, name, tag, head, body, attr = '') => `<section class="hp ${cls}"${attr}><span class="pt">${name}</span>${tag ? `<span class="pt r">${tag}</span>` : ''}${head ? `<h2>${head}</h2>` : ''}${body}</section>`;
    const rows = (list) => `<div class="hpl">${list.map(([a, b, c = 't']) => `<div><span class="${c}">${a}</span><span>${b}</span></div>`).join('')}</div>`;
    // the lines nerd writes to daemon.log, one per way out
    const out = (k, a, b) => `<div${eg(k)}><span class="f">${a}</span> <span class="q">${b}</span></div>`;
    const plugins = [...all].sort((a, b) => b.stars - a.stars).slice(0, 3);

    const logoP = pane('hp-logo w3', 'logo', '', '', `<div class="h-logo"><img class="dk" src="/brand/nerd-logo-dark.svg" alt="nerd: world control for your terminal" width="896" height="404"><img class="lt" src="/brand/nerd-logo-light.svg" alt="nerd: world control for your terminal" width="896" height="404"></div>`);
    const installP = `<section class="hp hp-inst def w3"><span class="pt">install</span>
      <h1>Shells. Agents. You decide.</h1>
      <p class="lead">A terminal multiplexer that shows what your AI agents are doing, and lets you decide what each of them can reach.</p>
      ${cmd(INSTALL, 'go')}
      <p class="fine">or <code>${esc(BREW)}</code> · macOS, Apple Silicon · MIT, open source</p></section>`;
    // nerd's own recording, one per theme (brand/nerd-demo.mp4 dark, nerd-demo-light.mp4 light). It starts by itself, as a plugin's recording does; while it stands at its start or cannot be loaded, the logo placeholder covers it. As served it has the browser's controls; app.js picks the file and swaps the controls for the same Pause and Restart a plugin's recording has
    const recP = pane('w4 r2', 'recording', 'a real session', '', `<div class="hp-recbox"><video id="demo" class="hp-rec snap4" src="/brand/nerd-demo.mp4" data-dark="/brand/nerd-demo.mp4" data-light="/brand/nerd-demo-light.mp4" width="2350" height="1332" controls autoplay muted loop playsinline aria-label="nerd running Claude Code: the sidebar shows it working, it asks for permission and rises to needs you, a plugin previews a file, the pane is isolated to its folder"></video>${sketchHtml({ name: 'nerd' }, false, 'paused')}</div>
      <div class="ctl"><button class="btn sm" data-vid="demo" data-act="toggle">Pause</button><button class="btn sm" data-vid="demo" data-act="restart">Restart</button><span data-dur="demo"></span></div>
      <p>Claude Code works, asks for permission and rises to “needs you”. A plugin previews a file. The pane is isolated to its folder.</p>`);
    const agentsP = pane('w2', 'agents', '21 recognised', 'Who needs you', `${rows([['● claude', 'asks to run a command', 'a'], ['◐ codex', 'working', 'w'], ['◐ gemini', 'working', 'w'], ['✓ claude', 'finished', 'd']])}
      <p>The one that asks rises to the top. The answer stays yours, in the agent. <a href="/docs/quick-start/#supported-agents">Supported agents</a></p>`);
    const isoP = pane('w2', 'isolation', '', 'What a pane can reach', `<pre>Files\n  <span class="q">○</span> Everything\n  <span class="c">●</span> <span class="t">This folder only</span>\nNetwork\n  <span class="q">○</span> Open\n  <span class="c">●</span> <span class="t">Only these providers</span>\n  <span class="q">○</span> None</pre>
      <p>A pane runs as you until you narrow it.</p>`, eg('prog'));
    const outs = [out('git', 'git clone', '…'), out('release', 'release check:', '…'), out('brew', 'release …:', 'running brew'), out('ssh', 'remote: ssh', '…'), out('proxy', 'plugin … proxy:', '…'),
      out('panenet', 'pane N proxy:', '…'), out('link', 'link opened', '…'), out('clip', 'copied', 'N characters'), out('inbox', 'message … via inbox:', 'delivered')];
    const logP = pane('w2', 'daemon.log', `${outs.length} ways out`, 'What leaves nerd', `<div class="hp-log">${outs.join('')}</div>
      <p${eg('key')}>The server has no network, unless its sandbox is off, and then every window says so. Each way out writes a line. <a href="/security/">Security</a></p>`);
    const plugP = pane('w2', 'plugins', `${all.length} in the catalog`, 'They ask first', `${rows(plugins.map((p) => [`<a href="${pluginHref(p)}">${esc(p.name)}</a>`, esc(p.summary)]))}
      <p>A plugin shows what it may do before you install it. <a href="/plugins/">The catalog</a></p>`);
    const msgP = pane('w2', 'messages', '', 'Agents talk to each other', `<pre><span class="t">claude</span> <span class="f">→</span> <span class="t">codex</span>   <span class="q">delivered</span>\n<span class="t">codex</span>  <span class="f">→</span> <span class="t">claude</span>  <span class="q">delivered</span></pre>
      <p>Under fixed limits, and routes that only nerd’s own windows change while it runs.</p>`);
    const sessP = pane('w2', 'sessions', '', 'The layout comes back', `<pre class="q box">┌─────────┬────────┐\n│ <span class="t">claude</span>  │ <span class="t">codex</span>  │\n├─────────┴────────┤\n│ <span class="t">zsh</span> ~/code       │\n└──────────────────┘</pre>
      <p>Close the window or restart the Mac. The layout, folders and pane text come back; running programs do not.</p>`);
    const menuP = pane('w2', 'menu', '', 'Everything by mouse', `<div class="hp-menu"><div>Settings…</div><div class="on">Plugins…</div><div>Servers…</div></div>
      <p>Every action is in a menu. Keys only repeat them.</p>`);
    const findP = pane('w2', 'search', '', 'Find anything', `<div class="hp-find"><b>cargo test</b></div>${rows([['pane', 'claude'], ['line', 'test result: ok'], ['file', 'tests/release.rs']])}
      <p>A pane, a command, a setting, a plugin, a file, or a line a pane printed earlier.</p>`);
    const filesP = pane('w2', 'files', '', 'Edit beside the agent', `<pre class="q box">┌──────────┬───────────────┐\n│ <span class="t">src/</span>     │ <span class="q">1</span> <span class="t">fn main() {</span> │\n│ <span class="t">main.rs</span> <span class="t">✎</span>│ <span class="q">2</span> <span class="t">    run();</span>  │\n│ <span class="t">README.md</span>│ <span class="q">3</span> <span class="t">}</span>           │\n└──────────┴───────────────┘</pre>
      <p>A file tree with git changes and previews. A text file opens in nerd’s own editor beside it; nvim or vim stay a choice. <a href="/docs/usage/#open-in-editor">Open in editor</a></p>`);
    const limP = pane('w2', 'limits', '', 'What nerd does not do', `<ul class="hp-lim"><li><b>macOS only.</b> Apple Silicon for the prebuilt binary.</li><li><b>A pane is not isolated until you say so.</b></li><li><b>A plugin can read most of your files,</b> as any program you run.</li></ul>`);
    const startP = pane('w2', 'start', '', 'Run it in a project', `<pre><span class="q">$</span> <span class="t">cd ~/code/my-project</span>\n<span class="q">$</span> <span class="t">nerd</span></pre>
      <p>Then, with the mouse: right-click for a new pane, start an agent in it.</p>
      <p class="hp-links"><a href="/docs/">Read the docs</a><a href="/plugins/">Browse the catalog</a><a href="/install/">Install</a><a href="/changelog/">Changelog</a></p>`);

    const html = `<section class="frame fill home-pane"><h2 class="t">home</h2><div class="home"><div class="home-in h7"><div class="hps">
      ${logoP}${installP}${recP}${agentsP}${isoP}${logP}${plugP}${msgP}${sessP}${menuP}${findP}${filesP}${limP}${startP}
    </div></div></div></section>`;
    return { html };
  };
})();
