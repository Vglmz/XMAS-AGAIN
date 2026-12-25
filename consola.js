function drawing(name){
 const alt={pan:'Pancito con flores',cine:'Una tarde de cine',bobby:'En la mesa de Bobby’s',pinguino:'Pingüino en la nieve'}
 return '<img class="drawing" alt="'+alt[name]+'" src="dibujos/'+name+'.png">'
}
function consola(){
 const keys=['X','Y','A','B']
 const controls=keys.map(k=>'<button data-pad="'+k+'" type="button">'+k+'</button>').join('')
 show('Una partida con Kirby','<div class="switch"><div class="leftPad"><i></i><div class="cross"></div></div><div class="glass"><div class="screen"><small id="round">NAVIDAD / 2P</small><div class="sky">'+artTag(2)+'<strong id="cue"></strong></div><div class="speech"><b>Kirby</b><div id="line" aria-live="polite"></div></div></div></div><div class="rightPad"><div class="pads">'+controls+'</div><i></i></div></div><p>Repite la secuencia con las teclas X, Y, A y B o pulsa los botones de la consola.</p><div id="next"></div>')
 const pads=Array.from(P.querySelectorAll('[data-pad]'))
 let seq=[],step=0,ready=false,timers=[]
 const later=(fn,t)=>timers.push(setTimeout(fn,t))
 function say(s){$('line').textContent=s}
 function action(label,fn){$('next').innerHTML='<button class="red">'+label+'</button>';$('next').firstChild.onclick=fn}
 function flash(k){
  let pad=pads[keys.indexOf(k)]
  pad.classList.add('lit');$('cue').textContent=k
  later(()=>{pad.classList.remove('lit');if($('cue').textContent===k)$('cue').textContent=''},390)
 }
 function play(){
  ready=false;step=0;$('next').innerHTML=''
  $('round').textContent='RONDA '+(seq.length-1)+' / 3'
  say('Poyo! Mira los botones, ahora voy yo.')
  seq.forEach((k,i)=>later(()=>flash(k),550+i*750))
  later(()=>{ready=true;say('Te toca, cevichito. Repite los '+seq.length+' botones en orden.');action('Ver otra vez',play)},550+seq.length*750)
 }
 function advance(){
  while(seq.length<2)seq.push(keys[Math.floor(Math.random()*4)])
  if(step)seq.push(keys[Math.floor(Math.random()*4)])
  play()
 }
 function press(k){
  if(!ready)return
  flash(k)
  if(seq[step]!==k){ready=false;say('Ay pipipipi, nos enredamos. ¿Otra vez la misma?');action('Reintentar',play);return}
  step++
  if(step<seq.length){say('Siiii, llevas '+step+' de '+seq.length+'.');return}
  ready=false
  if(seq.length===4){
   say('Poyoooo! Ganamos. Pancito lloró cuando le diste la Switch 2 y ahora ya tienen su primera victoria juntas :3')
   action('Guardar recuerdo',()=>finish(4))
  }else{
   say(seq.length===2?'Eeeee! Piti quiso ayudar con la patita. Ahora va uno más.':'Cebo dice que él también se la sabía. Última ronda, Ela!')
   action('Siguiente ronda',advance)
  }
 }
 function key(e){const k=e.key.toUpperCase();if(keys.includes(k)&&!e.repeat)press(k)}
 pads.forEach(p=>p.onclick=()=>press(p.dataset.pad))
 document.addEventListener('keydown',key)
 cleanup=()=>{timers.forEach(clearTimeout);document.removeEventListener('keydown',key)}
 say('Poyo! Pancito me prestó su Switch 2. ¿Me ayudas a recordar la secuencia de botones?')
 action('Empezar',advance)
}
