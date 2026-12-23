import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const $=q=>document.querySelector(q),PI=Math.PI,clamp=T.MathUtils.clamp,V=T.Vector3,S=new T.Scene(),cam=new T.OrthographicCamera(-4,4,3,-3,.1,80),R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),cv=R.domElement
document.body.prepend(cv);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
cam.position.set(-5,8,13);cam.lookAt(0,1.14,0);cam.updateMatrixWorld()
function resize(){let aspect=innerWidth/innerHeight,h=Math.max(6.85,8.35/aspect);cam.top=h*.5;cam.bottom=-h*.5;cam.right=h*aspect/2;cam.left=-cam.right;cam.updateProjectionMatrix();R.setPixelRatio(Math.min(1.7,devicePixelRatio));R.setSize(innerWidth,innerHeight);render()}
let scheduled=false;function render(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;R.render(S,cam)})}}
function grp(p=S){let o=new T.Group;p.add(o);return o}
let seed=34;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function tex(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;let a=c.getContext('2d');draw(a,w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function fill(a,c,x,y,w,h){a.fillStyle=c;a.fillRect(x,y,w,h)}
function dot(a,c,x,y,r){a.beginPath();a.arc(x,y,r,0,2*PI);a.fillStyle=c;a.fill()}
const mats={},geos={}
function mesh(p,geo,x,y,z,c){let key=c.uuid||c;let mat=c.isMaterial?c:mats[key]??=new T.MeshStandardMaterial(c.isTexture?{map:c,roughness:.83}:{color:c,roughness:.58});let o=new T.Mesh(geo,mat);o.position.set(x,y,z);p.add(o);o.castShadow=o.receiveShadow=true;return o}
function box(p,x,y,z,w,h,d,c,r=0){let k=[w,h,d,r].join();return mesh(p,geos[k]??=(r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d)),x,y,z,c)}
function ball(p,x,y,z,w,h,d,c){let o=mesh(p,geos.ball??=new T.SphereGeometry(1,24,16),x,y,z,c);o.scale.set(w,h,d);return o}
function cyl(p,x,y,z,r,h,c,b=r){let k='c'+[r,h,b];return mesh(p,geos[k]??=new T.CylinderGeometry(r,b,h,32),x,y,z,c)}
const wood=tex(512,256,(a,w,h)=>{fill(a,'#cc7846',0,0,w,h);for(let i=0;i<700;i++){let y=rand()*h;fill(a,i%2?'#82341b24':'#ffca7b33',rand()*w-130,y,rand()*350,rand()*2)}})
function cloth(color,rib=false){return tex(512,512,a=>{fill(a,color,0,0,512,512);for(let i=0;i<512;i+=rib?9:3){fill(a,'#41183926',i,0,rib?3:1,512);fill(a,'#fff4f328',i+1,0,1,512);fill(a,'#fff7e619',0,i,512,1)}for(let i=0;i<30000;i++)fill(a,'#37143918',rand()*512,rand()*512,1.5,1.5)})}
const cream='#ffe8c6',pink='#ec7164',purple=cloth('#9983c5',true),rose=cloth('#ec8889'),olive='#538158',dark='#743335',honey='#e6a35a',milk=cloth('#ffe9cf'),gold='#ffb632',plum='#943957',blue='#4f569c'
let room=grp(),wall='#ffaf97',X=3,Z=2,H=3.25
box(room,0,-.132,0,6.2,.2,4.2,'#a34f37',.033)
for(let j=0;j<16;j++){let x=-3;while(x<2.999){let w=Math.min(3-x,x===-3?.55+rand()*1.6:1.65+rand()*.92);let o=box(room,x+w/2,-.021,-1.875+j*.25,w-.004,.042,.248,wood,.004);o.material=o.material.clone();o.material.color.setScalar(.68+.32*rand());x+=w}}
let walls=[];function back(x,y,w,h){walls.push(box(room,x,y,-2.08,w,h,.16,wall))}
back(-2.57,H/2,.86,H);back(1.53,H/2,3.1,H);back(-1.08,.5,2.12,1);back(-1.08,3.085,2.12,.33)
walls.push(box(room,3.08,H/2,0,.16,H,4,wall));box(room,0,.071,-1.98,6,.14,.04,wood);box(room,2.98,.07,0,.04,.14,4,wood)
for(let x of [-2.14,-1.08,-.02])box(room,x,1.96,-2,.065,2,.115,wood,.009)
for(let y of [1,1.96,2.92])box(room,-1.08,y,-2,2.2,.065,.115,wood,.012)
box(room,-1.08,.98,-1.94,2.33,.085,.36,honey,.016)
const view=tex(800,760,a=>{
 let g=a.createLinearGradient(0,0,0,760);g.addColorStop(0,'#91c8e1');g.addColorStop(.55,'#fff3d6');g.addColorStop(1,'#fad1b4');fill(a,g,0,0,800,760)
 for(let i=0;i<38;i++)dot(a,'#fff9e760',rand()*800,212+rand()*55,rand()*42)
 for(let i=0;i<12;i++){let x=i*80-50,y=380+rand()*110;fill(a,'#e8beb4',x,y,105,350);fill(a,'#cd9196',x-4,y,112,15);for(let j=0;j<3;j++)for(let k=0;k<2;k++)fill(a,'#9987a2',x+14+k*37,y+27+j*55,18,31)}
 for(let i=0;i<600;i++){let x=rand()*800,y=rand()*760;if(y>560+Math.sin(x*.013)*45||x<135+80*Math.cos(y*.012)||x>720+60*Math.sin(y*.018)){dot(a,['#a7aa71','#e3ce83','#f7b98a','#8e9c68','#ffc498'][i%5],x,y,8+rand()*29)}}
})
let outside=mesh(room,new T.PlaneGeometry(2.65,2.55),-.87,1.69,-2.55,new T.MeshBasicMaterial({map:view}));outside.castShadow=false
const gleam=tex(400,400,a=>{fill(a,'#ffebda16',0,0,400,400);a.rotate(.45);for(let x of [146,187,403])fill(a,'#fffdeb50',x,-400,x===146?31:9,920)})
let glass=mesh(room,new T.PlaneGeometry(2.12,1.92),-1.08,1.96,-2.007,new T.MeshPhysicalMaterial({transparent:true,opacity:.85,map:gleam,roughness:.06,clearcoat:1,depthWrite:false}));glass.castShadow=false;glass.renderOrder=1
const haze=tex(320,288,a=>{fill(a,'#968980d9',0,0,320,288);for(let i=0;i<9000;i++)dot(a,i%2?'#fffad629':'#67564127',rand()*320,rand()*288,rand()*1.7);for(let j=0;j<42;j++)fill(a,'#76665a22',rand()*320,rand()*288,rand()*5,rand()*60)})
const grime=mesh(room,new T.PlaneGeometry(2.12,1.92),-1.08,1.96,-1.994,new T.MeshBasicMaterial({map:haze,transparent:true,depthWrite:false}));grime.castShadow=false;grime.renderOrder=2
let shafts=grp()
for(let i=0;i<8;i++){
 let y=1.14+i*.233
 let geo=new T.PlaneGeometry(2.09,1),pos=geo.attributes.position
 for(let j=0;j<4;j++){let t=pos.getY(j)<0?1:0;pos.setXYZ(j,pos.getX(j)-1.08+t*y*.62,y*(1-t)+.012,-1.96+t*y*1.24)}
 let beam=tex(128,128,a=>{for(let x=0;x<128;x++){let b=Math.min(1,Math.min(x,128-x,Math.abs(64-x))/9)*(.5+rand()*.5);let g=a.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,222,155,'+b+')');g.addColorStop(1,'rgba(255,192,93,0)');fill(a,g,x,0,1,128)}})
 let o=mesh(shafts,geo,0,0,0,new T.MeshBasicMaterial({map:beam,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,opacity:.095}));o.castShadow=false;o.renderOrder=3
}

for(let j=0;j<15;j++)for(let [x,z] of [[3.077,2],[-3,-2.073]])box(room,x,(j+.5)*H/15,z,.17,H/15-.007,.17,j%3?'#da7960':'#ef9175',.014)
S.add(new T.HemisphereLight(0xffecd9,0xffb59f,1.43));let sun=new T.DirectionalLight(0xffe3a7,8);sun.position.set(-3.72,6,-7.44);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.009;sun.shadow.bias=-.00048;S.add(sun)
let soft=new T.DirectionalLight(0xffe9e4,1.18);soft.position.set(-3,4,5);S.add(soft)
let spot=new T.PointLight(0xffaa60,3,5);spot.position.set(-1.1,1.8,-1.53);S.add(spot)
const items=[],cats=['家具','织物','挂画','日用品','收藏'],all=grp()
function add(n,k,w,d,fn,top=0){let p=grp(all);fn(p);p.visible=false;let m={n,k,w,d,p,top,id:items.length,angle:0,at:null};p.userData.item=m;items.push(m);return m}
function legs(p,w,d,h,c=dark){for(let i of [-1,1])for(let j of [-1,1])cyl(p,i*w/2,h/2,j*d/2,.048,h,c,.036)}
add('沙发',0,1.94,.89,p=>{legs(p,1.58,.63,.22);box(p,0,.285,0,1.89,.32,.84,purple,.13);for(let i of [-1,1]){box(p,.845*i,.48,0,.25,.59,.88,purple,.115);box(p,.36*i,.46,.08,.717,.224,.68,purple,.094);box(p,.43*i,.77,-.316,.91,.73,.27,purple,.13).rotation.x=-.12}},.575)
add('单人床',0,1.19,2.08,p=>{legs(p,1,.18+1.6,.27,wood);box(p,0,.24,0,1.19,.22,2.07,wood,.044);box(p,0,.44,0,1.18,.26,2.05,milk,.105);box(p,0,.56,.34,1.215,.19,1.44,rose,.08);box(p,0,.655,-.282,1.21,.09,.24,milk,.04);box(p,0,.638,-.695,.93,.21,.43,milk,.10).rotation.x=-.14;box(p,0,.733,.7,1.225,.076,.43,cloth('#d45770',true),.035)},.66)
add('书桌',0,1.73,.76,p=>{legs(p,1.48,.54,.83,wood);box(p,0,.8,0,1.7,.21,.71,wood,.034);box(p,0,.933,0,1.73,.078,.76,honey,.024);for(let i of [-1,1]){box(p,i*.414,.8,.36,.81,.175,.045,honey,.018);ball(p,i*.414,.8,.4,.038,.038,.04,dark)}},.973)
add('软垫椅',0,.54,.59,p=>{legs(p,.4,.38,.5);box(p,0,.5,0,.54,.14,.53,rose,.065);box(p,0,.8,-.24,.52,.55,.105,rose,.05)},.57)
add('莓果柜',0,1.38,.53,p=>{legs(p,1.12,.36,.18);box(p,0,.546,0,1.38,.82,.51,plum,.062);for(let i of [-1,1]){box(p,i*.33,.544,.251,.65,.76,.035,'#ad4d62',.017);ball(p,i*.07,.55,.291,.034,.034,.034,gold)}},.96)
add('小圆几',0,.56,.56,p=>{cyl(p,0,.257,0,.116,.50,pink,.2);cyl(p,0,.53,0,.28,.075,pink)},.57)
let rug=tex(768,512,a=>{fill(a,'#ffe7bf',0,0,768,512);a.lineWidth=65;a.strokeStyle='#9382c3';a.beginPath();a.moveTo(240,-20);a.bezierCurveTo(180,155,620,310,425,540);a.stroke();for(let [x,y,r,c] of [[165,325,58,pink],[585,136,41,blue]]){for(let i=0;i<6;i++)dot(a,c,x+Math.cos(i*PI/3)*r*1.22,y+Math.sin(i*PI/3)*r*1.22,r*.8);dot(a,gold,x,y,r*.5)}for(let i=0;i<36000;i++)fill(a,'#75382219',rand()*768,rand()*512,2,2)})
add('花朵地毯',1,2,1.34,p=>{box(p,0,.012,0,2,.024,1.34,rug,.012)})
for(let [n,c] of [['杏色抱枕',milk],['珊瑚抱枕',rose],['青绿抱枕',cloth('#619681')]])add(n,1,.425,.25,p=>box(p,0,.204,0,.42,.41,.19,c,.094).rotation.x=-.26)
add('软拖鞋',1,.39,.34,p=>{for(let i of [-1,1]){ball(p,i*.097,.048,0,.085,.045,.173,milk);ball(p,i*.097,.091,-.06,.087,.066,.097,rose)}})
for(let j=0;j<7;j++){let w=[.72,.61,.34,.27,.25,.29,.41][j],h=w*1.22,t=tex(300,366,a=>{fill(a,[cream,'#ffcb9f','#f99376','#dfa1af'][j%4],0,0,300,366);if(j%2){dot(a,cream,197,96,48);dot(a,'#cb645b',35,332,195);dot(a,blue,290,411,222)}else for(let i=0;i<3;i++){let x=64+i*84,y=i===1?92:199;fill(a,olive,x,y,6,366-y);for(let k=0;k<6;k++)dot(a,i===1?pink:gold,x+31*Math.sin(k*PI/3),y+31*Math.cos(k*PI/3),20);dot(a,dark,x,y,13)}})
add(['花园','晚霞','雏菊','山谷','花束','远山','春日'][j],2,w,.048,p=>{box(p,0,h*.5,0,w,h,.043,j<2?wood:cream,.01);mesh(p,new T.PlaneGeometry(w*.89,h*.9),0,h*.5,.023,new T.MeshBasicMaterial({map:t}))})}
for(let j=0;j<4;j++)add(['画集','日记','诗册','素描本'][j],3,.32,.25,p=>{box(p,0,.045,0,.31,.07,.24,cream);for(let y of [.01,.08])box(p,0,y,0,.32,.015,.25,[olive,blue,pink,honey][j])},.09)
add('咖啡杯',3,.21,.18,p=>{cyl(p,0,.09,0,.09,.18,cream,.075);cyl(p,0,.18,0,.077,.005,dark);mesh(p,new T.TorusGeometry(.057,.014,8,24),.093,.105,0,cream)})
add('收音机',3,.52,.22,p=>{box(p,0,.17,0,.52,.34,.22,wood,.05);box(p,0,.17,.112,.464,.278,.018,cream,.009);for(let i=0;i<11;i++)box(p,-.19+i*.024,.17,.13,.013,.18,.012,dark);for(let y of [.105,.229])cyl(p,.148,y,.141,.047,.055,plum).rotation.x=PI/2})
add('铅笔筒',3,.18,.18,p=>{cyl(p,0,.1,0,.084,.2,blue);for(let i=0;i<7;i++)cyl(p,rand()*.08-.04,.241,rand()*.08-.04,.012,.23+rand()*.11,i%2?gold:pink).rotation.z=rand()*.55-.28})
for(let j=0;j<3;j++)add(['绿萝','小橘树','雏菊花瓶'][j],4,.34,.32,p=>{cyl(p,0,.139,0,.145,.27,[pink,cream,honey][j],.113);for(let i=0;i<11;i++){let a=6.28*i/11,x=Math.sin(a)*.154,z=Math.cos(a)*.154,h=.4+rand()*.25;cyl(p,x*.5,(h+.2)/2,z*.5,.008,h-.18,olive).quaternion.setFromUnitVectors(new V(0,1,0),new V(x,h-.2,z).normalize());ball(p,x,h,z,.078,.116,.051,j===2?i%2?cream:gold:olive).rotation.z=-x*5;if(j===1&&i%3===0)ball(p,x,h,z+.06,.049,.05,.049,gold)}})
add('小熊',4,.37,.28,p=>{ball(p,0,.156,0,.154,.175,.12,honey);ball(p,0,.364,0,.18,.154,.139,honey);for(let i of [-1,1]){ball(p,.12*i,.473,0,.065,.067,.05,honey);ball(p,.07*i,.38,.127,.017,.022,.015,dark);ball(p,.106*i,.072,.097,.074,.068,.061,cream)}ball(p,0,.324,.14,.073,.054,.023,cream);ball(p,0,.337,.163,.023,.016,.014,dark)})
add('相机',4,.31,.19,p=>{box(p,0,.106,0,.31,.212,.136,'#383041',.02);box(p,0,.18,0,.31,.057,.139,cream);for(let i=0;i<2;i++)cyl(p,0,.096,.096+i*.03,.085-i*.022,.046,i?blue:cream).rotation.x=PI/2})
add('唱片',4,.34,.34,p=>{cyl(p,0,.022,0,.17,.034,'#302637');cyl(p,0,.043,0,.06,.01,pink)})
let sh=tex(96,96,a=>{let g=a.createRadialGradient(48,48,1,48,48,48);g.addColorStop(0,'#501718aa');g.addColorStop(.62,'#56121155');g.addColorStop(1,'#61112200');fill(a,g,0,0,96,96)})
for(let o of items){if(o.k===2||o.id===6)continue;let shade=mesh(o.p,new T.PlaneGeometry(o.w*1.5,o.d*1.5),0,.003,0,new T.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false}));shade.rotation.x=-PI/2;shade.castShadow=false;shade.raycast=()=>{}}
const mop=grp();box(mop,0,.061,0,.76,.09,.31,milk,.04);box(mop,0,.122,0,.66,.064,.216,'#6eb9ae',.024);cyl(mop,0,.714,.166,.036,1.22,honey).rotation.x=.27;cyl(mop,0,1.27,.317,.048,.245,'#5c928a').rotation.x=.27
let dust=tex(600,400,a=>{fill(a,'rgba(124,111,109,.76)',0,0,600,400);for(let i=0;i<480;i++)dot(a,i%2?'#ded0bd14':'#493b3811',rand()*600,rand()*400,rand()*32);for(let i=0;i<14500;i++)dot(a,i%2?'#f3dec759':'#50382b61',rand()*600,rand()*400,rand()*1.28)})
let dirt=mesh(S,new T.PlaneGeometry(6,4),0,.006,0,new T.MeshStandardMaterial({map:dust,transparent:true,depthWrite:false}));dirt.rotation.x=-PI/2;dirt.castShadow=false
const ctx=dust.image.getContext('2d'),ray=new T.Raycaster(),floor=new T.Plane(new V(0,1,0),0),key='Nestie-v3',hud=$('#hud'),bar=$('#bottom'),spin=$('#spin'),hint=$('#hint')
let clean=false,cat=-1,selected=null,drag=null,last=null,history=[],timer,changed=false,dx=0,dz=0,mode='floor',index=-1
function info(msg){clearTimeout(timer);hint.textContent=msg;hint.hidden=false;timer=setTimeout(()=>hint.hidden=true,2300)}
function point(e){ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-2*e.clientY/innerHeight},cam)}
function project(pl=floor){return ray.ray.intersectPlane(pl,new V())}
const rag=grp(),brush=grp(),palette=['#ffaf97','#ffe59e','#ffc187','#fffaf4'],labels=['粉色','淡黄','淡橘','白色']
box(rag,0,0,0,.44,.32,.078,cloth('#73c6c2'),.038);box(rag,.12,0,.045,.027,.313,.009,cream);rag.rotation.z=.21;rag.position.set(-1.54,1.45,-1.85)
const nap=box(brush,0,0,0,.66,.192,.175,cream,.085)
box(brush,.355,-.098,.01,.029,.24,.038,dark);box(brush,.172,-.204,.01,.395,.034,.035,dark);box(brush,0,-.31,.01,.034,.23,.035,dark);box(brush,0,-.523,.01,.111,.37,.11,olive,.04)
brush.position.set(1.57,2,-1.84)
let stage=0,shade=0,down=false,priorPoint=null,swipe=0
const rightPlane=new T.Plane(new V(-1,0,0),3),rearPlane=new T.Plane(new V(0,0,1),2)
const coats=[600,400].map(w=>tex(w,325,()=>{}))
for(let o of walls){
 let side=o.position.x>3?1:0,g=o.geometry.clone(),uv=g.attributes.uv,p=g.attributes.position
 for(let j=0;j<uv.count;j++)uv.setXY(j,side?(o.position.z+p.getZ(j)+2)/4:(o.position.x+p.getX(j)+3)/6,(p.getY(j)+o.position.y)/H)
 o.geometry=g;o.material=new T.MeshStandardMaterial({color:'#dbc3b4'})
 let painted=mesh(room,g,o.position.x,o.position.y,o.position.z,new T.MeshStandardMaterial({map:coats[side],transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:false}));painted.castShadow=false
}
function paintAll(){for(let t of coats){fill(t.image.getContext('2d'),palette[shade],0,0,t.image.width,325);t.needsUpdate=true}}
function choose(j){if(shade!==j){shade=j;for(let t of coats){let a=t.image.getContext('2d');a.globalCompositeOperation='source-in';fill(a,palette[j],0,0,t.image.width,325);a.globalCompositeOperation='source-over';t.needsUpdate=true}}
 nap.material=new T.MeshStandardMaterial({color:palette[j]});document.querySelectorAll('#colors button').forEach((b,i)=>b.classList.toggle('pick',i===j));render()}
