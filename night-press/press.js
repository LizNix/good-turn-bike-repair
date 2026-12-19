import {chapters, readers, voices, moments, promises, callbacks} from './manuscript.js';
import {type, inks, roles, contrast, limits, valid, press} from './identity.js';

const $ = selector => document.querySelector(selector);
const main = $('#main');
const cover = main.innerHTML;
const date = new Date();
date.setFullYear(date.getFullYear()+1);
const edition = date.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
const fields = [['name','service'], ['audience','reader'], ['voice'], ['moment'], ['stock','ink'], ['promise']];
const audience = {first:'first-time customers',busy:'busy people',expert:'people who care about the details',neighbor:'neighbors'};
let answers = {};
let step = -1;
let revising = false;
let previous;

function escape(value) {
  return String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function focusPage() {
  window.scrollTo(0,0);
  const title = main.querySelector('h1');
  title.tabIndex = -1;
  title.focus({preventScroll:true});
}
function input(key, label, hint) {
  return `<label class="entry">${label}<input name="${key}" autocomplete="off" maxlength="${limits[key]}" required
    value="${escape(answers[key])}" placeholder="${hint}"></label>`;
}
function choices(field, list, label, render) {
  return `<fieldset class="${field}"><legend>${label}</legend><div class="options">${Object.entries(list).map(([key,item])=>
    `<label class="option"><input type="radio" name="${field}" value="${key}" required ${answers[field]===key?'checked':''}>
    <span class="pick">${render(item,key)}</span></label>`).join('')}</div></fieldset>`;
}
function variables(stock, ink) {
  const names=['paper','text','action','support','pop'];
  const paint=inks[ink].colors.map((color,i)=>'--'+names[i]+':'+color).join(';');
  return paint+';--title:"'+type[stock].heading+'";--copy:"'+type[stock].body+'"';
}
function prompts() {
  const pair = item=>`<strong>${item.title}</strong>${item.note}`;
  switch(step){
    case 0: return input('name','Business name','A working name is fine')+
      input('service','What service do you offer?','e.g. Mobile bicycle repair')+
      '<button type="button" class="link sample" data-act="sample">Borrow Good Turn, a bicycle workshop</button>';
    case 1: return input('audience','Who do you serve?', 'e.g. Bike commuters')+
      choices('reader',readers,'Choose a reader',pair);
    case 2: return `<p class="caller">${readers[answers.reader].call}</p>` +
      choices('voice', voices, 'What do you say?', v=>v.lines[Object.keys(readers).indexOf(answers.reader)]);
    case 3: return choices('moment',moments,'Choose a moment',pair);
    case 4: return choices('stock',type,'Choose your lettering',(t,key)=>
      `<span class="spec ${key}" style='${variables(key,key)}'><b>${escape(answers.name)}</b>
        <span>${escape(answers.service)}</span></span><strong>${t.title} · ${t.heading}${key==='script'?' Italic':''}</strong>`)+
      choices('ink', inks, 'Choose your ink independently', ink=>
        `<span class="swatch">${ink.colors.map(c=>'<span style="background:'+c+'"></span>').join('')}</span>${ink.name}`);
    case 5: return choices('promise',promises,'Which line goes to print?', p=>p.line);
  }
}
function paper() {
  const a=answers;
  const selected = a.stock && a.ink;
  const printed = step===6;
  const story=printed ? `<div class="article"><b>A call worth taking</b>
    <p>It began with a question. “${readers[a.reader].question}” The answer came from ${escape(a.name)}.</p>
    <p>${moments[a.moment].note} A year later, a reader wrote us this line.</p></div>` : '';
  return `<div class="paper" aria-hidden="${!printed}">
    <div class="mast">The Night Press</div>
    <div class="date"><span>Vol. I</span><span>${edition}</span><span>1¢</span></div>
    <div class="headline ${selected?a.stock:''}" ${selected?'style=\''+variables(a.stock,a.ink)+'\'':''}>
      <b>${escape(a.name||'Your name here')}</b><span>${escape(a.service||'An opening on the front page')}</span>
    </div>
    ${a.reader?`<p class="byline">For ${escape(a.audience||audience[a.reader])}</p>`:''}
    <div class="columns"><div class="engraving">${a.moment?art(a.moment):'<img alt="" src="shop.svg">'}</div>
      <div>${a.voice?`<p>${voices[a.voice].copy}</p>`:''}${printed?'':'<div class="lines"></div>'}</div></div>${story}
    ${a.promise?`<div class="quotation">${promises[a.promise].line}</div>`:'<div class="lines double"></div>'}
    <div class="imprint">✦ &nbsp; ${printed?'The street edition':a.promise?'Ready for the press':'Unfinished proof'} &nbsp; ✦</div>
  </div>`;
}
function refreshPaper() {
  $('#sheet').innerHTML=paper();
}
function update(event) {
  const {name,value}=event.target;
  if(!fields[step].includes(name))return;
  answers[name]=value;
  if(name==='stock'&&!answers.ink){
    answers.ink=value;
    $('#slip').elements.ink.value=value;
  }
  event.target.setCustomValidity('');
  refreshPaper();
}
function scene(n) {
  step=n;
  const [title,description,question]=chapters[step];
  $('[data-act=restart]').hidden=false;
  main.innerHTML=`<div class="spread">
    <section class="encounter">
      <div class="progress"><span>Encounter 0${n+1} / 06</span>
       <div aria-hidden="true">${chapters.map((_,i)=>`<i class="${i<n?'done':i===n?'now':''}"></i>`).join('')}</div>
      </div>
      <h1>${title}</h1>
      <p class="narration">${n===3?callbacks[answers.voice]+' ':''}${description}</p>
      ${question?`<p class="nell"><span>Nell</span>${question}</p>`:''}
      <form id="slip" autocomplete="off">
        ${prompts()}
        <div class="controls"><button type="button" class="link" data-act="back">${revising?'Cancel':'← Back'}</button>
        <button class="primary">${revising?'Reprint proof':n===5?'Pull the proof':'Continue'} <span aria-hidden="true">→</span></button></div>
      </form>
    </section>
    <aside class="desk"><div id="sheet">${paper()}</div>
      <p class="aside-note">Tomorrow’s front page</p>
    </aside>
    </div>`;
  const form=$('#slip');
  form.addEventListener('input',update);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    for(const key of fields[step]) {
      const value=(data.get(key)||'').trim();
      if (!valid(key,value)) {
        const el=form.querySelector('[name="'+key+'"]');
        el.setCustomValidity('Please enter a value or select an option.');
        el.reportValidity();return;
      }
      answers[key]=value;
    }
    if(revising||step===5) reveal();
    else scene(step+1);
  });
  focusPage();
}

