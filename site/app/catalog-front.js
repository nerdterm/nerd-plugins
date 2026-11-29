// The catalog's front page, built like the home page: what plugins are, what any plugin may do as plain rows, then the
// catalog itself. Everything about a plugin comes from the catalog; what a plugin may do comes from docs/plugins.md.
(() => {
  (globalThis.NERD_VIEWS ||= {}).catalog = (rt, api) => {
    const { esc, all, DATA, copyBtn, roomIcons, markIcon, starN, install, authors, num, plural, pluginHref } = api;
    const byStars = [...all].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
    const cmd = (t, cls = '') => `<div class="cmd ${cls}"><code>${esc(t).replace(/\//g, '/<wbr>')}</code>${copyBtn(t)}</div>`;
    const sec = (id, title, r, body) => `<section class="h7s" aria-labelledby="${id}"><header class="h7hd"><h2 id="${id}" class="h7h">${title}</h2>${r ? `<span class="h7r2">${r}</span>` : ''}</header>${body}</section>`;
    const top = byStars[0];
    const gained = all.reduce((n, p) => n + (p.gain7 || 0), 0);

    const nAuthors = authors().size;
    const facts = `${plural(all.length, 'plugin')} · ${plural(nAuthors, 'author')}${gained ? ` · <span class="cf-gain">+${num(gained)} stars this week</span>` : ''} · open source only`;
    const hero = `<div class="h7hero"><div class="h7txt">
      <h1>Plugins that show what they may do.</h1>
      <p class="h7lede">Previews, panels, top-row text, menu commands, tree marks and hooks into coding agents. Each plugin runs in its own sandbox: it writes outside its own data folder, reaches the network and hooks into coding agents only where its manifest says, and you see that before you install it. What it can read is wider, as for any program you run: <a href="/docs/plugins/#roles-and-authorization">most of your files and the environments of your other programs</a>.</p>
      ${top ? cmd(install(top), 'go') : ''}
      <p class="h7fine">${top ? `That adds ${esc(top.name)}; in nerd, <b>Plugins…</b> in the main menu, then <b>Refresh catalog</b>, lists the catalog; a click on a plugin shows what it may do and adds it when you say yes.` : ''}</p>
      <div class="h7act"><a class="btn" href="/plugins/all/">All plugins</a><a class="btn" href="/plugins/add/">Add your plugin</a></div>
      <p class="h7fine">${facts}</p>
    </div><div class="h-logo"><img class="dk" src="/brand/nerd-logo-dark.svg" alt="nerd: world control for your terminal" width="896" height="404"><img class="lt" src="/brand/nerd-logo-light.svg" alt="nerd: world control for your terminal" width="896" height="404"></div></div>`;

    // what no plugin may read is a fixed list in nerd's plugin guide (build.mjs pluginReads): its count and first paths, and a link to the rest
    const R = api.DOCS.pluginReads, code = (x) => `<code>${esc(x)}</code>`;
    const can = (name, t) => `<section class="hp w2"><span class="pt">${name}</span><p>${t}</p></section>`;
    const canSec = sec('cf-can', 'What a plugin may do', '<a href="/docs/plugins/">The plugin guide</a>', `<div class="hps">
      ${can('its sandbox', 'nerd starts a plugin’s program in a Seatbelt sandbox built from its manifest. By default it reaches no network, opens no apps or URLs, and writes only its own data folder.')}
      ${can('nerd', 'A plugin with a program talks to nerd over one socket, the only unix socket it may reach: nerd sends it the events its manifest names, and it answers with previews, panels, tree marks, top-row text and agent states. Its menu commands are named in its manifest.')}
      ${can('reads', `Most of your files, as any program you run. nerd denies a fixed list of ${R.paths.length} paths and its own state root: ${R.paths.slice(0, 2).map(code).join(', ')} and the rest are in <a href="/docs/plugins/#roles-and-authorization">the plugin guide</a>. Any other file in your home folder is readable, token files such as ${R.readable.map(code).join(' and ')} included, and so are other programs’ command lines and environments.`)}
      ${can('writes', 'Its own data folder, and its output log there. Any other folder must be named in its manifest, inside your home folder, never a hidden one, <code>~/Library</code> or a folder on <code>PATH</code>; hidden entries below it stay unwritable.')}
      ${can('the network', 'No network and no name lookups, unless its manifest names hosts and ports. Then it reaches them only through a proxy nerd runs for it alone: only those hosts, on those ports, never this Mac or your local network unless the manifest names an address.')}
      ${can('coding agents', 'A plugin may describe a coding agent, so nerd knows its states; it names that agent in its manifest.')}</div>
      <p class="h7key">Each plugin’s page says which of these it uses, and nerd shows the same before it installs anything.</p>`);

    const row = (p) => `<a class="h7row" href="${pluginHref(p)}"><b>${esc(p.name)}</b><span>${esc(p.summary)}</span><span class="h7mt">${roomIcons(p)}${markIcon(p.review)}<span class="h7st">${starN(p)}${p.gain7 > 0 ? `<span class="gn">+${p.gain7} this week</span>` : ''}</span></span></a>`;
    const step = (h, t) => `<li><strong>${h}.</strong> ${t}</li>`;
    const html = `<section class="frame fill home-pane"><h2 class="t">plugins</h2>${DATA.updated ? `<span class="t r">updated ${esc(api.fmtShort(DATA.updated))}</span>` : ''}<div class="home"><div class="home-in h7 cf">
      ${hero}
      ${canSec}
      ${sec('cf-all', 'The catalog', `<a href="/plugins/all/">all ${all.length}, with filters</a>`, `<div class="h7rows">${byStars.slice(0, 8).map(row).join('')}</div>`)}
      ${sec('cf-review', 'How review works', '<a href="/plugins/review/">the pipeline</a>', `<div class="h7two">
        <ul class="h7feats cf-steps">${step('Checked', 'every release passes the catalog’s own scripts: a valid manifest and its risk level, an open source licence, no binaries or encoded blobs, pinned lockfiles, OSV-Scanner, YARA, Gitleaks and, for an npm or Python package, GuardDog, then a trial run in nerd’s sandbox with no network')}${step('Reviewed', 'a plugin that writes files, reaches the network or hooks into an agent, or whose level rose, is also read by the catalog’s maintainer before it is listed')}</ul>
        <ul class="h7feats cf-steps">${step('Each release', 'goes through the same checks again; a release that may do more than the one before asks you again before nerd updates it')}${step('Revoked', 'a release the catalog revokes is turned off in nerd, or you are warned, depending on how it was revoked, at your next Refresh catalog')}</ul></div>`)}
      ${sec('cf-add', 'Add your plugin', '<a href="/plugins/add/">the steps</a>', `<div class="h7two">
        <div><p class="h7p">Open source, on public GitHub, with a <code>plugin.json</code> and a release tag. Check it the way the catalog will:</p>${cmd('nerd --plugin-check --catalog <folder>')}${cmd('nerd --plugin-trial <folder>')}</div>
        <div><p class="h7p">Then open a pull request that adds one file, <code>plugins/&lt;name&gt;.json</code>, to the catalog repository. The review runs and sets the mark.</p><p class="h7links"><a href="/plugins/add/">Add your plugin</a><a href="/docs/plugins/">The plugin guide</a></p></div></div>`)}
    </div></div></section>`;
    return { html };
  };
})();
