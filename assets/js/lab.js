/* Kunal Talwar | Career Express: enhancements module.
   QA Automation Lab, Beyond Work and the footer interaction.
   Loaded after the main inline script. Frontend-only: no network calls, no storage. */
(function () {
'use strict';
const doc = document;
const $1 = (s, r) => (r || doc).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || doc).querySelectorAll(s));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const calm = () => window.matchMedia('(prefers-reduced-motion:reduce)').matches;

const pf = $1('#pf'), anchor = $1('#ct');
if (!pf || !anchor || $1('#qa-lab')) return;

/* same formula the portfolio overview uses, so figures stay consistent */
const yrs = Math.floor((Date.now() - new Date(2018, 10, 1)) / 31557600000);
const LINKEDIN = 'https://www.linkedin.com/in/1996kunaltalwar';

/* ---------- 1A. simulator data ---------- */
const STAGES = [
  { n: 'Login Validation', r: 'Aligning for Interview', d: 'The test opens the storefront and signs in. Here, that means agreeing a time that works for both sides and lining up the first interview.' },
  { n: 'Product Search', r: 'Search and Assess My Technical Skills', d: 'The test searches the catalogue. Here, you search for and assess Kunal\u2019s skills: Selenium Python, SAP Commerce Cloud and API testing.' },
  { n: 'Product Selection', r: 'Shortlisting or Finalizing My Candidature', d: 'The test opens the product page and checks the details. Here, Kunal\u2019s candidature is shortlisted and finalized.' },
  { n: 'Add to Cart', r: 'Adding Kunal to the Hiring Pipeline', d: 'The test adds the product and checks the cart count. Here, Kunal joins your hiring pipeline.' },
  { n: 'Cart Validation', r: 'Background Verification', d: 'The test checks what is in the cart. Here, background verification confirms employers, education, skills and certifications.' },
  { n: 'Checkout Validation', r: 'Sending Draft Payment Structure', d: 'The test fills in checkout and reviews the summary. Here, a draft payment structure goes out for review.' },
  { n: 'Payment Validation', r: 'Kunal Accepting the Offer', d: 'The test confirms the payment went through. Here, Kunal accepts the offer.' },
  { n: 'Order Confirmation', r: 'Kunal Gets Hired!', d: 'The test asserts the confirmation page. Here, the order is placed and Kunal gets hired.' }
];

