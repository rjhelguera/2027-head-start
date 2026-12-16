// Hand-off guide tab: "Turn your editor into a Creative Director" by Creative Direct, built into the tool.
// Everything people tick, score or choose here is saved in the database (meta key 'state_handoff'),
// so it is still there next week. Text matches the guide on creative-direct.com.
import { layout, esc, tabs } from './admin.js';
import { CONFIG } from './config.js';

export const HANDOFF_KEY = 'state_handoff';

const QUESTIONS = [
  'They’ve told you they want to grow into more than editing.',
  'They’ve offered to take something off your plate.',
  'They pitch ideas without you asking.',
  'They take notes without getting defensive.',
  'They ask about who a video is for and what its end goal is.',
  'They are curious about analytics and retention to improve future edits.',
  'They’re already better than you at something (color, organizing, systems).',
  'They always hit deadlines and they’re extremely communicative.',
  'When they’re stuck, they teach themselves and ask good questions.',
  'They’re obsessed with YouTube growth and spend their own time learning.',
];

const HAND_OVER = [
  'Directing a short-form video from beginning to end',
  'Suggesting 3 titles per long-form',
  'Sketching 2–3 thumbnail concepts per long-form',
  'Writing alt versions of video intros',
  'Writing a full script or outline',
  'Ideating and directing a long-form video',
];

const TESTS = {
  t1: {
    label: 'Promotion test · Stage 1 → Stage 2', title: 'Are they ready to be your dir-editor?',
    how: 'Run this for 2–3 months. Once a skill from above is solid, add the next one. Show them this checklist up front, so they know exactly what “ready” looks like. Track it each week with the promotion test tracker in the template kit.',
    checks: ['Their work matched or exceeded the channel’s current standard.', 'They directed at least one long-form video from ideation to finished product.', 'They did a 7-day review on their work without being reminded.', 'They didn’t miss a deadline.', 'They can tell you who each video is for and what it should lead to.'],
    out: [['pass', 'All 5: promote', 'Move them to Stage 2 and switch them to a monthly retainer (see Pay).'], ['wait', '3 or 4: not yet', 'Name the one thing that’s missing, work on just that, and run the test again in 4 weeks.'], ['stop', '2 or fewer, or “not yet” twice', 'Keep them editing. They’re a great editor, and this isn’t their role. Hire a dir-editor next to them.']],
  },
  t2: {
    label: 'Promotion test · Stage 2 → Stage 3', title: 'Are they ready to be your Creative Director?',
    how: 'Get to the point where you go a full month where you’re only shooting and approving at your three checkpoints. Don’t rescue them. If you do step in, write down why and see if the problem repeats. Track it with the promotion test tracker in the template kit.',
    checks: ['The channel ran for one month with you only approving the topic, the outline and the final cut.', 'Final cuts reached you nearly done: small notes only.', 'Their helper delivered on time without you managing them.', 'The channel held steady or grew compared to the 3 months before (views, retention, leads).', 'They brought you next month’s plan, tied to your business goals, without being asked.'],
    out: [['pass', 'All 5: promote', 'They’re your Creative Director. Move to a retainer plus a results bonus (see Pay).'], ['wait', '3 or 4: not yet', 'Name the gap, hand them that one thing to own, and run the test again next month.'], ['stop', 'You stepped in more than twice', 'The test didn’t really run. Hand back whatever you took over and start the month again.']],
  },
  t3: {
    label: 'Ongoing check · every quarter', title: 'Is it still working?',
    how: 'There’s no stage after this one, so the test becomes a quarterly check-in. Do it together, in one of your weekly syncs.',
    checks: ['The hours you spend on the channel each week kept going down (or stayed low).', 'The channel’s business results (leads, calls booked, sales) are steady or growing.', 'They’re growing the people under them, not just doing the work themselves.', 'You’ve planned their next challenge before they get bored.'],
    out: [['pass', 'All 4: keep going', 'Review their pay and bonus against the results, and keep raising the bar.'], ['wait', 'Any miss', 'That’s the agenda for your next weekly sync. Fix one thing at a time.']],
  },
};

// [decision, stage1, stage2, stage3]; each cell [who decides, share owned by them 0..100]
const LADDER = [
  ['Short-form videos', ['They direct, you review', 70], ['They decide', 100], ['They decide (or their team does)', 100]],
  ['Titles', ['They pitch 3, you pick', 35], ['They pick, you approve', 70], ['They decide', 100]],
  ['Thumbnails', ['They sketch, you pick', 35], ['They pick, you approve', 70], ['They decide', 100]],
  ['Hook and intro', ['They write options, you pick', 35], ['They decide', 100], ['They decide', 100]],
  ['Topics and content calendar', ['They manage the calendar, you pick topics', 15], ['They shortlist, you approve the best', 70], ['They own', 100]],
  ['Outlines and scripts', ['They draft, you approve', 50], ['They write, you approve the outline', 75], ['They write or direct', 100]],
  ['Directing long-form videos', ['They lead their first one', 35], ['They direct, you approve checkpoints', 75], ['They direct the team', 100]],
  ['Edit style and revisions', ['You', 0], ['They lead; you give 1 round of notes', 80], ['They decide', 100]],
  ['Hiring team members', ['You', 0], ['They pick and train; you guide', 60], ['They lead creative and marketing', 100]],
  ['Channel strategy and goals', ['You', 0], ['You', 0], ['You set goals; they run strategy', 75]],
  ['Final review', ['You', 0], ['You', 0], ['You', 0]],
];

