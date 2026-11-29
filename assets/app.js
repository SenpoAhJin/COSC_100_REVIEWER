const $ = s => document.querySelector(s);
const key = 'cosc100-study-v1';
let stats = {};
try { stats = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { stats = {}; }
let round = [], position = 0, score = 0, answered = false;
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const getStat = id => stats[id] || {attempts:0, correct:0, streak:0};
function save(){ try { localStorage.setItem(key, JSON.stringify(stats)); } catch (_) { $('#quiz-area').insertAdjacentHTML('beforeend','<p>Progress could not be saved by this browser. Practice still works for this session.</p>'); } }
function progress(){ $('#progress').innerHTML = topics.map(t => {const s=getStat(t.id); return `<article class="progress-card"><h3>${escapeHTML(t.title)}</h3><div class="bar"><i style="width:${Math.min(s.streak,3)/3*100}%"></i></div><p>${s.attempts ? `${s.correct}/${s.attempts} correct · ${s.streak} in a row${s.streak>=3?' · practice target reached':''}`:'Not practiced yet'}</p></article>`;}).join(''); }
function show(view){ document.querySelectorAll('.view').forEach(x=>x.hidden=x.id!==view); document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.view===view)); if(view==='home') progress(); window.scrollTo(0,0); }
document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
$('#lessons').innerHTML=topics.map((t,i)=>`<details class="lesson"><summary><span class="question-meta">${String(i+1).padStart(2,'0')} / </span>${escapeHTML(t.title)}</summary>${t.lesson}<button data-practice="${t.id}">Practice this topic →</button></details>`).join('');
$('#topic').insertAdjacentHTML('beforeend',topics.map(t=>`<option value="${t.id}">${escapeHTML(t.title)}</option>`).join(''));
document.querySelectorAll('[data-practice]').forEach(b=>b.addEventListener('click',()=>{ $('#topic').value=b.dataset.practice; $('#mode').value='all'; show('quiz'); start(); }));
function shuffle(a){return a.map(x=>({x,r:Math.random()})).sort((a,b)=>a.r-b.r).map(o=>o.x);}
function start(){let pool=questions.map((q,i)=>({q,i})).filter(o=>$('#topic').value==='all'||o.q[0]===$('#topic').value); const mode=$('#mode').value; if(mode==='diagnostic' && $('#topic').value==='all'){round=shuffle(topics.map(t=>shuffle(pool.filter(o=>o.q[0]===t.id))[0]));}else if(mode==='weak' && $('#topic').value==='all'){const ordered=shuffle(topics).sort((a,b)=>{const x=getStat(a.id),y=getStat(b.id); return (x.streak-y.streak)||((x.attempts?x.correct/x.attempts:0)-(y.attempts?y.correct/y.attempts:0));}); const focus=ordered.slice(0,3).map(t=>t.id); round=shuffle(pool.filter(o=>focus.includes(o.q[0]))).slice(0,10);}else round=shuffle(pool).slice(0,10); position=0;score=0;renderQuestion();}
function renderQuestion(){answered=false;if(position>=round.length){$('#quiz-area').innerHTML=`<div class="question"><p class="question-meta">ROUND COMPLETE</p><h3>${score} / ${round.length} correct</h3><p>Review the topic map, explain your mistakes in your own words, then try another round without notes. Repeated questions can be recognized from memory, so also solve new examples on paper.</p><button class="primary" id="again">Practice again</button> <button id="dashboard">View progress</button></div>`;$('#again').onclick=start;$('#dashboard').onclick=()=>show('home');return;} const q=round[position].q; const t=topics.find(t=>t.id===q[0]); $('#quiz-area').innerHTML=`<div class="question"><p class="question-meta">QUESTION ${position+1} / ${round.length} · ${escapeHTML(t.title.toUpperCase())}</p><h3>${escapeHTML(q[1])}</h3><div class="options">${q[2].map((v,i)=>`<button data-answer="${i}">${escapeHTML(v)}</button>`).join('')}</div><div id="feedback"></div></div>`;document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));}
function answer(choice){if(answered)return;answered=true;const q=round[position].q,correct=choice===q[3],s=getStat(q[0]); s.attempts++;if(correct){s.correct++;s.streak++;score++;}else s.streak=0;stats[q[0]]=s;save();document.querySelectorAll('[data-answer]').forEach(b=>b.disabled=true);$('#feedback').innerHTML=`<div class="feedback ${correct?'':'wrong'}"><strong>${correct?'Correct':'Not quite'}</strong><p>Answer: ${escapeHTML(q[2][q[3]])}</p><p>${escapeHTML(q[4])}</p><p>Topic streak: ${s.streak}. ${correct?'Explain why the other choices are wrong.':'Revisit the lesson and explain the answer before continuing.'}</p></div><button class="primary" id="next">${position===round.length-1?'See results':'Next question'} →</button>`;$('#next').onclick=()=>{position++;renderQuestion();};}
$('#start').onclick=start;$('#startDiagnostic').onclick=()=>{$('#mode').value='diagnostic';$('#topic').value='all';show('quiz');start();};$('#startWeak').onclick=()=>{$('#mode').value='weak';$('#topic').value='all';show('quiz');start();};$('#reset').onclick=()=>{if(confirm('Erase all progress on this browser?')){stats={};try{localStorage.removeItem(key);}catch(_){}progress();}};
show('home');

const offlineStatus = document.querySelector('#offline-status');
const retryOffline = document.querySelector('#retry-offline');
async function prepareOffline() {
  retryOffline.hidden = true;
  offlineStatus.textContent = 'Downloading offline files, including both PDFs. Please stay connected?';
  try {
    const registration = await navigator.serviceWorker.register('./service-worker.js');
    await registration.update();
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Offline setup timed out')), 45000));
    const installing = registration.installing || registration.waiting;
    if (installing && installing.state !== 'activated') {
      await Promise.race([new Promise((resolve, reject) => {
        const check = () => { if (installing.state === 'activated') resolve(); else if (installing.state === 'redundant') reject(new Error('Offline installation failed')); };
        installing.addEventListener('statechange', check); check();
      }), timeout]);
    }
    await Promise.race([navigator.serviceWorker.ready, timeout]);
    const cache = await caches.open('cosc100-offline-v2');
    const required = ['./', './index.html', './assets/style.css', './assets/data.js', './assets/app.js', './manifest.webmanifest', './icon.svg', './COSC-100-MODULE-FINAL-.docx.pdf', './COSC%20100%20MODULE%202025-2026.pdf'];
    const matches = await Promise.all(required.map(file => cache.match(file)));
    if (!matches.every(Boolean)) throw new Error('Offline files are incomplete');
    if (!navigator.serviceWorker.controller) {
      await Promise.race([new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, {once:true})), timeout]);
    }
    offlineStatus.textContent = 'Ready for offline use on this browser. Bookmark this page or add it to your home screen.';
  } catch (_) {
    offlineStatus.textContent = 'Offline setup did not finish. Check your connection, then tap Retry offline setup. Keep this page open until it says Ready.';
    retryOffline.hidden = false;
  }
}
retryOffline.addEventListener('click', prepareOffline);
if (location.protocol === 'file:') {
  offlineStatus.textContent = 'Local copy: keep all downloaded files together for offline use.';
} else if ('serviceWorker' in navigator && 'caches' in window) {
  prepareOffline();
} else {
  offlineStatus.textContent = 'This browser does not support offline setup. Try a current mobile browser.';
}