/* ---------- illustration (original SVG, not a photographic likeness) ---------- */
const OK = (x, y) => `<g class="qa-ok"><circle cx="${x}" cy="${y}" r="13" fill="#10B981"/><path class="qa-ck" d="M${x - 6} ${y} l4.5 4.5 8 -9" fill="none" stroke="#04120C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const T = (x, y, s, size, fill, w, a) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}"${w ? ` font-weight="${w}"` : ''}${a ? ' text-anchor="middle"' : ''}>${s}</text>`;
const lines = (x, y0, ws) => ws.map((w, i) => `<rect x="${x}" y="${y0 + i * 14}" width="${w}" height="6" rx="3" fill="#CBD5E1"/>`).join('');
let confetti = '';
for (let i = 0; i < 12; i++) {
  confetti += `<rect class="qa-cf" x="${198 + i * 12}" y="${38 + (i % 3) * 8}" width="6" height="9" rx="1.5" fill="${['#34D399', '#FBBF24', '#7dd3fc', '#F8FAFC'][i % 4]}" style="animation-delay:${(i % 6) * 0.25}s"/>`;
}
const PROPS = [
  /* 0 login */
  `<rect x="196" y="60" width="144" height="150" rx="10" fill="#0b1b2d" stroke="#34D399"/>${T(268, 84, 'Sign in', 13, '#F8FAFC', 700, 1)}
   <rect x="208" y="96" width="120" height="22" rx="5" fill="#152B42" stroke="#294158"/>${T(216, 111, 'hiring.manager', 10, '#AAB8C8')}
   <rect x="208" y="126" width="120" height="22" rx="5" fill="#152B42" stroke="#294158"/>${T(216, 141, '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022', 12, '#AAB8C8')}
   <rect x="208" y="158" width="120" height="24" rx="6" fill="#10B981"/>${T(268, 174, 'Align for interview', 11, '#04120C', 700, 1)}
   ${T(268, 200, 'Slot confirmed', 10, '#AAB8C8', 0, 1)}${OK(336, 62)}`,
  /* 1 search */
  `<rect x="196" y="60" width="144" height="28" rx="14" fill="#0b1b2d" stroke="#34D399"/>
   <circle cx="213" cy="73" r="5" fill="none" stroke="#34D399" stroke-width="2"/><path d="M217 77 l5 5" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>${T(228, 78, 'qa architect', 10, '#E2E8F0')}
   <rect x="196" y="98" width="144" height="26" rx="8" fill="#12392f" stroke="#34D399"/><circle cx="210" cy="111" r="4" fill="#10B981"/>${T(222, 115, 'Selenium Python', 11, '#F8FAFC')}
   <rect x="196" y="128" width="144" height="26" rx="8" fill="#0b1b2d" stroke="#294158"/><circle cx="210" cy="141" r="4" fill="#10B981"/>${T(222, 145, 'SAP Commerce Cloud', 11, '#F8FAFC')}
   <rect x="196" y="158" width="144" height="26" rx="8" fill="#0b1b2d" stroke="#294158"/><circle cx="210" cy="171" r="4" fill="#10B981"/>${T(222, 175, 'API Testing', 11, '#F8FAFC')}
   ${T(268, 206, '3 skills matched', 10, '#AAB8C8', 0, 1)}${OK(336, 62)}`,
  /* 2 selection */
  `<rect x="206" y="52" width="128" height="160" rx="12" fill="#0b1b2d" stroke="#34D399"/><rect x="216" y="62" width="108" height="62" rx="8" fill="#152B42"/>
   <path d="M246 124 q0 -22 24 -22 q24 0 24 22z" fill="#2B5C8A"/><circle cx="270" cy="84" r="12" fill="#E7B48A"/><path d="M258 80 q2 -14 12 -14 q10 0 12 14 q-6 -6 -12 -6 q-8 0 -12 6z" fill="#1B1B26"/>
   ${T(270, 142, 'Kunal Talwar', 13, '#F8FAFC', 700, 1)}${T(270, 157, 'QA Architect', 10, '#34D399', 0, 1)}${T(270, 174, '\u2605\u2605\u2605\u2605\u2605', 12, '#FBBF24', 0, 1)}
   <rect x="218" y="182" width="104" height="22" rx="6" fill="#10B981"/>${T(270, 197, 'Shortlisted', 11, '#04120C', 700, 1)}${OK(334, 54)}`,
  /* 3 add to cart */
  `<path d="M198 92 h18 l14 70 h96 l14 -56 h-118" fill="none" stroke="#34D399" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
   <circle cx="246" cy="182" r="8" fill="#34D399"/><circle cx="312" cy="182" r="8" fill="#34D399"/>
   <g class="qa-drop"><rect x="262" y="118" width="40" height="40" rx="6" fill="#10B981"/>${T(282, 145, 'K', 20, '#04120C', 800, 1)}</g>
   ${T(270, 214, 'Hiring pipeline: 1 item', 11, '#E2E8F0', 0, 1)}${OK(336, 62)}`,
  /* 4 cart validation */
  `<rect x="206" y="54" width="128" height="160" rx="10" fill="#0b1b2d" stroke="#34D399"/>${T(270, 76, 'Background check', 12, '#F8FAFC', 700, 1)}` +
  ['Employers', 'Education', 'Skills', 'Certifications'].map((l, i) => {
    const y = 98 + i * 28;
    return `<rect x="218" y="${y - 10}" width="14" height="14" rx="3" fill="none" stroke="#294158"/><path class="qa-tick" d="M221 ${y - 3} l3.5 3.5 6.5 -8" fill="none" stroke="#34D399" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:${0.5 + i * 0.45}s"/>${T(240, y + 1, l, 11, '#E2E8F0')}`;
  }).join('') + OK(334, 54),
  /* 5 checkout */
  `<rect x="206" y="54" width="128" height="160" rx="10" fill="#F1F5F9"/>${T(218, 76, 'Draft offer', 12, '#071426', 800)}${T(218, 90, 'Payment structure', 9, '#475569')}
   ${lines(218, 102, [104, 84, 96, 64])}<rect x="218" y="164" width="104" height="1.5" fill="#94A3B8"/>
   <g transform="rotate(-12 294 190)"><rect x="262" y="178" width="64" height="20" rx="4" fill="none" stroke="#10B981" stroke-width="2"/>${T(294, 192, 'DRAFT', 11, '#10B981', 800, 1)}</g>
   ${T(270, 230, 'Sent for review', 11, '#E2E8F0', 0, 1)}${OK(334, 54)}`,
  /* 6 payment / acceptance */
  `<rect x="206" y="54" width="128" height="160" rx="10" fill="#F1F5F9"/>${T(218, 76, 'Offer letter', 12, '#071426', 800)}
   ${lines(218, 90, [104, 90, 70])}
   <path class="qa-sig" d="M220 172 q6 -20 12 -2 t12 0 t12 0 t12 -4 t14 2" fill="none" stroke="#0b6b4d" stroke-width="2.4" stroke-linecap="round"/>
   <rect x="218" y="182" width="104" height="1.5" fill="#94A3B8"/>${T(218, 198, 'Accepted', 10, '#475569')}${OK(334, 54)}`,
  /* 7 confirmation */
  `${confetti}<circle class="qa-ring" cx="270" cy="112" r="46" fill="#0d3b30" stroke="#10B981" stroke-width="4"/>
   <path class="qa-bigck" d="M246 112 l16 16 30 -34" fill="none" stroke="#34D399" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
   ${T(270, 186, 'Order confirmed', 14, '#F8FAFC', 800, 1)}${T(270, 203, '1 \u00D7 QA Architect', 11, '#34D399', 0, 1)}`
];
const FIG = `<g class="qa-fig">
 <ellipse cx="120" cy="266" rx="46" ry="6" fill="#000" opacity=".25"/>
 <rect x="98" y="206" width="20" height="54" rx="6" fill="#22344a" stroke="#3e5a78"/><rect x="122" y="206" width="20" height="54" rx="6" fill="#22344a" stroke="#3e5a78"/>
 <ellipse cx="106" cy="262" rx="14" ry="6" fill="#0b1523" stroke="#3e5a78"/><ellipse cx="134" cy="262" rx="14" ry="6" fill="#0b1523" stroke="#3e5a78"/>
 <path d="M92 146 Q92 128 112 126 L128 126 Q148 128 148 146 L150 214 L90 214 Z" fill="#2B5C8A"/>
 <path d="M112 126 L120 150 L128 126 Z" fill="#F8FAFC"/><path d="M112 126 L104 160 L118 150Z" fill="#244d75"/><path d="M128 126 L136 160 L122 150Z" fill="#244d75"/>
 <path d="M116 134 h8 l3 10 -7 34 -7 -34z" fill="#10B981"/>
 <rect x="112" y="112" width="16" height="16" rx="4" fill="#D9A27A"/>
 <circle cx="95" cy="98" r="5" fill="#D9A27A"/><circle cx="145" cy="98" r="5" fill="#D9A27A"/>
 <ellipse cx="120" cy="96" rx="25" ry="28" fill="#E7B48A"/>
 <path d="M94 94 Q92 64 120 62 Q150 62 146 94 Q142 80 130 76 Q112 80 100 78 Q96 84 94 94Z" fill="#1B1B26"/>
 <path d="M105 90 q6 -4 12 0 M123 90 q6 -4 12 0" fill="none" stroke="#1B1B26" stroke-width="2" stroke-linecap="round"/>
 <circle cx="111" cy="98" r="2.6" fill="#1B1B26"/><circle cx="129" cy="98" r="2.6" fill="#1B1B26"/>
 <circle cx="111" cy="98" r="8" fill="none" stroke="#0b1523" stroke-width="1.8"/><circle cx="129" cy="98" r="8" fill="none" stroke="#0b1523" stroke-width="1.8"/><path d="M119 98 h2" stroke="#0b1523" stroke-width="1.8"/>
 <path d="M120 100 l-2 8 h4" fill="none" stroke="#C48A64" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M110 111 Q120 120 130 111" fill="none" stroke="#8a4b2d" stroke-width="2.2" stroke-linecap="round"/>
 <g class="qa-al"><path d="M96 142 L96 190" stroke="#3A6EA5" stroke-width="14" stroke-linecap="round"/><circle cx="96" cy="197" r="7" fill="#E7B48A"/></g>
 <g class="qa-ar"><path d="M144 142 L144 190" stroke="#3A6EA5" stroke-width="14" stroke-linecap="round"/><circle cx="144" cy="197" r="7" fill="#E7B48A"/></g>
</g>`;
const SCENE = `<svg id="qa-scene" class="qa-scene" data-s="idle" viewBox="0 0 360 280" role="img" aria-label="Illustrated character of Kunal Talwar taking part in each stage of an online purchase">
 <rect x="0" y="262" width="360" height="18" fill="#0a1829"/>${PROPS.map((p, i) => `<g class="qa-prop" data-p="${i}">${p}</g>`).join('')}${FIG}</svg>`;

