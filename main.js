// Edit template contact details here. Use an international number with country code.
const SITE_CONFIG = {
  phone: '+79000000000',
  address: 'Cedar Street, 12 — City Center',
  hours: 'Daily: 08:00 – 22:00',
  copyright: '© Mitte Coffee Concept. Template.'
}

import { createScene } from './scene.js'
const menu = [
 ['Classic Cappuccino',350,'A double shot of espresso wrapped in velvety microfoam, with a soft, sweet finish.',250],
 ['Silky Flat White',370,'Rich ristretto beneath a thin veil of glossy milk, with notes of dark chocolate.',200],
 ['Signature Lavender Raf',450,'Espresso and whipped cream scented with a touch of organic lavender sugar.',300],
 ['Citrus & Sage Raf',450,'Dried orange peel and fresh sage bring a sunny lift to creamy espresso.',300],
 ['Salted Caramel Latte',420,'House-made burnt caramel melts into steamed milk, finished with sea salt flakes.',350],
 ['Iced Matcha Tonic',430,'Ceremonial Uji matcha floats over sparkling botanical tonic and clear ice.',350],
 ['Espresso Tonic Yuzu',440,'Bright single-origin espresso meets the sharp sparkle of fresh yuzu juice.',350],
 ['Bumble Coffee',410,'Freshly squeezed orange juice, caramel syrup and double espresso over ice.',350],
 ['Dirty Chai Latte',430,'Spiced masala tea, steamed oat milk and a bold shot of espresso.',300],
 ['Hojicha Oat Latte',420,'Roasted Japanese green tea and creamy oat milk with a toasted hazelnut finish.',300],
 ['Cardamom Cold Brew',380,'Coffee steeped slowly for 18 hours with crushed green cardamom.',300],
 ['Brown Butter Pistachio Croissant',390,'Flaky brown butter pastry filled with roasted pistachio praline.'],
 ['Basque Burnt Cheesecake',460,'A deeply caramelized crust gives way to a creamy vanilla bean center.']
]
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icons={
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
 bars:'M3 8h18M3 16h18',left:'M21 12H3m8-8-8 8 8 8',right:'M3 12h18m-8-8 8 8-8 8',down:'M12 3v18m-7-7 7 7 7-7',
 spin:'M6 8C-2 10 0 17 12 17s14-7 6-9M9 14l3 3-3 3M12 3v7',
 telegram:'M21.8 3.2 2.4 10.7q-2 .8 0 1.5l4.8 1.5L18 6.9l-8.5 8.2-.3 4.7 3-3 5.3 4q1.4 1 1.8-1z',
 whatsapp:'M3 21l1.4-5A9.4 9.4 0 1 1 8 20z M8 7q-2 2 1 6t7 4q2-1 1-2l-3-1.6-1.3 1.3q-3-1.5-3.6-4L10 9 9 7z',
 plus:'M4 12h16M12 4v16',hot:'M4 10h14v4a7 7 0 0 1-14 0zM18 11h2a3 3 0 0 1-3 6M8 7c2-2-2-3 0-5m5 5c2-2-2-3 0-5'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}" ${k==='telegram'?'fill="currentColor" stroke="none"':''}/></svg>`
