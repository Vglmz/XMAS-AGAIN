function arcade(){show('Playland','<div class="pass"><small>PLAYLAND / 2412</small><strong>Ela</strong><span>Créditos infinitos je</span><i></i><img src="recuerdos/purin-reno.png" alt="Purin reno"></div><p>jugamos a 5 goles amor? me da mucha risa lo rapido que me emociono jugando contigo ahahahaha</p>'+go('Air hockey','hockey()')+btn('La garra','claw()'))}
const strips=[
 [
  "La marcha",
  [
   1,
   19,
   8
  ],
  "Es de mis recuerdos favoritos ahora. Se siente tan bien tomarte de la mano y ver todo contigo. Sentir que estas a mi lado y poder mirarte siempre. Ame todo y especialmente estar contigo amor mio. Me muero de ganas de que ojala podamos volver juntas el siguiente año ;)"
 ],
 [
  "Theatron",
  [
   4,
   6,
   7
  ],
  "Yo prometo prometo (recuerda que no te puedo mentir) aprender a bailar y romper baldosa contigo ahhahaha y que todas las neneas se les caiga la ropa pero yo solo contigo ujummmm. Amo ir contigo siempre. Nunca se siente igual si no es contigo. Podria verte atontada toda la noche mientras me sonries con tus lindos dientes."
 ],
 [
  "amo tus fotos :3",
  [
   2,
   3,
   5,
   13
  ],
  "Se que sigo aprendiendo a tomarte fotos lindas :3 pero la verdad que amo las que yo te tomo con mi camara. Amo como te ries, como se ve tu sonrisa linda, tus ojos con tu cara de ponque, recordar como me senti en ese momento estando contigo y como aun solo viendo esas fotos logras moverme todo. Quiero tomarte muchas mas mi amor."
 ],
 [
  "Nuestra cita UwU",
  [
   9,
   10,
   11
  ],
  "Ame ame ame esta cita. te veias preciosa. yo siempre te lo digo pero no se. me gustaria volver a esa noche contigo. ame verte toda feliz y en verdad te veias hermosa con esa luz. no se, fue muy diferente y lo ame mucho. sigo pensando en las gyosas y tu en tus cosos de cangrejo ahahahhaha. quiero ser tu novia y salir a mas citas contigo amor."
 ],
 [
  "De paseo",
  [
   12,
   14,
   16
  ],
  "No se si te lo he dicho (tan solo unas mil veces) pero amo caminar contigo. caminar de la mano contigo y hablar y caminar y caminar y hablar. tu me haces ver todo de una forma distinta y vuelves lo que sentiria trivial lo mas lindo que me puede pasar en el mes? de verdad estoy muy enamorada de ti ela. quiero ser tu novia."
 ],
 [
  "Candlelight",
  [
   15,
   17,
   18
  ],
  "De las cosas por las que me siento mas feliz este año es de haber ido contigo. ver tu felicidad, tu emocion, tu sonrisa y como te concentrabas en cada parte. La verdad gran parte la pase mirandote de reojo y un poco ansiosa por haber puesto todo tan tenso y feo. disculpame por eso mi amor. pero solo queria que fuera perfecto y que fuera lo mejor para ti. yo quiero darte todo en verdad, pero quiero hacerlo bien. me gustaria que nuestra proxima fuera ballet asi del que te gusta con la obra completa. yo quiero verte feliz y que seas la mas feliz. como futura novia tuya, lo prometo amor, voy a hacer todo para poder llevarte a todo lo que te gusta y verte feliz. en verdad no me importa nada mas."
 ]
]
function booth(k=0,printed=false){
 const [title,photos,note]=strips[k]
 d.printed??=[]
 if(!d.printed.includes(k)){d.printed.push(k);save()}
 let film='<div class="filmSlot"><div class="film '+(printed?'still':'')+'">'+photos.map(snapshot).join('')+'<small>ELA + VIVI &nbsp; / &nbsp; 0'+(k+1)+'</small></div></div>'
 let buttons=strips.map((s,n)=>btn('0'+(n+1),'booth('+n+',true)',k===n?'red':'')).join('')
 show('Fotocabina de Pancito','<div class="machine">'+film+'<div class="caption"><small>TIRA '+(k+1)+' DE 6</small><h2>'+title+'</h2><p>'+note+'</p><div class="numbers">'+buttons+'</div>'+go(k===5?'Guardar las tiras':'Imprimir la siguiente',k===5?'finish(2)':'booth('+(k+1)+')')+'</div></div>')
}
function claw(){show('Atrapa un squishy','<div class="night"><div id="hook" style="width:33%;font-size:34px"><span class="grab"></span></div><div class="prizes">'+artTag(0)+artTag(2)+artTag(1)+'</div></div><p>Toca cuando pase sobre el que quieras.</p>'+go('¡Ahora!','catchToy()'));let t=setInterval(()=>$('hook').style.marginLeft=(33+33*Math.sin(Date.now()/450))+'%',30);cleanup=()=>clearInterval(t)}
function catchToy(){
 const slot=Math.round(parseFloat($('hook').style.marginLeft||'33')/33)
 d.prize=['Piti Pipón','Kirby','Cebollón'][slot]
 save()
 squeezeToy(slot)
}
function squeezeToy(slot){
 const T=THREE,name=['Gatito de durazno','Mochi de fresa','Osito de lavanda'][slot]
 show(name,'<div class="softToy"><canvas tabindex="0" role="button" aria-label="Apretar '+name+'"></canvas><strong>'+['Espuma suave','Gel elástico','Felpa mullida'][slot]+'</strong></div><p>Aprieta donde quieras y desliza el dedo :3</p>'+btn('Otra vez','claw()')+btn('Playland','arcade()'))
 const c=P.querySelector('canvas'),scene=new T.Scene(),camera=new T.OrthographicCamera(-1.65,1.65,1.25,-1.25,.1,20)
 camera.position.z=5
 let renderer
 try{renderer=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true})}catch{c.replaceWith('Activa la aceleración gráfica para jugar en 3D.');return}
 renderer.setSize(792,600,false)
 const map=document.createElement('canvas');map.width=2048;map.height=1024
 const p=map.getContext('2d')
 p.fillStyle=['#ffb05c','#ff83a6','#b5a1e7'][slot];p.fillRect(0,0,2048,1024)
 function dot(x,y,w,h,col){p.fillStyle=col;p.beginPath();p.ellipse(x,y,w,h,0,0,7);p.fill()}
 if(slot===1){
 for(let i=0;i<600;i++){let x=Math.random()*2048,y=Math.random()*1024;if(Math.abs(x-512)>250||Math.abs(y-512)>125)dot(x,y,5,10,'#ffe6a4')}
 for(let i=-2;i<=2;i++)dot(512+82*i,100,54,165-Math.abs(i)*20,'#94cb78')
 }else for(let i of [-1,1])dot(512+i*265,240,58,74,'#ff938a')
 if(!slot)for(let i=-1;i<=1;i++)dot(512+i*60,292,21,96-Math.abs(i)*25,'#d87444')
 dot(512,834,295,190,'#fff1d9')
 if(slot!==1)dot(512,574,98,61,'#fff0da')
 for(let i of [-1,1]){
 dot(512+i*162,563,37,21,'#ff657e')
 dot(512+i*108,511,21,27,'#41263c');dot(507+i*108,501,7,8,'white')
 p.strokeStyle='#492336';p.lineWidth=8;p.lineCap='round';p.beginPath();p.moveTo(512,558);p.quadraticCurveTo(512+i*21,590,512+i*40,558);p.stroke()
 }
 if(slot!==1)dot(512,550,16,10,'#512839')
 const texture=new T.CanvasTexture(map);texture.colorSpace=T.SRGBColorSpace
 const noise=document.createElement('canvas');noise.width=noise.height=512
 const n=noise.getContext('2d')
 for(let i=0;i<65000;i++){n.fillStyle=Math.random()<.5?'#666':'#ddd';n.fillRect(Math.random()*512,Math.random()*512,1,slot===2?5:1)}
 const bump=new T.CanvasTexture(noise)
 const mat=new T.MeshStandardMaterial({map:texture,bumpMap:bump,bumpScale:[.012,0,.032][slot],roughness:[.76,.19,1][slot]})
 const geo=new T.SphereGeometry(1,192,128),a=geo.attributes.position
 for(let i=0;i<a.count;i++){
 let x=a.getX(i),y=a.getY(i),z=a.getZ(i)
 const ear=slot===1?0:Math.exp(-((Math.abs(x)-.62)**2+z*z+(y-.78)**2)/(slot===0?.031:.056))
 a.setXYZ(i,x*(1.09-y*.09+ear*.19),y*.89+ear*.38-.04,z*.95)
 }
 geo.computeVertexNormals()
 const original=a.array.slice(),norm=geo.attributes.normal.array.slice(),toy=new T.Mesh(geo,mat)
 scene.add(toy,new T.HemisphereLight(0xfffaff,0xffc1ae,1.65))
 function light(x,y,z,power){const l=new T.DirectionalLight(0xffffff,power);l.position.set(x,y,z);scene.add(l)}
 light(-4,6,4,2);light(3,3,-3,2.5)
 const ray=new T.Raycaster(),dents=[]
 let pointer=null,frame=0,last=performance.now()
 function paint(){renderer.render(scene,camera)}
 paint()
 function press(x,y){
 ray.setFromCamera({x,y},camera)
 const hit=ray.intersectObject(toy)[0]
 if(!hit)return
 const j=hit.face.a*3
 const center=new T.Vector3(original[j],original[j+1],original[j+2])
 const prev=dents.find(q=>q.down)
 if(prev&&prev.center.distanceTo(center)<.06)return
 if(prev)prev.down=false
 dents.push({center,down:true,depth:0,v:0,until:performance.now()+135})
 if(dents.length>10)dents.shift()
 if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 function tick(t){
 const dt=Math.min(.05,(t-last)/1000);last=t
 for(let i=dents.length-1;i>=0;i--){
 const q=dents[i],active=q.down||t<q.until,k=active?32:[6,19,11][slot],b=active?1:[1,.36,.75][slot]
 for(let u=dt;u>0;u-=.005){const h=Math.min(u,.005);q.v+=((+active-q.depth)*k*k-2*b*k*q.v)*h;q.depth+=q.v*h}
 if(!active&&Math.abs(q.depth)<.002&&Math.abs(q.v)<.02)dents.splice(i,1)
 }
 for(let j=0;j<original.length;j+=3){
 let depth=0
 for(const q of dents){
 const r=((original[j]-q.center.x)**2+(original[j+1]-q.center.y)**2+(original[j+2]-q.center.z)**2)/.25
 if(r<1){const amount=q.depth*(1-r)**3;if(Math.abs(amount)>Math.abs(depth))depth=amount}
 }
 for(let m=j;m<j+3;m++)a.array[m]=original[m]-norm[m]*depth*.34
 }
 a.needsUpdate=true;geo.computeVertexNormals();paint()
 frame=dents.length?requestAnimationFrame(tick):0
 }
 function touch(e){const r=c.getBoundingClientRect();press((e.clientX-r.left)*2/r.width-1,1-2*(e.clientY-r.top)/r.height)}
 function release(){pointer=null;dents.forEach(q=>q.down=false)}
 c.onpointerdown=e=>{pointer=e.pointerId;c.setPointerCapture(pointer);touch(e)}
 c.onpointermove=e=>{if(pointer===e.pointerId)touch(e)}
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=c.onblur=c.onkeyup=release
 c.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)press(0,0)}}
 c.onclick=e=>{if(!e.detail){press(0,0);release()}}
 cleanup=()=>{cancelAnimationFrame(frame);geo.dispose();mat.dispose();texture.dispose();bump.dispose();renderer.dispose();renderer.forceContextLoss()}
}
function hockey(){
show('Pancito 0 · 0 Ela','<canvas id="ice" width="300" height="420"></canvas>Mueve la ficha rosada con el mouse o el dedo.<br>'+btn('Salir','arcade()'))
let a=$('ice'),c=a.getContext('2d'),you={x:150,y:360},cpu={x:150,y:60},u=150,v=360,p={},score=[0,0],last=0,frame
function serve(s){p={x:150,y:210,vx:1.5*Math.random()+.6,vy:3*s}}
serve(1)
a.onpointerdown=e=>{a.setPointerCapture(e.pointerId);aim(e)}
a.onpointermove=aim
function clamp(x,l,h){return Math.max(l,Math.min(h,x))}
function aim(e){let b=a.getBoundingClientRect();u=clamp((e.clientX-b.left)*300/b.width,22,278);v=clamp((e.clientY-b.top)*420/b.height,233,398)}
function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function update(dt){
for(let m of [cpu,you]){
let ai=m===cpu,vel=ai?2.6:14,dx=clamp((ai?p.x:u)-m.x,-vel,vel),dy=ai?clamp((p.y<160?92:45)-m.y,-2,2):clamp(v-m.y,-vel,vel)
m.x=clamp(m.x+dx*dt,22,278);m.y+=dy*dt
let h=p.x-m.x,k=p.y-m.y,r=Math.hypot(h,k)||.01
if(r<31){h/=r;k/=r;let hit=(dx-p.vx)*h+(dy-p.vy)*k
p.x=m.x+31*h;p.y=m.y+31*k
if(hit>0){p.vx+=1.9*hit*h;p.vy+=1.9*hit*k}
let speed=Math.hypot(p.vx,p.vy)||1,f=clamp(speed,3,8)/speed;p.vx*=f;p.vy*=f}}
p.x+=p.vx*dt;p.y+=p.vy*dt
if(p.x<11||p.x>289){p.x=clamp(p.x,11,289);p.vx*=-1}
if(p.y<11||p.y>409){if(p.x>96&&p.x<204){let i=+(p.y<11);score[i]++;P.querySelector('h2').textContent='Pancito '+score[0]+' · '+score[1]+' Ela';serve(i?-1:1)}else{p.y=clamp(p.y,11,409);p.vy*=-1}}}
function loop(t){let dt=Math.min(2,(t-last)/16.67);last=t
for(let i=0;i<4;i++)update(dt/4)
if(Math.max(...score)>=5){d.best=Math.max(d.best||0,score[1]);save();show(score[1]===5?'me ganaste amor ahahahaha':'esta vez gane yo je','<p>Pancito '+score[0]+' · '+score[1]+' Ela</p>'+go('Cobrar mis tickets','finish(0)')+btn('Revancha','hockey()'));return}
c.fillStyle='#1e173c';c.fillRect(0,0,300,420);c.strokeStyle='#9ed8f7';c.lineWidth=4;c.strokeRect(2,2,296,416);disk(150,210,51,'#ac8acb');disk(150,210,48,'#1e173c');c.fillStyle='#bb85bb';c.fillRect(0,209,300,2)
for(let m of [cpu,you]){let col=m===cpu?'#4ce8ea':'#ff658e';c.fillStyle=col;c.fillRect(96,m===cpu?0:414,108,6);disk(m.x,m.y,21,col);disk(m.x,m.y,14,'#312454');disk(m.x,m.y,10,col)}
disk(p.x,p.y,10,'#fff1aa');frame=requestAnimationFrame(loop)}
frame=requestAnimationFrame(loop);cleanup=()=>cancelAnimationFrame(frame)}
const toys=['Piti Pipón','Cebollón','Chigüirito','Nommi','Pochacco','Kirby','Tú y yo','Loki','Iron Man','Pompompurin']
d.toys=d.toys.filter(i=>toys[i]&&(i!==5||d.kirby));save();const total=toys.filter(Boolean).length
function shop(){show('Cajitas de Cevichito','<p>Como aun no hemos podido abrirlas todas (aunnn), por ahora abre estas tontadas que hice :3</p><div class="night">'+(d.toys.length<total?[0,1,2].map(i=>coverButton(i)).join(''):'COMPLETA')+'<br>'+d.toys.length+' / '+total+'</div>'+d.toys.map(i=>btn(toys[i],'figure('+i+',true)')).join('')+'<br>'+(d.toys.length?go('Guardar colección','finish(1)'):''))}
function box(k){let pool=toys.map((_,i)=>i).filter(i=>i!==6&&toys[i]&&!d.toys.includes(i));figure(pool.length?pool[Math.floor(Math.random()*pool.length)]:6,false,(d.toys.length*3+k)%10)}
function figure(i,opened,k=0){
show(opened?toys[i]:'Gira la caja','<canvas id="toy" width="320" height="300"></canvas><div id="action"></div>')
let el=$('toy'),r,group,lid,frame,stage=opened?3:0,spin=0,drag=null
function actions(){let text=['Arrastra para girar','Desliza sobre la cinta','¡Hay una bolsita!',''][stage];$('action').innerHTML=text+'<br>'+go(['Agitar','Quitar el sello','Rasgar la bolsa','Mi colección'][stage],stage===3?'shop()':'document.getElementById(&quot;toy&quot;).advance()')}
el.advance=()=>{if(stage>=3)return;stage++;if(r){root.rotation.y=0;if(stage===3)model.scale.setScalar(.06)}spin=stage===1?7:0;if(stage===3){if(!d.toys.includes(i))d.toys.push(i);if(i===5)d.kirby=true;save();P.querySelector('h2').textContent=toys[i]}else P.querySelector('h2').textContent=stage===1?'Shaka shaka':'Sorpresaaa';actions();if(!r)fallback()}
actions()
function fallback(){el.style.display='none';let n=$('flat')||document.createElement('div');n.id='flat';n.className='big';n.innerHTML=stage===3?[artTag(0),artTag(1),null,null,null,null,pair][i]||'<img alt="'+toys[i]+'" src="figuras/'+i+'.png">':stage===2?'¿Qué será?':coverImage(k);el.before(n)}
try{r=new THREE.WebGLRenderer({canvas:el,alpha:true,antialias:true})}catch{fallback();return}
let T=THREE,scene=new T.Scene,cam=new T.PerspectiveCamera(34,320/300,.1,50);cam.position.set(0,1.6,6);cam.lookAt(0,0,0);r.setSize(640,600,false);scene.add(new T.HemisphereLight(0xfffaff,0xffc4ba,2));let light=new T.DirectionalLight(0xfff5df,2.4);light.position.set(3,6,5);scene.add(light)
var root=new T.Group,pack=new T.Group,model=new T.Group;scene.add(root);root.add(pack,model)
function mesh(parent,geo,col,x,y,z){let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:.48}));m.position.set(x,y,z);parent.add(m);return m}
if(!opened){lid=packageToy(T,pack,k,mesh);root.rotation.y=-.45}
function ball(x,y,z,w,h,l,c){let m=mesh(model,new T.SphereGeometry(1,28,20),c,x,y,z);m.scale.set(w,h,l);return m}