/* ---------- 1B. Selenium Python showcase (illustrative, never executed) ---------- */
const SETUP = ['from selenium import webdriver', 'from selenium.webdriver.common.by import By', 'from selenium.webdriver.support import expected_conditions as EC', 'from selenium.webdriver.support.ui import WebDriverWait', '', 'driver = webdriver.Chrome()', 'wait = WebDriverWait(driver, 10)', 'driver.get("https://shop.example.com")  # placeholder storefront'];
const CODE = [
  ['# 1. Login validation  ->  aligning for interview', 'driver.find_element(By.ID, "email").send_keys("hiring.manager@example.com")', 'driver.find_element(By.ID, "password").send_keys("********")', 'driver.find_element(By.ID, "sign-in").click()', 'assert wait.until(EC.visibility_of_element_located((By.ID, "account-menu")))'],
  ['# 2. Product search  ->  assess technical skills', 'box = driver.find_element(By.NAME, "q")', 'box.send_keys("QA Architect: Selenium Python, SAP Commerce Cloud, API testing")', 'box.submit()', 'assert wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, ".product-card")))'],
  ['# 3. Product selection  ->  finalizing the candidature', 'driver.find_element(By.LINK_TEXT, "Kunal Talwar").click()', 'assert driver.find_element(By.CSS_SELECTOR, "h1").text == "Kunal Talwar"'],
  ['# 4. Add to cart  ->  adding Kunal to the hiring pipeline', 'driver.find_element(By.ID, "add-to-cart").click()', 'assert wait.until(EC.text_to_be_present_in_element((By.ID, "cart-count"), "1"))'],
  ['# 5. Cart validation  ->  background verification', 'driver.find_element(By.ID, "cart-link").click()', 'items = driver.find_elements(By.CSS_SELECTOR, ".cart-item")', 'assert len(items) == 1 and "Kunal Talwar" in items[0].text'],
  ['# 6. Checkout validation  ->  draft payment structure', 'driver.find_element(By.ID, "checkout").click()', 'driver.find_element(By.ID, "terms").click()', 'assert wait.until(EC.visibility_of_element_located((By.ID, "order-summary")))'],
  ['# 7. Payment validation  ->  Kunal accepts the offer', 'driver.find_element(By.ID, "place-order").click()', 'assert wait.until(EC.text_to_be_present_in_element((By.ID, "payment-status"), "Accepted"))'],
  ['# 8. Order confirmation  ->  Kunal gets hired!', 'banner = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, ".order-confirmation")))', 'assert "KUNAL TALWAR HIRED" in banner.text', 'driver.quit()']
];
function hlPy(src) {
  const re = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(def|from|import|assert|in|return|as|with|not|and|or|True|False|None)\b|\b([A-Za-z_]\w*)(?=\()/g;
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    const c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'f';
    out += esc(src.slice(last, m.index)) + '<span class="py-' + c + '">' + esc(m[0]) + '</span>';
    last = m.index + m[0].length;
  }
  return out + esc(src.slice(last));
}
const codeBlock = (ls, i) => `<div class="qa-cb"${i === null ? '' : ` data-cb="${i}"`}><pre class="qa-pre"><code>${ls.map(hlPy).join('\n')}</code></pre></div>`;

