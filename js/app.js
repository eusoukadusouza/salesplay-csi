(() => {
  'use strict';
  const KEY='salesplay-csi-session-v1';
  const labels=['Discordo totalmente','Discordo parcialmente','Nem concordo nem discordo','Concordo parcialmente','Concordo totalmente'];
  const steps=[
    ['Autoridade','Estabele\u00e7a confian\u00e7a e adapte sua comunica\u00e7\u00e3o.'],
    ['Diagn\u00f3stico','Investigue necessidades e crit\u00e9rios de decis\u00e3o.'],
    ['Transforma\u00e7\u00e3o','Conecte caracter\u00edsticas t\u00e9cnicas a benef\u00edcios relevantes.'],
    ['Encantamento','Demonstre o produto de maneira significativa.'],
    ['Neg\u00f3cio','Compare alternativas segundo as prioridades do cliente.'],
    ['Compromisso','Confirme se a solu\u00e7\u00e3o atende ao que foi identificado.']
  ];
  const $=id=>document.getElementById(id);
  let state={index:0,answers:Array(16).fill(null)};
  const screens=[$('inicio'),$('questionnaire'),$('results')];
  function save(){try{sessionStorage.setItem(KEY,JSON.stringify(state))}catch(_){}}
  function load(){try{const raw=sessionStorage.getItem(KEY);if(raw){const p=JSON.parse(raw);if(Array.isArray(p.answers)&&p.answers.length===16){state={index:Math.max(0,Math.min(15,Number(p.index)||0)),answers:p.answers.map(v=>Number.isInteger(v)&&v>=1&&v<=5?v:null)}}}}catch(_){}}
  function show(screen){screens.forEach(s=>s.hidden=s!==screen);window.scrollTo({top:0,behavior:'smooth'});}
  function renderQuestion(){
    const q=window.CSI_QUESTIONS[state.index];
    $('question-counter').textContent=`${String(state.index+1).padStart(2,'0')} / 16`;
    $('progress-fill').style.width=`${(state.index/16)*100}%`;
    document.querySelector('.progress-track').setAttribute('aria-valuenow',String(state.index));
    $('question-title').textContent=q.text;
    $('answer-options').innerHTML=labels.map((label,i)=>`<label class="scale-option ${state.answers[state.index]===i+1?'selected':''}"><input type="radio" name="answer" value="${i+1}" ${state.answers[state.index]===i+1?'checked':''}><span class="scale-dot" aria-hidden="true"></span><span class="scale-number">${i+1}</span><span class="scale-label">${label}</span></label>`).join('');
    $('back-button').disabled=state.index===0;$('back-button').style.opacity=state.index===0?'.45':'1';
    $('next-button').disabled=!state.answers[state.index];
    $('next-button').innerHTML=state.index===15?'VER RESULTADO <span aria-hidden="true">\u2192</span>':'CONTINUAR <span aria-hidden="true">\u2192</span>';
    $('answer-options').querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{state.answers[state.index]=Number(input.value);save();renderQuestion()}));
  }
  function renderResults(){
    const scores=window.CSI_RESULTS.score(state.answers);const sorted=window.CSI_RESULTS.rank(scores);const top=window.CSI_RESULTS.highlights(scores);
    $('radar-chart').innerHTML=window.CSI_RESULTS.renderRadar(scores);
    $('radar-chart').setAttribute('aria-label',`Gr\u00e1fico radar. ${scores.map(s=>`${s.name}: ${s.score.toFixed(1)} de 5`).join('; ')}.`);
    $('score-list').innerHTML=sorted.map((s,i)=>`<div class="score-row ${i<3?'top':''}"><span class="score-name">${s.name}</span><span class="score-bar"><i style="width:${s.score/5*100}%"></i></span><span class="score-value">${s.score.toFixed(1)}</span></div>`).join('');
    $('top-insights').innerHTML=top.map((s,i)=>`<article class="insight-card"><div class="insight-rank"><span>TEND\u00caNCIA ${String(i+1).padStart(2,'0')}</span><b>${s.score.toFixed(1)} / 5</b></div><h4>${s.style}</h4><p>${window.CSI_RESULTS.personalized(s)}</p></article>`).join('');
    $('map-steps').innerHTML=steps.map((s,i)=>`<div class="map-step"><em>0${i+1}</em><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
    show($('results'));
  }
  $('start-button').addEventListener('click',()=>{load();if(state.answers.every(v=>v===null))state.index=0;show($('questionnaire'));renderQuestion();$('question-title').focus({preventScroll:true})});
  $('back-button').addEventListener('click',()=>{if(state.index>0){state.index--;save();renderQuestion()}});
  $('next-button').addEventListener('click',()=>{if(!state.answers[state.index])return;if(state.index<15){state.index++;save();renderQuestion();$('question-title').focus({preventScroll:true})}else if(state.answers.every(Boolean)){save();renderResults()}});
  function reset(){state={index:0,answers:Array(16).fill(null)};try{sessionStorage.removeItem(KEY)}catch(_){}show($('inicio'))}
  $('restart-button').addEventListener('click',()=>{state.index=0;save();show($('questionnaire'));renderQuestion()});
  $('clear-button').addEventListener('click',reset);
  $('print-button').addEventListener('click',()=>window.print());
  $('share-button').addEventListener('click',()=>{const url=location.href;const text='Fiz a SalesPlay CSI Experience e descobri alguns crit\u00e9rios que influenciam minhas decis\u00f5es de compra. Fa\u00e7a tamb\u00e9m:';const wa=`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;window.open(wa,'_blank','noopener,noreferrer')});
  document.addEventListener('keydown',e=>{if($('questionnaire').hidden)return;if(['1','2','3','4','5'].includes(e.key)){const input=$(`answer-options`).querySelector(`input[value="${e.key}"]`);if(input){input.checked=true;input.dispatchEvent(new Event('change',{bubbles:true}))}}if(e.key==='ArrowLeft'&&state.index>0){state.index--;save();renderQuestion()}});
  load();
})();


