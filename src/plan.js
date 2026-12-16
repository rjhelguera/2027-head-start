// "Start here" tab: the first 30 days with 2027 Head Start. Steps the tool can see for itself
// (an offer added, a brief started, a scorecard finished) tick themselves; the rest are ticked by hand
// and saved in the database (meta key 'state_plan'). The same plan is published at headstart.creative-direct.com/plan.
import { layout, esc, tabs } from './admin.js';
import { CONFIG } from './config.js';

export const PLAN_KEY = 'state_plan';

// Each step: [id, title, how, link?, auto-check name?]
export const WEEKS = [
  {
    when: 'Week 1', title: 'See what sells', tool: 'Receipts', why: 'Receipts needs a few weeks of clicks before the numbers mean much, so set it up first. Then February has answers.',
    steps: [
      ['offers', 'Add your offers', 'Everything a video can send people to: a free guide, a booking page, a course, a product.', '/admin', 'offers'],
      ['links', 'Put a tracked link on your next video', 'Then add one to your five most-watched videos that still get views. Description and pinned comment.', '/admin', 'links'],
      ['snippet', 'Add the snippet to your website', 'One line before </body>. On the page people see after paying, add data-sale. Your AI knows where it goes on your platform.', '/admin/settings', 'events'],
      ['sales', 'Connect your sales', 'Stripe in two minutes, a thank-you page tag, Zapier, or type sales in. Ticks itself when the first sale arrives.', '/admin/settings', 'sales'],
    ],
  },
  {
    when: 'Week 1', title: 'Score your editor', tool: 'Hand-off guide', why: 'Ten questions, about ten minutes. It tells you whether the person you have can grow into running your channel.',
    steps: [
      ['score', 'Answer the 10-question scorecard', 'Stage 0 of the Hand-off guide.', '/admin/guide#s0', 'score'],
    ],
  },
  {
    when: 'Week 2', title: 'Give every video a plan', tool: 'Video briefs', why: 'The brief is how your team learns to make the videos you would make, without you in every step.',
    steps: [
      ['brief', 'Start a brief for your next video', 'Fill in the business goal and PLAN: who it is for, what it sells, the title, thumbnail, format and call to action. About 10 minutes.', '/admin/briefs', 'briefs'],
      ['share', 'Send it to your editor', 'Turn on the editor link on the brief. They can fill in that one brief without seeing your dashboard or any numbers.', '/admin/briefs', 'shared'],
      ['nobs', 'Have them finish it', 'They write the INTRO and edit notes, and tick the NO B.S. check before the video comes back to you.', '/admin/briefs', 'nobs'],
    ],
  },
  {
    when: 'Weeks 2–3', title: 'Start the hand-off', tool: 'Hand-off guide', why: 'One task a week. Show them, let them try with your feedback, then let them own it.',
    steps: [
      ['talk', 'Have the conversation', 'If they scored 10 or more, use the conversation script in the template kit.', '/admin/guide#kit'],
      ['first', 'Hand over the first skill', 'Directing a Short from beginning to end. Tick it on the Hand-off guide once it is theirs.', '/admin/guide#s1', 'handed'],
      ['stage', 'Mark the stage you are in', 'Tap it at the top of the Hand-off guide.', '/admin/guide', 'stage'],
    ],
  },
  {
    when: 'Week 4', title: 'Read your first receipts', tool: 'Receipts + briefs', why: 'Your first real look at which videos send people who buy.',
    steps: [
      ['linked', 'Paste the YouTube link into each published brief', 'Each brief then shows the clicks, leads and sales its video brought in.', '/admin/briefs', 'linked'],
      ['cta', 'Check clicks per 100 views on each video', 'Under 0.2, rework the call to action on the next video. 1 or more means the video is doing its job.', '/admin'],
      ['review', 'Do a 7-day review with your editor', 'What worked, what didn’t, what to try next. The template is in the kit.', '/admin/guide#tpl-7-day-review'],
      ['next', 'Plan next month together', 'Start from the topics that brought leads, not the ones that brought views.', '/admin/briefs'],
    ],
  },
];

export const RHYTHM = [
  ['Every video', 'A brief, started by you, finished by your team, checked with NO B.S. before delivery.'],
  ['Every week', 'A 15–30 minute sync with your editor, and one more task handed over until they own it.'],
  ['Every month', 'Look at dollars per 1,000 views in Receipts. Make more of what sells.'],
  ['Every quarter', 'Run the “Is it still working?” check in the Hand-off guide.'],
];