/* ---------- 1C. lifecycle data ---------- */
const LIFE = [
  { st: 'NEW', sub: 'New candidate', title: 'NEW CANDIDATE: KUNAL TALWAR', desc: 'A promising candidate has entered the recruitment pipeline.', acts: ['Candidate identified.', 'Professional profile received.', 'Initial evaluation initiated.'], ev: 'Initial screening of the professional profile against the QA Architect role.', out: 'Kunal Talwar enters the recruitment pipeline.' },
  { st: 'IN PROGRESS', sub: 'Interview', title: 'INTERVIEW', desc: 'The candidate is undergoing professional and technical evaluation.', acts: ['Interview process initiated.', 'Technical expertise evaluated.', 'SAP Commerce and automation capabilities assessed.'], ev: 'Professional and technical interview covering SAP Commerce Cloud and test automation.', out: 'The interview is under way and the candidate moves forward.' },
  { st: 'RETESTED', sub: 'Second round', title: 'SECOND ROUND', desc: 'The candidate progresses to the second round for further technical validation.', acts: ['Technical discussions completed.', 'Architecture expertise evaluated.', 'Automation capabilities reviewed.'], ev: 'Deeper technical validation of architecture and automation expertise.', out: 'Second round cleared.' },
  { st: 'FIXED', sub: 'Finalized', title: 'FINALIZED', desc: 'The candidate has successfully completed the evaluation process.', acts: ['Final evaluation completed.', 'Hiring decision prepared.', 'Candidate shortlisted for the role.'], ev: 'Final review of the feedback from every earlier stage.', out: 'Shortlisted, with the hiring decision prepared.' },
  { st: 'CLOSED', sub: 'Hired!', title: 'HIRED!', desc: 'The recruitment lifecycle is successfully completed.', acts: ['Recruitment evaluation completed.', 'Hiring decision finalized.', 'Candidate successfully hired.'], ev: 'Recruitment evaluation closed with a positive result.', out: 'Kunal Talwar is hired.' }
];

