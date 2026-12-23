import { languageRoutePairs, getLanguageHref } from './languageRoutes.mjs'

const translations = new Map(languageRoutePairs.map(([ru, en]) => [en.split('?')[0], ru]))
translations.set('/china-supplier-verification-en', '/proverka-postavshchika-iz-kitaya')
const sheets = {
  business: ['king', 'ship', 'print', 'time'],
  private: ['house', 'road', 'vault', 'book'],
  advisory: ['scales', 'tower', 'bridge', 'compass']
}

// A matched translation uses the same visual story, including the timing of lights.
const subjects = [
  [/^\/(business-support|security-outsourcing|pricing|risk-test)$/, 'time'],
  [/^\/(services-cluster|social-intelligence|intelligence-journal)$/, 'book'],
  [/^\/(private-staff-check|proverka-sotrudnika|proverka-kandidatov)/, 'print'],
  [/^\/(proverka-zakupok|procurement-risk-check|proverka-zakupochnogo)/, 'ship'],
  [/^\/(proverka-kompanii-pered-avansom|proverka-kompanii-na-bankrotstvo)/, 'vault'],
  [/avtomobil|car-owner|transport|avto-/, 'road'],
  [/kvartir|nedvizhim|arend|dachi|uchast|private-staff|nyan|seller-verification|prodavca/, 'house'],
  [/postav|supplier|china|kitay|vendor|zakup|procurement|sklad|fabrik|podryad/, 'ship'],
  [/direktor|rukovod|executive|cfo|investor|uchreditel|beneficia|ubo-|partnera/, 'king'],
  [/kandidat|sotrudnik|recruit|screening-risks|investigation|konflikt|social-intelligence|incident|fraud|najm|dann|identity/, 'print'],
  [/avans|oplat|payment|security|bezopasn|bankrot|privacy|account|client-|personal-data|audit|trust|nda-|portal|requisites|app-download/, 'vault'],
  [/aml|sanction|sankc|komplaens|compliance|ofac|pep-|terms|spor|sud|dogovor|checklist|zakon/, 'scales'],
  [/support|soprovozhd|pricing|monitoring|risk-command|dashboard|dolgi|srok|otstroch|risk-test/, 'time'],
  [/contact|services|sources|methodology|faq|risk-intelligence|sectors|telegram|404|^\/russia$|intelligence-journal/, 'compass'],
  [/pered-sdel|due-diligence|foreign|turkey|armenia|serbia|kazakhstan|sdelk|podpis|biznesa/, 'bridge'],
  [/journal|report|brandbook|guide|cases|otchet|spravk/, 'book']
]

// Each subject has alternative choreography for different questions about the same object.
const actions = [
  [/kitay|china|foreign|turkey|dubai|armenia|serbia|kazakhstan|almaty|astana/, 'voyage'],
  [/zakup|procurement|sklad|fabrik|checklist/, 'inventory'],
  [/podryad|vendor|signal|audit|incident/, 'beacons'],
  [/investor|beneficia|ubo-|uchreditel|ownership|svyaz|partnera|konflikt/, 'network'],
  [/cfo|direktor|rukovoditeley|executive-screening|pricing|finans/, 'measure'],
  [/sample-report|demo-report|journal|intelligence-journal|brandbook/, 'folio'],
  [/cases|investigations|risk-test|methodology|sotrudnika/, 'evidence'],
  [/monitor|support|security-outsourcing|dashboard|app-download|demo-client-app/, 'sweep'],
  [/data-sources|contact|faq|social-intelligence|client-account|client-portal/, 'transmit'],
  [/privacy|terms|nda-|personal-data|trust|komplaens|pep-|sanction|ofac/, 'seal'],
  [/dachi|bankrot|pered-avansom|bezopasn|private-staff|proverka-prodavca/, 'shelter'],
  [/kontragenta-|due-diligence-|sectors|services-cluster|biznesa/, 'survey']
]