mesh(model,new T.CylinderGeometry(1.16,1.25,.23,48),0x579e91,0,-1.18,0)
if(i===6){for(let a of [-1,1]){let mat=new T.MeshBasicMaterial({map:new T.TextureLoader().load(duo[a<0?0:1]),transparent:true,side:T.DoubleSide});mat.map.colorSpace=T.SRGBColorSpace;let m=new T.Mesh(new T.PlaneGeometry(a<0?1.15:1.87,2.08),mat);m.position.set(a<0?-.85:.49,-.04,0);model.add(m)}}
else if(i===0||i===1)catToy(i,T,model,mesh,ball)
else if(i===5||i>=7) specialToy(i,T,model,mesh,ball)
else nuevaFigura(i,T,model,mesh,ball)
el.onpointerdown=e=>{drag=e.clientX;el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(drag===null)return;let delta=e.clientX-drag;if(stage===1||stage===2){if(Math.abs(delta)>75){drag=null;el.advance()}}else{root.rotation.y+=delta*.018;drag=e.clientX}}
el.onpointerup=el.onpointercancel=()=>drag=null
function render(t){if(stage===3&&model.scale.x<1)model.scale.setScalar(Math.min(1,model.scale.x+.045));pack.visible=stage<3;model.visible=stage===3;if(lid){lid.rotation.x=stage===2?-1.28:0;pack.position.y=stage===2?-.34:0}root.rotation.z=Math.sin(spin*4)*spin*.025;spin*=.94;root.position.y=Math.sin(t*.002)*.06;if(drag===null&&stage===0)root.rotation.y+=.0015;r.render(scene,cam);frame=requestAnimationFrame(render)}
frame=requestAnimationFrame(render);cleanup=()=>{cancelAnimationFrame(frame);scene.traverse(o=>{o.geometry?.dispose();for(let mat of [o.material].flat()){mat?.map?.dispose();mat?.dispose()}});r.dispose();r.forceContextLoss()}}
function specialToy(i,T,model,mesh,b){
 const black=0x25152b,gold=0xffb622,red=0xb80822,pink=0xff86bf,yellow=0xffdf65,brown=0x692911
 const block=(x,y,z,w,h,d,c)=>mesh(model,new T.BoxGeometry(w,h,d),c,x,y,z)
 const line=(points,r,c)=>mesh(model,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),24,r,10,false),c,0,0,0)
 if(i===5){
  b(0,.02,0,.99,.98,.97,pink)
  b(0,-.05,.972,.048,.075,.024,black)
  for(let a of [-1,1]){
   b(a*.56,-.8,.23,.46,.3,.62,red)
   b(a*.99,0,0,.39,.27,.32,pink).rotation.z=-a*.5
   b(a*.23,.35,.9,.115,.316,.084,black)
   b(a*.23,.21,.958,.09,.13,.04,0x193cce)
   b(a*.23,.48,.966,.075,.113,.04,0xffffff)
   b(a*.53,.13,.813,.135,.06,.045,0xff487a).rotation.y=a*.55
  }
 }else if(i===9){
  mesh(model,new T.CylinderGeometry(.69,.91,.85,48),yellow,0,-.64,0)
  b(0,-.32,0,.81,.25,.81,brown)
  b(0,.27,0,.83,.64,.69,yellow)
  b(0,.94,0,.34,.14,.32,0xfffbe8)
  b(0,1.14,0,.18,.18,.18,red)
  line([[0,1.27,0],[.02,1.36,0],[.09,1.43,0]],.025,0x428928)
  b(0,.28,.693,.065,.04,.04,brown)
  for(let a of [-1,1]){
   b(a*.86,.35,0,.24,.47,.26,yellow).rotation.z=a*.86
   b(a*.37,-.09,.55,.23,.17,.22,yellow)
   b(a*.31,.34,.641,.045,.055,.033,brown)
   line([[0,.26,.7],[a*.04,.17,.7],[a*.12,.17,.7],[a*.14,.23,.7]],.014,brown)
  }
 }else if(i===7){
  const green=0x007348,face=0xffceaa
  mesh(model,new T.CylinderGeometry(.44,.97,1,32),green,0,-.48,-.32)
  b(0,-.6,0,.59,.51,.53,green)
  b(0,-.36,.28,.46,.39,.31,black)
  b(0,.29,0,.8,.76,.68,gold)
  b(0,.19,.37,.63,.55,.42,face)
  b(0,.71,.52,.45,.16,.19,gold)
  for(let a of [-1,1]){
   b(a*.64,.02,-.23,.2,.53,.31,black)
   b(a*.29,.22,.756,.087,.11,.04,brown)
   b(a*.28,.42,.73,.15,.04,.045,black).rotation.z=a*.13
   b(a*.56,-.54,.22,.18,.3,.2,face).rotation.z=a*.48
   b(a*.48,-.83,.49,.21,.23,.26,gold)
   line([[0,-.45,.605],[a*.35,-.28,.55]],.035,gold)
   for(let j=0;j<=26;j++){
    let t=j/26,r=.152-.131*t
    b(a*(.49+.25*Math.sin(t*3.4)-.16*t),.69+.8*t,.47-.13*t,r,r,r,gold)
   }
  }
  line([[-.1,.05,.775],[0,.035,.78],[.1,.05,.775]],.014,brown)
 }else{
  b(0,.3,0,.91,.92,.79,red)
  b(0,-.66,0,.48,.43,.41,red)
  b(0,-.63,.414,.15,.15,.04,0xaaffff)
  const shape=new T.Shape()
  const outline=[[-.71,.53],[-.48,.7],[-.14,.45],[.14,.45],[.48,.7],[.71,.53],[.71,-.18],[.42,-.57],[.32,-.7],[-.32,-.7],[-.42,-.57],[-.71,-.18]]
  outline.forEach(([x,y],j)=>j?shape.lineTo(x,y):shape.moveTo(x,y))
  shape.closePath()
  mesh(model,new T.ExtrudeGeometry(shape,{depth:.27,bevelSize:.04,bevelThickness:.05,bevelSegments:5}),0xe7a747,0,.32,.51)
  for(let a of [-1,1]){
   block(a*.37,.38,.84,.43,.103,.04,0x81edff).rotation.z=a*.12
   b(a*.85,.31,0,.09,.26,.23,0xa51c28)
   b(a*.48,-.66,0,.17,.31,.21,red)
   b(a*.28,-.94,.12,.21,.14,.28,red)
  }
  block(0,-.13,.835,.49,.036,.03,black)
 }
}