/* ---------- 2. Beyond Work data (all items already listed in the portfolio's leadership card) ---------- */
const BW = [
  { y: '2015\u201318', i: '\uD83C\uDFAA', t: 'Team Lead, Civil Fest, PES', d: 'Team Lead for Civil Fest at PES, 2015\u201318.', k: 'Leadership \u00B7 Collaboration', lead: 1 },
  { y: '2015', i: '\uD83C\uDF93', t: 'IIT Gandhinagar Summer School', d: 'Took part in the IIT Gandhinagar Summer School in 2015.', k: 'Participation' },
  { y: '2016', i: '\u26BD', t: 'Inter-College Futsal', d: 'Semi-finalist in the Inter-College Futsal tournament, 2016.', k: 'Teamwork \u00B7 Participation' },
  { y: '2016', i: '\uD83D\uDCC4', t: 'University magazine research paper', d: 'A research paper in the university magazine, 2016.', k: 'Research' },
  { y: '2016\u201318', i: '\uD83C\uDF99\uFE0F', t: 'Vice-President, College Debating Society', d: 'Vice-President of the College Debating Society, 2016\u201318.', k: 'Leadership \u00B7 Communication', lead: 1 },
  { y: '2017', i: '\uD83D\uDCBB', t: 'CodeChef City Lead', d: 'City Lead for CodeChef in 2017.', k: 'Leadership \u00B7 Coding community', lead: 1 },
  { y: '2017\u201318', i: '\uD83E\uDD1D', t: 'Sub-Director, Community Services, Rotaract', d: 'Sub-Director for Community Services at Rotaract, 2017\u201318.', k: 'Leadership \u00B7 Community', lead: 1 }
];