labels.forEach((name,j)=>{let b=document.createElement('button');b.innerHTML='<i style="background:'+palette[j]+'"></i>'+name;b.onclick=()=>choose(j);$('#colors').append(b)})
choose(0)
function light(v){sun.intensity=3.4+6.8*v;shafts.visible=v>0;shafts.children.forEach(o=>o.material.opacity=.076*v);spot.intensity=2.5+1.5*v}
function guide(){
 let play=clean||!!preview
 mop.visible=dirt.visible=!play&&stage===0;grime.visible=!play&&stage<2;rag.visible=!play&&stage===1;brush.visible=!play&&stage===2
 $('#colors').hidden=!brush.visible;$('#undo').hidden=!play||!!preview;$('#legacy').hidden=!!play||stage!==0||!legacy
 if(!play){$('#task').textContent=['拖动拖把，擦净地板','用抹布擦净玻璃','选颜色，拖动滚筒刷满两面墙'][stage];$('#step').textContent=(stage+1)+' / 4';$('#hud span').textContent=swipe+'%';$('progress').value=swipe}
 light(play||stage>=2?1:stage===1?swipe/100:0)
}
function stroke(t,x,y,width,side=0){
 const c=t.image.getContext('2d'),last=priorPoint?.side===side?priorPoint:{x,y}
 c.globalCompositeOperation=stage===2?'source-over':'destination-out';c.strokeStyle=stage===2?palette[shade]:'black';c.lineWidth=width;c.lineCap=stage===2?'square':'round';c.beginPath();c.moveTo(last.x,last.y);c.lineTo(x,y);c.stroke()
 if(stage===2)fill(c,palette[shade],x-width/2,y-width/2,width,width);else dot(c,'black',x,y,width/2)
 priorPoint={x,y,side};t.needsUpdate=true
}
function percent(){
 let n=0,total=0
 for(let t of stage===2?coats:[stage?haze:dust]){
 let w=t.image.width,h=t.image.height,a=t.image.getContext('2d').getImageData(0,0,w,h).data
 for(let y=2;y<h;y+=5)for(let x=2;x<w;x+=5){
 if(stage===2&&(y>311||(w===600&&x>=86&&x<=298&&y>=33&&y<=225)))continue
 total++;if(stage===2?a[4*(y*w+x)+3]>120:a[4*(y*w+x)+3]<45)n++}}
 return Math.min(100,Math.floor(n/total*100/(stage===2?.918:.957)))
}
function wipe(e){
 point(e)
 if(stage===0){let p=project();if(!p)return;p.x=clamp(p.x,-3,3);p.z=clamp(p.z,-2,2);mop.position.set(p.x,0,p.z);stroke(dust,(p.x+3)*100,(p.z+2)*100,61)}
 else if(stage===1){let p=project(rearPlane);if(!p)return;let u=(p.x+2.14)/2.12,v=(2.92-p.y)/1.92;if(u<-.12||u>1.12||v<-.13||v>1.13){priorPoint=null;return}rag.position.set(p.x,p.y,-1.87);stroke(haze,u*320,v*288,73)}
 else {let p=project(rearPlane),r=project(rightPlane),side=p.x>3?1:0;if(side)p=r
 if(p.y<-.25||p.y>3.6||p.x< -3.32||p.z>2.4){priorPoint=null;return}
 brush.position.set(side?2.87:p.x,p.y,side?p.z:-1.87);brush.rotation.y=side?-PI/2:0
 stroke(coats[side],(side?p.z+2:p.x+3)*100,(H-p.y)*100,67,side)}
 swipe=percent()
 if(swipe===100){down=false;priorPoint=null;stage++;swipe=0;if(stage===3){paintAll();clean=true;cat=0;save()}
 ui();info(['','地板干净了，接着擦窗吧','阳光进来了，选个墙色吧','从下方直接拖出家具'][stage])}else guide()
 render()
}

