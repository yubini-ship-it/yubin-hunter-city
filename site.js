const $=s=>document.querySelector(s)
const powers=[
[1340,'Fire','불','Charge a lance, mark your rival and ignite the mark. Hold back as you ignite to recoil out of reach.','화염창을 모아 표식을 남긴 뒤 폭발시킨다. 뒤로 입력하며 터뜨리면 반동으로 빠져나온다.'],
[1248,'Water','물','Pull a marked rival into your healing zone. If you need space to recover, push them away instead.','표식이 붙은 상대를 회복 지대로 끌어온다. 회복할 틈이 필요하면 반대로 밀어낸다.'],
[1439,'Wind','바람','Glide past a swing and launch a follow-up in the air. Guard mid-glide to cut the flight short.','활공으로 검을 피한 뒤 공중에서 공격을 잇는다. 방어를 누르면 활공을 짧게 끊을 수 있다.'],
[1547,'Earth','흙','Raise a wall to break a line of attack. Recall it when your ward is about to run out.','흙벽을 일으켜 공격 경로를 막는다. 보호 시간이 끝나기 직전에 벽을 거두면 효과가 길어진다.'],
[1617,'Lightning','번개','Land the first hit to unlock a second strike. Pick a side to flank your rival before the window closes.','첫 타격이 적중하면 잠시 두 번째 공격이 열린다. 좌우 방향을 골라 상대의 옆을 노린다.'],
[1719,'Telekinesis','염동력','Pull an opponent into sword range, then use the link to throw them to either side.','검이 닿는 거리까지 상대를 끌어당긴다. 연결이 남아 있을 때 원하는 옆 방향으로 던진다.']]
let ko=navigator.language.startsWith('ko'),asc=false,active=0
const t=(en,kr)=>ko?kr:en
const flip=a=>asc?[...a]:[...a].reverse()
const openChapters=new Set([chapters.at(-1)[0]])
const openNotes=new Set()
function expandLabel(){
 $('#expand').textContent=openChapters.size===chapters.length?t('Collapse all','모두 접기'):t('Expand all','모두 펼치기')
}
function drawLog(){
 $('#order').textContent=asc?t('Newest first','최신순'):t('Read from the start','처음부터 읽기')
 expandLabel()
 const sections=chapters.map(([id,en,kr,english,korean],i)=>{
  const entries=journal.filter(([n])=>n>(chapters[i-1]?.[0]??0)&&n<=id)
  const section=document.createElement('details')
  section.open=openChapters.has(id)
  section.innerHTML='<summary><small>LOG / '+String(i+1).padStart(2,'0')+'</small><strong>'+t(en,kr)+'</strong></summary>'+
    '<div class="story">'+t(english,korean).map(p=>'<p>'+p+'</p>').join('')+
    '<button aria-controls="notes-'+id+'" aria-expanded="'+openNotes.has(id)+'">'+t('Change notes','세부 변경 기록')+' ('+entries.length+')</button></div>'+
    '<div id="notes-'+id+'" '+(openNotes.has(id)?'':'hidden')+'>'+entries.map(([pr,e,k])=>'<article><small>PR '+pr+'</small><p>'+t(e,k)+'</p></article>').join('')+'</div>'
  section.ontoggle=()=>{
   if(!section.isConnected)return
   if(section.open)openChapters.add(id)
   else openChapters.delete(id)
   expandLabel()
  }
  section.querySelector('button').onclick=event=>{
   const notes=section.querySelector('#notes-'+id)
   notes.hidden=!notes.hidden
   if(notes.hidden)openNotes.delete(id)
   else openNotes.add(id)
   event.currentTarget.setAttribute('aria-expanded',!notes.hidden)
  }
  return section
 })
 $('#entries').replaceChildren(...flip(sections))
}
function show(i){
 active=i
 const [file,en,kr,a,b]=powers[i]
 $('#skill').src=file+'.jpg'
 $('#skill').alt=t(en,kr)
 $('#move').textContent=t(a,b)
 document.querySelectorAll('#options button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
}
function render(){
 document.documentElement.lang=ko?'ko':'en'
 document.querySelectorAll('[data-ko]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=ko?el.dataset.ko:el.dataset.en})
 $('#lang').textContent=ko?'EN':'한국어'
 $('#options').replaceChildren(...powers.map(([,e,k],i)=>{let b=document.createElement('button');b.textContent=t(e,k);b.onclick=()=>show(i);return b}))
 show(active)
 $('#dens').innerHTML=[[12,'Goblin Mine','고블린 광산','Hobgoblin','홉고블린'],[131,'Direwolf Pass','다이어울프 고개','Direwolf Prince','다이어울프 프린스'],[261,'Orc Keep','오크 요새','Twin-headed Orc','트윈헤드 오크']].map(([f,e,k,b,c])=>'<figure><img loading="lazy" src="'+f+'.jpg" alt="'+t(b,c)+'"><figcaption><b>'+t(e,k)+'</b>'+t('Boss · '+b,'보스 · '+c)+'</figcaption></figure>').join('')
 drawLog()
}
$('#lang').onclick=()=>{ko=!ko;render()}
$('#order').onclick=()=>{asc=!asc;openChapters.add(asc?chapters[0][0]:chapters.at(-1)[0]);drawLog()}
$('#expand').onclick=()=>{if(openChapters.size===chapters.length)openChapters.clear();else chapters.forEach(([id])=>openChapters.add(id));drawLog()}
$('#watch').onclick=()=>{$('#film').showModal();$('video').play().catch(()=>{})}
$('#close').onclick=()=>$('#film').close()
$('#film').onclose=()=>$('video').pause()
$('#film').onclick=e=>{if(e.target===$('#film'))$('#film').close()}
const pin=()=>$('header').classList.toggle('dark',scrollY>45)
window.addEventListener('scroll',pin,{passive:true})
pin();render()