/* ---------- markup ---------- */
const PILL = '<span class="qa-pill">Simulation \u00B7 frontend only</span>';
const LAB = `<section id="qa-lab" class="qa"><p class="ey">QA Automation Lab</p><h2>Quality engineering, played as a hiring journey</h2>
<p class="mu" style="max-width:70ch">Four interactive pieces built around one idea: hiring Kunal is a test you can pass. Everything here is a local simulation. Nothing runs Selenium, calls a server or stores data.</p>
<div class="row"><a class="b" href="#qa-sim">1 \u00B7 Shopping simulator</a><a class="b" href="#qa-code">2 \u00B7 Selenium Python</a><a class="b" href="#qa-api">3 \u00B7 API playground</a><a class="b" href="#qa-life">4 \u00B7 Hiring lifecycle</a></div>

<div class="qa-block" id="qa-sim"><div class="qa-head"><h3>Recruitment e-commerce execution simulator</h3>${PILL}</div>
<p class="qa-tagline">Buying Kunal: the most important product in your company\u2019s shopping cart!</p>
<p class="qa-lead">One click plays all eight stages of a purchase, each mapped to a hiring step. There is nothing to fill in.</p>
<div class="qa-sim"><div class="qa-scene-wrap">${SCENE}</div>
<div class="qa-side"><button class="p qa-run" id="qa-run">RUN RECRUITMENT PROCESS</button>
<div class="qa-prog" id="qa-prog" role="progressbar" aria-label="Recruitment process progress" aria-valuemin="0" aria-valuemax="8" aria-valuenow="0"><i></i></div>
<div class="qa-card qa-info" id="qa-info" aria-live="polite"><p class="tag">Ready</p><h4>Eight stages, one hire</h4><p>Press the button to watch Kunal move from login to order confirmation. The stages follow a typical Selenium Python purchase test.</p></div>
<div class="qa-final" id="qa-final" hidden aria-live="polite"><p class="ey">Order confirmed \u00B7 simulation</p><p class="qa-hired-title">KUNAL TALWAR HIRED!</p><p>Congratulations! Your next QA Architect is officially in the hiring cart.</p>
<dl class="qa-kv"><dt>Item</dt><dd>QA Architect \u00D7 1</dd><dt>Candidate</dt><dd>Kunal Talwar</dd><dt>Order status</dt><dd>Confirmed (simulated)</dd></dl></div>
<ol class="qa-stages" id="qa-stages">${STAGES.map((s, i) => `<li><span class="qa-mk">${i + 1}</span><span>${esc(s.n)}</span></li>`).join('')}</ol></div></div></div>

<div class="qa-block" id="qa-code"><div class="qa-head"><h3>Selenium Python showcase</h3><span class="qa-pill">Illustrative code \u00B7 not executed</span></div>
<p class="qa-tagline">The same purchase, written as a test.</p>
<p class="qa-lead">Each stage above is one block of this script. Pick a stage to jump to it, or run the simulator and the viewer follows along.</p>
<div class="tabs">${STAGES.map((s, i) => `<button class="qa-chip" data-qs="${i}" aria-pressed="false">${i + 1} ${esc(s.n)}</button>`).join('')}</div>
<div class="qa-code"><div class="qa-bar"><i></i><i></i><i></i><span>test_hire_kunal_talwar.py (read-only example)</span></div>
<div class="qa-pane" id="qa-pane" tabindex="0" role="region" aria-label="Selenium Python example, scrollable">${codeBlock(SETUP, null)}${CODE.map((c, i) => codeBlock(c, i)).join('')}</div></div></div>

<div class="qa-block" id="qa-api"><div class="qa-head"><h3>API testing playground</h3>${PILL}</div>
<p class="qa-tagline">Get your candidate. Post your hiring decision.</p>
<div class="qa-apibtns"><button class="qa-go" id="qa-get"><span class="qa-m get">GET</span> CANDIDATE PROFILE</button><button class="qa-go" id="qa-post"><span class="qa-m post">POST</span> HIRING DECISION</button></div>
<div class="qa-term"><div class="qa-bar"><i></i><i></i><i></i><span>terminal (simulated, no network request is made)</span></div><div class="qa-term-body" id="qa-term" aria-live="polite"><span class="qa-idle">$ waiting for a request. Press a button above.</span></div></div>
<div class="qa-hired" id="qa-hired" hidden><p class="ey">Hiring decision \u00B7 simulation</p><p class="qa-hired-title">CONGRATULATIONS! YOU JUST HIRED KUNAL TALWAR!</p>
<p>An incredible journey of quality engineering, automation, SAP Commerce transformation, and enterprise QA leadership is ready for its next chapter.</p>
<dl class="qa-kv"><dt>Candidate</dt><dd>Kunal Talwar</dd><dt>Role</dt><dd>QA Architect</dd><dt>Decision</dt><dd>HIRED</dd><dt>Status</dt><dd>SIMULATED SUCCESS</dd></dl>
<div class="row"><a class="b p" href="#ov">Explore the portfolio again</a><a class="b" href="#cj">Revisit the career journey</a><a class="b" href="${LINKEDIN}" target="_blank" rel="noopener">Connect on LinkedIn</a></div></div></div>

<div class="qa-block" id="qa-life"><div class="qa-head"><h3>Kunal Talwar hiring task lifecycle</h3>${PILL}</div>
<p class="qa-tagline">The journey from new candidate to successful hire.</p>
<p class="qa-lead">Select any stage. This one works on its own; you don\u2019t need to run the simulator first.</p>
<div class="qa-prog" id="qa-life-prog" aria-hidden="true"><i></i></div>
<div class="qa-steps" id="qa-steps" role="tablist" aria-label="Hiring lifecycle stages">${LIFE.map((s, i) => `<button class="qa-step" role="tab" id="qa-tab-${i}" aria-controls="qa-life-panel" aria-selected="false" tabindex="-1"><span class="n">${i + 1}</span><b>${esc(s.st)}</b><small>${esc(s.sub)}</small></button>`).join('')}</div>
<div class="qa-card qa-life-panel" id="qa-life-panel" role="tabpanel" tabindex="0" aria-live="polite"></div></div></section>`;

const BEYOND = `<section id="beyond" class="qa"><p class="ey">Beyond work</p><h2>Leadership, teamwork and curiosity outside the project plan</h2>
<p class="mu" style="max-width:70ch">Roles and activities from Kunal\u2019s college years. They also appear under Education, certifications and leadership above.</p>
<ul class="bw-tl">${BW.map(b => `<li class="bw-it${b.lead ? ' lead' : ''}"><div class="card bw-card"><div class="bw-ic" aria-hidden="true">${b.i}</div><div><p class="dur" style="margin:0">${esc(b.y)}</p><h3>${esc(b.t)}</h3><p>${esc(b.d)}</p><span class="chip">${esc(b.k)}</span></div></div></li>`).join('')}</ul></section>`;

