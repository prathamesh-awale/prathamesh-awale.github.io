// One loop for the particle field and the optional pointer ring.
(() => {
  const canvas = document.querySelector('#particles')
  const ctx = canvas.getContext('2d')
  const ring = document.querySelector('#halo')
  const art = document.querySelector('.art')
  const toggle = document.querySelector('#motion')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  const root = document.documentElement
  let w, h, stars, frame, previous = 0, lastDraw = 0, enabled, hovering = false
  let x = 0, y = 0, tx = 0, ty = 0

  function resize() {
    w = innerWidth
    h = innerHeight
    const ratio = Math.min(2, devicePixelRatio || 1)
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = Math.min(115, Math.max(34, Math.round(w * h / 12500)))
    stars = Array.from({length: count}, () => ({
      x: Math.random()*w, y: Math.random()*h,
      vx: (Math.random()-.5)*26, vy: -6-Math.random()*12,
      r: .8+Math.random()*1.6
    }))
  }
  function paint(dt) {
    ctx.clearRect(0,0,w,h)
    const dark = root.classList.contains('dark')
    ctx.strokeStyle = ctx.fillStyle = dark ? '#91b6ff' : '#416bfa'
    const reach = w < 680 ? 85 : 133
    for (const p of stars) {
      let dx=0, dy=0
      if (hovering) {
        const dist = Math.hypot(p.x-tx,p.y-ty)
        const push = Math.max(0,1-dist/145)*2.6
        dx=(p.x-tx)*push
        dy=(p.y-ty)*push
      }
      p.x=(p.x+(p.vx+dx)*dt+w)%w
      p.y=(p.y+(p.vy+dy)*dt+h)%h
    }
    for (let i=0;i<stars.length;i++) {
      const p=stars[i]
      // A quieter field underneath the introduction keeps the text legible.
      const fade = scrollY<h*.65 && p.x>w*.069 && p.x<w*.53 && p.y>90 ? .4:1
      ctx.globalAlpha=(dark?.58:.39)*fade
      ctx.beginPath()
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
      ctx.fill()
      for(let j=i+1;j<stars.length;j++) {
        const q=stars[j], d=(p.x-q.x)**2+(p.y-q.y)**2
        if(d>reach*reach) continue
        ctx.globalAlpha=(1-Math.sqrt(d)/reach)*.24*fade
        ctx.beginPath()
        ctx.moveTo(p.x,p.y)
        ctx.lineTo(q.x,q.y)
        ctx.stroke()
      }
    }
  }
  function tick(now) {
    if(hovering) {
      const k=1-Math.exp(-(now-previous)/48)
      x+=(tx-x)*k
      y+=(ty-y)*k
      ring.style.translate=(x-15)+'px '+(y-15)+'px'
    }
    previous=now
    if(now-lastDraw>=30) {
      paint(Math.min(.06,(now-lastDraw)/1000))
      lastDraw=now
    }
    frame=requestAnimationFrame(tick)
  }
  function hide() {
    hovering=false
    ring.style.opacity='0'
    art.style.removeProperty('--dx')
    art.style.removeProperty('--dy')
  }
  function sync() {
    cancelAnimationFrame(frame)
    hide()
    root.classList.toggle('still',!enabled)
    toggle.textContent=enabled?'Motion on':'Motion off'
    toggle.setAttribute('aria-pressed',String(enabled))
    if(enabled && !document.hidden) frame=requestAnimationFrame(tick)
  }
  document.addEventListener('pointermove',e=>{
    if(!enabled || !fine.matches || e.pointerType==='touch') return
    tx=e.clientX
    ty=e.clientY
    if(!hovering) { x=tx; y=ty; hovering=true }
    ring.style.opacity='1'
    ring.classList.toggle('hot',Boolean(e.target.closest('a,button,summary,select')))
    art.style.setProperty('--dx',((tx/w-.5)*18)+'px')
    art.style.setProperty('--dy',((ty/h-.5)*16)+'px')
  },{passive:true})
  root.addEventListener('pointerleave',hide)
  window.addEventListener('blur',hide)
  document.addEventListener('pointerdown',e=>{
    const button=e.target.closest('.btn,.round,.filters button')
    if(!enabled || reduced.matches || !button || e.button!==0) return
    const r=button.getBoundingClientRect()
    const ripple=document.createElement('span')
    ripple.className='wave'
    const radius=Math.hypot(r.width,r.height)
    Object.assign(ripple.style,{width:radius*2+'px',height:radius*2+'px',
      left:e.clientX-r.left-radius+'px',top:e.clientY-r.top-radius+'px'})
    button.append(ripple)
    setTimeout(()=>ripple.remove(),490)
  })
  toggle.onclick=()=>{
    enabled=!enabled
    try { localStorage.setItem('motion',enabled?'on':'off') } catch {}
    sync()
  }
  enabled=!reduced.matches
  try { if(localStorage.getItem('motion')==='off') enabled=false } catch {}
  reduced.addEventListener('change',()=>{enabled=!reduced.matches; sync()})
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('resize',resize)
  resize()
  sync()
})()