all('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const digits=SITE_CONFIG.phone.replace(/\D/g,'')
const phone='+'+digits.replace(/^(7)(\d{3})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4 $5')
$('#contacts').innerHTML='<p></p><p></p><a></a>'
$('#contacts p').textContent=SITE_CONFIG.address
$('#contacts p+p').textContent=SITE_CONFIG.hours
$('#contacts a').href='tel:+'+digits
$('#contacts a').textContent=phone
$('#copyright').textContent=SITE_CONFIG.copyright
all('.social').forEach(el=>{
 for(const name of ['Telegram','WhatsApp']){
  const a=document.createElement('a')
  a.href=a.dataset.url=(name==='Telegram'?'https://t.me/+':'https://wa.me/')+digits
  a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',name)
  a.innerHTML=icon(name.toLowerCase())+'<span>'+name+'</span>'
  el.append(a)
 }
})
const category=i=>i>10?'Bakery':[5,6,7,10].includes(i)?'Iced':i<2?'Classics':'Signatures'
const milk=menu.map((_,i)=>[8,9].includes(i)?'Oat':['Iced','Bakery'].includes(category(i))?'':'Regular')
const options=['Regular','Oat','Almond','Coconut','Pea']
const price=n=>n+' ₽', wrap=i=>(i%13+13)%13
let active=0, filter='All'
const cart=new Map(), drawer=$('dialog')
function details(){
 const i=active,[name,cost,desc,ml]=menu[i]
 const el=$('#details')
 el.innerHTML=`<small>${['Classics','Signatures','Iced','Bakery'].map((c,k)=>category(i)===c?['Espresso classics','Signature drinks','Iced drinks','Fresh bakery'][k]:'').join('')}</small>
 <h1 class="${name.length>22?'long':''}">${name}</h1>
 <p>${desc}</p>
 ${milk[i]?`<div class="label">Choose milk</div><div class="pills">${options.map(m=>`<button aria-pressed="${milk[i]===m}">${m}</button>`).join('')}</div>`:''}
 <div class="buy"><div><strong>${price(cost)}</strong><span>${ml?ml+' ml':'1 piece'}</span></div><button class="add">${icon('plus')}Add to Order</button></div>`
 all('.pills button').forEach(b=>b.onclick=()=>{
  milk[i]=b.textContent
  all('.pills button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  grid()
 })
 $('.add').onclick=()=>add(i)
 $('#index').textContent=String(i+1).padStart(2,'0')
 $('progress').value=i+1
 $('#thumbs').innerHTML=Array.from({length:5},(_,k)=>{
  const j=wrap(i+k)
  return `<button aria-label="${menu[j][0]}" aria-pressed="${!k}" data-item="${j}"><img alt="" src="${j}.webp"></button>`
 }).join('')
 all('#thumbs button').forEach(b=>b.onclick=()=>jump(+b.dataset.item))
}
function grid(){
 $('#grid').innerHTML=menu.map(([name,cost,desc],i)=>filter!=='All'&&category(i)!==filter?'':`
 <article><button class="photo" aria-label="Show ${name} in 3D" data-item="${i}"><img loading="lazy" src="${i}.webp" alt=""></button>
 <h3>${name}</h3><p>${desc}</p><div class="row"><strong>${price(cost)}</strong>
 ${milk[i]?`<select aria-label="Milk for ${name}" data-item="${i}">${options.map(m=>`<option ${milk[i]===m?'selected':''}>${m}</option>`).join('')}</select>`:''}
 <button class="circle" aria-label="Add ${name}" data-item="${i}">${icon('plus')}</button></div></article>`).join('')
 all('.photo').forEach(b=>b.onclick=()=>{jump(+b.dataset.item);location.hash='showcase'})
 all('select').forEach(s=>s.onchange=()=>{milk[s.dataset.item]=s.value;details()})
 all('#grid .circle').forEach(b=>b.onclick=()=>add(+b.dataset.item))
}
for(const c of ['All','Classics','Signatures','Iced','Bakery']){
 const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',filter===c)
 b.onclick=()=>{filter=c;all('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));grid()}
 $('#filters').append(b)
}
function add(i){
 const key=i+':'+milk[i]
 cart.set(key,(cart.get(key)||0)+1);updateCart();drawer.showModal()
}
function updateCart(){
 let total=0,count=0,lines=['Hello Mitte! My order']
 $('#items').replaceChildren()
 for(const [key,n] of cart){
  const [i,m]=key.split(':'),[name,cost]=menu[i]
  total+=cost*n;count+=n
  lines.push(n+' × '+name+(m?' ('+m+')':'')+' — '+price(cost*n))
  const row=document.createElement('div')
  row.className='line'
  row.innerHTML=`<img src="${i}.webp" alt=""><div>${name}<p>${m?m+' milk':''}</p><button aria-label="Decrease ${name}">−</button> ${n} <button aria-label="Increase ${name}">+</button></div><strong>${price(n*cost)}</strong>`
  row.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
    const qty=n+(j?1:-1);if(qty)cart.set(key,qty);else cart.delete(key);updateCart()
  })
  $('#items').append(row)
 }
 if(!count)$('#items').textContent='Your order is empty.'
 $('#count').textContent=count;$('#sum').textContent=price(total)
 $('#send').textContent=count?'Review and send your order in':'Contact Mitte'
 lines.push('Total '+price(total))
 const notes=$('#notes').value.slice(0,300).replace(/[<>\u0000-\u001f\u202a-\u202e]/g,' ').trim()
 if(notes)lines.push('Notes: '+notes)
 all('dialog a').forEach(a=>a.href=a.dataset.url+(count?'?text='+encodeURIComponent(lines.join('\n').toWellFormed()):''))
}
$('#notes').oninput=updateCart
$('#order').onclick=()=>{updateCart();drawer.showModal()}
$('#continue').onclick=$('#close').onclick=()=>drawer.close()
drawer.onclick=e=>{if(e.clientX<drawer.getBoundingClientRect().left&&e.target===drawer)drawer.close()}
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#toggle').setAttribute('aria-expanded','false')}
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting)all('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+entry.target.id))
},{rootMargin:'-15% 0px -25%'})
all('main section,footer').forEach(s=>observer.observe(s))
grid();details()
const viewer=$('#viewer'), fallback=$('#fallback')
let scene, start, offset=0, target=0, frame, last
function show(){
 viewer.classList.toggle('glass',active>1&&active<11)
 fallback.src=active+'.webp'
 if(scene)scene.change(active)
 details()
}
function rotate(value){
 while(Math.abs(value)>=1){
  const dir=Math.sign(value)
  active=wrap(active+dir);value-=dir;target-=dir;show()
  $('#details').animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280})
 }
 offset=value
 scene?.rotate(value)
}
function step(t){
 const dt=Math.min(180,t-last);last=t
 const d=target-offset
 rotate(Math.abs(d)<.003?target:offset+Math.sign(d)*Math.min(Math.abs(d),dt*.0026))
 if(offset!==target)frame=requestAnimationFrame(step)
}
function go(n){
 cancelAnimationFrame(frame);target=n;last=performance.now()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)rotate(n)
 else frame=requestAnimationFrame(step)
}
function jump(i){
 const d=wrap(i-active)
 if(d===1||d===12)return go(d===1?1:-1)
 cancelAnimationFrame(frame);target=offset=0
 if(d){active=i;show()}
 rotate(0)
}
$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1)
viewer.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}}
viewer.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 cancelAnimationFrame(frame);viewer.setPointerCapture(e.pointerId);start=e.clientX
}
viewer.onpointermove=e=>{
 if(!viewer.hasPointerCapture(e.pointerId))return
 rotate(offset+(e.clientX-start)/(viewer.clientWidth*.55));start=e.clientX
}
viewer.onlostpointercapture=()=>go(Math.round(offset))
fallback.src='0.webp'
await document.fonts.load('600 64px Display')
try{
 scene=createScene($('canvas'));scene.change(active);scene.rotate(offset)
 fallback.hidden=true
 $('canvas').addEventListener('webglcontextlost',()=>{fallback.hidden=false;scene=null})
}catch(err){console.warn('Using still previews',err)}