const DEFECT_MSG = "Congratulations! You found the only intentional defect in this portfolio: there isn't one. At least, not that I've admitted to.";
const FOOT = `<footer class="qa-foot"><button id="qa-defect" aria-expanded="false" aria-controls="qa-defect-msg">Still Looking for Defects?</button>
<div class="qa-defect-msg" id="qa-defect-msg" hidden role="status"><p>${esc(DEFECT_MSG)}</p><button id="qa-defect-x" aria-label="Dismiss message">\u2715</button></div>
<p class="mu" style="margin:14px 0 0">Kunal Talwar \u00B7 the QA Lab experiences on this page are frontend-only simulations.</p></footer>`;

/* ---------- inject (additive) ---------- */
anchor.insertAdjacentHTML('beforebegin', LAB + BEYOND);
const ctLink = $1('nav a[href="#ct"]', pf);
if (ctLink) ctLink.insertAdjacentHTML('beforebegin', '<a href="#beyond">Beyond Work</a>');
const rideBtn = $1('nav #back', pf);
if (rideBtn) rideBtn.insertAdjacentHTML('beforebegin', '<a class="qa-navbtn" href="#qa-lab"><span aria-hidden="true">\u2697\uFE0F</span> QA Lab</a>');
pf.insertAdjacentHTML('beforeend', FOOT);

