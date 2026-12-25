const prints=artFiles.map(src=>{let img=new Image;img.src=src;return img})
const palettes=[
 ['#85dafa','#338998','Laguna'],['#ffb5c7','#ca4669','Fresitas'],['#c1b4f7','#7352ad','Lavanda'],
 ['#92e1c7','#168574','Menta'],['#ffcc83','#d6704a','Miel'],['#97c4fe','#3956a0','Medianoche'],
 ['#ffadb1','#aa3a53','Cerezas'],['#f4d992','#ad6438','Galletitas'],['#b8e1ef','#437894','Nevada'],['#e7bff8','#ab4d90','Caramelo']]
function artTag(i){return '<img src="'+artFiles[i]+'" alt="'+['Piti','Cebo','Kirby','Purin'][i]+'">'}
function coverButton(i){let k=(d.toys.length*3+i)%10;return btn(coverImage(k),'box('+i+')','carton')}
function coverImage(k){return '<img class="cover" src="'+illustrate(k,0).toDataURL()+'" alt="'+palettes[k][2]+'">'}
function illustrate(k,side){
 const [light,deep,title]=palettes[k],c=document.createElement('canvas');c.width=480;c.height=720
 const g=c.getContext('2d')
 function rect(x,y,w,h,col,r=0){g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function oval(x,y,w,h,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
 function type(s,x,y,size,col,outline=0){g.font='900 '+size+'px "Trebuchet MS",sans-serif';g.textAlign='center';g.lineJoin='round';if(outline){g.strokeStyle='#fff5c9';g.lineWidth=outline;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y)}
 function art(i,x,y,w,h){let img=prints[i];if(!img.naturalWidth)return;let f=Math.min(w/img.width,h/img.height);g.drawImage(img,x-img.width*f/2,y-img.height*f/2,img.width*f,img.height*f)}
 rect(0,0,480,720,light)
 for(let x=0;x<480;x+=48)for(let y=0;y<720;y+=48)oval(x,y,6,6,'#ffffff66')
 if(side){
 rect(0,0,480,720,'#fff1c2')
 for(let i=0;i<720;i+=48){rect(i,0,22,720,'#e7ad4466');rect(0,i,480,22,'#e7ad4466')}
 rect(15,30,450,660,'#fffaf0e8',32)
 type('Colección de Ela',240,105,43,deep)
 for(let j=0;j<4;j++){let x=130+j%2*219,y=216+Math.floor(j/2)*194;art(j,x,y,171,142);type(['Piti','Cebo','Kirby','Purin'][j],x,y+93,29,'#65404a')}
 type('+ 6 sorpresas',240,572,38,deep);type(' UNA SECRETA ',240,641,26,'#88533b')
 return c
 }
 rect(16,16,448,688,'#fff9dc',34)
 g.save();g.beginPath();g.roundRect(22,22,436,676,30);g.clip()
 let sky=g.createLinearGradient(0,0,0,630);sky.addColorStop(0,light);sky.addColorStop(.63,'#fff9e7');sky.addColorStop(1,light)
 rect(0,0,480,720,sky)
 for(let j=0;j<35;j++)oval((j*67+k*25)%480,140+j*47%400,3+j%6,3+j%6,'#ffffffaa')
 for(let j of [0,1,2])oval(77+j*205,553-j%2*28,200,106,j===1?'white':light)
 oval(240,502,133,18,'#50295b22')
 art(k%4,240,355,373,335)
 for(let j=0;j<12;j++){let x=j*42,y=570-65*Math.cos(j*.58);for(let h=0;h<5;h++)oval(x+19*Math.sin(h*1.257),y+19*Math.cos(h*1.257),15,15,['#ffaac8','#c2aff9','#ffefaf'][j%3]);oval(x,y,10,10,'#fff9da')}
 oval(240,711,330,119,deep)
 type('Cevichito',240,110,84,deep,15);type(' '+title.toUpperCase()+' ',240,164,28,deep,7)
 type('BLIND BOX   •   10 FIGURAS',240,649,26,'white');type('PANCITO    /    NAVIDAD 2026',240,681,18,'#ffefb9')
 g.restore();return c
}
function packageToy(T,pack,k,mesh){
 const [light]=palettes[k]
 function print(side){
  let map=new T.CanvasTexture(illustrate(k,side));map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshStandardMaterial({map,roughness:.78})
 }
 let side=print(1),front=print(0),plain=new T.MeshStandardMaterial({color:light})
 const body=new T.Mesh(new T.BoxGeometry(1.63,2.44,1.32),[side,side,plain,plain,front,side]);pack.add(body)
 const hinge=new T.Group;pack.add(hinge);hinge.position.set(0,1.22,-.66)
 mesh(hinge,new T.BoxGeometry(1.65,.045,1.34),light,0,0,.66)
 mesh(hinge,new T.BoxGeometry(.56,.018,.35),0xffdf87,0,.026,.66)
 return hinge
}
function catToy(i,T,model,mesh,b){
 const fur=i?0x68697b:0xe68532,bib=i?0x68697b:0xfff7e8,ink=0x2c1e2a
 function curve(p,r,c){return mesh(model,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),24,r,12,false),c,0,0,0)}
 const tail=new T.CatmullRomCurve3([[-.5,-.31,-.61],[-.89,.04,-.72],[-1.07,.54,-.6],[-1.32,.88,-.35],[-1.32,1,-.31]].map(v=>new T.Vector3(...v)))
 mesh(model,new T.TubeGeometry(tail,44,.091,16,false),fur,0,0,0)
 b(-1.32,1,-.31,.091,.091,.091,fur)
 if(!i)for(let t of [.28,.42,.56,.7,.84]){let m=mesh(model,new T.CylinderGeometry(.094,.094,.046,24),0xa94a18,0,0,0);m.position.copy(tail.getPoint(t));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tail.getTangent(t))}
 b(-.14,-.28,-.18,.48,.43,.87,fur).rotation.y=.59
 b(.18,-.36,.31,.39,.41,.37,bib)
 for(let a of [-1,1]){
 for(let rear of [0,1]){
 let x=(rear?-.48:.18)+a*.24,z=(rear?-.55:.34)+a*(rear?-.13:-.09)
 let foot=x+(rear?-.055:.035),fz=z+(a===1&&!rear?.18:.015)
 curve([[x,-.34,z],[x,-.62,z],[foot,-.93,fz]],.137,bib)
 b(foot,-.953,fz+.026,.144,.113,.174,bib)
 }
 }
 b(.19,-.023,.35,.421,.093,.404,i?0x338e91:0xb52138)
 b(.19,-.094,.754,.061,.067,.061,0xffbf48)
 const x=.2
 b(x,.521,.404,.718,.642,.609,fur)
 if(!i){
 b(x,.33,.493,.533,.394,.535,bib)
 b(x,.61,.9,.126,.402,.14,bib)
 for(let a of [-1,1])for(let j=0;j<2;j++)b(x+a*(.2+.13*j),1.022-.062*j,.666,.042,.154,.082,0xab501d).rotation.z=a*.39
 }
 for(let a of [-1,1]){
  const ear=mesh(model,new T.ConeGeometry(.246,.56,28),fur,x+a*.49,1.044,.404);ear.rotation.z=-a*.39;ear.scale.z=.75
  b(x+a*.504,1.016,.529,.088,.15,.042,i?0xa97d89:0xffb095).rotation.z=-a*.39
  const eye=x+a*.31
  b(eye,.58,.955,.119,i?.093:.123,.049,0xe7ae4a)
  b(eye,.58,.994,.057,.084,.025,ink)
  b(eye-.022,.616,1.016,.021,.023,.009,0xffffff)
  b(eye,.746,.941,.104,.017,.018,i?ink:0x9b421e).rotation.z=a*(i?.36:-.12)
  b(x+a*.108,.367,.98,.157,.113,.087,i?0x787988:bib)
  for(let j=-1;j<=1;j++)curve([[x+a*.221,.376+j*.029,1.023],[x+a*.432,.384+j*.067,1.02],[x+a*.75,.335+j*.124,.949]],.006,i?0xfff5e1:0x674134)
  curve([[x,.37,1.077],[x+a*.059,.318,1.069],[x+a*.124,.351,1.067]],.009,ink)
 }
 b(x,.426,1.067,.076,.048,.036,i?ink:0xe67878)
}