export function selectScene(path) {
  const match = /^(\/journal-en|\/cases-en)\//.test(path) && getLanguageHref(path, 'en')
  const id = translations.get(path) || (match && match.split('/').length === 3 ? match : path)
  const subject = subjects.find(([pattern]) => pattern.test(id))?.[1] || 'tower'
  const sheet = Object.keys(sheets).find(name => sheets[name].includes(subject))
  const tile = sheets[sheet].indexOf(subject)
  const seed = Array.from(id).reduce((n, ch) => (Math.imul(n, 31) + ch.charCodeAt(0)) >>> 0, 7)
  const position = ['0% 0%', '100% 0%', '0% 100%', '100% 100%'][tile]
  const action = actions.find(([pattern]) => pattern.test(id))?.[1] || 'detail'
  return { subject, sheet, seed, position, action }
}

const red = '#ff532a'
const white = '#fff9e9'
const tau = Math.PI * 2
const wave = n => (1 - Math.cos(n * tau)) / 2

// Each address has its own exposure pattern. The picture remains visible behind the shutter.
function expose(ctx, seed, seconds) {
  const count = 6 + seed % 9
  const angle = ((seed >>> 6) % 12) * Math.PI / 12
  const width = 960/count
  ctx.save()
  ctx.translate(384,256)
  ctx.rotate(angle)
  for (let i=0;i<count;i++) {
    const offset = ((seed >>> (i*2)) % 13)/26
    const progress = Math.max(0, Math.min(1, (seconds-offset)*1.5))
    if (progress === 1) continue
    const left = -480+i*width
    const reveal = 960 * (1-(1-progress)**3)
    const flipped = (seed >>> i) & 1
    const y = flipped ? 480-reveal : -480+reveal
    ctx.globalAlpha = (1-progress) * 0.6
    ctx.fillStyle = '#090909'
    ctx.fillRect(left,y,width,flipped ? reveal-960 : 960-reveal)
    ctx.fillStyle = red
    ctx.fillRect(left,y,width,1)
  }
  ctx.restore()
}

