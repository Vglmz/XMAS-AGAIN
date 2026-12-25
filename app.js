const $=id=>document.getElementById(id),P=$('panel'),M=$('map'),F=document.querySelector('footer'),C=$('town').getContext('2d'),S=$('snow').getContext('2d')
const wide=matchMedia('(min-width:760px) and (orientation:landscape)').matches,W=wide?480:192,H=wide?300:384;for(let ctx of [C,S]){ctx.canvas.width=W;ctx.canvas.height=H}document.body.classList.toggle('wide',wide)
let d=JSON.parse(localStorage.ela26||'{"done":[],"toys":[],"stars":0,"decor":[],"steps":[]}'),live=false,x=W/2,y=wide?193:172,tx=x,ty=y,target=-1,cleanup=()=>{}
const names=['Playland','Cajitas','Fotocabina','Cine','Switch','The Way','Casita'],spots=wide?[[61,132],[180,132],[300,132],[419,132],[91,238],[389,238],[240,245]]:[[44,121],[148,121],[44,196],[148,196],[44,271],[148,271],[96,330]],colors=['#c64178','#417b9c','#aa4751','#7651ac','#217777','#cd634e','#b93559']
const btn=(s,a,c='')=>'<button class="'+c+'" onclick="'+a+'">'+s+'</button>',go=(s,a)=>btn(s,a,'red'),pair='<div style="height:138px;display:flex;justify-content:center"><img style="height:100%;width:auto;border:0;box-shadow:none" src="susie.png"><img style="height:100%;width:auto;border:0;box-shadow:none;margin-left:-6px" alt="Ela como Ramona" src="ramona.png"></div>'
function save(){try{localStorage.ela26=JSON.stringify(d)}catch{}}
function show(title,body,back=true){cleanup();cleanup=()=>{};P.innerHTML='<h2>'+title+'</h2>'+body+(back?'<br>'+btn('Ciudad','city()','dark'):'');P.scrollTop=0;F.innerHTML='';M.innerHTML='';target=-1;tx=x;ty=y}
function rect(x,y,w,h,c){C.fillStyle=c;C.fillRect(Math.floor(x),Math.floor(y),w,h)}
function roof(x,y,n,c){for(let j=0;j<n;j++)rect(x-j*2,y+j*2,4*j+3,2,c)}
function pine(x,y,n){rect(x-1,y-5,3,7,'#593b54');for(let i=0;i<3;i++){roof(x,y-n*2-i*5,n,'#195570');roof(x,y-n*2-i*5,n-2,'#d2e1ff')}}
function village(){
let g=C.createLinearGradient(0,0,0,124);['#141335','#433579','#e2809c'].forEach((c,i)=>g.addColorStop(i/2,c));C.fillStyle=g;C.fillRect(0,0,W,H)
for(let i=0;i<95;i++)rect(i*47%W,i*i*11%92,1,1,'#ffedba')
for(let i=-10;i<=10;i++){let w=Math.floor(Math.sqrt(100-i*i));rect(W-42-w,38+i,2*w,1,'#ffe8a7')}
for(let i=0;i<W;i+=8){let a=70+Math.sin(i)*7;rect(i,a,8,40,'#37315d');for(let k=0;k<4;k++)rect(i+2,a+3+k*5,2,2,'#ce8695')}
rect(0,91,W,300,'#858bc4');rect(0,97,W,300,'#b4c8ec')
for(let i=0;i<W;i+=13)pine(i,99+i%9,5+i%3)
if(wide)avenue();else{rect(85,100,22,252,'#e4dff2')
for(let j of [126,201,276])rect(26,j,140,14,'#e4dff2')}
for(let i=0;i<350;i++)rect(i*73%W,106+i*37%278,2,1,'#eff6ff')
for(let j=0;j<13;j++){pine(4,j*24+110,6);pine(W-5,j*24+108,6)}
spots.forEach(([a,b],i)=>{
rect(a-30,b-3,61,6,'#7885bd');rect(a-24,b-29,48,29,'#42274e');rect(a-22,b-28,44,27,colors[i]);rect(a+13,b-46,6,16,'#5d3655');rect(a+12,b-47,8,3,'white')
for(let j=0;j<10;j++){rect(a-19-j,b-43+j*2,38+j*2,3,'#402345');rect(a-18-j,b-44+j*2,36+j*2,3,j<3?'#fff8ed':j===3?'#c8d4fe':colors[i])}
rect(a-29,b-26,58,3,'#fff5ed')
for(let j=-25;j<28;j+=5)rect(a+j,b-23,2,3,['#ffce5e','#ff94b2','#8cffd3'][(j+25)%3])
for(let q of [-15,15]){rect(a+q-5,b-17,11,12,'#582745');for(let u of [-3,1])for(let v of [-15,-10])rect(a+q+u,b+v,3,4,'#ffda79');rect(a+q-6,b-6,13,2,'white')}
// Letreros luminosos
C.font='bold 10px monospace';C.fillStyle='#fff6cd';C.textAlign='center';C.fillText('0'+(i+1),a,b-28)
rect(a-6,b-17,12,17,'#392241');rect(a-4,b-15,8,15,'#89465e');rect(a+1,b-9,2,2,'#ffe168');rect(a-7,b-1,14,2,'white')
})
for(let j=0;j<(wide?18:7);j++){
let ax=15+27*j,ay=47+Math.floor(Math.sin(j*.52)*9)
rect(ax,ay,1,3,'#f9aa87');rect(ax-1,ay+3,3,3,j%2?'#ffe895':'#ff7299')
if(j<(wide?17:6))for(let p=0;p<27;p++)rect(ax+p,47+9*Math.sin((j+p/27)*.52),1,1,'#997391')
}
for(let a of wide?[28,452,157,323]:[32,155]){pine(a,H-36,13);for(let i=0;i<18;i++)rect(a+Math.sin(i*7)*(i+2),H-69+i*1.7,2,2,i%2?'#ff606d':'#ffed87')}
}
village()
const base=document.createElement('canvas');base.width=W;base.height=H;base.getContext('2d').drawImage($('town'),0,0)
let avatars=['susie','ramona'].map(n=>{let a=new Image;a.src=n+'.png';return a})
function tick(t){
S.clearRect(0,0,W,H);S.fillStyle='#fff9';for(let i=1;i<(wide?230:105);i++)S.fillRect((i*53+Math.sin(i+t/1500)*4)|0,((i*71+t*(.005+i%3*.004))%H)|0,1+i%2,1+i%2)
C.drawImage(base,0,0)
let l=Math.hypot(tx-x,ty-y)
if(l>(wide?2.6:1)){x+=(tx-x)/l*(wide?2.6:1.25);y+=(ty-y)/l*(wide?2.6:1.25)}else if(target>=0)visit(target)
avatars.forEach((a,i)=>{if(a.naturalWidth)C.drawImage(a,Math.round(x-21+i*16),Math.round(y-28+Math.sin(t/(l>1?65:480)+i)),i?27:16,29)})
requestAnimationFrame(tick)}
requestAnimationFrame(tick)
function move(a,b,i=-1){tx=a;ty=b;target=i}
$('snow').parentElement.addEventListener('pointerdown',e=>{if(live&&e.target===$('town')&&!P.innerHTML){let j=spots.findIndex(([a,b])=>Math.abs(a-e.offsetX*W/e.target.clientWidth)<28&&Math.abs(b-22-e.offsetY*H/e.target.clientHeight)<24);if(j>=0)return move(spots[j][0],spots[j][1]+3,j)}
if(live&&e.target===$('town')&&!P.innerHTML)move(Math.max(16,Math.min(W-16,e.offsetX*W/e.target.clientWidth)),Math.max(75,Math.min(H-15,e.offsetY*H/e.target.clientHeight)))})
function start(){if(!d.muted)track(-1);$('intro').remove();$('bottom').remove();if(d.start)return city();show('Hola cevichito :3',pair+'<p>amor empece a mirar las fotos que te tome este año y me dieron muchas ganas de volver a salir contigo a todos esos lugares. asi que te hice esto je</p><p>quieres tener una cita de navidad conmigo? :3</p>'+go('SIIIIII','d.start=true;city()')+btn('No je',"this.textContent='Pipipipi :(';this.disabled=true"),false)}
function city(){track(-1);cleanup();cleanup=()=>{};live=true;P.innerHTML='';save();$('count').textContent=''+d.done.length+'/6 · ELA';M.innerHTML=spots.map(([a,b],i)=>'<button class="'+(d.done.includes(i)?'done':'')+'" style="left:'+a*100/W+'%;top:'+(b+11)*100/H+'%" onclick="move('+a+','+(b+3)+','+i+')">'+(d.done.includes(i)?'Listo · ':'')+names[i]+'</button>').join('');M.innerHTML+=neighbors();F.innerHTML=btn('Álbum','album()')+btn('Figuras','visit(1)')+btn('?','helpCity()');}
function finish(i){if(!d.done.includes(i))d.done.push(i);save();show(''+names[i],'<p>'+["me gusta mucho jugar contigo. cuando te emocionas se te nota en toda la cara ahahahaha","Me muero de ganas de verte abriendo mas cajas con cara de ponque. Te amo.","esta tira yo la quiero llevar en la billetera. si me preguntas cual, todas ahahahaha","me dejaste escoger puesto al ladito tuyo y yo ya con eso feliz","me da un ataque de felicidad cada que pienso que ahora podemos jugar las dos en MI switch. pshhhhhhhh","la proxima vez que vayamos quiero sentarme al lado tuyo. asi te puedo dar besitos sin tener que estirarme por toda la mesa"][i]+'<br><br>Ya tenemos '+d.done.length+' de 6, linda.</p>'+go('Seguir la cita','city()'),false)}
function helpCity(){show('ven te muestro lo que te hice :3','<p>Haz clic en la nieve para caminar juntas o usa las flechas. Elige una casita para entrar y habla con los vecinos que tienen un signo de admiración. Consigue seis estrellas y vuelve a casa para abrir tu regalo.</p>'+pair)}
function visit(i){if(i>=7)return talk(i-7);if(i!==6||d.done.length===6)track(i);[arcade,shop,booth,cinema,consola,dinner,home][i]()}
const memories=[
['La Sirenita','me da mucha risa que si te digo que quiero volver a ver la sirenita tengo que especificarte CUAL ahahahaha. igual si me dices que todas yo te digo que si :3',''],
['Spider-Man','yo disque pendiente de spider-man y a cada rato volteando a ver si tu tambien te reiste en la misma parte que yo je',''],
['Doomsday','me gusta mucho salir del cine contigo y que me cuentes que te gusto y que no. a veces quiero que se acabe ya la peli para poder hablarte ahahahaha',''],
['Jardín Botánico','me acorde de las flores que me diste esa navidad. no se si dimensionas lo feliz que me hizo que llegaras con flores para mi, PARA MI ela :3',''],
['La marcha','me acuerdo de ir caminando de tu mano y pensar ay dios mio estoy aca con ELLA ahahahaha. me sigue pasando amor',''],
['Theatron','me acuerdo que en un momento te quedaste sonriendome mientras bailabas y yo me senti tan feliz de estar ahi contigo. quiero volver amor',''],
['Candlelight','te acuerdas que te dije que te miraba de reojo? bueno je. me hacia la que estaba mirando al frente y al ratico otra vez yo mirandote',''],
['Caracolí','yo ya entendi que ir a bucaramanga y no ir a caracoli seria como ir al oxxo contigo y no salir con la panelada ahahahaha',''],
['Pau y Mayra','me da una cosita muy linda poder decir que salimos con pau y mayra. antes me contabas tus cosas y ahora hay cositas que te puedo decir te acuerdas cuando NOSOTRAS :3',''],
['Playshots','barralibre en playshots y despues fritanga ahahahaha. de solo escribirlo ya me dieron ganas de devolverme a bucaramanga contigo',''],
['El partido','yo venia toda emocionada a poner aca que gano el bucaramanga y pues... pipipipipi. igual cuando volvemos amor?',''],
['The Way','ya me pasa que cuando veo una hamburguesa de pollo en la carta pienso en si te gustaria a ti je','']]
function album(){show('Nuestro año',go('Mis tiras de fotos','visit(2)')+rolls()+memories.map(([n],i)=>btn(n,'story('+i+',-1)')).join(''))}
function story(i,end){let [n,t]=memories[i];show(n,photo(i)+'<p>'+t+'</p>'+go(end<0?'Álbum':i===end?['','','Créditos','','','','Continuar','','','','','Pedir la cuenta'][i]:'Siguiente',end<0?'album()':i<end?'story('+(i+1)+','+end+')':i===2?'credits()':'quiz(0)'))}
function cinema(){show('Cineee Melanieee',ticket(false)+'<p>escoge tu la fila amor, yo ya escogi al lado de quien me quiero sentar je</p>'+['A','C','F'].map(a=>btn(a+' · 7 y 8',"d.row='"+a+"';save();story(0,2)")).join(''))}