const FAQ = [
  ['“What if I train them and they leave?”', 'People leave when they stop growing or feeling valued. Keep giving them more, pay by stage, and have them write the playbook as they learn so it stays with you.'],
  ['“I don’t have time to train someone.”', 'Stage 1 costs about 30–60 minutes a week. By Stage 2 you’re down to three checkpoints per video.'],
  ['“Will they water down my voice?”', 'Start with Shorts and titles, where a miss is cheap. You approve everything until their calls match or exceed yours.'],
  ['“My editor is great, but not this.”', 'Not everyone should be promoted. Let them know you’re hiring for this role so they have time to find new work. Offer them a finder’s fee if they find their replacement.'],
  ['“They’re part-time or overseas.”', 'The stages still work. Start with one handoff and judge them on the scorecard, not on location. Pay them based on what is appropriate for their location.'],
  ['“Should I just hire an experienced Creative Director?”', 'If you can afford one and find the right fit, yes. This guide is for when the right person is already on your team.'],
  ['“How do I know it’s working?”', 'Each stage has a promotion test. Make sure the hours you spend on the channel each week go down while leads go up.'],
  ['“Where does AI fit?”', 'AI makes a good dir-editor faster. It doesn’t replace the person making the creative calls.'],
  ['“How do I even bring this up?”', 'Use the conversation script in the template kit below.'],
  ['“I don’t have an editor yet.”', 'Hire for a dir-editor from day one. Use the job post in the template kit, and ask the goals question in the interview.'],
];

const TEMPLATES = [
  ['The goals question', 'Stage 0', `Ask at hiring and once a year:

"Where do you want to be on this team in 12 months?"

Listen for: lead, direct, "take things off your plate," wanting to learn the why behind videos.
"I just want to edit" is a fine answer. It just means this path isn't for them right now.`],
  ['The conversation script', 'Stage 1', `"I've noticed you [pitch ideas / catch things I miss / ask why we make each video]. I'd love to give you more ownership over the creative side, starting with Shorts. Is that something you want?

If it is, here's how we'll do it: you try it, I'll give feedback, and once it's working, it's yours."`],
  ['7-day review', 'Stage 1', `Video: [title]   Published: [date]
What worked: [one or two things, with data]
What didn't: [one or two things]
What we'll try next: [one specific change for the next video]`],
  ['Weekly sync agenda (15–30 min)', 'Stages 1–3', `1. What shipped last week, and how is it doing?
2. What are you pitching this week? (topics, titles, thumbnails)
3. Where are you stuck or waiting on me?
4. What's one thing you want to own next?`],
  ['Spark check-in', 'Stage 2', `"Hey, things have seemed a little off lately, and I wanted to check in on how you're doing."

[Then stay quiet. Don't answer for them. Let them reply with what is really going on, and have them offer suggestions for improvement.]`],
  ['Promotion test tracker', 'Stages 1–2', `Stage: [1 → 2]  or  [2 → 3]
Test window: [start date] to [end date]
Told them the test on: [date]

Week 1: pitches approved as-is __ of __ · new ideas __ · 7-day reviews done __ of __ · deadlines missed __ · times I stepped in __
Week 2: pitches approved as-is __ of __ · new ideas __ · 7-day reviews done __ of __ · deadlines missed __ · times I stepped in __
Week 3: pitches approved as-is __ of __ · new ideas __ · 7-day reviews done __ of __ · deadlines missed __ · times I stepped in __
Week 4: pitches approved as-is __ of __ · new ideas __ · 7-day reviews done __ of __ · deadlines missed __ · times I stepped in __

Result: Promote  /  Not yet (what's missing: ________)  /  Keep them editing
Next step: ________`],
  ['Dir-editor job post', 'Any stage', `Hiring: Video editor for [channel name] (long-term, with room to grow)

ABOUT THE JOB
We're [your business], and we use YouTube to [bring in leads / sell X]. We're looking for an [advanced-level] video editor for a long-term role editing [long-form educational videos / video podcast episodes].

You should be able to edit at the level of [channel you admire] and [second channel]. If you can't match that style, please don't apply. You'll be tested on it before you're hired.

WHAT A NORMAL MONTH LOOKS LIKE
- [#] x [length]-minute [video type] with [motion graphics / titles / b-roll] ([$] per video)
- [#] x short-form clips with animated captions and b-roll ([$] each)

Pay goes up after [12 months / hitting agreed goals]. If you want more, there's room to grow into [more videos / creative direction / leading other editors].

THIS JOB IS NOT FOR YOU IF
- You're a beginner or intermediate editor
- You're looking for a short-term gig
- You're an agency
- You don't speak fluent [language]
- You can't be available for at least [3] hours between [6am and 4pm] [time zone]

THIS JOB IS PERFECT FOR YOU IF
- You're an advanced editor who loves the details
- You want a long-term role with consistent pay
- You pitch ideas without being asked and want to know why each video exists
- You want to grow your income and your role over time
- You communicate well and never miss deadlines

ABOUT US
[1-2 sentences: who you are, who your audience is, and what YouTube does for your business.] You'll work directly with [me / our Creative Director].

SKILLS WE NEED
- Story-based editing
- Motion graphics and creative titles [in After Effects]
- Color grading
- Audio cleanup and mixing with music and sound effects
- [Anything specific to your channel: multicam, 3D, etc.]

REQUIREMENTS
- [#]+ years of editing experience
- A current, legal copy of [Premiere Pro / Final Cut / DaVinci Resolve] [and After Effects]
- A strong internet connection and a computer with at least [2 TB] of free storage
- You source all music, images and clips legally (licensed or copyright-free)

WATCH THIS FIRST
Here's a short video about the role: [video link]. Only people who watch it will be considered.

HOW TO APPLY
Email [your email] with everything below. Applications missing anything won't be considered.

1. A link to your reel or portfolio
2. Answers to these questions:
- When can you start?
- What are your goals? How do you want to grow?
- What editing software do you have a current, legal copy of?
- What's your computer and storage setup?
- What's your internet speed? (Send a screenshot from speedtest.net with today's date showing.)
- Can you fully finish (including revisions) the videos listed above every month?
- Does the pay listed above work for you?
- Are you willing to do a [$] paid test edit (under [1] minute) with one round of revisions?

Looking forward to working together!`],
];