const CSS = `<style>
.plan p{max-width:68ch}.plan .lead{font-size:17px;color:#c4c9d3}
.prog{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:16px 0 6px}.prog .bar{flex:1;min-width:180px;max-width:420px;height:8px;border-radius:99px;background:var(--panel2);overflow:hidden}.prog .bar i{display:block;height:100%;background:var(--red);border-radius:99px;transition:width .4s}
.prog b{font:400 26px/1 var(--disp)}
.wk{margin-top:22px}.wk header{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;margin-bottom:4px}.wk header h2{margin:0}
.wk .why{color:var(--muted);margin:2px 0 8px;font-size:14.5px}
.step{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1px solid var(--border);border-radius:9px;margin-top:8px;background:var(--panel)}
.step input{width:22px;height:22px;flex:none;accent-color:var(--red);margin:1px 0 0;cursor:pointer}
.step b{display:block;font:700 15px/1.35 var(--sans);color:var(--text);text-transform:none;letter-spacing:0}.step span{display:block;color:var(--muted);font:400 14px/1.45 var(--sans);text-transform:none;letter-spacing:0;margin-top:2px}.step a.go{margin-left:auto;flex:none;align-self:center}
.step.done{border-color:rgba(210,0,9,.45)}.step.done b{text-decoration:line-through;text-decoration-color:rgba(255,255,255,.35)}
.step .auto{font:700 10px/1.4 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--good);margin-left:6px}
.rh{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}@media(max-width:860px){.rh{grid-template-columns:1fr 1fr}}@media(max-width:520px){.rh{grid-template-columns:1fr}}
.rh .card b{display:block;font:800 12px/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--red-bright);margin-bottom:6px}.rh .card span{color:var(--muted);font-size:14px}
#psaved{font:700 11px/1 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--faint)}
</style>`;

export function planPage({ business, state, auto }) {
  const st = state || {}, a = auto || {};
  const all = WEEKS.flatMap(w => w.steps);
  const isDone = s => !!(s[4] && a[s[4]]) || !!st[s[0]];
  const done = all.filter(isDone).length;
  const pct = Math.round(100 * done / all.length);
  const body = `<main class="wrap plan">${tabs('start', business)}
  <div class="kicker">Start here</div>
  <h1>Your first <em>30 days</em></h1>
  <p class="lead">Three tools, one goal: start 2027 knowing exactly what’s working, and stop being the one who has to figure it out. Here’s the order to use them in. Steps the tool can see for itself tick themselves; tick the rest as you go.</p>
  <div class="prog"><b id="pdone">${done} of ${all.length}</b><div class="bar"><i id="pbar" style="width:${pct}%"></i></div><span id="psaved"></span></div>
  ${WEEKS.map(w => `<section class="wk"><header><span class="tag">${esc(w.when)}</span><h2>${esc(w.title)}</h2><span class="small muted">${esc(w.tool)}</span></header><p class="why">${esc(w.why)}</p>
    ${w.steps.map(s => { const au = !!(s[4] && a[s[4]]); const d = au || !!st[s[0]]; return `<label class="step${d ? ' done' : ''}"><input type="checkbox" data-step="${s[0]}"${d ? ' checked' : ''}${au ? ' disabled title="Done: the tool can see this"' : ''}><div><b>${esc(s[1])}${au ? '<span class="auto">done</span>' : ''}</b><span>${esc(s[2])}</span></div>${s[3] ? `<a class="btn ghost sm go" href="${esc(s[3])}">Open</a>` : ''}</label>`; }).join('')}
  </section>`).join('')}
  <h2>After the first month</h2>
  <div class="rh">${RHYTHM.map(r => `<div class="card"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}</div>
  <div class="grid2" style="margin-top:22px">
    <div class="card"><h3>Get your channel reviewed live</h3><p class="small muted">Bring a month of receipts to Creative Direct Live and we’ll tell you why the numbers look the way they do.</p><a class="btn ghost sm" href="${esc(CONFIG.cd.review)}" target="_blank" rel="noopener">Apply for a review</a></div>
    <div class="card"><h3>Rather have it done for you?</h3><p class="small muted">Creative Direct runs YouTube for business owners, with a Creative Director and team from day one.</p><a class="btn ghost sm" href="${esc(CONFIG.cd.apply)}" target="_blank" rel="noopener">Work with Creative Direct</a></div>
  </div>
  </main>`;
  const js = `<script>(function(){var S=${JSON.stringify(st).replace(/</g, '\\u003c')},t,sv=document.getElementById('psaved'),n=${all.length};
  function count(){var d=document.querySelectorAll('[data-step]:checked').length;document.getElementById('pdone').textContent=d+' of '+n;document.getElementById('pbar').style.width=Math.round(100*d/n)+'%'}
  document.querySelectorAll('[data-step]').forEach(function(c){c.addEventListener('change',function(){S[c.dataset.step]=c.checked;c.closest('.step').classList.toggle('done',c.checked);count();clearTimeout(t);sv.textContent='Saving…';t=setTimeout(function(){fetch('/admin/state/plan',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(S)}).then(function(r){return r.json()}).then(function(j){sv.textContent=j.ok?'Saved':'Not saved'}).catch(function(){sv.textContent='Not saved: check your connection'})},400)})});})();</script>`;
  return layout('Start here · ' + CONFIG.name, body, CSS + js);
}