function snap(){return items.map(i=>i.at?[...i.at,i.angle]:null)}
function save(){try{localStorage.setItem(key,JSON.stringify({data:snap(),shade}))}catch{}}
function apply(i){i.p.visible=!!i.at;if(!i.at)return;let [x,y,z,w]=i.at;i.p.position.set(x,y,z);i.p.rotation.order='YXZ';i.p.rotation.set(0,0,0);if(i.k===2){if(w==='base')i.p.rotation.x=-PI/2;i.p.rotation.y=w==='right'?-PI/2:w==='rear'?0:i.angle;if(w!=='base')i.p.rotation.z=i.angle}else i.p.rotation.y=i.angle}
function load(data){selected=null;items.forEach((i,j)=>{let a=data[j];i.at=a?a.slice(0,-1):null;i.angle=a?a.at(-1):0;apply(i)});ui();render()}
function remember(){history.push(snap());if(history.length>60)history.shift()}
function rest(k){return items.filter(o=>o.k===k&&!o.at)}
const tray=$('#tray')
function thumbs(arr){
 if(!arr.length||arr.every(o=>o.icon))return
 const sc=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.1,30);sc.add(new T.HemisphereLight(0xfff7f0,0xffc9bd,2.1));let keylight=new T.DirectionalLight(0xffead1,2);keylight.position.set(-3,6,4);sc.add(keylight)
 let size=Math.min(120,Math.floor(cv.width/arr.length),cv.height),px=R.getPixelRatio()
 R.setScissorTest(true)
 for(let [j,o] of arr.entries()){
  if(o.icon)continue
  let p=new T.Group;for(let ch of o.p.children)p.add(ch.clone());p.visible=true;p.position.set(0,0,0);p.rotation.set(0,0,0);sc.add(p)
  let bounds=new T.Box3().setFromObject(p),c=bounds.getCenter(new V()),d=bounds.getSize(new V());p.position.sub(c);eye.position.set(-3,4,7);eye.lookAt(0,0,0);eye.zoom=1.54/Math.max(d.x,d.y,d.z);eye.updateProjectionMatrix()
  R.setViewport(j*size/px,0,size/px,size/px);R.setScissor(j*size/px,0,size/px,size/px);R.render(sc,eye)
  let dest=document.createElement('canvas');dest.width=dest.height=size;dest.getContext('2d').drawImage(cv,j*size,cv.height-size,size,size,0,0,size,size);o.icon=dest.toDataURL();sc.remove(p)
 }
 R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);R.render(S,cam)
}
function inventory(){
 tray.innerHTML='';tray.hidden=true
 if(!clean||preview)return
 if(cat>=0&&rest(cat).length){let arr=rest(cat);thumbs(arr);tray.hidden=false
 for(let o of arr){let b=document.createElement('button');b.innerHTML='<img draggable="false" src="'+o.icon+'">'+o.n;b.onpointerdown=e=>{if(e.isPrimary&&e.button===0){origin=[e.clientX,e.clientY];start(e,o,true);tray.hidden=true}};tray.append(b)}}
}
let origin=null
function ui(){guide();inventory();hud.hidden=clean;bar.hidden=!clean;spin.hidden=!selected||!!drag;$('#finish').hidden=!clean;$('#undo').disabled=!history.length
if(selected)$('#spin span').textContent=selected.n
if(!clean)return
bar.innerHTML=''
cats.forEach((n,k)=>{let b=document.createElement('button'),arr=rest(k);b.innerHTML='<i></i>'+n+'<small>'+(arr.length?arr.length+' 件待拆':'已收好')+'</small>';b.disabled=!arr.length;b.className=cat===k?'active':'';b.onclick=()=>{cat=cat===k?-1:k;selected=null;ui()};bar.append(b)})
if(!items.some(i=>!i.at))bar.innerHTML='<button id="album">全部收好啦 · 保存新家照片</button>',$('#album').onclick=photo}
function start(e,o,fresh){if(drag||preview)return;e.preventDefault();point(e);selected=o;drag=o;remember();cv.setPointerCapture(e.pointerId);changed=fresh;let p=project();dx=fresh||!p?0:o.at[0]-p.x;dz=fresh||!p?0:o.at[2]-p.z;spin.hidden=true;if(fresh){dx=dz=0;move(e)}}
function surface(o){let hits=ray.intersectObjects(all.children,true);for(let h of hits){let i=owner(h.object);if(i&&i!==o&&i.at&&i.top){let q=i;while(q&&q!==o)q=items[q.at?.[4]];if(!q)return i}}return null}
function owner(p){while(p&&!p.userData.item)p=p.parent;return p?.userData.item}
function dim(o){let a=Math.abs(Math.cos(o.angle)),b=Math.abs(Math.sin(o.angle));return [(a*o.w+b*o.d)/2,(a*o.d+b*o.w)/2]}
function move(e){let o=drag;if(!o)return;point(e);let p=project();if(!p)return;changed=true;let [u,v]=dim(o),x=p.x+dx,z=p.z+dz,y=o.n==='花朵地毯'?0:.026,w='base',parent=-1
if(o.k===2){
let a=project(new T.Plane(new V(0,0,1),1.96)),b=project(new T.Plane(new V(-1,0,0),2.96))
if(b&&b.z>=-2&&b.z<=2&&b.y>.06){w='right';x=2.961;z=clamp(b.z,-2+o.w/2,2-o.w/2);y=clamp(b.y-o.w*.61,.04,H-o.w*1.22)}
else if(a&&a.y>.06&&a.x<=3){w='rear';x=clamp(a.x,-3+o.w/2,3-o.w/2);z=-1.96;y=clamp(a.y-o.w*.61,.04,H-o.w*1.22)}
else{x=clamp(p.x,-3+u,3-u);z=clamp(p.z+o.w*.61,-2+o.w*1.22,2);y=.055+items.filter(i=>i!==o&&i.k===2&&i.at?.[3]==='base'&&Math.hypot(i.at[0]-x,i.at[2]-z)<o.w*.6).length*.053}
}else{
let t=o.k>0&&o.n!=='花朵地毯'?surface(o):null
if(t){y=t.at[1]+t.top;let q=project(new T.Plane(new V(0,1,0),-y));let local=t.p.worldToLocal(q.clone());local.x=clamp(local.x,-t.w*.41,t.w*.41);local.z=clamp(local.z,-t.d*.37,t.d*.37);let pos=t.p.localToWorld(local);x=pos.x;z=pos.z;parent=t.id}
x=clamp(x,-3+u,3-u);z=clamp(z,-2+v,2-v)}
let prev=o.at;o.at=[x,y,z,w,parent];apply(o);if(prev)carry(o,x-prev[0],y-prev[1],z-prev[2],0);render()}
function carry(o,x,y,z,a){for(let i of items)if(i.at?.[4]===o.id){let u=i.at[0]-o.at[0]+x,v=i.at[2]-o.at[2]+z,xx=x+u*(Math.cos(a)-1)+v*Math.sin(a),zz=z+v*(Math.cos(a)-1)-u*Math.sin(a);i.at[0]+=xx;i.at[1]+=y;i.at[2]+=zz;i.angle+=a;apply(i);carry(i,xx,y,zz,a)}}
function turn(dir){let o=selected;if(!o?.at)return;if(!drag)remember();let a=dir*PI/12;o.angle+=a;let [u,v]=dim(o),dx=0,dz=0;if(o.k!==2){dx=clamp(o.at[0],-3+u,3-u)-o.at[0];dz=clamp(o.at[2],-2+v,2-v)-o.at[2];o.at[0]+=dx;o.at[2]+=dz}apply(o);carry(o,dx,0,dz,a);if(!drag){save();ui()}render()}
function stop(e){down=false;priorPoint=null;let tap=origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])<9;origin=null;if(tap)info("按住物品，直接拖进房间");if(!drag)return;if(tap||e.type==='pointercancel'||e.clientY>innerHeight-56&&changed){drag=null;load(history.pop());return}if(!changed)history.pop();drag=null;ui();save();render()}
cv.onpointerdown=e=>{if(preview||!e.isPrimary)return;if(!clean){down=true;cv.setPointerCapture(e.pointerId);wipe(e);return}point(e);let o=ray.intersectObjects(all.children,true).map(h=>owner(h.object)).find(o=>o?.at);if(o){tray.hidden=true;start(e,o,false)}else{selected=null;ui()}}
cv.onpointermove=e=>{if(!e.isPrimary)return;if(preview)return;if(!clean&&down)wipe(e);else if(drag&&(changed||Math.hypot(e.movementX,e.movementY)>0))move(e)}
cv.onpointerup=e=>{if(preview)return;if(!clean&&down)wipe(e);else if(drag&&changed)move(e);stop(e)};cv.onpointercancel=stop
cv.onwheel=e=>{e.preventDefault();turn(Math.sign(e.deltaY))};onkeydown=e=>{if(e.code==='KeyZ')turn(-1);if(e.code==='KeyC')turn(1)}
$('#left').onclick=()=>turn(-1);$('#right').onclick=()=>turn(1)
$('#back').onclick=()=>{remember();function remove(o){items.filter(i=>i.at?.[4]===o.id).forEach(remove);o.at=null;o.angle=0;apply(o)}cat=selected.k;index=selected.id;remove(selected);selected=null;ui();save();render()}
$('#undo').onclick=()=>{if(!preview&&!drag&&history.length){load(history.pop());save()}}
$('#reset').onclick=()=>$('#again').showModal();$('#yes').onclick=()=>{try{localStorage.removeItem(key);localStorage.removeItem('Nestie-v2')}catch{}location.reload()}
function photo(){R.render(S,cam);let a=document.createElement('a');a.download='Nestie.png';a.href=cv.toDataURL();a.click()}
$('#finish').onclick=photo
let preview=null,legacy=null
mop.position.set(.4,0,1)
try{let data=JSON.parse(localStorage.getItem(key));legacy=JSON.parse(localStorage.getItem('Nestie-v2'));if(data){clean=true;stage=3;choose(data.shade);paintAll();load(data.data)}}catch{}
$('#legacy').onclick=()=>{clean=true;stage=3;paintAll();load(legacy);save()}
function sample(){
let a=Array(items.length).fill(null)
function put(j,x,z,r=0,parent=-1,y=.026,w='base'){a[j]=[x,y,z,w,parent,r*PI/180]}
put(0,2.47,.59,-90);put(1,-2.34,.66);put(2,-1.04,-1.54);put(3,-1,-.74,165);put(4,1.04,-1.63);put(5,1.79,1.56);put(6,.48,.67,-12,-1,.001)
put(7,2.45,.06,-90,0,.6);put(8,2.44,1.05,-90,0,.6);put(9,-2.32,-.14,0,1,.75);put(10,-1.47,1.49,-25)
put(11,1.12,-1.96,0,-1,1.94,'rear');put(12,2.96,.58,0,-1,1.68,'right')
for(let j=0;j<4;j++)put(j+13,.24+j%2*.34,-1.96,(j%2?4:-4),-1,1.72+Math.floor(j/2)*.48,'rear')
put(17,1.96,-1.96,0,-1,2.03,'rear')
put(18,-1.27,-1.39,8,2,1);put(19,-1.27,-1.39,-8,18,1.09);put(20,.99,-1.57,0,4,.99);put(21,-.88,-1.45,12,2,1)
put(22,-.43,-1.41,0,2,1);put(23,.62,-1.55,0,4,.99);put(24,-.69,-1.73,0,2,1)
put(25,1.49,-1.59,0,4,.99);put(26,-1.65,-1.63,0,2,1);put(28,-2.12,.27,-10,1,.69);put(29,.99,-1.58,0,20,1.08);put(30,1.79,1.56,0,5,.606);put(27,1.79,1.56,0,30,.65)
return a}
$('#look').onclick=()=>{if(drag||down)return;if(preview){let prev=preview;preview=null;clean=prev.clean;load(prev.data);$('#look').textContent='看样板'}else{preview={clean,data:snap()};clean=true;load(sample());bar.hidden=true;$('#look').textContent='返回我的房间'}$('#undo').hidden=$('#reset').hidden=!!preview}
onresize=resize;resize();ui()