function ticket(date){
 const [art,heading,copy,foot,stamp]=date?
 ['pinguino','ELA + PANCITO','Una hamburguesa de pollo<br>y una partida en la Switch 2','Válido por mil besitos :3','VALE 02']:
 ['cine','FUNCIÓN PARA DOS','Una sirenita, un arácnido<br>y el fin del mundo','ELA + PANCITO','CINE 01']
 return '<div class="ticket '+(date?'date':'')+'">'+drawing(art)+'<div><small>'+heading+'</small><strong>'+copy+'</strong><span>'+foot+'</span></div><aside>'+stamp+'<i></i></aside></div>'
}
function nuevaFigura(i,T,model,mesh,b){
 const ink=0x211921,cream=0xfff4e8,peach=0xff9799,honey=0xa86038,cocoa=0x51322b
 function tube(points,r,c){return mesh(model,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),24,r,9,false),c,0,0,0)}
 function fuzzy(x,y,z,w,h,l,color){
  let m=b(x,y,z,w,h,l,color)
  m.material.roughness=1
  let geo=new T.SphereGeometry(1,72,48),v=geo.attributes.position
  for(let j=0;j<v.count;j++){let a=v.getX(j),b=v.getY(j),c=v.getZ(j),s=1+.015*Math.sin(59*a+42*b)*Math.cos(71*c-33*b);v.setXYZ(j,a*s,b*s,c*s)}
  geo.computeVertexNormals();m.geometry.dispose();m.geometry=geo;return m
 }
 const sides=[-1,1]
 if(i===2){
  b(0,-.32,0,.69,.8,.49,honey)
  b(0,.59,0,.64,.66,.56,honey)
  b(0,.485,.467,.378,.39,.235,cocoa)
  b(0,.656,.676,.131,.077,.056,0x382423)
  tube([[-.105,.32,.679],[0,.344,.691],[.105,.32,.679]],.015,ink)
  for(let a of sides){
   b(a*.463,.99,.014,.116,.153,.104,cocoa).rotation.z=a*.45
   b(a*.421,.792,.365,.039,.045,.027,ink)
   b(a*.437,-.892,.152,.173,.181,.184,cocoa)
   b(a*.465,-.185,.298,.135,.185,.143,honey).rotation.z=-a*.45
   b(a*.414,-.24,.419,.112,.116,.115,cocoa)
   for(let j=-1;j<=1;j++)b(a*.44+j*.063,-.982,.29,.041,.044,.05,0x392323)
  }
  for(let j=0;j<3;j++)b(0,.124-j*.071,0,.697,.108,.568,0x754435+j*0x070504)
  for(let a of sides){
   let end=a===1?-.57:-.76
   tube([[a*.052,.13,.55],[a*.159,-.17,.58],[a*.232,end,.52]],.141,0x86513e)
   for(let k=-2;k<=2;k++){
    let dx=k*.044,z=Math.sqrt(.141**2-dx**2)
    tube([[a*.085+dx,.045,.56+z],[a*.152+dx,-.18,.58+z],[a*.23+dx,end,.52+z]],.008,0x613529)
    tube([[a*.23+dx,end,.52],[a*.23+dx,end-.079,.54]],.015,0x855140)
   }
  }
  b(0,.065,.595,.198,.138,.13,0x633627)
 }else if(i===4){
  function berry(x,y,z,s){
   const g=new T.Group;model.add(g);g.position.set(x,y,z);g.scale.setScalar(s)
   const pts=[]
   for(let j=0;j<=32;j++){let u=j/32;pts.push(new T.Vector2(.74*Math.sin(Math.PI*u)*(.97-.29*Math.cos(Math.PI*u)),-.735*Math.cos(Math.PI*u)))}
   mesh(g,new T.LatheGeometry(pts,48),0xff483c,0,0,0)
   for(let j=6;j<26;j+=4)for(let k=0;k<12;k++){
    let angle=k*Math.PI/6+j*.065,p=pts[j],q=mesh(g,new T.SphereGeometry(1,9,6),0xffdcac,(p.x-.006)*Math.cos(angle),p.y,(p.x-.006)*Math.sin(angle));q.scale.set(.023,.041,.023)
   }
   for(let j=0;j<6;j++){let a=j*Math.PI/3;mesh(g,new T.SphereGeometry(1,12,8),0x84b448,.23*Math.cos(a),.71,.23*Math.sin(a)).scale.set(.212,.055,.142)}
  }
  for(let a of sides)berry(.83*a,-.31,-.38,.79)
  berry(0,-.37,.24,1)
  b(0,.67,.16,.733,.632,.595,cream)
  b(0,.434,.221,.765,.366,.574,cream)
  for(let a of sides){
   b(a*.821,.898,0,.431,.192,.182,ink).rotation.z=-a*.32
   b(a*.331,.6,.765,.068,.091,.041,ink)
   b(a*.329,.63,.804,.014,.017,.009,0xffffff)
   b(a*.478,.491,.68,.084,.051,.036,peach)
   b(a*.565,.097,.752,.166,.323,.158,cream).rotation.z=a*.32
  }
  b(0,.541,.804,.073,.048,.041,ink)
  for(let a of [-1,0,1])b(a*.088,1.302,.242,.037,.139,.045,ink).rotation.z=-a*.78
 }else{
  const fur=0xc69872,tip=0x865236
  fuzzy(.813,-.39,-.362,.503,.3,.291,fur).rotation.z=.46
  fuzzy(1.122,-.17,-.345,.291,.292,.279,tip)
  fuzzy(0,-.56,0,.68,.52,.504,fur)
  fuzzy(0,.423,0,.937,.848,.72,fur)
  fuzzy(0,.251,.413,.785,.586,.431,cream)
  b(0,.274,.585,.55,.465,.349,0xffc4a3)
  for(let a of sides){
   fuzzy(a*.499,1.123,0,.287,.317,.23,tip)
   mesh(model,new T.ConeGeometry(.051,.307,18),cocoa,a*.612,1.46,0).rotation.z=-a*.51
   b(a*.252,.852,.626,.052,.067,.048,ink)
   b(a*.206,.622,.809,.263,.109,.082,0xffcc73).rotation.z=-a*.2
   b(a*.243,.281,.906,.126,.133,.05,cream)
   b(a*.243,.298,.931,.097,.113,.051,0x625251)
   b(a*.243,.322,.967,.068,.08,.029,ink)
   b(a*.217,.352,.997,.028,.029,.014,0xffffff)
   b(a*.345,.148,.854,.085,.044,.025,peach)
   fuzzy(a*.644,-.633,.159,.247,.289,.259,cream)
   b(a*.675,-.645,.406,.104,.089,.027,peach)
   fuzzy(a*.247,-.795,.396,.318,.275,.284,fur)
   b(a*.227,-.323,.477,.301,.094,.116,0xb91f33)
   b(a*.115,-.321,.587,.128,.089,.069,ink).rotation.z=a*.28
  }
  b(0,.809,.697,.066,.04,.042,ink)
  b(0,.11,.911,.058,.023,.023,0xad574d)
 }
}
