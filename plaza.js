function avenue(){
 const path='#ede6f5'
 rect(44,137,392,18,path)
 rect(78,240,324,16,path)
 for(let a of [91,240,389])rect(a-10,148,20,95,path)
 for(let a of [61,180,300,419])rect(a-8,124,16,20,path)
 for(let a of [10,124,240,356,470]){
    pine(a,129,10)
    for(let k=-1;k<=1;k+=2)pine(a+12*k,131,6)
 }
 for(let a of [40,142,338,440]){
    rect(a-1,163,3,18,'#503853')
    rect(a-4,156,9,9,'#452e53')
    rect(a-3,157,7,6,'#ffcf70')
    rect(a-2,157,4,5,'#fffadc')
    roof(a,151,3,'#3c3658')
    rect(a-5,155,11,2,'white')
    rect(a-4,180,9,2,'#634a70')
 }
 for(let a of [20,173,275,426])for(let j=0;j<6;j++){
    rect(a+j*6,208,3,10,'#956384');rect(a+j*6,207,3,2,'white');rect(a+j*6,211,6,2,'#956384')
 }
 for(let i=0;i<480;i+=12)pine(i,306+Math.sin(i)*5,6+i%7)
}
const visitors=[
 ['Piti Pipón','encontre las fotos de theatron je. pancito dice que esa noche estabas especialmente linda','piti',1],
 ['Cebollón','estas son de esas fotos que a pancito le gustan porque se acuerda de lo que iban hablando mientras caminaban','cebo',3],
 ['Kirby','Poyo! pancito me conto que le hacia mucha ilusion llevarte a este concierto. quieres ver la foto que guardo?','kirby',4]]
function critter(i){return artTag(i)}
function neighbors(){
 return (wide?[[123,167],[357,167],[195,195]]:[[96,112],[96,207],[96,273]]).map(([a,b],i)=>'<button class="pal" aria-label="Hablar con '+visitors[i][0]+'" style="left:'+a*100/W+'%;top:'+b*100/H+'%" onclick="move('+a+','+(b+10)+','+(7+i)+')">'+critter(i)+'</button>').join('')
}
function talk(i){
 let [n,t,file,j]=visitors[i]
 show(n,'<div class="friend">'+(i<2?artTag(i):critter(i))+'</div><p>'+t+'</p><img hidden alt="Dibujo de Pancito" src="dibujos/'+file+'.png" onload="this.hidden=false"><br>'+go('A verrrr','reel('+j+',0)'))
}
const groups=[
 ['La marcha',[1,19],["me acuerdo de lo feliz que estaba yo ese dia de poder ir de tu mano","me gusta mucho esta foto ahahahaha. entre toda esa gente se te veia el pelo azul desde lejitos"]],
 ['Theatron',[2,3,4,5,6,7,13],["estabas tan linda esa noche ela. me acuerdo que te miraba y pensaba mucho eso","me gusta que aun en las fotos que me quedaron movidas se alcanza a ver cuando te estas riendo","esta me gusta mucho. me acuerdo de como me sonreias mientras bailabamos","me dieron ganas de volver a salir a bailar contigo escuchando a feid je","cuando escucho a latin mafia me acuerdo mucho de esa noche contigo","yo queria que me quedara alguna foto donde se viera lo feliz que te veia yo","amo cuando te ries asi y se te cierran los ojitos. se te ven todos tus dientes lindos :3"]],
 ['Nuestra cita UwU',[9,10,11],["me acuerdo que con esa luz se te veian muy lindos los ojos","sigo pensando en las gyosas y me da risa que tu sigas pensando en tus cosos de cangrejo ahahahaha","me gustaria volver a esa noche. te veias tan feliz amor"]],
 ['Caminando contigo',[8,12,14],["me gusta mucho caminar contigo y que me vayas contando tus cosas","me acuerdo de ir detras tuyo intentando que se viera el azul de tu pelo en la foto je","ahora que veo esta me acuerdo de lo bien que me senti esa noche caminando contigo"]],
 ['Candlelight',[15],["me acuerdo de lo concentrada que estabas y de como te cambiaba la cara cuando empezaba otra cancion. me hizo muy feliz verte asi"]],
 ['Mis foticos favoritas',[16,17,18],["me encanta tu sonrisa en esta. me gustan mucho tus dientes ela","ahahahaha me acuerdo que te tapabas la cara y yo igual te seguia tomando fotos porque me encantaba como te reias","no se si te lo he dicho pero me gustan mucho tus cejas. aca se te ven muy lindas"]]]
