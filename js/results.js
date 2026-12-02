window.CSI_RESULTS = {
  score(answers) {
    return window.CSI_DIMENSIONS.map(dim => {
      const vals = window.CSI_QUESTIONS.map((q,i) => q.dimension === dim.id ? answers[i] : null).filter(v => Number.isInteger(v));
      return {...dim, score: vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : 0};
    });
  },
  rank(scores) {
    return [...scores].sort((a,b) => b.score-a.score || window.CSI_DIMENSIONS.findIndex(d=>d.id===a.id)-window.CSI_DIMENSIONS.findIndex(d=>d.id===b.id));
  },
  highlights(scores) {
    const sorted=this.rank(scores);
    return sorted.filter((item,i)=>i<3||item.score===sorted[2]?.score);
  },
  renderRadar(scores) {
    const box=360,cx=180,cy=176,r=113,n=scores.length;
    const point=(i,value)=>{const a=(-Math.PI/2)+(Math.PI*2*i/n);const rr=r*(value/5);return `${cx+rr*Math.cos(a)},${cy+rr*Math.sin(a)}`};
    const grid=[1,2,3,4,5].map(v=>`<polygon points="${scores.map((_,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;const rr=r*v/5;return `${cx+rr*Math.cos(a)},${cy+rr*Math.sin(a)}`}).join(' ')}" fill="none" stroke="#304050" stroke-width="1"/>`).join('');
    const axes=scores.map((s,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;return `<line x1="${cx}" y1="${cy}" x2="${cx+r*Math.cos(a)}" y2="${cy+r*Math.sin(a)}" stroke="#304050"/><text x="${cx+(r+30)*Math.cos(a)}" y="${cy+(r+30)*Math.sin(a)}" fill="#b9c4ce" font-size="10" text-anchor="middle" dominant-baseline="middle">${s.name}</text>`}).join('');
    const points=scores.map((s,i)=>point(i,s.score)).join(' ');
    const dots=scores.map((s,i)=>{const [x,y]=point(i,s.score).split(',');return `<circle cx="${x}" cy="${y}" r="4" fill="#ff874a" stroke="#111923" stroke-width="2"/>`}).join('');
    return `<svg viewBox="0 0 ${box} ${box}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${grid}${axes}<polygon points="${points}" fill="#f2652226" stroke="#ff874a" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
  },
  personalized(score) {
    const level=score.score>=4?'Sua tend\u00eancia apareceu com for\u00e7a neste exerc\u00edcio.':score.score>=3?'Essa tend\u00eancia est\u00e1 presente, junto com outros crit\u00e9rios.':'Ela n\u00e3o ficou entre suas tend\u00eancias mais marcantes nesta experi\u00eancia.';
    return `${level} ${score.about} ${score.advice}`;
  }
};
