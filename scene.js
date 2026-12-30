import * as T from './three.module.min.js'
const pi=Math.PI, rand=Math.random
function texture(draw,w=1024,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const ctx=c.getContext('2d')
 draw(ctx,w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
function flecks(c,w,h,n,size){
 for(let j=0;j<n;j++){
  c.fillStyle=rand()<.77?'rgba(75,34,11,'+rand()*.65+')':'#fffcdd80'
  c.beginPath();c.arc(rand()*w,rand()*h,rand()**3*size+.25,0,2*pi);c.fill()
 }
}
function glaze(color,logo=false){
 return texture((c,w,h)=>{
 c.fillStyle=color;c.fillRect(0,0,w,h);flecks(c,w,h,14500,1.85)
 if(logo){
 c.font='600 106px Display';c.textAlign='center';c.fillStyle='#422719'
 c.fillText('Mitte.',w/2,255)
 }
 },2048,448)
}
function foam(i){
 return texture(c=>{
 const g=c.createRadialGradient(512,512,50,512,512,514)
 ;['#d0985d','#b56124','#e2a35a','#874117','#f4be73'].forEach((v,k)=>g.addColorStop([0,.76,.93,.97,1][k],v))
 c.fillStyle=g;c.fillRect(0,0,1024,1024)
 c.translate(512,512)
 for(let j=0;j<320;j++){
  c.strokeStyle=j%2?'#ffebc42b':'#6d21081c';c.lineWidth=rand()*6
  c.beginPath();c.arc(0,0,rand()*502,rand()*6,rand()*6);c.stroke()
 }
 c.rotate(i===1?.4:-.32)
 // Paired strokes of a poured rosetta
 for(let k=0;k<10;k++){
  const y=320-k*57,s=1-k*.078
  for(const sign of [-1,1]){
   c.save();c.translate(0,y);c.scale(s*sign,s)
   c.fillStyle=k%2?'#fff5dc':'#fff9e9'
   c.beginPath();c.moveTo(0,0)
   c.bezierCurveTo(155,-38,445,-275,305,-478)
   c.bezierCurveTo(390,-284,155,-113,64,-86)
   c.bezierCurveTo(0,-69,62,-57,0,0);c.fill();c.restore()
  }
 }
 c.fillStyle='#fff9e7';c.beginPath();c.moveTo(0,390)
 c.quadraticCurveTo(-8,-100,-24,-230)
 c.bezierCurveTo(-184,-373,-38,-433,0,-344)
 c.bezierCurveTo(60,-442,153,-346,20,-229);c.closePath();c.fill()
 c.resetTransform();flecks(c,1024,1024,29000,1.35)
 })
}
function shadow(){
 return texture(c=>{
 const g=c.createRadialGradient(128,128,0,128,128,128)
 g.addColorStop(0,'#2c1305ed');g.addColorStop(.6,'#361802b0');g.addColorStop(1,'#351a0600')
 c.fillStyle=g;c.fillRect(0,0,256,256)
 },256)
}
function model(i){
 const root=new T.Group()
 function mesh(geo,mat,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat.isMaterial?mat:new T.MeshStandardMaterial(typeof mat==='string'?{color:mat}:mat))
  root.add(m);m.position.set(x,y,z);return m
 }
 function lathe(points,mat,logo=false){
  const geo=new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),128,-pi)
  if(logo){
   const {position,uv}=geo.attributes
   for(let j=0;j<uv.count;j++)uv.setY(j,(position.getY(j)-.12)/1.32)
  }
  return mesh(geo,mat)
 }
 function disc(r,y,mat){const m=mesh(new T.CircleGeometry(r,128),mat,0,y);m.rotation.x=-pi/2;return m}
 function ball(x,y,z,a,b,d,mat){
  const m=mesh(new T.SphereGeometry(1,32,20),mat,x,y,z);m.scale.set(a,b,d);return m
 }
 function tube(points,r,mat){
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(48,points.length),r,16),mat)
 }
 function shade(r,y,opacity){
  const m=mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:shadow(),transparent:true,opacity,depthWrite:false}),0,y)
  m.rotation.x=-pi/2
 }
 const ceramic={map:glaze(i===1?'#a8b19a':'#ead9bf'),roughness:.36}
 if(i<2||i>10){
  lathe([[0,0],[1.02,0],[1.5,.04],[1.8,.14],[1.85,.19],[1.85,.22],[1.82,.235],[1.76,.22],[1.5,.16],[1.12,.105],[.77,.1],[.72,.085],[0,.085]],ceramic)
  shade(i>10?1.58:1.04,.115,.9)
 }
 if(i<2){
  const cup=lathe([[0,.12],[.57,.12],[.59,.18],[.58,.22],[.74,.31],[.88,.46],[.98,.65],[1.045,.89],[1.074,1.16],[1.08,1.37],[1.074,1.409],[1.052,1.426],[1.023,1.427],[1,1.404],[.993,1.37],[.98,1.23],[.88,.64],[0,.3]],{map:glaze(i?'#abb59e':'#f1e2ca',true),roughness:.3},true)
  const handle=tube([[1,1.17,0],[1.32,1.23,0],[1.55,1.12,0],[1.57,.89,0],[1.38,.67,0],[.91,.54,0]],.102,ceramic)
  const top=disc(.995,1.34,{map:foam(i),roughness:.55})
  if(i)for(const m of [cup,handle,top])m.scale.multiplyScalar(.87)
 }else if(i<11){
  const cold=[5,6,7,10].includes(i),raf=i===2||i===3
  const h=raf?2.16:2.65
  const glass={color:'#fff7ed',transparent:true,opacity:.22,roughness:.08,depthWrite:false,side:T.DoubleSide}
  lathe([[0,0],[.68,0],[.72,.05],[.88,h],[.86,h+.02],[.825,h],[.67,.16],[0,.16]],glass)
  for(const [y,r] of [[.06,.699],[.16,.692],[h,.85]]){
   mesh(new T.TorusGeometry(r,.024,12,100),{color:'#fff9dd',roughness:.12,transparent:true,opacity:.75},0,y).rotation.x=pi/2
  }
  const [base,top]=[,,['#b97d61','#e0c3e4'],['#cf8841','#fdda99'],['#ffdea8','#b7652d'],['#e5e680','#387132'],['#ffdc62','#622200'],['#ff9208','#6c2409'],['#ca8951','#975238'],['#e1ba8a','#946944'],['#913411','#381914']][i]
  const drink=texture((c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,h)
   g.addColorStop(0,top);g.addColorStop(.26,top);g.addColorStop(.52,base);g.addColorStop(1,base)
   c.fillStyle=g;c.fillRect(0,0,w,h)
   flecks(c,w,h,5000,2)
  })
  lathe([[0,.16],[.668,.16],[.747,h*.52],[.816,h-.15]],{map:drink,roughness:.26})
  disc(.817,h-.151,cold?top:'#ffeece')
  for(const a of [-1.14,-1.03,.86]){
   tube([[.69*Math.sin(a),.18,.69*Math.cos(a)],[.86*Math.sin(a),h-.05,.86*Math.cos(a)]],a===-1.14?.035:.013,{color:'#fff9ee',transparent:true,opacity:.42})
  }
  if(cold){
   for(let k=0;k<7;k++){
    const m=mesh(new T.BoxGeometry(.37,.34,.38),{color:'#fffce5',transparent:true,opacity:.55,roughness:.12},Math.sin(k*1.1)*.52,h-.09,Math.cos(k*1.1)*.52)
    m.rotation.set(rand(),rand(),rand())
   }
   for(let k=0;k<65;k++){
    const a=rand()*pi*2,y=rand()*2.2+.22,r=.71+.061*y,s=.012+rand()*.032
    ball(r*Math.sin(a),y,r*Math.cos(a),s,s,s,{color:'#fffbd4',transparent:true,opacity:.43})
   }
  }else if(raf){
   tube(Array.from({length:190},(_,k)=>{const a=k*.15,r=.69*(1-k/190);return [r*Math.cos(a),h-.09+k*.004,r*Math.sin(a)]}),.155,'#fff2dc')
   for(let k=0;k<55;k++){
    const r=rand()*.75,a=rand()*7
    ball(r*Math.cos(a),h+.84-r*1.12,r*Math.sin(a),.025,.022,.055,i===2?'#8b6596':k%2?'#d27817':'#638350').rotation.y=a
   }
  }else{
   disc(.82,h-.144,{map:foam(i)})
   if(i===4)tube(Array.from({length:90},(_,k)=>[Math.cos(k*.24)*k*.008,h-.13,Math.sin(k*.24)*k*.008]),.024,'#a24e11')
  }
 }else if(i===11){
  for(let k=-8;k<=8;k++){
   const r=.62-.0067*k*k
   ball(.174*k,.16+.83*r,.014*k*k-.35,.34,r,r*1.14,k%2?'#c86a1d':'#eb9b40').rotation.y=-k*.12
  }
  for(let k=0;k<120;k++){
   const x=rand()*2-1,z=rand()*.54-.27
   ball(x,1.31-.43*x*x-z*z,z-.3,.06,.044,.08,k%3?'#7b842e':'#acc462').rotation.y=rand()*6
  }
 }else{

  // Close the radial cuts with a solid extruded wedge.
  const path=new T.Shape();path.moveTo(0,0);path.absarc(0,0,1.95,pi/2-.58,pi/2+.58,false);path.lineTo(0,0)
  for(const [y,d,color] of [[.2,.88,'#ffe7aa'],[1.08,.055,'#78330d'],[.15,.06,'#bf762f']]){
   const m=mesh(new T.ExtrudeGeometry(path,{depth:d,bevelThickness:.027,bevelSize:.027}),color,0,y+d,-.92);m.rotation.x=pi/2
  }
  root.rotation.y=.96
 }
 return root
}
export function createScene(canvas,preview=false){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:preview})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2.27,2.27,2.27,-2.27,.1,60)
 camera.position.set(0,6.6,10);camera.lookAt(0,0,0)
 scene.add(new T.HemisphereLight(0xfffaf5,0xe4b998,1.62))
 for(const [x,y,z,p] of [[-5,6,2,2.12],[3,4,-4,1.06]]){
  const light=new T.DirectionalLight(0xfff8ec,p);light.position.set(x,y,z);scene.add(light)
 }
 const pivot=new T.Group();scene.add(pivot)
 const cache=new Map()
 let active,object
 function render(){renderer.render(scene,camera)}
 function resize(){
  const size=preview?640:Math.min(1400,Math.round(canvas.clientWidth*Math.max(1.5,devicePixelRatio)))
  renderer.setSize(size,size,false);render()
 }
 resize()
 if(!preview)new ResizeObserver(resize).observe(canvas)
 function change(i){
  if(object){
   if(!preview && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    // Capture the last view in the same frame before WebGL clears the buffer.
    render()
    const old=document.createElement('canvas')
    old.width=canvas.width;old.height=canvas.height
    old.getContext('2d').drawImage(canvas,0,0)
    canvas.after(old)
    const fade=old.animate([{opacity:1},{opacity:0}],{duration:270,fill:'forwards'})
    fade.onfinish=()=>old.remove()
   }
   pivot.remove(object)
  }
  if(!cache.has(i))cache.set(i,model(i))
  object=cache.get(i);active=i;pivot.add(object)
  object.position.y=i<2?-.52:i>10?-.47:-1.25
  camera.zoom=i>1&&i<11?1.16:1;camera.updateProjectionMatrix()
  canvas.parentElement?.classList.toggle('glass',i>1&&i<11)
  canvas.parentElement?.classList.toggle('steam',i<5||i===8||i===9)
  render()
 }
 function rotate(n){
  pivot.rotation.y=n*pi
  pivot.scale.setScalar(1-.17*Math.sin(n*pi)**2)
  render()
 }
 return {change,rotate}
}