// Coordinates refer to a single 768 x 512 photograph, independent of screen size.
function draw(ctx, { subject, seed, action }, seconds) {
  const t = seconds * (0.9 + seed % 21 / 100)
  function stroke(points, color, width, opacity) {
    ctx.beginPath()
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.globalAlpha = opacity
    for (const [x,y] of points) ctx.lineTo(x,y)
    ctx.stroke()
  }
  function ray(x,y,angle,length,color,width,opacity) {
    stroke([[x,y],[x + Math.cos(angle)*length,y + Math.sin(angle)*length]],color,width,opacity)
  }
  function arc(x,y,r,from,to,color,width,opacity) {
    ctx.beginPath()
    ctx.arc(x,y,r,from,to)
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.globalAlpha = opacity
    ctx.stroke()
  }
  function glint(x,y,strength) {
    stroke([[x-22,y],[x+22,y]],white,1.3,strength)
    stroke([[x,y-8],[x,y+8]],white,1.3,strength)
    arc(x,y,2,0,tau,white,3,strength)
  }
  ctx.clearRect(0,0,768,512)
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  switch(subject) {
    case 'king': {
      // Legal one-square king moves, projected onto the perspective of the board.
      const moves = [[146,421],[248,472],[510,472],[620,420],[585,379],[208,379]]
      const step = t / 1.65
      const end = moves[(Math.floor(step) + seed) % moves.length]
      const x = 384 + (end[0]-384) * (step % 1)
      const y = 425 + (end[1]-425) * (step % 1)
      stroke([[384,425],[x,y]],red,2,wave(step))
      stroke([[x-55,y],[x,y-20],[x+55,y],[x,y+20],[x-55,y]],red,2,wave(step))
      glint(385,80,wave(t/4)**10)
      break
    }
    case 'ship':
      glint(218,100,wave(t/2)**7)
      for(let i=0;i<60;i++){
        const f=(t*0.68+i*0.071)%1
        const x=172+Math.sin(i*37+seed)*95*f
        const y=410-65*Math.sin(Math.PI*f)*(0.5+wave(i*0.17))
        ray(x,y,f*3-3,5,white,1,wave(f)*0.7)
      }
      break
    case 'print': {
      const y=70+wave(t/6)*347
      const w=148*Math.sqrt(Math.max(0,1-((y-254)/202)**2))
      for(let i=0;i<16;i++){
        const yy=y+i*2
        stroke([[376-w,yy],[376+w,yy]],red,2,i===0?0.98:0.23*(1-i/16))
      }
      for(const [x,dy] of [[342,180],[423,322],[317,283],[390,118]]){
        arc(x,dy,13,0,tau,white,1.5,Math.max(0,1-Math.abs(y-dy)/85))
      }
      break
    }
    case 'time':
      ray(387,296,Math.floor(t)*tau/60-1.6,176,red,2,0.93)
      for(let i=0;i<60;i++)ray(387+Math.cos(i*tau/60)*185,296+Math.sin(i*tau/60)*185,i*tau/60,i%5?3:9,white,1,0.5)
      break
    case 'house':
      for(let i=0;i<11;i++){
        const x=305+i*39
        const light=wave(t/6+i/13)**4
        stroke([[x,299],[x,332]],white,18,0.18*light)
        for(let j=0;j<10;j++){
          const y=377+j*10
          if(x<460-j*13) ray(x+Math.sin(t*2+j)*7,y,0,18,white,1.7,light*0.5)
        }
      }
      break
    case 'road':
      for(let i=0;i<17;i++){
        const x=((t*705+i*117)%960)-150
        ray(x,400+(i*47)%102,-0.05,90+i*4,i%3?white:red,1+i%3,0.35)
      }
      for(const x of [225,536])for(let i=0;i<6;i++)ray(x,343,i*tau/6-t*5,30,white,1,0.19)
      glint(167,300,wave(t/3))
      break
    case 'vault':
      ctx.translate(386,238)
      ctx.scale(0.55,1)
      for(let i=0;i<36;i++)ray(99*Math.cos(i*tau/36),99*Math.sin(i*tau/36),i*tau/36,9,white,2,wave(i/36-t/4))
      arc(0,0,87,t*1.6,t*1.6+1.25,red,4,0.82)
      arc(0,0,119,-t,-t+2.7,white,1,0.62)
      break
    case 'book':
      for (let i=0;i<11;i++) {
        const f=(t/6+i/11)%1
        const x=306+f*370+Math.sin(f*12+i)*40
        const y=350-f*345
        const lift=Math.cos(f*34+i)*11
        stroke([[x-11,y+lift],[x,y],[x+14,y+lift-3]],white,1+3*(1-f),wave(f)*0.8)
      }
      break
    case 'scales':
      for(const [x,offset] of [[233,0],[563,0.5]]){
        const brightness=wave(t/5+offset)
        stroke([[x-77,302],[x+77,302]],red,3,brightness)
        for(let i=0;i<9;i++)ray(x-55+i*14,301,-Math.PI/2,brightness*(10+wave(i/7)*38),white,1.5,brightness*0.69)
      }
      break
    case 'tower':
      for(let i=0;i<64;i++){
        const x=356+(i*37+seed)%125
        const y=193-(x-350)*0.55+i%12*29
        ray(x,y,-0.44,7,white,4,0.7*wave(t/5+i*0.12)**6)
      }
      glint(347,132,wave(t/7)**9)
      break
    case 'bridge':
      for(let i=0;i<7;i++){
        let f=(t/8+i/7)%1
        if(i%2) f=1-f
        const x=116+f*f*650
        const y=396-(x-116)*0.376
        ray(x,y,-0.36,5+f*17,i%2?red:white,1+2*f,0.92)
      }
      break
    case 'compass':
      ctx.translate(463,268)
      ctx.rotate(-0.49)
      ctx.scale(1,0.65)
      for(const r of [212,224]){
        arc(0,0,r,t*0.58,t*0.58+2,white,1.4,0.7)
        arc(0,0,r,-t*0.6-2,-t*0.6,red,2,0.78)
      }
      break
  }
  ctx.restore()
  ctx.save()
  const phase = t / 7 % 1
  const strength = wave(phase)
  const mark = (x,y,w,h,amount) => {
    for (const dx of [-1,1]) for (const dy of [-1,1]){
      const a=x+dx*w, b=y+dy*h
      stroke([[a-12*dx,b],[a,b],[a,b-12*dy]],red,2,amount)
    }
  }
  const point = i => [105 + (seed % 519 + i*137) % 512, 92 + ((seed >>> (i*3)) % 298)]
  switch (action) {
    case 'voyage': {
      const height = 60 + seed%67
      const route = Array.from({length:101},(_,i)=>[90+5.9*i,344-height*Math.sin(i*Math.PI/100)-i*1.52])
      ctx.setLineDash([4,7])
      stroke(route,white,1.5,0.42)
      ctx.setLineDash([])
      const n = Math.floor(phase*100)
      stroke(route.slice(0,n+1),red,2,strength)
      arc(...route[n],6,0,tau,white,2,strength)
      break
    }
    case 'inventory':
      for (let i=0;i<6;i++) {
        const x=310+i*38
        mark(x,198+i*6,16,17,wave(phase-i/12)**6)
      }
      break
    case 'beacons':
      for(const [x,y] of [[218,100],[498,179],[646,172]]) {
        const f=(t/2+x/700)%1
        arc(x,y,5+f*42,0,tau,red,2,1-f)
        glint(x,y,(1-f)**2)
      }
      break
    case 'network':
      for(let i=0;i<6;i++){
        const target=point(i)
        const q=Math.min(1,Math.max(0,phase*12-i))
        stroke([[385,273],[385+(target[0]-385)*q,273+(target[1]-273)*q]],white,1.3,strength*0.68)
        arc(...target,6,0,tau,red,3,strength*q)
      }
      break
    case 'measure':
      for(let i=0;i<44;i++) {
        const v=wave(phase-i/37)**4
        ray(145+i*11,455,-Math.PI/2,4+v*(15+(i*seed)%52),i%4?white:red,2,0.45+0.38*v)
      }
      break
    case 'folio':
      for(let i=0;i<4;i++) {
        const f=(phase+i/4)%1
        const x=165+f*474, y=369-Math.sin(f*3)*193
        stroke([[x,y],[x+40,y-12],[x+54,y+10],[x+36,y],[x,y]],white,1.5,wave(f)*0.84)
      }
      break
    case 'evidence': {
      const n=Math.floor(t/2)%6
      const [x,y]=point(n)
      const q=wave(t/2)
      mark(x,y,68-q*21,54-q*16,q)
      glint(x,y,q)
      break
    }
    case 'sweep':
      for(let i=0;i<25;i++)ray(387,296,t*0.86-i/60,189,red,3,i===0?0.83:0.14-i/180)
      break
    case 'transmit':
      for(let i=0;i<3;i++){
        const f=(phase*3+i/3)%1
        arc(463,268,30+f*175,-2.85,-1.62,white,2,wave(f)*0.75)
      }
      break
    case 'seal':
      for (let i=0;i<8;i++){
        const a=i*tau/8
        arc(389,246,146+34*(1-strength),a,a+strength*0.74,red,2,strength*0.8)
      }
      break
    case 'shelter':
      for(let i=0;i<70;i++){
        const y=(t*270+i*77)%512
        ray((i*97+seed%768-y/5+768)%768,y,1.76,9+i%16,white,1,0.28)
      }
      break
    case 'survey': {
      const x=100+560*strength
      stroke([[x,64],[x,440]],white,1,0.36)
      for(let i=0;i<37;i++) ray(x,72+i*10,0,i%5?5:12,white,1.2,0.6)
      break
    }
  }
  ctx.restore()
  if(seconds<1.2)expose(ctx,seed,seconds)
}

export function animateChapter(canvas, scene, paused) {
  const ctx=canvas.getContext('2d')
  if(!ctx) return
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false, frame, last=0, elapsed=Number(canvas.dataset.elapsed || 0)
  function tick(now) {
    if(now-last>=40){
      elapsed += last ? Math.min(100,now-last)/1000 : 0
      draw(ctx,scene,elapsed)
      last=now
    }
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=0
    if(motion.matches)ctx.clearRect(0,0,768,512)
    else if(visible && !document.hidden && !paused)frame=requestAnimationFrame(tick)
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(canvas)
  document.addEventListener('visibilitychange',sync)
  motion.addEventListener('change',sync)
  return ()=>{
    canvas.dataset.elapsed=String(elapsed)
    observer.disconnect()
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange',sync)
    motion.removeEventListener('change',sync)
  }
}
