/* BRIEF prompt form v2.3 (prefilled role, Plan + step 1, examples by area) for Claude chat. Mounts into #brief-form (optional data-request prefill). */
(() => {
  const root = document.getElementById('brief-form') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'brief-form' }));
  if (root.dataset.ready) return;
  root.dataset.ready = '1';

  const css = `
.bq{padding:.5rem 0;color:var(--text-primary);font-size:15px}
.bq-bar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.bq-seg{display:flex;align-items:center;gap:8px;min-width:0;padding:7px 9px;border:0.5px solid var(--border);border-radius:var(--radius);background:none;color:var(--text-secondary);cursor:pointer;text-align:left}
.bq-seg b{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:6px;background:var(--bg-neutral);font-size:14px;font-weight:500;transition:background .2s,color .2s}
.bq-seg span{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bq-seg.ok b{background:var(--bg-accent);color:var(--text-accent)}
.bq-seg.cur{border-color:var(--border-accent,var(--border-strong));color:var(--text-primary)}
.bq-seg.miss b{background:var(--bg-danger);color:var(--text-danger)}
.bq-meta{display:flex;justify-content:space-between;gap:8px;margin:8px 0 12px;font-size:13px;color:var(--text-secondary)}
.bq-card{border:0.5px solid var(--border);border-radius:12px;background:var(--surface-2);padding:18px 20px}
.bq-h{display:flex;align-items:center;gap:10px}
.bq-h i{font-size:20px;color:var(--text-accent)}
.bq-h p{margin:0;font-size:18px;font-weight:500;line-height:1.3}
.bq-help{margin:4px 0 14px;font-size:14px;color:var(--text-secondary)}
.bq textarea{display:block;width:100%;min-height:96px;resize:vertical;box-sizing:border-box;font-size:15px;line-height:1.55}
.bq-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 10px}
.bq-chips em{width:54px;font-style:normal;font-size:12px;color:var(--text-muted)}
.bq-chip{padding:5px 12px;border-radius:999px;font-size:13px}
.bq-chip[aria-pressed=true]{background:var(--bg-accent);color:var(--text-accent);border-color:var(--border-accent,var(--border-strong))}
.bq-ck{display:flex;align-items:flex-start;gap:10px;margin:8px 0;font-size:14px;cursor:pointer}
.bq-ck input{margin-top:3px}
.bq-tip{display:flex;align-items:flex-start;gap:8px;margin:12px 0 0;padding:10px 12px;border-radius:var(--radius);background:var(--bg-neutral);font-size:13px;line-height:1.5;color:var(--text-secondary)}
.bq-tip i{flex:none;font-size:16px;color:var(--text-accent)}
.bq-tip.good{background:var(--bg-accent);color:var(--text-accent)}
.bq-err{margin:10px 0 0;font-size:13px;color:var(--text-danger)}
.bq-err:empty,.bq-warn:empty{display:none}
.bq-warn{margin:0 0 10px;font-size:13px;color:var(--text-warning)}
.bq-pre{margin:0 0 12px;padding:14px 16px;border-radius:var(--radius);background:var(--bg-neutral);font-family:var(--font-mono);font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.bq-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px}
.bq-pri{background:var(--fill-primary,var(--text-primary));color:var(--on-primary,var(--surface-2));border-color:transparent;font-weight:500}
.bq-link{border:0;background:none;padding:4px 0;font-size:13px;color:var(--text-accent);cursor:pointer}
.bq-sent{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--text-accent)}
@media (max-width:520px){.bq-seg{justify-content:center;padding:7px 0}.bq-seg span{display:none}.bq-card{padding:16px}}
@media (prefers-reduced-motion:reduce){.bq *{transition:none!important}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const S = [
    { k: 'b', t: 'Background', ic: 'user', q: 'Who are you, who will read it, and why?', h: "Claude doesn't know your job or your reader. A line or two changes the whole answer.", ph: "I'm a property manager. It's for residents of [Building], and some read English as a second language." },
    { k: 'r', t: 'Request', ic: 'target-arrow', q: 'What do you want Claude to do?', h: 'Start with a verb, and name the one job.', ph: 'Write an email to all residents at [Building] about a planned water shut-off.', chips: [['v', ['Write', 'Draft', 'Summarize', 'Rewrite', 'Compare', 'Explain', 'Plan']]] },
    { k: 'i', t: 'Inputs', ic: 'file-text', q: 'What should Claude work from?', h: 'Dates, numbers, notes. Anything you leave out, Claude has to guess.', ph: 'The shut-off is on [date], [start time] to [end time], to replace a main valve. Office phone: [office phone].', att: 1 },
    { k: 'e', t: 'End result', ic: 'layout-2', q: 'What should the result look like?', h: 'Pick a format, a length and a tone.', ph: 'Anything else? Subject line first, date and time in bold.', small: 1, chips: [['format', ['Email', 'Teams message', 'Bullet points', 'Table', 'One-page summary', 'Step-by-step guide', 'Plan + step 1']], ['length', ['Under 150 words', 'Under 300 words', 'One page']], ['tone', ['Friendly', 'Professional', 'Plain language', 'Formal']]] },
    { k: 'f', t: 'Fine print', ic: 'shield-check', q: 'What are the limits?', h: "And what should Claude do when it isn't sure?", ph: "Anything to avoid? Don't mention the cost of the repair.", small: 1, fine: ['If anything important is missing, ask me before you start', "Don't invent facts, numbers or names", 'List any assumptions at the end', 'Ask me questions first, one at a time'] }
  ];
  const ERR = { b: 'Add who you are, who will read it and why.', r: 'Say what you want in a few words, starting with a verb.', i: "Add the facts Claude needs, or tick that you'll share a file.", e: 'Pick a format, or describe what you want back.', f: 'Tick at least one rule, or add your own.' };
  const VB = 'write draft summarize summarise rewrite compare explain plan analyze analyse brainstorm check create make list give turn translate review prepare suggest find organize fix proofread edit outline calculate convert help build design reply respond answer tell describe update improve shorten extract sort'.split(' ');
  const EDIT = ['rewrite', 'edit', 'fix', 'update', 'shorten', 'improve', 'proofread', 'revise'];
  const MULTI = new RegExp('\\b(and then|after that|as well as|also)\\b|,\\s*then\\b|;|\\b(and|then)\\s+(' + VB.join('|') + ')\\b', 'i');
  const PLAN = 'Plan + step 1';
  const PRE = (root.dataset.background || '').trim();
  const VAGUE = /\b(something|stuff|things?|some sort of|better|nicer|good one|etc|whatever|asap)\b/i;
  const PII = [
    [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, 'an email address', '[Email]'],
    [/(?:\+?1[ .-]?)?\(?\b\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/g, 'a phone number', '[Phone]'],
    [/\b\d{3}[ -]?\d{3}[ -]?\d{3}\b/g, 'a 9-digit number that could be a SIN', '[ID number]'],
    [/\b(?:unit|suite|apt\.?|apartment)\s*#?\s*\d{1,5}[a-z]?\b/gi, 'a unit number', '[Unit #]'],
    [/#\s?\d{2,5}\b/g, 'a unit number', '[Unit #]'],
    [/(?<![$\d,.])\b\d{7,}\b/g, 'a long account number', '[Account #]']
  ];
  const EXS = {
    ops: { label: 'Operations', b: "I'm a property manager. It's for all residents at [Building], and some read English as a second language, so the wording needs to be simple.", r: 'Write an email to all residents at [Building] about a planned water shut-off.', i: 'The shut-off is on [date], from [start time] to [end time], so the plumber can replace a main valve. Office phone: [office phone].', e: 'Start with a subject line. Put the date and time in bold. Tell residents to fill a jug of water and hold off on laundry.', f: "Don't mention the cost of the repair.", att: false, fine: [true, true, false, false], sel: { format: 'Email', length: 'Under 150 words', tone: 'Friendly' } },
    leasing: { label: 'Leasing', b: "I'm a leasing coordinator. It's for residents at [Building] whose leases end in [month], and some read English as a second language, so keep it simple.", r: 'Write a lease renewal reminder email to residents at [Building].', i: 'Leases end on [date]. Renewal offers go out by [date], and residents should reply by [deadline]. Leasing office: [office phone], open [office hours].', e: 'Start with a subject line. Put the reply deadline in bold. End with how to book a renewal appointment.', f: "Don't mention rent amounts or increases.", att: false, fine: [true, true, false, false], sel: { format: 'Email', length: 'Under 150 words', tone: 'Friendly' } },
    accounting: { label: 'Accounting', b: "I'm an accountant. It's for the property manager and my VP, who need to know why [Property Code] went over budget before the month-end review.", r: 'Explain why utilities came in over budget for [Property Code] in [month].', i: 'Budget: [Amount]. Actual: [Amount]. Gas was [Amount] over after a cold snap. Water was [Amount] over because of a leak that was fixed on [date].', e: 'Split it by utility, largest first. End with one line on what we are doing about it.', f: 'Use only the numbers I gave you.', att: false, fine: [true, true, false, false], sel: { format: 'Bullet points', length: 'Under 150 words', tone: 'Professional' } },
    construction: { label: 'Construction', b: "I'm a project coordinator in Construction. It's for my director, who needs to choose a roofing contractor for [Building] next week.", r: 'Compare three roofing quotes for [Building] so my director can choose one.', i: 'Focus on total cost, start date, warranty length and anything each quote leaves out.', att: true, e: 'One row per contractor, using [Contractor Name] placeholders. Then three lines on the trade-offs. Do not recommend one.', f: 'Flag anything that looks missing or unclear in a quote.', fine: [true, true, false, true], sel: { format: 'Table', length: 'One page', tone: 'Professional' } },
    hr: { label: 'HR', b: "I work in HR. It's for job seekers in [City], and the hiring manager will review it before it's posted.", r: 'Draft a job posting for a maintenance technician at [Building].', i: 'Full time, [hours]. Needs [certification] and 2+ years of building maintenance. Pay range: [Amount] to [Amount]. Apply by [date].', e: 'A short intro, duties and requirements as bullet points, then how to apply.', f: "Use inclusive wording, and don't add requirements I didn't list.", att: false, fine: [true, true, false, false], sel: { format: '', length: 'Under 300 words', tone: 'Professional' } }
  };

  const st = { b: PRE ? PRE + ' ' : '', r: root.dataset.request || '', i: '', e: '', f: '', att: false, fine: [false, false, false, false], sel: { format: '', length: '', tone: '' }, pv: false };
  let cur = 0, sent = false, tried = false, exOpen = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const w = s => (s.trim().match(/\S+/g) || []).length;
  const val = k => st[k].trim();
  const low = l => (l === 'Teams message' ? l : l.toLowerCase());
  const ok = () => ({ b: w(st.b) >= 8, r: w(st.r) >= 4, i: st.att || w(st.i) >= 3, e: !!st.sel.format || w(st.e) >= 4, f: st.fine.some(Boolean) || w(st.f) >= 3 });

  function tip(k) {
    const b = val('b'), r = val('r'), i = val('i'), e = val('e'), s = st.sel;
    const bx = PRE && b.startsWith(PRE) ? b.slice(PRE.length) : b;
    if (k === 'b') {
      if (!b) return [0, 'Start with your role, then who will read it.'];
      if (!/\b(i'm|i am|my role|as an?|as the|i work|i manage|i lead)\b/i.test(b)) return [0, 'Add your role, like "I\'m a property manager".'];
      if (!/\b(for|reads?|readers?|audience|residents?|tenants?|team|staff|manager|board|owners?|investors?|clients?|vendors?|contractors?|me|myself|leadership|executives?|colleagues?)\b/i.test(bx)) return [0, 'Say who will read it: residents, your manager, the board?'];
      if (!/\b(so|because|need|needs|help|before|ahead|after|since|want)\b/i.test(bx)) return [0, 'Add why you need it, so Claude knows what matters most.'];
      return [1, "Claude knows who it's for and why."];
    }
    if (k === 'r') {
      const first = (r.split(/\s+/)[0] || '').toLowerCase().replace(/[^a-z]/g, ''), vg = r.match(VAGUE);
      if (!r) return [0, 'Say the one job you want done, starting with a verb.'];
      if (!VB.includes(first)) return [0, 'Start with a verb, like "Write" or "Summarize". It makes the job clear.'];
      if (vg) return [0, '"' + vg[0] + '" is vague. Say exactly what you mean.'];
      if (EDIT.includes(first) && !/\b(only|keep|leave|rest|part|section|paragraph|line|sentence|intro|opening|ending|subject|title|heading|table|tone|wording)\b/i.test(r)) return [0, 'Say which part to change, and that the rest stays as it is.'];
      if (MULTI.test(r) && s.format !== PLAN) return [0, 'Sounds like more than one job. Pick "' + PLAN + '" under End result, or send one job at a time.'];
      if (w(r) < 6) return [0, 'Add what it is about, and who or what it covers.'];
      if (w(r) > 45) return [0, 'Keep this to the one job. Details go in the next step.'];
      return [1, 'Clear request.'];
    }
    if (k === 'i') {
      if (st.att && !i) return [1, 'Share the file or paste the material right after you send.'];
      if (!i) return [0, 'Add the facts Claude needs. Use placeholders for names and unit numbers.'];
      if (!st.att && /\b(attach|attached|attachment|file|spreadsheet|excel|pdf|document|below)\b/i.test(i)) return [0, "Sounds like you'll share a file. Tick the box so Claude waits for it."];
      if (!/\d|[[{]/.test(i) && w(i) < 12) return [0, 'Add specifics: dates, times, amounts or counts.'];
      return [1, 'Specific facts mean less guessing.'];
    }
    if (k === 'e') {
      if (!s.format && w(e) < 4) return [0, 'Pick a format, so Claude knows what shape to give it.'];
      if (s.format === PLAN) return [1, 'Claude will list all the steps first, then help with step 1.'];
      if (!s.length && !/\b(words?|page|pages|lines?|sentences?|short|brief|paragraphs?|bullets?)\b/i.test(e)) return [0, 'Add a length. Without one, answers tend to run long.'];
      if (!s.tone && /Email|Teams/.test(s.format) && !/\b(tone|friendly|formal|warm|firm|professional|casual|polite)\b/i.test(e)) return [0, 'Pick a tone. It matters for messages people will read.'];
      if (/Table|Bullet points|One-page summary/.test(s.format) && !/\b(by|per|each|split|broken|break|group|grouped|sections?|parts?)\b/i.test(e)) return [1, 'Claude knows what done looks like. Want it in parts? Ask for it split up, like costs by property.'];
      return [1, 'Claude knows what done looks like.'];
    }
    if (!st.fine.some(Boolean) && !val('f')) return [0, 'Tick "ask me before you start". It stops Claude guessing.'];
    if (!st.fine[0]) return [0, 'Consider "ask me before you start". It stops Claude filling gaps with guesses.'];
    if (!st.fine[1] && /\d/.test(i + r)) return [0, "Your prompt has numbers. Tick \"Don't invent facts, numbers or names\"."];
    if (!st.fine[3] && (st.att || /^(plan|build|create|design|analy[sz]e|compare|prepare|outline)\b/i.test(r))) return [1, 'Clear limits. For a bigger job, tick "Ask me questions first".'];
    return [1, 'Clear limits.'];
  }

  function text() {
    const fine = S[4].fine.filter((_, j) => st.fine[j]).map(f => '- ' + f + '.');
    val('f').split('\n').map(x => x.trim().replace(/^[-•*]\s*/, '')).filter(Boolean).forEach(x => fine.push('- ' + x));
    const s = st.sel, look = [s.format === PLAN ? 'Format: a checklist of all the steps first, then help with step 1 only. Wait for me before you move on to the next step.' : s.format && 'Format: ' + low(s.format) + '.', s.length && 'Length: ' + low(s.length) + '.', s.tone && 'Tone: ' + low(s.tone) + '.'].filter(Boolean).join(' ');
    const inp = [val('i'), st.att && "I'll share the file or paste the material next. Wait for it before you start."].filter(Boolean).join('\n');
    return [val('r'), 'BACKGROUND\n' + val('b'), 'WHAT TO WORK FROM\n' + inp, 'WHAT I WANT BACK\n' + [look, val('e')].filter(Boolean).join('\n'), 'FINE PRINT\n' + fine.join('\n')].join('\n\n');
  }

  function pii() {
    const found = [];
    'brief'.split('').forEach(k => PII.forEach(p => { p[0].lastIndex = 0; if (p[0].test(st[k]) && !found.includes(p[1])) found.push(p[1]); }));
    PII.forEach(p => { p[0].lastIndex = 0; });
    return found;
  }

  const bar = () => {
    const d = ok(), n = Object.values(d).filter(Boolean).length;
    return '<div class="bq-bar">' + S.map((s, j) => '<button type="button" class="bq-seg' + (d[s.k] ? ' ok' : '') + (j === cur ? ' cur' : '') + (tried && !d[s.k] ? ' miss' : '') + '" data-go="' + j + '" aria-label="' + s.t + '"><b>' + s.k.toUpperCase() + '</b><span>' + s.t + '</span></button>').join('') + '</div>' +
      '<div class="bq-meta"><span>' + (cur < 5 ? 'Step ' + (cur + 1) + ' of 5' : 'Review') + '</span><span id="bq-n">' + (n === 5 ? 'All five ready' : n + ' of 5 ready') + '</span></div>';
  };

  function stepHTML(s) {
    let h = '<div class="bq-card"><div class="bq-h"><i class="ti ti-' + s.ic + '" aria-hidden="true"></i><p>' + s.q + '</p></div><p class="bq-help">' + esc(s.k === 'b' && PRE ? 'Your role is filled in from what Claude knows about you. Edit it if needed, then add who will read it and why.' : s.h) + '</p>';
    (s.chips || []).forEach(([g, list]) => { h += '<div class="bq-chips" data-g="' + g + '">' + (g === 'v' ? '' : '<em>' + g[0].toUpperCase() + g.slice(1) + '</em>') + list.map(l => '<button type="button" class="bq-chip" data-v="' + l + '">' + l + '</button>').join('') + '</div>'; });
    (s.fine || []).forEach((f, j) => { h += '<label class="bq-ck"><input type="checkbox" data-f="' + j + '"> ' + esc(f) + '</label>'; });
    h += '<textarea id="bq-t" aria-label="' + s.t + '" placeholder="' + esc(s.ph) + '"' + (s.small ? ' style="min-height:56px"' : '') + '></textarea>';
    if (s.att) h += '<label class="bq-ck"><input type="checkbox" id="bq-att"> I\'ll share a file or paste the material next</label>';
    h += '<div class="bq-tip" id="bq-tip"></div><p class="bq-err" id="bq-err"></p>';
    if (cur === 0 && exOpen) h += '<div class="bq-chips" style="margin:12px 0 0"><em>Example</em>' + Object.keys(EXS).map(k => '<button type="button" class="bq-chip" data-ex="' + k + '">' + EXS[k].label + '</button>').join('') + '</div>';
    h += '</div>';
    h += '<div class="bq-nav"><button type="button" data-go="' + (cur - 1) + '"' + (cur ? '' : ' style="visibility:hidden"') + '><i class="ti ti-arrow-left" aria-hidden="true"></i> Back</button>' + (cur === 0 ? '<button type="button" class="bq-link" id="bq-ex">See a filled-in example</button>' : '<span></span>') + '<button type="button" class="bq-pri" id="bq-next">' + (cur < 4 ? 'Next' : 'Review prompt') + ' <i class="ti ti-arrow-right" aria-hidden="true"></i></button></div>';
    return h;
  }

  function reviewHTML() {
    return '<div class="bq-card"><div class="bq-h"><i class="ti ti-eye" aria-hidden="true"></i><p>Review your prompt</p></div><p class="bq-help">This is exactly what Claude will get. Select a letter above to change any part.</p><div class="bq-pre" id="bq-pre"></div><div class="bq-warn" id="bq-warn"></div><label class="bq-ck"><input type="checkbox" id="bq-pv"> No real tenant, resident or employee details. I\'ve used placeholders like [Unit #].</label><p class="bq-err" id="bq-err"></p></div>' +
      '<div class="bq-nav"><button type="button" data-go="4"><i class="ti ti-arrow-left" aria-hidden="true"></i> Back</button><span></span>' + (sent ? '<span class="bq-sent"><i class="ti ti-check" aria-hidden="true"></i> Sent to the chat</span>' : '<button type="button" class="bq-pri" id="bq-send">Send to Claude ↗</button>') + '</div>' +
      (sent ? '<div class="bq-tip good"><i class="ti ti-bulb" aria-hidden="true"></i><span>Next time, try writing the prompt yourself and say "check my prompt". Claude will score it out of 5.</span></div>' : '');
  }

  function paintTip() {
    const el = root.querySelector('#bq-tip');
    if (!el || cur > 4) return;
    const [good, msg] = tip(S[cur].k);
    el.className = 'bq-tip' + (good ? ' good' : '');
    el.innerHTML = '<i class="ti ti-' + (good ? 'check' : 'bulb') + '" aria-hidden="true"></i><span>' + esc(msg) + '</span>';
    const d = ok(), n = Object.values(d).filter(Boolean).length;
    root.querySelectorAll('.bq-seg').forEach((b, j) => { b.classList.toggle('ok', d[S[j].k]); b.classList.toggle('miss', tried && !d[S[j].k]); });
    root.querySelector('#bq-n').textContent = n === 5 ? 'All five ready' : n + ' of 5 ready';
    if (d[S[cur].k]) root.querySelector('#bq-err').textContent = '';
  }

  function paintReview() {
    root.querySelector('#bq-pre').textContent = text();
    const f = pii();
    root.querySelector('#bq-warn').innerHTML = f.length ? 'This looks like it has ' + f.join(', ') + '. <button type="button" class="bq-link" id="bq-fix">Swap for placeholders</button>' : '';
    const miss = S.filter(s => !ok()[s.k]).map(s => s.t);
    if (miss.length) root.querySelector('#bq-err').textContent = 'Still to fill in: ' + miss.join(', ') + '. Select a letter above to finish it.';
  }

  function render() {
    root.innerHTML = '<div class="bq">' + bar() + (cur < 5 ? stepHTML(S[cur]) : reviewHTML()) + '</div>';
    if (cur < 5) {
      const s = S[cur], t = root.querySelector('#bq-t');
      t.value = st[s.k];
      root.querySelectorAll('[data-f]').forEach(c => { c.checked = st.fine[+c.dataset.f]; });
      const a = root.querySelector('#bq-att'); if (a) a.checked = st.att;
      root.querySelectorAll('[data-g]').forEach(g => g.querySelectorAll('.bq-chip').forEach(c => c.setAttribute('aria-pressed', String(g.dataset.g !== 'v' && st.sel[g.dataset.g] === c.dataset.v))));
      paintTip();
    } else {
      root.querySelector('#bq-pv').checked = st.pv;
      paintReview();
    }
  }

  function go(n) {
    if (n < 0 || n > 5) return;
    cur = n; render();
    const t = root.querySelector('#bq-t');
    if (t && n > 0) t.focus({ preventScroll: true });
  }

  function next() {
    const k = S[cur].k;
    if (!ok()[k]) { root.querySelector('#bq-err').textContent = ERR[k]; root.querySelector('#bq-t').focus(); return; }
    go(cur + 1);
  }

  root.addEventListener('input', e => {
    const t = e.target;
    sent = false;
    if (t.id === 'bq-t') st[S[cur].k] = t.value;
    else if (t.id === 'bq-att') st.att = t.checked;
    else if (t.dataset.f) st.fine[+t.dataset.f] = t.checked;
    else if (t.id === 'bq-pv') { st.pv = t.checked; if (t.checked) root.querySelector('#bq-err').textContent = ''; }
    if (cur < 5) paintTip();
  });

  root.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && cur < 5) { e.preventDefault(); next(); } });

  root.addEventListener('click', e => {
    const x = e.target.closest('[data-ex]');
    if (x) { const ex = JSON.parse(JSON.stringify(EXS[x.dataset.ex])); delete ex.label; Object.assign(st, ex, { pv: false }); exOpen = false; go(5); return; }
    const c = e.target.closest('.bq-chip'), g = e.target.closest('[data-go]');
    if (c) {
      const grp = c.closest('[data-g]').dataset.g;
      if (grp === 'v') {
        const t = st.r.trim(), first = (t.split(/\s+/)[0] || '').toLowerCase();
        st.r = VB.includes(first) ? t.replace(/^\S+/, c.dataset.v) : (c.dataset.v + ' ' + t).trim() + ' ';
        const ta = root.querySelector('#bq-t'); ta.value = st.r; ta.focus();
      } else {
        st.sel[grp] = st.sel[grp] === c.dataset.v ? '' : c.dataset.v;
        c.parentNode.querySelectorAll('.bq-chip').forEach(x => x.setAttribute('aria-pressed', String(st.sel[grp] === x.dataset.v)));
      }
      paintTip(); return;
    }
    if (g) { go(+g.dataset.go); return; }
    const id = e.target.closest('button')?.id;
    if (id === 'bq-next') next();
    else if (id === 'bq-ex') { exOpen = !exOpen; render(); }
    else if (id === 'bq-fix') { 'brief'.split('').forEach(k => PII.forEach(p => { p[0].lastIndex = 0; st[k] = st[k].replace(p[0], p[2]); })); paintReview(); }
    else if (id === 'bq-send') {
      tried = true;
      if (S.some(s => !ok()[s.k])) { render(); return; }
      if (!st.pv) { root.querySelector('#bq-err').textContent = 'Tick the privacy check before you send.'; return; }
      try { sendPrompt(text()); sent = true; render(); }
      catch (err) { root.querySelector('#bq-err').textContent = "Sending didn't work here. Copy the prompt above into a message instead."; }
    }
  });

  render();
})();