groups.push(['Bucaramanga',[21,22,23],["yo disque tomandole foto a la comida y cuando la vuelvo a ver me fijo es en el pedacito que sales tu je","cuando te dibuje con el delantal queria que me quedaran bien tus cejas. me encanta como se te ven con las gafas","me dieron ganas de volver a comer alla contigo. ame esos dias en bucaramanga"]])
function snapshot(n){return '<img class="print" alt="Foto '+n+' de Pancito" src="fotos/r'+n+'.jpg">'}
function rolls(){return '<div class="rolls">'+groups.map(([name,ids],i)=>btn(snapshot(ids[0])+'<br>'+name,'reel('+i+',0)')).join('')+'</div><p>Otros recuerdos</p>'}
function reel(i,k,route=0){
 let [name,ids,t]=groups[i]
 show(name,'<div class="reel">'+snapshot(ids[k])+'<div><small>FOTO '+(k+1)+' / '+ids.length+'</small><p>'+t[k]+'</p>'+
 (ids.length>1&&route!==1?btn('Anterior','reel('+i+','+(k+ids.length-1)%ids.length+','+route+')')+btn('Siguiente','reel('+i+','+(k+1)%ids.length+','+route+')'):'')+'<br>'+
 (route===1&&k<ids.length-1?go('Otra fotico','reel('+i+','+(k+1)+',1)'):route===2?btn('Volver al paseo','story('+(i===0?4:5)+',6)'):route?go('Más del viaje','story(7,11)'):btn('Ver álbum','album()'))+'</div></div>')
}
function photo(i){
 let j=({4:0,5:1,6:4})[i]
 return j===undefined?'<div class="friend">'+artTag(i%4)+'</div>':snapshot(groups[j][1][i===5?2:0])+(i!==6?'<br>'+btn('Ver el rollo','reel('+j+',0,2)'):'')
}
function smile(){show('Del otro lado de la cámara', '<div class="reel">'+snapshot(20)+'<div class="dedica"><p>Solo a ti te puedo mirar con esa cara de atontada amor, nunca tengo que fingir contigo. todo lo que siento por ti creo que es imposible no verse en mi cara y sentirse en mis palabras.</p><p>pero si en algun momento se queda corto eso, te amo daniela. te amo tanto que siento que sin ti no puedo estar y solo tu me puedes hacer tan feliz como lo soy en estos momentos.</p><p>solo por ti dejaria todo a un lado. y solo por ti siento tanta seguridad de que te amo y voy a ir por ti a donde sea. sin importar que. se que no es bueno prometer este tipo de cosas, pero lo siento absolutamente genuino en mi, asi que te lo prometo ela.</p>'+go('¿Otra cita mañana?','tomorrow()')+'</div></div>')}
const tracks=['playland','cajitas','fotocabina','cine','candlelight','the-way','casita']
let current=-1
function track(i){
 current=i
 const s=$('song'),file='audios/'+(tracks[i]||'inicio')+'.mp3'
 if(s.getAttribute('src')!==file)s.src=file
 s.volume=.35
 if(!d.muted&&s.paused)s.play().catch(()=>{})
}
function sound(){let s=$('song');d.muted=!s.paused;save();if(d.muted)s.pause();else track(current)}
addEventListener('DOMContentLoaded',()=>{
 const s=$('song'),update=()=>$('music').textContent=s.paused?'Activar música':'Pausar música'
 s.onplaying=s.onpause=update;update();track(-1)
})
addEventListener('keydown',e=>{
 if(!live)return
 if(P.innerHTML){if(e.key==='Escape')city();return}
 let dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key]
 if(dir){e.preventDefault();move(Math.max(16,Math.min(W-16,x+dir[0]*14)),Math.max(82,Math.min(H-15,y+dir[1]*14)))}
})
