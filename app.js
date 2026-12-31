const $=id=>document.getElementById(id), modal=document.querySelector('dialog')
const labels=['All','Tank','Damage','Support'], icons=['M2 2h9v9H2zM13 2h9v9h-9zM2 13h9v9H2zM13 13h9v9h-9z','M2 4L12 1L22 4V13Q21 19 12 23Q3 19 2 13Z','M2 22V7L4.5 2L7 7V22ZM9.5 22V7L12 2L14.5 7V22ZM17 22V7L19.5 2L22 7V22Z','M8 2H16V8H22V16H16V22H8V16H2V8H8Z']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+icons[i]+'"/></svg>'
let list,pos,start
function filter(n){
 list=heroes.filter(h=>!n||h.role===n)
 Array.from($('roles').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 $('grid').replaceChildren(...list.map((h,i)=>{
 let b=document.createElement('button');b.className='card'
 b.innerHTML='<span class="art"><img alt="" loading="lazy" src="img/'+h.i+'.webp"></span>'+icon(h.role)+'<b>'+h.name+'</b>'
 b.onclick=()=>show(i);return b}))
}
labels.forEach((s,i)=>{let b=document.createElement('button');b.innerHTML=icon(i)+s;b.onclick=()=>filter(i);$('roles').append(b)})
filter(0)
function show(i){
 pos=(i+list.length)%list.length
 const h=list[pos]
 $('big').src='img/'+h.i+'.webp';$('big').alt='ladyyykillaa — '+h.name
 $('role').innerHTML=icon(h.role)+labels[h.role]
 $('title').textContent=h.name;$('joke').textContent=h.joke
 $('count').textContent=(pos+1)+' / '+list.length
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('random').onclick=()=>show(Math.floor(Math.random()*list.length))
$('exit').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('prev').onclick=()=>show(pos-1);$('next').onclick=()=>show(pos+1)
modal.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
modal.ontouchstart=e=>start=e.touches[0].clientX
modal.ontouchend=e=>{let d=e.changedTouches[0].clientX-start;if(Math.abs(d)>60)show(pos-Math.sign(d))}
$('full').hidden=!document.fullscreenEnabled
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
modal.onclose=()=>{if(document.fullscreenElement)document.exitFullscreen()}