/* ---------- 1A behaviour ---------- */
(function simulator() {
  const btn = $1('#qa-run'), svg = $1('#qa-scene'), props = $$('.qa-prop', svg), info = $1('#qa-info'), fin = $1('#qa-final'),
    prog = $1('#qa-prog'), bar = $1('i', prog), lis = $$('#qa-stages li');
  let timer = 0, token = 0;
  function mark(i, state) {
    lis.forEach((li, k) => {
      const done = k < i || (k === i && state === 'pass');
      li.className = done ? 'is-done' : k === i ? 'is-active' : '';
      li.firstElementChild.textContent = done ? '\u2713' : String(k + 1);
      if (k === i && !done) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }
  function show(i, state) {
    const s = STAGES[i];
    info.innerHTML = `<p class="tag">Stage ${i + 1} of 8</p><h4>${esc(s.n)}</h4><p class="qa-recr">${esc(s.r)}</p><p>${esc(s.d)}</p><span class="qa-state ${state}">${state === 'pass' ? '\u2713 Passed' : 'Running\u2026'}</span>`;
  }
  function progress(n) { bar.style.width = (n / 8 * 100) + '%'; prog.setAttribute('aria-valuenow', n); }
  function finish(t) {
    if (t !== token) return;
    info.hidden = true; fin.hidden = false;
    fin.style.animation = 'none'; void fin.offsetWidth; fin.style.animation = '';
    btn.disabled = false; btn.textContent = 'REPLAY RECRUITMENT PROCESS';
  }
  function step(i, t) {
    if (t !== token) return;
    svg.setAttribute('data-s', i);
    props.forEach((p, k) => p.classList.toggle('on', k === i));
    window.dispatchEvent(new CustomEvent('qa:stage', { detail: { i: i } }));
    mark(i, 'run'); show(i, 'run'); progress(i);
    timer = setTimeout(() => {
      if (t !== token) return;
      mark(i, 'pass'); show(i, 'pass'); progress(i + 1);
      timer = setTimeout(() => { if (i < 7) step(i + 1, t); else finish(t); }, calm() ? 400 : (i === 7 ? 1300 : 800));
    }, calm() ? 500 : 6000);
  }
  btn.addEventListener('click', () => {
    token++; clearTimeout(timer);
    fin.hidden = true; info.hidden = false;
    btn.disabled = true; btn.textContent = 'RUNNING\u2026';
    step(0, token);
  });
})();

/* ---------- 1B behaviour: viewer follows the simulator ---------- */
(function codeViewer() {
  const pane = $1('#qa-pane'), chips = $$('.qa-chip[data-qs]'), blocks = $$('.qa-cb[data-cb]', pane);
  function focus(i, scroll) {
    chips.forEach((c, k) => c.setAttribute('aria-pressed', k === i));
    blocks.forEach((b, k) => b.classList.toggle('on', k === i));
    if (scroll && blocks[i]) pane.scrollTo({ top: Math.max(0, blocks[i].offsetTop - 4), behavior: calm() ? 'auto' : 'smooth' });
  }
  chips.forEach((c, k) => c.addEventListener('click', () => focus(k, true)));
  window.addEventListener('qa:stage', e => focus(e.detail.i, true));
})();

/* ---------- 1D. API playground ---------- */
(function api() {
  const body = $1('#qa-term'), g = $1('#qa-get'), p = $1('#qa-post'), hired = $1('#qa-hired');
  const CAND = { name: 'Kunal Talwar', experience: yrs + '+ Years', currentOrganization: 'Tenarai Inc.', designation: 'Senior QA', expertise: 'SAP Commerce Cloud', automationSkills: 'Selenium Python, API Testing', specialization: 'QA Architecture & Automation Strategy', profileStatus: 'Excellent Candidate' };
  const json = o => { const k = Object.keys(o); return '<span class="j-p">{</span>\n' + k.map((key, i) => '  <span class="j-k">"' + esc(key) + '"</span><span class="j-p">: </span><span class="j-s">"' + esc(o[key]) + '"</span><span class="j-p">' + (i < k.length - 1 ? ',' : '') + '</span>').join('\n') + '\n<span class="j-p">}</span>'; };
  let busy = false;
  const lock = v => { busy = v; g.disabled = v; p.disabled = v; };
  function send(kind) {
    if (busy) return;
    lock(true);
    const isGet = kind === 'get', path = isGet ? '/api/candidates/kunal-talwar' : '/api/recruitment/hiring-decision';
    const req = `<div><span class="qa-m ${kind}">${isGet ? 'GET' : 'POST'}</span> ${path}</div>`;
    body.innerHTML = req + '<div class="qa-wait">Sending request<span class="qa-dots"></span></div>';
    setTimeout(() => {
      if (isGet) {
        body.innerHTML = req + '<div class="qa-st">HTTP 200 OK</div><pre class="qa-json">' + json(CAND) + '</pre>';
      } else {
        body.innerHTML = req + '<div class="qa-st">200 SUCCESS</div><p class="qa-msg">\u201CGood Candidate for my Company. Hire him!\u201D</p>';
        hired.hidden = false; hired.classList.remove('qa-in'); void hired.offsetWidth; hired.classList.add('qa-in');
        hired.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
      }
      lock(false);
    }, calm() ? 120 : 900);
  }
  g.addEventListener('click', () => send('get'));
  p.addEventListener('click', () => send('post'));
})();

/* ---------- 1C behaviour: lifecycle ---------- */
(function lifecycle() {
  const tabs = $$('#qa-steps .qa-step'), panel = $1('#qa-life-panel'), bar = $1('#qa-life-prog i');
  function select(i, focus) {
    const s = LIFE[i], closed = i === LIFE.length - 1;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; t.classList.toggle('reached', k <= i); });
    if (focus) tabs[i].focus();
    bar.style.width = ((i + 1) / LIFE.length * 100) + '%';
    panel.setAttribute('aria-labelledby', 'qa-tab-' + i);
    panel.classList.remove('closed'); void panel.offsetWidth; panel.classList.toggle('closed', closed);
    panel.innerHTML = `<p class="tag">Stage ${i + 1} of 5 \u00B7 ${esc(s.st)}</p><h4>${esc(s.st)} \u2014 ${esc(s.title)}</h4>
<div class="qa-sev"><b>SEVERITY: HIGH</b><span>Really Good Candidate! <span class="mu">(a playful label, not a real defect classification)</span></span></div>
<p>${esc(s.desc)}</p>
<div class="qa-3"><div><h5>Recruitment activities</h5><ul>${s.acts.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div><div><h5>Evaluation performed</h5><p>${esc(s.ev)}</p></div><div><h5>Stage outcome</h5><p>${esc(s.out)}</p></div></div>
${closed ? '<div class="qa-banner"><b>STATUS: CLOSED \u2013 HIRED</b>Kunal Talwar has successfully cleared the recruitment lifecycle!<br><span class="mu">Looks like this API returned the right candidate. \uD83D\uDE09</span></div>' : ''}`;
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
  $1('#qa-steps').addEventListener('keydown', e => {
    const cur = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
    let n = -1;
    if (e.key === 'ArrowRight') n = (cur + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') n = (cur - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = tabs.length - 1;
    if (n > -1) { e.preventDefault(); select(n, true); }
  });
  select(0);
})();

/* ---------- 3. footer interaction ---------- */
(function footer() {
  const b = $1('#qa-defect'), m = $1('#qa-defect-msg'), x = $1('#qa-defect-x');
  function set(open) {
    b.setAttribute('aria-expanded', open);
    m.hidden = !open;
    if (open) { m.classList.remove('qa-in'); void m.offsetWidth; m.classList.add('qa-in'); }
  }
  b.addEventListener('click', () => set(m.hidden));
  x.addEventListener('click', () => { set(false); b.focus(); });
  m.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); b.focus(); } });
})();
})();