function credits(){show('Créditos','<small>Fila '+d.row+' · 7 y 8</small><div class="night">Protagonista · Ela<br>Dirección · Pancito<br>Producción · Piti Pipón<br>Supervisión · Cebollón<br><br>Presupuesto de 3 pesos y mucho amor</div><p>y si nos ponemos la de santa clausula en casita? yo prometo que si me da sueño te aviso antes de quedarme dormida ahahahaha</p>'+go('Siiii','finish(3)'))}

function dinner(){show('The Way',''+drawing('bobby')+'<p>a ver amor, una hamburguesa de pollo y una saviloe para mi cevichito. mientras llega mira lo que encontre de bucaramanga :3</p>'+go('Ver las fotos del viaje','reel(6,0,1)'))}
function quiz(k){let q=[['¿Qué te pediste, linda?','Hamburguesa de pollo','Una fritanga'],['¿Quién ganó el partido?','El Bucaramanga','Mejor no hablemos de eso :('],['¿Dónde hacemos compras?','Caracolí','En el cine']][k];if(!q)return finish(5);show('Sobremesa','<p>'+q[0]+'</p>'+q.slice(1).map((a,i)=>btn(a,i===k%2?'quiz('+(k+1)+')':"this.textContent='Nop je'")).join(''))}
function home(){if(d.done.length<6)return show('Nuestra casita',pair+'<p>amor nos falta pasar por aca antes de ir a la casita :3</p>'+names.slice(0,6).map((n,i)=>d.done.includes(i)?'':btn(n,'visit('+i+')')).join(''))
swiss()}
function gift(){show('Ahora me toca a mí',drawing('pan')+'<div class="dedica"><p>En verdad ame ame ame mi regalo amor. No se como agradecertelo genuinamente me encanto. Lo vuelvo a pensar seguido y pongo pshhhhhhhh. Es algo muy lindo ela y se que significo mucho de conseguir y todo lo que tuviste que trabajar por el amor. Soy la mas feliz linda.</p><p>Mi llorada fue muy genuina, nunca habia sentido tanto amor en un regalo (a excepcion de las fkores que me diste esa navidad jejejejej las ame). mis sentimientos por ti no se basan en las cosas que me regalas y me compras, pero sabes que significa mucho para mi y lo mucho que se siente que te importa. gracias mi amor. lo haces muy bien y no quisiera a nadie mas ahorita conmigo.</p><p>la verdad cada 5 segundos me acuerdo y me pongo toda feliz jejejeje amo jugar en ella es lo mas cool del mundo :3</p></div>'+go('Para mi cevichito ','letter()'))}
function letter(){show('Feliz Navidad, Ela','<p class="note" id="words"></p>'+go('Una fotico más','smile()'));$('words').textContent=carta||'Te amo mucho, cevichito.\n\nToda tuya siempre,\nPancito.'}
function tomorrow(){show('Vale por una cita',ticket(true))}


