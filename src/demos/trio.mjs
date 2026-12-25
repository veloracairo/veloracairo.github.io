// The shared page for the garage, flower and salon demos: a 3D object with two sides beside the form and the owner's screen.
export const days=l=>`<fieldset><legend>${l}</legend><div id="days" class="days"></div></fieldset>`;
export const frame=(t,img,form)=>`<main id="main" class="tri"><div class="stage" id="stage"><div class="dark" id="dark"></div><img src="${t.root}img/${img}.webp" width="700" height="700" alt=""><canvas id="cv" role="img" aria-label="${t.pic}"></canvas><div class="obj" id="obj"></div></div>
<div class="panel"><div class="ctop"><b>${t.name}</b><div class="views" role="group" aria-label="${t.tabsL}"><button type="button" id="tp" aria-pressed="true">${t.tabs[0]}</button><button type="button" id="td" aria-pressed="false">${t.tabs[1]}</button></div></div>
<form id="cust" novalidate><h1>${t.h}</h1><p class="lede">${t.p}</p><div id="live" class="prog" role="status" hidden></div>${form}
<div class="sum"><div id="sum"></div><button type="submit">${t.btn}</button></div><p id="say" role="status"></p><button type="button" id="see" class="plain" hidden></button></form>
<section id="own" hidden aria-label="${t.tabs[1]}"><h2>${t.oh}</h2><div id="board"></div></section>${t.by||''}</div></main>`;