const STAGES = [['Stage 0', 'Find the right person'], ['Stage 1', 'Editor → Dir-editor · ~90 days'], ['Stage 2', 'Dir-editor · months 3–9'], ['Stage 3', 'Creative Director · months 9–18']];

const CSS = `<style>
.hg p{max-width:68ch;line-height:1.6}.hg .lead{font-size:17px;color:#c4c9d3}
.hg h2{margin-top:44px}.hg h3{margin:0 0 10px}
.path{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:18px 0 6px}
.path button{all:unset;cursor:pointer;position:relative;overflow:hidden;background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:12px 14px 16px}
.path button b{display:block;font:800 12px/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase}.path button small{display:block;font:600 12.5px/1.35 var(--sans);color:var(--muted);margin-top:4px}
.path button i{position:absolute;left:0;bottom:0;height:4px;width:0;background:var(--red);transition:width .4s}
.path button.done i{width:100%}.path button.here{border-color:var(--red);box-shadow:0 0 0 1px rgba(210,0,9,.4)}.path button.here i{width:50%}
.path button:focus-visible{outline:2px solid var(--red)}
@media(max-width:760px){.path{grid-template-columns:1fr 1fr}}
.where{font-size:13px;color:var(--muted)}
.cols2{display:grid;grid-template-columns:1.2fr .8fr;gap:18px;align-items:start}@media(max-width:860px){.cols2{grid-template-columns:1fr}}
.rule{border-left:4px solid var(--red);padding:4px 0 4px 16px;font:600 17px/1.55 var(--sans);color:#fff;margin:18px 0;max-width:62ch}
.flow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.flow span{font:800 11.5px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;padding:9px 12px;border-radius:999px;background:var(--bone);color:#141414}.flow i{font-style:normal;color:var(--red-bright);font-weight:800}
.stagehead{display:flex;gap:16px;align-items:flex-end;margin:44px 0 14px}.stagehead .num{font:400 76px/.8 var(--disp);color:var(--red)}.stagehead h2{margin:4px 0 0}.stagehead h2:before{display:none}
.stagehead.here .num{color:var(--red-bright);text-shadow:0 0 30px rgba(210,0,9,.4)}
.flag{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1px solid var(--border);border-left:4px solid var(--red-bright);border-radius:9px;margin-top:8px;background:var(--char)}.flag b{display:block}.flag span{color:var(--muted);font-size:14px}
.q{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;background:var(--panel);border:1px solid var(--border);border-radius:9px;padding:11px 14px;margin-top:8px}
@media(max-width:620px){.q{grid-template-columns:1fr}}
.seg{display:flex;border:1px solid var(--border);border-radius:999px;overflow:hidden;flex:none;justify-self:start}.seg button{font:700 12.5px/1 var(--sans);color:var(--muted);background:transparent;border:0;padding:9px 12px;cursor:pointer;min-width:44px}.seg button[aria-pressed="true"]{background:var(--red);color:#fff}
.verdict{position:sticky;bottom:10px;margin-top:12px;background:var(--panel2);border:1px solid var(--border);border-radius:11px;padding:14px 18px;display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.verdict .score{font:400 36px/1 var(--disp);color:var(--red-bright)}.verdict .score small{font-size:16px;color:var(--muted)}.verdict .what{font-weight:800}.verdict .do{color:var(--muted)}
.vt{width:100%;border-collapse:collapse;margin-top:14px;font-size:14px}.vt th,.vt td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--border)}.vt th{font:800 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.chk{display:flex;gap:12px;align-items:flex-start;padding:11px 13px;border:1px solid var(--border);border-radius:9px;margin-top:8px;cursor:pointer;background:var(--char);font:inherit;color:var(--text)}.chk input{width:20px;height:20px;flex:none;accent-color:var(--red);margin:1px 0 0}.chk:has(input:checked){border-color:rgba(210,0,9,.55);background:rgba(210,0,9,.07)}
.test{margin-top:22px;border:2px solid var(--red);border-radius:13px;overflow:hidden}.test-head{background:var(--red);color:#fff;padding:13px 18px}.test-head b{display:block;font:800 11px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;opacity:.85;margin-bottom:6px}.test-head h3{margin:0;color:#fff;font:400 20px/1.1 var(--disp);text-transform:uppercase}
.test-body{background:var(--panel);padding:16px 18px 18px}.test-how{margin:0 0 6px;color:var(--muted)}
.tres{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:14px 0 12px;font-weight:700}.tres .c{font:400 22px/1 var(--disp);color:var(--red-bright)}.tres .m{color:var(--muted)}
.outs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}@media(max-width:760px){.outs{grid-template-columns:1fr}}
.oc{border-radius:9px;padding:11px 13px;border:1px solid var(--border);background:var(--char)}.oc b{display:block;font:800 13px/1.3 var(--sans);margin-bottom:3px}.oc p{margin:0;font-size:13.5px;line-height:1.45;color:var(--muted)}
.oc-pass b{color:var(--good)}.oc-wait b{color:var(--warn)}.oc-stop b{color:var(--red-bright)}.oc-pass.on{box-shadow:0 0 0 2px rgba(47,191,113,.6)}.oc-wait.on{box-shadow:0 0 0 2px rgba(224,160,32,.6)}.oc-stop.on{box-shadow:0 0 0 2px rgba(255,42,47,.6)}
.stagepick{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.stagepick button{font:800 12px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;padding:10px 14px;border-radius:999px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer}.stagepick button[aria-pressed="true"]{background:var(--red);border-color:var(--red);color:#fff}
.lrow{display:grid;grid-template-columns:minmax(150px,1fr) 1.4fr;gap:12px;align-items:center;background:var(--panel);border:1px solid var(--border);border-radius:9px;padding:10px 13px;margin-top:6px}@media(max-width:620px){.lrow{grid-template-columns:1fr}}
.lrow .dec{font-weight:700}.who{position:relative;height:36px;border-radius:999px;background:var(--panel2);overflow:hidden}.who i{position:absolute;inset:0 auto 0 0;width:var(--w,0%);background:var(--red);border-radius:999px;transition:width .5s}
.who span{position:absolute;inset:0;display:flex;align-items:center;padding:0 13px;font:700 13px/1.2 var(--sans);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.pay{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}@media(max-width:860px){.pay{grid-template-columns:1fr}}
.pay .t{font:800 10.5px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--red-bright)}
.dont{display:flex;gap:12px;align-items:flex-start;background:var(--panel);border:1px solid var(--border);border-top:3px solid var(--red);border-radius:9px;padding:13px 15px}.dont .x{color:var(--red-bright);font-weight:800}.dont p{margin:2px 0 0;font-size:14px;color:var(--muted)}
details.fq{background:var(--panel);border:1px solid var(--border);border-radius:9px;margin-top:6px}details.fq summary{cursor:pointer;padding:13px 15px;font-weight:700}details.fq p{padding:0 15px 13px;margin:0;color:var(--muted)}
.tcard{background:var(--panel);border:1px solid var(--border);border-radius:11px;padding:14px 16px;margin-top:10px}.tcard header{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:8px}.tcard pre{white-space:pre-wrap;font:500 14px/1.6 var(--sans);color:#d5d9e1;background:var(--char);border:1px solid var(--border);border-radius:8px;padding:12px 14px;margin:0}
.cta{text-align:center;padding:30px 18px;margin-top:40px}.cta h2{justify-content:center}.cta h2:before{display:none}
#hsaved{font:700 11px/1 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--faint)}
.jump{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 0}.jump a{font:700 12px/1 var(--sans);color:var(--muted);text-decoration:none;padding:8px 11px;border-radius:999px;border:1px solid var(--border)}.jump a:hover{color:#fff;border-color:var(--red)}
</style>`;