function swiss(){
 show('El primer árbol de la cita','<canvas id="alps" width="1440" height="900" aria-label="Pancito y Ela pasean por Suiza, entran a su chalet y abren regalos junto al árbol blanco"></canvas><p id="caption"></p>'+btn('Repetir','swiss()')+go('Abrir el último regalo','gift()'))
 const c=$('alps'),g=c.getContext('2d'),cap=$('caption')
 g.scale(2,2);g.lineCap='round';g.lineJoin='round'
 const cream='#fff2d3',white='#fffaff',ink='#39253e',gold='#ffce60',red='#d74759'
 function oval(x,y,w,h,f){g.fillStyle=f;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
 function box(x,y,w,h,f,r=0){g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function path(f,...a){g.fillStyle=f;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fill()}
 function line(f,w,...a){g.strokeStyle=f;g.lineWidth=w;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke()}
 function fade(a,b){let z=g.createLinearGradient(0,0,0,450);z.addColorStop(0,a);z.addColorStop(1,b);return z}
 function glow(x,y,r){const z=g.createRadialGradient(x,y,1,x,y,r);z.addColorStop(0,'#ffce7188');z.addColorStop(1,'#ffee9900');oval(x,y,r,r,z)}
 function star(x,y,r){glow(x,y,r*3);let a=[];for(let i=0;i<10;i++){let s=i*Math.PI/5,l=i%2?r*.52:r;a.push(x+l*Math.sin(s),y-l*Math.cos(s))}path(gold,...a);oval(x-3,y-4,3,2,cream)}
 function local(x,y,s,fn){g.save();g.translate(x,y);g.scale(s,s);fn();g.restore()}
 function pine(x,y,s,snow=false){local(x,y,s,()=>{
 box(-10,-40,20,42,'#895045')
 for(let i=0;i<5;i++){let h=-30-i*33,w=84-i*11
 path(snow?'#c2d7e9':'#264364',-w,h,0,h-91,w,h,0,h+14)
 path(snow?white:'#b8d5ef',-w,h-8,0,h-91,w,h-8,w*.38,h-17,0,h-4,-w*.4,h-18)}
 })}
 function girl(x,y,ela,walk,hand,kneel=0){
 const scale=ela?1.045:.955,coat=ela?'#d64464':'#388e91',hair=ela?'#e86927':'#43263b',skin='#ffd0aa',wool=ela?'#ff97a3':'#ffca6e'
 local(x,y,scale,()=>{
 oval(0,0,43,7,'#33163338')
 for(let i of [-1,1]){
 const foot=i*(12+walk*10),fy=-9-Math.max(0,walk*i*8)
 line(ink,14,i*12,-42,foot,fy);box(foot-9,fy-5,23,13,'#713d4a',6);box(foot-9,fy-6,21,5,cream,2)}
 g.translate(0,kneel*28-Math.abs(walk)*4)
 oval(0,-95,48,57,hair)
 for(let i of [-1,1]){oval(i*34,-88,14,32,hair);oval(i*38,-69,13,14,hair)}
 box(-32,-87,64,64,coat,23);box(-33,-35,66,10,cream,5)
 for(let j=0;j<2;j++)oval(0,-54+11*j,3,3,gold)
 line(coat,18,-23,-65,-40,-49);oval(-41,-48,10,10,cream)
 g.save();g.translate(0,-112);g.rotate((ela?-1:1)*(.042+.095*snuggle))
 oval(0,0,49,46,hair);oval(0,6,42,35,skin)
 for(let i of [-1,1]){
 oval(i*28,20,10,6,'#ff8c84');oval(i*29,18,3,1.5,'#ffd2c6')
 if(snuggle>.65){g.beginPath();g.arc(i*17,10,5,Math.PI,2*Math.PI);g.strokeStyle=ink;g.lineWidth=3;g.stroke()}
 else {oval(i*17,8,4.3,6,ink);oval(i*17-1,6,1.7,2,white)}
 if(ela){g.strokeStyle='#6b3841';g.lineWidth=2.5;g.beginPath();g.arc(i*17,8,14,0,7);g.stroke()}
 local(i*36,-15,1,()=>{g.rotate(-i*.52);oval(0,0,10,21,hair)})
 }
 if(ela)line('#6b3841',2.5,-3,8,3,8)
 g.beginPath();g.arc(0,16,5,.15,2.99);g.strokeStyle='#ae434d';g.lineWidth=2.4;g.stroke()
 for(let i=-1;i<=1;i++){g.save();g.translate(i*18,-24);g.rotate(.67);oval(0,0,10,20,hair);oval(-3,-1,2,8,ela?'#ffa24c':'#754753');g.restore()}
 oval(0,-40,43,28,wool)
 for(let i of [-1,1]){oval(29*i,-60,13,13,cream);oval(29*i,-60,7,7,wool)}
 box(-47,-44,94,15,cream,7)
 for(let i=-5;i<=5;i++)line('#f3cfaa',2,8*i,-40,8*i,-33)
 g.restore()
 box(-34,-72,68,12,wool,7);box(-24,-67,13,22,wool,5);line(cream,3,-22,-53,-13,-53)
 })
 const ax=x+26,ay=y-64+kneel*28-Math.abs(walk)*4
 const [hx,hy]=hand||[x+40,y-49]
 line(coat,17,ax,ay,(ax+hx)/2+7,(ay+hy)/2+5,hx,hy);oval(hx,hy,10,10,cream)
 }
 let snuggle=0
 function frame(t){
 const ease=(a,b)=>{let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
 snuggle=ease(20.7,21.85);const walk=Math.sin(t*9)
 if(t<9){
 box(0,0,720,450,fade('#272456','#fb9eab'));oval(148,83,31,31,cream);glow(148,83,90)
 for(let i=0;i<75;i++)oval(i*241%720,i*67%160,1,1,white)
 for(let i=0;i<5;i++)local(i*180-ease(0,7)*60,246,.8+i%2*.29,()=>{
 path('#615a91',-199,0,0,-186,194,0);path('#abb6df',0,-186,194,0,-26,-38);path(white,-80,-111,0,-186,85,-105,28,-129,10,-104,-19,-143)})
 box(0,261,720,200,fade('#acc2ef','#f5edff'))
 for(let i=0;i<12;i++)pine(i*86-140*ease(0,7),284+i%3*14,.38+i%3*.12)
 g.save();g.translate(210*(1-ease(0,7)),0)
 box(410,114,280,226,'#9e5146')
 for(let i=0;i<14;i++)box(410,118+i*16,280,3,'#713c44')
 box(616,43,35,77,'#8c4352')
 for(let i=0;i<5;i++){let h=(t*24+i*19)%95;oval(634+h*.4,45-h,9+h*.15,10+h*.09,'#ffeff153')}
 path('#64354a',365,145,550,29,734,145);line(white,20,370,136,550,24,730,136)
 for(let i=0;i<15;i++){let x=380+i*24,y=157-Math.min(i,14-i)*15;oval(x,y,4,5,gold);glow(x,y,20)}
 for(let x of [428,608]){box(x,193,64,75,ink,5);box(x+5,198,54,65,gold);line('#723847',5,x+32,198,x+32,263);line('#723847',5,x,231,x+64,231);glow(x+32,226,76);box(x-6,265,76,9,white,4)}
 const open=ease(5.3,6.4)
 box(495,164,110,176,cream,8);box(497,166,106*(1-open),174,ink,6);glow(550,260,open*150+2)
 box(528,89,44,44,red);box(545,95,10,32,white);box(534,106,32,10,white)
 pine(375,350,.91);pine(703,368,.84)
 g.restore()
 for(let i=0;i<2;i++){
 const enter=ease(5.9+i*.84,7.7+i*.84),x=77+82*(1-i)+ease(0,7)*338
 g.save();g.globalAlpha=1-Math.max(0,enter-.76)/.24
 local(x+(551-x)*enter,408-71*enter,.75-.22*enter,()=>girl(0,0,!i,walk,i&&t<5.9?[65,-52]:null))
 g.restore()}
 for(let i=0;i<145;i++)oval((i*83+25*Math.sin(t+i)+720)%720,(i*103+t*(18+i%37))%450,1+i%3,1+i%3,'#ffffffaa')
 cap.textContent=t<5?'me imagine como seria caminar contigo por suiza':'y despues llegar juntas a la casa'
 }else{
 box(0,0,720,450,fade('#69354b','#ce7954'))
 for(let i=0;i<20;i++)box(i*39,0,3,335,'#56264340')
 box(0,332,720,120,'#a05b48')
 for(let i=0;i<5;i++)box(0,335+i*26,720,2,'#783d40')
 oval(392,383,302,58,'#752e42');oval(392,382,286,49,'#bd5058')
 box(275,37,170,161,ink,12);box(284,46,152,143,'#39447a');oval(397,77,17,17,cream)
 pine(328,185,.5);pine(400,186,.34)
 for(let i=0;i<33;i++)oval(290+i*49%140,48+(i*71+t*28)%137,2,2,white)
 box(356,43,8,149,'#884338');box(279,111,162,8,'#884338')
 box(24,128,215,208,'#bf6450',6);box(11,116,243,22,'#613243',6);box(51,183,160,149,ink,28)
 for(let i=0;i<9;i++){let x=74+i*14,h=44+29*Math.sin(i*.43)+14*Math.sin(t*6+i);path('#ff7540',x-16,315,x+6,307-h,x+20,315);oval(x,301,14,h*.35,gold)}
 glow(131,275,146);line('#693640',15,75,322,181,310);line('#703a31',13,78,306,189,325)
 for(let x of [78,156]){box(x,136,28,39,red,7);box(x,159,44,19,red,8);box(x-3,134,34,10,cream,5)}
 for(let i=0;i<26;i++){let x=i*29,y=12+25*Math.abs(Math.sin(x/86));oval(x,y,19,10,'#245450');oval(x,y+8,4,5,gold);glow(x,y+8,23)}
 pine(562,362,1.21,true)
 for(let j=0;j<5;j++)for(let i=0;i<=6;i++){let x=562+(i-3)*(28-j*4),y=314-j*45-(i-3)**2*1.9;oval(x,y,6,7,[gold,red,'#42afa2'][(i+j)%3]);if((i+j)%3===0)glow(x,y,23+6*Math.sin(t*4+i))}
 const lift=ease(11,13.6),down=ease(14.3,16),bend=ease(16,17),move=ease(9.3,11)
 girl(205+82*move,385,false,move<1?walk:0,[254+82*move,302+6*Math.sin(t*3)])
 const x=358+108*move+8*down,y=386-148*(lift-down)
 box(421,365,90,19,'#764339',6)
 for(let i=0;i<4;i++){let h=lift-down;box(420,383-(i+1)*37*h,91,37*h,i%2?'#ee9c58':'#7b657f',4)}
 const sx=x+43+53*lift,sy=y-86-75*lift
 let hand=[sx,sy]
 for(let i=0;i<2;i++){
 const xx=528+102*i,yy=398-i*27,u=ease(17+i*2,18+i*2)
 box(xx-39,yy-54,78,55,i?'#46a6a8':red,5);box(xx-7,yy-54,14,55,gold)
 if(u){glow(xx,yy-55,u*96);local(xx,yy-42-u*45,u,()=>{oval(-15,-10,10,12,'#a96242');oval(15,-10,10,12,'#a96242');oval(0,0,23,22,'#db9664');oval(0,10,13,8,cream);for(let a of [-1,1])oval(a*9,0,3,4,ink);oval(0,7,4,3,ink);if(i)box(-24,-25,48,12,red,6)})
 for(let j=0;j<7;j++)star(xx+Math.sin(j*7)*47,yy-55-u*(95+j*9),4*u)}
 const drop=ease(18+i*2,18.7+i*2),lx=xx+u*24+drop*30,ly=yy-57-u*95+drop*137
 local(lx,ly,1,()=>{g.rotate(.65*u+drop*.8);box(-43,-9,86,17,i?'#70cebc':'#ff7e85',4);for(let j of [-1,1])oval(j*10,-14,12,7,gold)})
 if(t>=16+i*2&&t<18+i*2)hand=[lx-24-(i?90*(1-ease(18,18.95)):0),ly]
 }

 const reach=ease(18,18.95),back=ease(20,21.8)
 girl(x+reach*88-187*back,y,true,move<1||back>0&&back<1?walk:0,t>=20?[x+128-187*back,317]:down&&t<16?[x+42,y-62]:hand,bend*(1-back))
 if(snuggle)local(334,176-25*snuggle,snuggle,()=>{oval(-6,0,8,8,red);oval(6,0,8,8,red);path(red,-13,4,13,4,0,17);oval(-7,-3,3,2,white)});star(t>=13.6?562:sx,t>=13.6?77:sy,24)
 cap.textContent=t<13.6?'te hice un poquito mas alta que yo je':t<16?'queria que fueras tu la que pusiera la estrella':t<20?'me encantaria verte abrir los regalos':'creo que yo me la pasaria mirandote sonreir'
 }
 g.globalAlpha=1-Math.min(1,Math.abs(t-9)/.65);box(0,0,720,450,cream);g.globalAlpha=1
 }
 let start=performance.now(),id
 function animate(now){let t=Math.max(0,(now-start)/1000);frame(t);if(t<24)id=requestAnimationFrame(animate);else{d.stars=6;save()}}
 cleanup=()=>cancelAnimationFrame(id);animate(start)
}