// Four decorative prints use the selected inks, with no assumptions about industry.
function art(id) {
  const artwork={
    recognition:`<rect width="420" height="320" fill="var(--pop)"/><circle cx="234" cy="123" r="78" fill="var(--paper)"/>
      <path d="M0 84Q87 105 159 175T420 192V320H0Z" fill="var(--support)"/>
      <path d="M0 233Q100 173 179 192T420 115V320H0Z" fill="var(--action)"/>
      <path d="M0 187Q105 178 219 246T420 183V320H0Z" fill="var(--text)"/>
      <path d="M158 320Q345 255 197 242T240 178Q135 211 221 226T284 320Z" fill="var(--paper)"/>
      <path d="M85 86q20-4 27 11q3-15 20-17m-9-28q10-2 19 7q2-9 15-13" fill="none" stroke="var(--text)" stroke-width="4"/>`,
    energy:`<rect width="420" height="320" fill="var(--action)"/><circle cx="320" cy="75" r="110" fill="var(--pop)"/>
      ${Array.from({length:12},(_,i)=>`<path d="M-60 ${216+i*30} L470 ${-120+i*30}" stroke="var(--paper)" stroke-width="${4+i*1.6}"/>`).join('')}
      <path d="M208 294L208 176L370 76L370 196L310 163Z" fill="var(--text)"/>`,
    relief:`<rect width="420" height="320" fill="var(--paper)"/>
      <circle cx="211" cy="142" r="122" fill="var(--pop)"/>
      <path d="M-5 87C168 299 252 49 430 169V330H-5" fill="var(--support)"/>
      <path d="M-5 234Q129 94 253 221T430 199V330H-5" fill="var(--action)"/>
      ${Array.from({length:7},(_,i)=>`<path d="M-5 ${199+i*16}Q80 ${282+i*16} 201 ${213+i*16}T450 ${168+i*16}" stroke-width="3" stroke="var(--paper)" fill="none"/>`).join('')}`,
    craft:`<rect width="420" height="320" fill="var(--text)"/>
      ${Array.from({length:26},(_,i)=>`<rect x="82" y="32" width="256" height="256" fill="none" stroke="${i%3?'var(--paper)':'var(--pop)'}" stroke-width="2" transform="rotate(${i*3.5} 210 160) scale(${1-i*.03}) translate(${210/(1-i*.03)-210} ${160/(1-i*.03)-160})"/>`).join('')}
      <circle cx="210" cy="160" r="23" fill="var(--pop)"/>`
  };
  return `<svg viewBox="0 0 420 320" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${artwork[id]}</svg>`;
}
function reveal(){
  const id=press.generate(answers);
  step=6;
  revising=false;
  const [bg,text,button]=id.colors;
  const labels=[id.name,readers[answers.reader].title,voices[answers.voice].label,moments[id.art].title,type[id.layout].title+' · '+id.palette,id.cta];
  main.innerHTML=`<section class="result">
    <div class="final-head">
      <div><p class="kicker">Clack. Thump. Squeak.</p>
      <h1>Your first edition</h1></div>
      <div class="controls"><a class="link" href="#changes">Revise a choice</a><button class="primary" data-act="print">Print / Save PDF</button></div>
    </div>
    <div class="proof ${id.layout} ${id.art}" style='${variables(id.layout,answers.ink)}'>
      <div class="mock" aria-label="Sample homepage">
        <div class="mock-head"><b>${escape(id.name)}</b><span>${id.link}</span></div>
        <div class="composition"><div>
          <div class="audience">For ${escape(id.audience)}</div>
          <h2>${escape(id.title)}</h2>
          <p>${id.copy}</p>
          <strong>${id.cta} &nbsp; →</strong>
        </div><div class="poster">${art(id.art)}</div></div>
      </div>
      <div class="recipe">
        <div><h3>${id.palette} palette</h3>
          <div class="colors">${id.colors.map((color,i)=>`<button type="button" data-copy="${color}" aria-label="Copy ${roles[i]} ${color}"><span style="background:${color}"></span>${roles[i]}<small>${color}</small></button>`).join('')}</div>
          <p class="contrast">Text on paper ${contrast(text,bg).toFixed(2)}∶1 · Paper on action ${contrast(button,bg).toFixed(2)}∶1</p>
        </div>
        <div><h3>Typography</h3><b class="heading-type">${id.heading}${id.layout==='script'?' Italic':''}</b><p class="body-type">${id.body} · Body</p></div>
      </div>
    </div>
    <p class="helper" role="status">Homepage preview · Select a color to copy its hex code.</p>
    <div class="after">
      <section><h2>From Nell’s desk</h2><p class="quote">“${escape(id.name)}. Looks good in ink, doesn’t it?”</p>
        ${id.notes.map(note=>'<p>'+escape(note)+'</p>').join('')}
      </section>
      <section id="changes"><h2>Pull another proof</h2><p>Change one decision. Keep the rest.</p>
      ${chapters.map(([name],i)=>`<button data-edit="${i}"><b>${name}</b><span>${escape(labels[i])}</span><span aria-hidden="true">→</span></button>`).join('')}</section>
    </div>
    <details class="edition"><summary>Read tomorrow’s front page</summary>${paper()}</details>
    </section>`;
  focusPage();
}
function home(){
  step=-1;
  main.innerHTML=cover;
  $('#enter').disabled=false;
  $('[data-act=restart]').hidden=true;
  focusPage();
}
document.addEventListener('click',async event=>{
  const b=event.target.closest('button');
  if(!b)return;
  if(b.dataset.edit!==undefined) {
    previous={...answers};
    revising=true;
    scene(Number(b.dataset.edit));return;
  }
  if(b.dataset.copy){
    const status=$('.helper');
    try {await navigator.clipboard.writeText(b.dataset.copy);status.textContent='Copied '+b.dataset.copy;}
    catch {status.textContent='Copy this code: '+b.dataset.copy;}
    return;
  }
  switch(b.dataset.act){
    case 'help': $('#info').showModal();break;
    case 'restart': $('#confirm').returnValue=''; $('#confirm').showModal();break;
    case 'enter': scene(0);break;
    case 'sample':
      answers.name='Good Turn'; answers.service='Mobile bicycle repair';
      if(!answers.audience)answers.audience='Bike commuters';
      $('#slip').elements.name.value=answers.name;
      $('#slip').elements.service.value=answers.service;
      $('#slip').querySelectorAll('input').forEach(el=>el.setCustomValidity(''));
      refreshPaper();break;
    case 'back':
      if(revising){ answers=previous;reveal(); }
      else if(step===0)home();
      else scene(step-1);
      break;
    case 'print':window.print();break;
  }
});
$('#confirm').addEventListener('close',()=>{
  if($('#confirm').returnValue==='reset'){answers={};previous=undefined;revising=false;home();}
});
$('#enter').disabled=false;
