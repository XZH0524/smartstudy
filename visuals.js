(function () {
  'use strict';
  const glyphs = {
    home: '<path d="M3 10 12 2.6 21 10v9a2 2 0 0 1-2 2h-4.5v-7h-5v7H5a2 2 0 0 1-2-2z"/>',
    practice: '<path d="M12 20.5C9 18 5 18 2 18V4c3 0 7 0 10 2.5C15 4 19 4 22 4v14c-3 0-7 0-10 2.5zm0-14v14"/>',
    plan: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8.5 15.3l2.5 2.3 4.7-4.6"/>',
    mistakes:'<path d="M7 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5M8 17l1-4L19 3a2.12 2.12 0 0 1 3 3L12 16zM16 6l3 3"/>',
    records:'<path d="M3 20.5h18"/><rect x="4" y="11" width="3.2" height="6" rx="1"/><rect x="10.4" y="4" width="3.2" height="13" rx="1"/><rect x="16.8" y="8" width="3.2" height="9" rx="1"/>',
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',next:'<path d="m9 5 7 7-7 7"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    sound:'<path d="M3 9v6h4l5 4V5L7 9zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    quiet:'<path d="M3 9v6h4l5 4V5L7 9zM16 9l6 6m0-6-6 6"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',
    flag:'<path d="M5 22V3c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
    star:'<path d="m12 2 3.2 6.5 7.1 1-5.1 5 1.2 7L12 18l-6.4 3.5 1.2-7-5.1-5 7.1-1z"/>'
  };
  function icon(name) {
    return '<svg aria-hidden="true" class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+glyphs[name]+'</svg>';
  }
  // One original vector mascot for navigation, installed icons and the daily lesson.
  const defs = `<defs>
    <linearGradient id="evBlue" x2=".28" y2="1"><stop stop-color="#539dff"/><stop offset=".44" stop-color="#3267f4"/><stop offset="1" stop-color="#273abb"/></linearGradient>
    <linearGradient id="evGold" x2=".27" y2="1"><stop stop-color="#ffdc64"/><stop offset=".46" stop-color="#ffb129"/><stop offset="1" stop-color="#f3731c"/></linearGradient>
    <linearGradient id="evPage" x2=".1" y2="1"><stop stop-color="white"/><stop offset=".76" stop-color="#fafdff"/><stop offset="1" stop-color="#bedaff"/></linearGradient>
    <linearGradient id="evBook" x2=".8" y2="1"><stop stop-color="#998aff"/><stop offset="1" stop-color="#5441df"/></linearGradient>
    <linearGradient id="evSky" x2=".35" y2="1"><stop stop-color="#b7dcff"/><stop offset="1" stop-color="#e7edff"/></linearGradient>
    <path id="evSpark" d="M0-12Q2-2 11 0Q2 2 0 12Q-2 2-11 0Q-2-2 0-12Z"/>
  </defs>`;
  const bird = `
    <path d="M-75 5Q-79-78 0-80Q79-78 75 5" stroke="#c45a25" stroke-width="17" fill="none"/>
    <path d="M-75 5Q-80-82 0-82Q80-82 75 5" stroke="url(#evGold)" stroke-width="15" fill="none"/>
    <path d="M-66-38Q-49-75 0-76" stroke="#fff1a0" fill="none" stroke-width="3" stroke-linecap="round"/>
    <path d="M-72 37C-80-13-67-68-8-69Q-18-87-2-79L8-69Q30-80 23-66C69-55 81-3 71 38L62 70H-62Z" fill="url(#evBlue)"/>
    <path d="M-60 31C-65-25-29-55 0-30C32-57 65-23 60 31C57 70 25 76 0 76C-28 76-58 66-60 31Z" fill="url(#evPage)"/>
    ${[-1,1].map(side=>`<g transform="scale(${side} 1)">
      <ellipse cx="27" cy="0" rx="9.4" ry="13.3" fill="#15245d"/>
      <ellipse cx="30" cy="-5" rx="3.9" ry="4.5" fill="white"/>
      <circle cx="24" cy="5" r="2.3" fill="#648bfa"/>
      <ellipse cx="40" cy="18" rx="9" ry="5.4" fill="#ffad9f"/>
      <g transform="rotate(-8 72 4)"><rect x="60" y="-20" width="23" height="51" rx="11" fill="#272b8c"/>
      <rect x="66" y="-20" width="22" height="49" rx="11" fill="url(#evGold)"/><rect x="71" y="-15" width="5" height="19" rx="2.5" fill="#fff6ac"/></g>
    </g>`).join('')}
    <path d="M-15 9Q0 1 15 9Q10 27 0 27Q-11 26-15 9" fill="#a43926"/>
    <path d="M-9 21Q-1 14 8 21Q0 31-9 21" fill="#ff8166"/>
    <path d="M-16 9Q-1-7 16 9Q16 17 0 18Q-17 16-16 9" fill="url(#evGold)"/>
    <path d="M-6 7Q-1 3 4 6" fill="none" stroke="#fff4a6" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M-74 28Q-39 14 0 44Q39 14 74 28L66 82H-66Z" fill="#b8b6fd"/>
    <path d="M-69 22Q-24 18 0 43Q24 18 69 22L66 62H-66Z" fill="white"/>
    <path d="M-71 30Q-25 26 0 46Q25 26 71 30" stroke="#d4d9fb" stroke-width="4" fill="none"/>
    <path d="M-77 31Q-29 31 0 48Q29 31 77 31L71 85Q28 82 0 98Q-32 82-71 85Z" fill="#302899"/>
    <path d="M-76 30Q-31 30 0 47V93Q-31 78-71 80Z" fill="url(#evBook)"/>
    <path d="M76 30Q31 30 0 47V93Q31 78 71 80Z" fill="#6652eb"/>
    <path d="M29 35L40 33V60L34 55L29 61Z" fill="#ffcc46"/>
    <use href="#evSpark" transform="translate(-32 57) scale(.85)" fill="#fff3a3"/>
    ${[-1,1].map(side=>`<g transform="scale(${side} 1)"><path d="M69 43C82 29 96 49 76 69Q66 78 56 70Q45 63 69 43" fill="url(#evBlue)"/><path d="M69 48L75 43" stroke="#7bbcff" stroke-width="4" stroke-linecap="round"/></g>`).join('')}`;
  const svg = (box,art)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" aria-hidden="true">${art}</svg>`;
  const logo = svg('0 0 200 200',defs+`<rect width="200" height="200" rx="48" fill="url(#evSky)"/><g transform="translate(100 100) scale(1.02)">${bird}</g><use href="#evSpark" transform="translate(30 40) scale(1.1)" fill="white"/><use href="#evSpark" transform="translate(173 36)" fill="white"/>`);
  const landscape = svg('0 0 400 250',defs+`
    <path d="M8 227q1-24 35-23 14-32 50-17 2-42 44-25 48-33 73 32 33-26 65-10 27-53 75-24 17-45 62-40v140H8z" fill="#fff" opacity=".65"/>
    <path d="M0 250q30-34 77-25 21-28 65-5 10-35 90-7 24-32 62-18 26-39 78-12 15-18 38-16v90Z" fill="white" opacity=".9"/>
    <path d="M1 140C105 131 94 58 49 75S23 188 160 86S297 113 391 48" stroke="white" stroke-width="2.5" stroke-dasharray="5 8" fill="none" stroke-linecap="round"/>
    <g transform="translate(81 50) rotate(-24)"><circle r="20" fill="#a995ff"/><path d="M-20 1Q0 3 19-5Q15-21-5-19Q-19-14-20 1" fill="#c2baff"/><path d="M-18-6C-72 16 72 16 18-6" fill="none" stroke="white" stroke-width="4"/></g>
    <g transform="translate(344 69) rotate(21)"><path d="M0-21L7-8L22-6L12 5L14 20L0 13L-14 20L-12 5L-22-6L-7-8Z" stroke="#ffb025" stroke-linejoin="round" stroke-width="7" fill="#ffb025"/><path d="M0-21L7-8L22-6L10 3L13 16L0 10L-14 16L-12 3L-22-6L-7-8Z" fill="#ffda54" stroke="#ffda54" stroke-linejoin="round" stroke-width="5"/><circle cx="-8" cy="-4" r="3" fill="white"/></g>
    <g fill="#ffb52a"><use href="#evSpark" x="115" y="132"/><use href="#evSpark" x="301" y="31"/><use href="#evSpark" x="334" y="157"/></g>
    <g fill="#fff"><use href="#evSpark" x="155" y="56"/><use href="#evSpark" x="29" y="174"/><use href="#evSpark" x="380" y="114"/></g>
    <ellipse cx="222" cy="220" rx="103" ry="15" fill="#abb8ff" opacity=".38"/>
    <g transform="translate(215 118) rotate(-7) scale(1.045)">${bird}</g>`);
  const pictures = {
    english:'<g transform="rotate(-9 36 36)"><rect x="10" y="11" width="44" height="47" rx="9" fill="#3862e1"/><rect x="13" y="9" width="47" height="44" rx="10" fill="#5594ff"/><path d="M22 51v13l16-13" fill="#3862e1"/><path d="m26 43 10-24 10 24m-16-8h12" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g><circle cx="54" cy="51" r="12" fill="#ffbb32"/><path d="m49 51 4 4 7-8" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none"/>',
    math:'<g transform="rotate(10 36 36)"><rect x="14" y="9" width="45" height="58" rx="10" fill="#6544ce"/><rect x="14" y="5" width="45" height="57" rx="10" fill="#9171fa"/><rect x="20" y="12" width="33" height="14" rx="4" fill="#f4f6ff"/><path d="M40 21h8" stroke="#9273ed" stroke-width="3" stroke-linecap="round"/><path d="M24 36h8m-4-4v8m11-4h8M24 47l7 7m0-7-7 7" stroke="white" stroke-width="3.5" stroke-linecap="round"/><rect x="37" y="44" width="16" height="13" rx="4" fill="#ffca44"/><path d="M42 49h6m-6 3h6" stroke="#945726" stroke-width="2"/></g>',
    physics:'<g fill="none" stroke="#4184fc" stroke-width="4"><ellipse cx="36" cy="36" rx="31" ry="12" transform="rotate(32 36 36)"/><ellipse cx="36" cy="36" rx="31" ry="12" transform="rotate(-32 36 36)"/><ellipse cx="36" cy="36" rx="31" ry="12" transform="rotate(90 36 36)" stroke="#4cbfe1"/></g><circle cx="36" cy="36" r="9" fill="#ffad32"/><circle cx="34" cy="33" r="3" fill="#ffe483"/><circle cx="15" cy="17" r="5.5" fill="#7660ed"/>',
    chemistry:'<path d="M25 12h22v17l16 24q6 12-8 12H17Q3 65 9 53l16-24Z" fill="#ffceb8"/><path d="M30 15h12v16l16 24q3 5-4 5H18q-7 0-4-5l16-24z" fill="#fffaf4"/><path d="M23 41q8-6 15-1t11 0l11 17q2 5-5 5H17q-7 0-5-5z" fill="#ff7658"/><rect x="21" y="7" width="30" height="9" rx="4.5" fill="#ff945d"/><circle cx="26" cy="50" r="5" fill="#ffdeaa"/><circle cx="42" cy="55" r="3" fill="#ffc181"/><circle cx="54" cy="25" r="4" fill="#ffb331"/><circle cx="60" cy="14" r="3" fill="#ff7d58"/>',
    biology:'<path d="M31 59Q-2 58 6 20Q42 24 31 59" fill="#86d968"/><path d="M31 53Q15 15 60 6Q77 50 31 53" fill="#24bf9d"/><path d="M31 53Q47 25 60 6Q77 49 31 53" fill="#13a48f"/><path d="M32 65Q30 43 52 21M32 59L16 34" fill="none" stroke="#158b78" stroke-width="4.5" stroke-linecap="round"/><path d="M49 57h14m-7-7v14" stroke="#ffb426" stroke-width="4" stroke-linecap="round"/>'
  };
  globalThis.EachVeyaVisuals = { icon, landscape, logo, subject: id => svg('0 0 72 72',pictures[id]) };
})();
