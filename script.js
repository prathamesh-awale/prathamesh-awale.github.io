const $=selector=>document.querySelector(selector)
const nav=$('nav'),menu=$('#menu'),theme=$('#theme')
function changeTheme(dark){
 document.documentElement.classList.toggle('dark',dark)
 theme.setAttribute('aria-label',dark?'Use light theme':'Use dark theme')
 theme.innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/></svg>':moon
 try{localStorage.setItem('theme',dark?'dark':'light')}catch{}
}
const moon=theme.innerHTML
try{changeTheme(localStorage.getItem('theme')==='dark')}catch{}
theme.onclick=()=>changeTheme(!document.documentElement.classList.contains('dark'))
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const links=[...nav.children]
function highlight(){
 let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.35).pop()
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3) active=links.at(-1)
 links.forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',highlight,{passive:true})
$('#copy').onclick=async e=>{
 const b=e.currentTarget,link=$('#contact a')
 try{await navigator.clipboard.writeText(link.textContent);b.textContent='Email copied'}
 catch{const r=document.createRange();r.selectNodeContents(link);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Email selected'}
 setTimeout(()=>b.textContent='Copy email',2400)
}
const projects=[
 ['WorkTrack','Web','Node.js · Express · SQLite','A task manager for assigning work, setting deadlines and tracking progress.','A team lead needs to see who owns each task and which deadlines are approaching. WorkTrack combines a searchable task list with priority filters and status counts.','I configured and ran this AI-assisted MVP. Its JavaScript frontend uses REST endpoints to create, update and delete tasks in SQLite. The project includes validation, automated API tests, a PRD, acceptance criteria and a user guide.','#dce6ff'],
 ['Classroom attendance','Vision','Python · OpenCV','A single classroom photo connects recognized students to their attendance records.','Taking attendance one student at a time interrupts a class. I developed a system that takes a group photograph as input and locates faces within it.','I used OpenCV to detect faces and associate recognized students with records. A useful next step would be a teacher review queue for obscured faces or uncertain matches.','#102245'],
 ['Insurance analytics','Data','Power BI · DAX · Power Query','An interactive dashboard for exploring customers, policies and claims.','How does the mix of policies relate to customer trends and claims? I designed a dashboard to explore these measures together.','I transformed the source data in Power Query, modeled it in Power BI and used DAX to calculate KPIs. Interactive views let the reader examine policy distribution alongside claims.','#dcf5ed'],
 ['Age and gender estimation','Vision','Python · OpenCV','An image preprocessing pipeline for pre-trained facial analysis models.','I explored how an image is prepared for a model by connecting face processing to pre-trained classifiers.','The outputs are estimates based on appearance. They can be inaccurate and cannot establish a person’s age or gender identity.','#efe6ff'],
 ['Motion detection alarm','Vision','Python · OpenCV','A video processing tool that triggers an alert when it detects movement.','I built an alarm that monitors a video stream for movement by comparing successive frames.','Frame differencing highlights areas that change over time. Lighting changes can also affect many pixels, so testing under different lighting conditions is an important design consideration.','#172636']
]
function illustration(i){
 const rect=(x,y,w,h,c,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
 const blue='#385df6', dark='#15203b',light='#e8ecf5'
 const screen=rect(70,34,420,275,'#fff',14)+rect(70,34,420,34,dark,10)+repeat(3,k=>rect(86+12*k,48,6,6,['#ff8271','#ffcf75','#62d5ad'][k]))+rect(88,86,94,9,dark)
 const face='<g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M190 94V54h40m100 0h40v40m0 92v40h-40m-100 0h-40v-40"/><path d="M227 119Q228 63 280 63T333 119L326 170Q280 244 234 170Z M240 120l15-6 12 6-12 6Z M293 120l12-6 15 6-15 6Z M280 120l-9 28h18M259 167q21 12 42 0"/><path opacity=".4" d="M227 119l53-56 53 56-44 29 12 19-21 40-21-40 12-19Z M240 120l19 47 21-47 21 47 19-47"/></g>'
 const art=[
 screen+repeat(3,k=>'<g transform="translate('+ (88+k*128)+' 112)">'+rect(0,0,120,180,'#f2f5fc')+rect(9,10,46,6,[blue,'#ee9740','#29b08f'][k])+repeat([2,1,2][k],j=>rect(7,27+74*j,106,66,'white')+rect(16,39+74*j,69,6,dark)+rect(16,52+74*j,46,4,light)+rect(16,69+74*j,15,15,['#91bbf8','#a99afb','#f6b593'][k],10)+rect(68,71+74*j,34,10,light))+'</g>'),
 repeat(12,k=>rect(k*50,0,1,280,'#233759'))+repeat(6,k=>rect(0,k*50,560,1,'#233759'))+face+rect(150,144,260,2,'#4fe2fc')+repeat(2,k=>'<g transform="translate('+(k?278:28)+' 69) scale(.5)" opacity=".42">'+face+'</g>'),
 screen+repeat(3,k=>rect(89+k*128,110,118,35,'#edf6f7')+rect(100+k*128,121,45,12,'#247772'))+repeat(11,k=>rect(96+19*k,259-[32,64,40,76,56,44,67,51,90,78,98][k],12,105,k%2?'#80d5c1':'#257776'))+'<circle cx="393" cy="215" r="42" stroke="#92ded0" stroke-width="20"/><circle cx="393" cy="215" r="42" stroke="#19766b" stroke-width="20" stroke-dasharray="169 270"/>',
 face+repeat(6,k=>rect(k<3?80:387,88+k%3*40,90,10,'#d6c6fa')+rect(k<3?80:387,88+k%3*40,52+k*6,10,'#7852cf')),
 repeat(65,k=>{let h=6+Math.pow(Math.sin(k*.38),2)*Math.exp(-Math.pow((k-32)/15,2))*175;return rect(24+k*8,140-h/2,4,h,'#6ae9bd')})]
 return '<div class="visual" aria-hidden="true" style="--paint:'+projects[i][6]+';color:'+(i===1?'#87dcff':'#7342bb')+'"><svg viewBox="0 0 560 280">'+art[i]+'</svg></div>'
}
const dialog=$('dialog'),article=$('article')
function showProject(i){
 const [name,category,tools,summary,problem,method]=projects[i]
 article.innerHTML='<small>'+tools+'</small><h2 id="title">'+name+'</h2><p>'+problem+'</p><h3>Implementation</h3><p>'+method+'</p>'
 if(i===0){
  article.insertAdjacentHTML('beforeend','<h3>Try WorkTrack</h3><p>Change a status to update the totals. These sample tasks reset when you close the demo.</p><p><small id="totals" aria-live="polite"></small></p>')
  const states=['To do','In progress','Done']
  const update=()=>$('#totals').textContent=states.map(s=>s+' '+[...article.querySelectorAll('select')].filter(a=>a.value===s).length).join('   ·   ')
  ;['Review requirements','Build task search','Test the API'].forEach((task,j)=>{
   const label=document.createElement('label')
   label.innerHTML=task+'<select>'+states.map(s=>'<option>'+s+'</option>').join('')+'</select>'
   label.lastChild.selectedIndex=2-j;label.onchange=update;article.append(label)
  })
  update()
 }
 dialog.showModal();dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
function filter(category){
 $('#cards').replaceChildren()
 for(const b of $('.filters').children)b.setAttribute('aria-pressed',b.value===category)
 projects.forEach(([name,type,tools,summary],i)=>{
  if(category!=='All'&&category!==type)return
  const card=document.createElement('button');card.className='card'
  card.innerHTML=illustration(i)+'<h3>'+name+'</h3><p>'+summary+'</p><div class="row"><small>'+tools+'</small><b>'+(i?'View project':'Try demo')+'</b></div>'
  card.onclick=()=>showProject(i);$('#cards').append(card)
 })
 highlight()
}
for(const category of ['All','Web','Vision','Data']){
 const b=document.createElement('button');b.value=category;b.textContent=category==='Vision'?'Computer vision':category
 b.onclick=()=>filter(category);$('.filters').append(b)
}
filter('All')