const test = (id, t, st) => {
  const got = (st.tests && st.tests[id]) || [];
  return `<div class="test" data-test="${id}" data-n="${t.checks.length}"><div class="test-head"><b>${esc(t.label)}</b><h3>${esc(t.title)}</h3></div><div class="test-body">
  <p class="test-how">${esc(t.how)}</p>
  ${t.checks.map((c, i) => `<label class="chk"><input type="checkbox" data-t="${id}" data-i="${i}"${got[i] ? ' checked' : ''}><span>${esc(c)}</span></label>`).join('')}
  <div class="tres" aria-live="polite"><span class="c">0 of ${t.checks.length}</span><span class="m">Check off what’s true at the end of the test.</span></div>
  <div class="outs">${t.out.map(o => `<div class="oc oc-${o[0]}" data-k="${o[0]}"><b>${esc(o[1])}</b><p>${esc(o[2])}</p></div>`).join('')}</div>
  </div></div>`;
};

export function handoffPage({ business, state }) {
  const st = state || {};
  const cd = CONFIG.cd;
  const here = Number.isInteger(st.stage) ? st.stage : -1;
  const sh = (n, kick, title) => `<div class="stagehead${here === n ? ' here' : ''}" id="s${n}"><div class="num">${n}</div><div><div class="kicker">${kick}</div><h2>${title}</h2></div></div>`;
  const slug = t => 'tpl-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const body = `<main class="wrap hg">${tabs('guide', business)}
  <div class="kicker">Hand-off guide · by RJ Helguera, Creative Direct</div>
  <h1>Turn your editor into a <em>Creative Director</em></h1>
  <p class="lead">The editor you already have can become the person you trust to run your channel. I built this process for myself at Drum Beats Online, and now I train my own team to do it for 7-figure businesses. It works. (Your answers, scores and checkmarks on this page save as you go.)</p>

  <div class="path" role="group" aria-label="Where are you on the path? Tap your current stage">${STAGES.map((s, i) => `<button type="button" data-stage="${i}" class="${here === i ? 'here' : here > i ? 'done' : ''}" aria-pressed="${here === i}"><b>${s[0]}</b><small>${esc(s[1])}</small><i></i></button>`).join('')}</div>
  <div class="where">Tap the stage you and your editor are in now. <span id="hsaved"></span></div>
  <div class="jump"><a href="#start">Start here</a><a href="#s0">0 · Find</a><a href="#s1">1 · Editor → Dir-editor</a><a href="#s2">2 · Dir-editor</a><a href="#s3">3 · Creative Director</a><a href="#ladder">Who decides what</a><a href="#pay">Pay</a><a href="#faq">FAQs</a><a href="#kit">Templates</a></div>

  <h2 id="start">The creative dir-editor</h2>
  <div class="cols2">
    <div><p>Most channels can’t afford to go out and hire a fully baked Creative Director. The natural first step is to upgrade someone into a Creative Dir-editor. A Creative Dir-editor is one person doing multiple jobs: Creative Director, editor, designer, and strategist. It allows them to learn each role so they can lead a team when the channel grows.</p>
    <div class="rule">If good people on your team want more and you never give it to them, they’ll leave or they’ll atrophy.<br>Give them more, even a little above their skill level, and watch them shine.<br>Then keep doing it.</div></div>
    <div class="card"><h3>Every stage follows this flow</h3><div class="flow"><span>They try with your guidance</span><i>→</i><span>They prove it</span><i>→</i><span>They own it</span></div><p class="small muted" style="margin:10px 0 0">Then you hand over the next thing. Repeat until they run your channel better than you did.</p></div>
  </div>

  ${sh(0, 'Stage 0 · Spot', 'Do you have the right person?')}
  <div class="cols2">
    <div><p>You’re not looking for the best editor. You’re looking for someone who wants more and acts like it before you ask. Throughout this guide, I’ll tell you about Mason. He’s the first editor I trained to become a Creative Director. Now he runs channels for multiple 7-figure businesses. When I hired him as an editor, it wasn’t because he was the best at VFX. It was because of his attitude and clear ambition.</p>
    <p>Being able to identify the seeds of growth in people you already know will help you know if you already have your future Creative Director in your ranks.</p><p>This guide assumes you are using an editor, but the role can work for anyone on your team with the right skills and attitude.</p>
    <p><b>Try this:</b> Quickly score your editor against these 10 questions.</p></div>
    <div class="card"><h3>Red flags</h3>
      <div class="flag"><div><b>Only wants to be told what to do</b><span>Waits for instructions instead of bringing ideas.</span></div></div>
      <div class="flag"><div><b>Argues every note</b><span>Feedback turns into a debate instead of a better video.</span></div></div>
      <div class="flag"><div><b>Never asks how a video did</b><span>Has never once looked at views, retention or results on their own.</span></div></div></div>
  </div>
  <h3 style="margin-top:22px">The scorecard</h3><p class="small muted" style="margin:0">0 = no, 1 = sometimes, 2 = clearly yes.</p>
  ${QUESTIONS.map((q, i) => { const v = st.score ? st.score[i] : undefined; return `<div class="q"><span>${i + 1}. ${esc(q)}</span><div class="seg" role="group" aria-label="Question ${i + 1}" data-q="${i}">${['No', 'Sometimes', 'Yes'].map((l, n) => `<button type="button" data-v="${n}" aria-pressed="${v === n}">${l}</button>`).join('')}</div></div>`; }).join('')}
  <div class="verdict" aria-live="polite"><div class="score"><span id="score">0</span><small> / 20</small></div><div><div class="what" id="what">Answer all 10 to see your verdict</div><div class="do" id="do"></div></div></div>
  <table class="vt"><tr><th>Score</th><th>What it means</th><th>Do this</th></tr><tr><td>16–20</td><td>They’re ready</td><td>Start Stage 1 this month</td></tr><tr><td>10–15</td><td>Maybe</td><td>Hand them one small test and watch</td></tr><tr><td>0–9</td><td>Great editor, not this role</td><td>Keep them editing, but start looking for a dir-editor</td></tr></table>

  ${sh(1, 'Stage 1 · First ~90 days', 'Editor to <em>Dir-editor</em>')}
  <div class="cols2">
    <div><p>Start small and low-risk: let them make creative calls on Shorts before they touch a long-form. That’s exactly how Mason started. He asked, “Can I try taking lead on a short (concept, title, edit)?” His first short performed okay. His fifth one became a channel all-timer.</p>
    <p><b>Have the conversation.</b> Tell them what you see in them and ask if they want more. (The script is in the template kit.)</p>
    <p><b>Give them vision.</b> Share your business goal, identify your ideal viewer, and explain what each video is meant to lead to. An editor who knows why a video exists is able to start making director decisions. <a href="/admin/briefs">Video briefs</a> do this for every video.</p>
    <p><b>Give away 1 task a week.</b> Start by showing them how you do it, then have them try it with your feedback, then reduce to weekly reviews once they’ve got it. Each week, have them give you a review of the channel’s performance (growth, leads), the work they did, what they learned, and what they will change on the next go-around.</p></div>
    <div class="card"><h3>Hand over these skills, one at a time</h3><p class="small muted" style="margin:0 0 4px">Tick each one once it’s theirs.</p>
      ${HAND_OVER.map((h, i) => `<label class="chk"><input type="checkbox" data-h="${i}"${st.handed && st.handed[i] ? ' checked' : ''}><span>${esc(h)}</span></label>`).join('')}</div>
  </div>
  ${test('t1', TESTS.t1, st)}

  ${sh(2, 'Stage 2 · Months 3–9', 'The <em>Dir-editor</em>')}
  <div class="cols2">
    <div><p>This is where your time actually comes back. The dir-editor owns the channel’s look and pipeline, and you only step in at set checkpoints.</p>
    <p>Once Mason got to this point, the most valuable thing I could give him was space to try his ideas and the expectation for him to self-report on his work. Then, I would offer encouragement on the wins, and feedback on what could be stronger. By having him self-report first, he had more ownership over his growth. Most of the time, I would just need to reinforce what he already brought to the table.</p>
    <p><b>Your checkpoints:</b> Set a creative check-in at a cadence that works for you. Collaboration always keeps a channel fresh. I don’t recommend you completely divorce yourself from the creative process. Then approve their best topics and packaging, approve the outline, and give only one round of revisions on the edits.</p>
    <p><b>The risk at this stage is boredom, not skill.</b> My one real struggle with Mason happened when the work got repetitive and the spark dropped. The fix was a direct, kind check-in, then a new challenge. Watch for fewer new ideas. It’s the early warning sign.</p>
    <p><b>Their first helper:</b> Once they show ownership over all areas, have them tell you who the next hire should be on the creative team and why. Have them own hiring and training. Be available for guidance and training of the hiring process, but do not manage the new hire.</p></div>
    <div class="card"><h3>They now own</h3><ul style="margin:0;padding-left:1.2em;line-height:1.6"><li>All packaging: titles and thumbnails, with you approving the final pick</li><li>The content calendar and topic shortlist</li><li>Outlines or first-draft structure for each video</li><li>The channel’s style and edit direction</li><li>Internal revision rounds, so you see a near-final cut, not a first cut</li><li>Their first helper: a Shorts editor or thumbnail designer working under them</li></ul></div>
  </div>
  ${test('t2', TESTS.t2, st)}

  ${sh(3, 'Stage 3 · Months 9–18', 'Creative <em>Director</em>')}
  <div class="cols2">
    <div><p>You’ll know they’ve made it when you watch them lead other people, not just make good calls themselves. That was the moment for me: watching Mason lead and grow our editors.</p>
    <p><b>They now own:</b> channel strategy tied to business goals, directing and coaching creative and marketing team members, style direction, internal revisions, thumbnail ideas and revisions, and scripts. Most of their time moves from editing to directing.</p>
    <div class="rule">At this point, your time should be focused on growing your business exponentially. Leads should be increasing from your content under your Creative Director’s leadership, and you will have the time and focus to improve the business side.</div></div>
    <div class="card"><h3>What you keep</h3><ul style="margin:0;padding-left:1.2em;line-height:1.6"><li>Being on camera</li><li>The relationship and big-picture direction: your business goals</li><li>Final reviews</li><li>Investing in their growth, so the standard keeps rising</li></ul>
    <p class="small muted" style="margin:12px 0 0"><b>Watch out:</b> most channels only have room for one Creative Director. Once they get here, plan their next challenge before they plateau.</p></div>
  </div>
  ${test('t3', TESTS.t3, st)}

  <h2 id="ladder">Who decides what</h2>
  <p class="muted" style="margin:0">The share of work at each stage. Red is how much of each decision belongs to them.</p>
  <div class="stagepick" role="group" aria-label="Choose a stage">${['1 · Training', '2 · Dir-editor', '3 · Director'].map((l, i) => `<button type="button" data-s="${i}" aria-pressed="false">${l}</button>`).join('')}</div>
  <div id="ladder-rows">${LADDER.map(r => `<div class="lrow" data-w="${r.slice(1).map(c => c[1]).join(',')}" data-t="${esc(JSON.stringify(r.slice(1).map(c => c[0])))}"><span class="dec">${esc(r[0])}</span><div class="who"><i></i><span></span></div></div>`).join('')}</div>
  <p class="small muted">Notice the last row never changes. You keep final review even at the end. What changes is that it takes minutes, not hours.</p>

  <h2 id="pay">Pay: a framework, not a number</h2>
  <p class="muted" style="margin:0">Every channel’s budget and needs are different, so here are rules for structuring pay instead of a salary range.</p>
  <div class="pay">
    <div class="card"><span class="t">Editor</span><h3 style="margin-top:8px">Per video or hourly?</h3><p class="small muted" style="margin:0">I recommend per video. It’s a clearer deliverable and rewards them for being efficient. Make sure your standards for each video and their specific tasks are clear.</p></div>
    <div class="card"><span class="t">Dir-editor</span><h3 style="margin-top:8px">Monthly retainer</h3><p class="small muted" style="margin:0">You’re paying for judgment, not output. Pay goes up when they pass the Stage 1 test. Create a new list of expected tasks that reflect your channel’s needs at this new level.</p></div>
    <div class="card"><span class="t">Creative Director</span><h3 style="margin-top:8px">Retainer + results kicker</h3><p class="small muted" style="margin:0">Increase the retainer and add a kicker tied to the channel’s business results (e.g., leads, calls booked, sales).</p></div>
  </div>
  <div class="rule">Ask yourself: “What would it cost to hire this role from outside right now?” If the answer is a lot more than you pay them, you’re at risk of losing them.</div>
  <h3>3 pay mistakes to avoid</h3>
  <div class="pay"><div class="dont"><span class="x">✕</span><div><b>Promoting without a raise</b><p>A new title with the same pay tells them the growth isn’t real.</p></div></div><div class="dont"><span class="x">✕</span><div><b>Adding new duties without taking old ones away</b><p>That’s not a promotion, it’s burnout. Every time you hand over something new, take something old off their plate.</p></div></div><div class="dont"><span class="x">✕</span><div><b>Paying a Creative Director like an editor</b><p>An editor with extra tasks is still paid for output. A Creative Director should be paid for judgment and results.</p></div></div></div>

  <h2 id="faq">FAQs</h2>
  ${FAQ.map(f => `<details class="fq"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}

  <h2 id="kit">Template kit: copy, paste, go</h2>
  <div class="tcard"><header><div><span class="tag">Every video</span><h3 style="margin:6px 0 0">Video brief</h3></div><form method="post" action="/admin/briefs/new"><button class="btn sm">Start a brief</button></form></header><p class="small muted" style="margin:0">Your <a href="/admin/briefs">Video briefs</a> tab is the full version of this template: goal, PLAN, INTRO, edit notes and the NO B.S. check, saved for every video, with an editor link to send.</p></div>
  ${TEMPLATES.map(t => `<div class="tcard" id="${slug(t[0])}"><header><div><span class="tag">${esc(t[1])}</span><h3 style="margin:6px 0 0">${esc(t[0])}</h3></div><button class="btn ghost sm" type="button" data-copytpl>Copy</button></header><pre>${esc(t[2])}</pre></div>`).join('')}

  <div class="card cta"><h2>Want it done <em>for you?</em></h2><p class="muted" style="margin:0 auto 16px;max-width:56ch">If you want a complete team pre-built for your channel, that’s what Creative Direct does: a Creative Director and team on day one, already trained the way Mason was.</p><a class="btn" href="${esc(cd.apply)}" target="_blank" rel="noopener">Work with Creative Direct</a></div>
  </main>`;

  const js = `<script>
  (function(){
  var S=${JSON.stringify(st).replace(/</g, '\\u003c')};S.score=S.score||{};S.tests=S.tests||{};S.handed=S.handed||{};
  var saved=document.getElementById('hsaved'),t;
  function save(){clearTimeout(t);saved.textContent='Saving…';t=setTimeout(function(){fetch('/admin/state/handoff',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(S)}).then(function(r){return r.json()}).then(function(j){saved.textContent=j.ok?'Saved':'Not saved'}).catch(function(){saved.textContent='Not saved: check your connection'})},500)}
  // stage you're in
  document.querySelectorAll('.path button').forEach(function(b){b.addEventListener('click',function(){var n=+b.dataset.stage;S.stage=S.stage===n?null:n;document.querySelectorAll('.path button').forEach(function(x){var i=+x.dataset.stage;x.classList.toggle('here',S.stage===i);x.classList.toggle('done',S.stage!=null&&i<S.stage);x.setAttribute('aria-pressed',S.stage===i)});document.querySelectorAll('.stagehead').forEach(function(h){h.classList.toggle('here',h.id==='s'+S.stage)});if(S.stage!=null){var lad=Math.max(0,Math.min(2,S.stage-1));setLadder(lad)}save()})});
  // scorecard
  function score(){var n=0,s=0;for(var k in S.score){if(S.score[k]!=null){n++;s+=S.score[k]}}document.getElementById('score').textContent=s;var w=document.getElementById('what'),d=document.getElementById('do');
    if(n<10){w.textContent='Answered '+n+' of 10';d.textContent='';return}
    if(s>=16){w.textContent='They’re ready.';d.textContent='Start Stage 1 this month.'}else if(s>=10){w.textContent='Maybe.';d.textContent='Hand them one small test and watch.'}else{w.textContent='Great editor, not this role.';d.textContent='Keep them editing, but start looking for a dir-editor.'}}
  document.querySelectorAll('.seg').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=+b.dataset.v,q=g.dataset.q;if(S.score[q]===v){delete S.score[q];b.setAttribute('aria-pressed','false')}else{S.score[q]=v;g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}score();save()})});score();
  // hand-over list
  document.querySelectorAll('[data-h]').forEach(function(c){c.addEventListener('change',function(){S.handed[c.dataset.h]=c.checked;save()})});
  // promotion tests
  function test(t){var n=+t.dataset.n,c=t.querySelectorAll('input:checked').length,cnt=t.querySelector('.tres .c'),m=t.querySelector('.tres .m'),ocs=t.querySelectorAll('.oc');cnt.textContent=c+' of '+n;ocs.forEach(function(o){o.classList.remove('on')});
    if(!c){m.textContent='Check off what’s true at the end of the test.';return}var k=c===n?'pass':(n===4||c>=3?'wait':'stop'),o=t.querySelector('.oc-'+k);if(o){o.classList.add('on');m.textContent=o.querySelector('b').textContent}}
  document.querySelectorAll('.test').forEach(function(t){t.addEventListener('change',function(e){var c=e.target;if(!c.dataset.t)return;var a=S.tests[c.dataset.t]=S.tests[c.dataset.t]||[];a[+c.dataset.i]=c.checked;test(t);save()});test(t)});
  // who decides what
  function setLadder(s){document.querySelectorAll('.stagepick button').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.s===s)});document.querySelectorAll('.lrow').forEach(function(r){var w=r.dataset.w.split(',')[s],t=JSON.parse(r.dataset.t)[s];r.querySelector('.who i').style.width=w+'%';r.querySelector('.who span').textContent=t})}
  document.querySelectorAll('.stagepick button').forEach(function(b){b.addEventListener('click',function(){setLadder(+b.dataset.s)})});
  setLadder(S.stage!=null?Math.max(0,Math.min(2,S.stage-1)):0);
  // templates
  document.querySelectorAll('[data-copytpl]').forEach(function(b){b.addEventListener('click',function(){navigator.clipboard.writeText(b.closest('.tcard').querySelector('pre').innerText).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1400)})})});
  })();
  </script>`;
  return layout('Hand-off guide · ' + CONFIG.name, body, CSS + js);
}
