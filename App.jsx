import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Snowflake, Heart, Sparkles } from 'lucide-react';

function Boy({ walking = false, waving = false }) {
  return <div className={`boy-wrap ${walking ? 'walking' : ''} ${waving ? 'waving' : ''}`} aria-label="Cute little boy in a Christmas outfit">
    <svg className="boy-svg" viewBox="0 0 260 330" role="img">
      <defs>
        <linearGradient id="coat" x1="0" x2="1"><stop stopColor="#c51f3a"/><stop offset="1" stopColor="#8d1029"/></linearGradient>
        <linearGradient id="skin" x1="0" x2="1"><stop stopColor="#ffd9b7"/><stop offset="1" stopColor="#eeb58f"/></linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>
      <ellipse cx="130" cy="310" rx="68" ry="12" fill="#09251d" opacity=".22"/>
      <path d="M73 178 Q130 145 187 178 L205 285 Q130 315 55 285Z" fill="url(#coat)" stroke="#75152b" strokeWidth="3"/>
      <path d="M116 174 L130 198 L145 174 L155 291 L105 291Z" fill="#fff4e7"/>
      <path d="M93 198 Q130 220 167 198" fill="none" stroke="#f4c95d" strokeWidth="5"/>
      <circle cx="130" cy="125" r="78" fill="url(#skin)" stroke="#d99a78" strokeWidth="2"/>
      <path d="M54 116 Q48 40 121 42 Q190 29 207 104 Q173 77 145 79 Q103 58 54 116Z" fill="#4a2b20"/>
      <path d="M61 100 Q78 50 119 57 Q152 35 187 74 Q153 67 138 88 Q100 73 61 100Z" fill="#593326"/>
      <ellipse cx="99" cy="129" rx="12" ry="17" fill="#fff"/><ellipse cx="159" cy="129" rx="12" ry="17" fill="#fff"/>
      <ellipse cx="101" cy="132" rx="6" ry="10" fill="#39251e"/><ellipse cx="157" cy="132" rx="6" ry="10" fill="#39251e"/>
      <circle cx="103" cy="127" r="3.5" fill="#fff"/><circle cx="159" cy="127" r="3.5" fill="#fff"/>
      <path d="M119 157 Q130 165 141 157" fill="none" stroke="#b75e5b" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="78" cy="157" rx="13" ry="7" fill="#ee9290" opacity=".55"/><ellipse cx="181" cy="157" rx="13" ry="7" fill="#ee9290" opacity=".55"/>
      <path d="M54 78 Q63 14 134 15 Q202 14 211 78 L194 86 Q178 49 132 53 Q86 50 70 89Z" fill="#c91e37"/>
      <path d="M55 77 Q128 95 211 77 L207 96 Q131 116 59 95Z" fill="#fff5e9"/>
      <circle cx="135" cy="18" r="17" fill="#fff5e9"/>
      <path d="M62 211 Q30 190 25 218 Q24 237 57 244" fill="none" stroke="#ffd0ac" strokeWidth="18" strokeLinecap="round"/>
      <path d="M198 211 Q228 191 235 218" fill="none" stroke="#ffd0ac" strokeWidth="18" strokeLinecap="round"/>
      <path d="M79 282 Q67 304 95 307 L119 307 Q126 295 111 286Z" fill="#3a2926"/>
      <path d="M145 286 Q135 304 163 307 L188 307 Q198 294 178 284Z" fill="#3a2926"/>
      <path d="M111 195 L130 216 L148 195" fill="none" stroke="#f4c95d" strokeWidth="4"/>
      <circle cx="130" cy="225" r="5" fill="#f4c95d"/><circle cx="130" cy="250" r="5" fill="#f4c95d"/>
    </svg>
  </div>;
}

function Ghost() {
  return <div className="ghost-wrap">
    <svg viewBox="0 0 300 360" className="ghost-svg" role="img" aria-label="Fictional spooky ghost illustration">
      <defs>
        <radialGradient id="ghostskin"><stop stopColor="#fff"/><stop offset=".72" stopColor="#c9cbd2"/><stop offset="1" stopColor="#6c7180"/></radialGradient>
        <filter id="ghostglow"><feGaussianBlur stdDeviation="9"/></filter>
      </defs>
      <ellipse cx="150" cy="180" rx="110" ry="145" fill="#b9c4ff" opacity=".24" filter="url(#ghostglow)"/>
      <path d="M53 323 L55 135 Q57 28 151 23 Q246 25 247 137 L248 321 Q220 292 197 324 Q170 291 147 326 Q116 292 91 326Z" fill="url(#ghostskin)" stroke="#e8eaff" strokeWidth="4"/>
      <path d="M84 142 Q106 101 132 147 Q128 188 101 190 Q77 184 84 142Z" fill="#070711"/>
      <path d="M169 145 Q197 101 220 146 Q217 188 190 190 Q164 184 169 145Z" fill="#070711"/>
      <ellipse cx="111" cy="159" rx="10" ry="18" fill="#e21e45"/><ellipse cx="194" cy="159" rx="10" ry="18" fill="#e21e45"/>
      <path d="M95 225 Q148 290 213 218 Q203 286 151 288 Q108 277 95 225Z" fill="#160b14"/>
      <path d="M112 229 L125 255 L137 235 L151 263 L166 234 L180 255 L194 225" fill="#fff"/>
      <path d="M73 81 Q150 -2 230 80" fill="none" stroke="#11101a" strokeWidth="22" strokeLinecap="round"/>
      <path d="M67 113 Q150 70 234 113" fill="none" stroke="#343342" strokeWidth="7"/>
    </svg>
  </div>;
}

function Bouquet() {
  return <svg className="bouquet-svg" viewBox="0 0 360 330" role="img" aria-label="A bouquet of red, pink and white flowers">
    <defs><linearGradient id="wrap" x1="0" x2="1"><stop stopColor="#f4d9c9"/><stop offset=".5" stopColor="#fff1e7"/><stop offset="1" stopColor="#d8b4a6"/></linearGradient></defs>
    <path d="M72 158 Q180 220 288 158 L222 315 L138 315Z" fill="url(#wrap)" stroke="#c99c8d" strokeWidth="3"/>
    <path d="M125 215 Q180 260 235 215 L180 295Z" fill="#c52a4b"/>
    <path d="M155 238 L180 286 L205 238" fill="none" stroke="#f5d16a" strokeWidth="6"/>
    {Array.from({length:9},(_,i)=><path key={i} d={`M180 220 Q${100+i*20} ${120-(i%3)*15} ${80+i*25} ${55+(i%2)*18}`} stroke="#477d50" strokeWidth="5" fill="none"/>)}
    {[[85,65,'#b51635'],[135,38,'#e52b54'],[190,28,'#fff1e8'],[244,50,'#c71d42'],[285,92,'#f5a5bd'],[118,110,'#fff'],[213,110,'#ed456d'],[168,85,'#bd1839']].map(([x,y,c],i)=>
      <g key={i} transform={`translate(${x} ${y})`}>
        {Array.from({length:7},(_,j)=><ellipse key={j} cx="0" cy="-17" rx="10" ry="18" fill={c} stroke="#fff" strokeOpacity=".25" transform={`rotate(${j*51.4})`}/>)}
        <circle r="9" fill="#f5c75e"/><circle r="4" fill="#a76a2d"/>
      </g>)}
    <path d="M180 244 Q150 270 124 244 M180 244 Q210 270 236 244" fill="none" stroke="#f3d06b" strokeWidth="8"/>
  </svg>;
}

function Snow() {
  return <div className="snow-layer" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`-${(i%9)*1.7}s`,animationDuration:`${8+(i%7)*2}s`,fontSize:`${8+(i%4)*4}px`}}>❄</i>)}</div>;
}

export default function App() {
  const [page,setPage] = useState('welcome');
  const [notice,setNotice] = useState('');
  const [sound,setSound] = useState(false);
  const [approached,setApproached] = useState(false);
  const [giftShown,setGiftShown] = useState(false);
  const [scare,setScare] = useState(false);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(()=>()=>{clearTimeout(timerRef.current); stopSound();},[]);
  function stopSound(){ if(audioRef.current){try{audioRef.current.ctx.close();}catch{} audioRef.current=null;} }
  function tone(freq,duration,type='sine',gain=.05,delay=0){
    if(!sound) return;
    try {
      const ctx=audioRef.current?.ctx || new (window.AudioContext||window.webkitAudioContext)();
      audioRef.current={ctx};
      const osc=ctx.createOscillator(), g=ctx.createGain();
      osc.type=type; osc.frequency.value=freq; g.gain.setValueAtTime(gain,ctx.currentTime+delay);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+delay+duration);
      osc.connect(g);g.connect(ctx.destination);osc.start(ctx.currentTime+delay);osc.stop(ctx.currentTime+delay+duration);
    } catch {}
  }
  function jingle(){ [523,659,784,1047].forEach((f,i)=>tone(f,.22,'sine',.035,i*.18)); }
  function toggleSound(){setSound(v=>!v);}
  useEffect(()=>{if(sound && page!=='scare') jingle(); if(!sound) stopSound();},[sound]);
  function goToApproach(){setPage('approach');setApproached(false);setTimeout(()=>setApproached(true),80);}
  function triggerScare(){
    setPage('scare');setScare(true);
    if(sound){tone(68,.65,'sawtooth',.18);tone(43,.8,'square',.08,.04);}
    timerRef.current=setTimeout(()=>setScare(false),900);
  }
  function continueGame(){
    stopSound();setPage('comeback');setGiftShown(false);
    if(sound) setTimeout(jingle,250);
  }
  function revealGift(){setPage('final');setGiftShown(true);if(sound)jingle();}
  function restart(){stopSound();setPage('welcome');setNotice('');setApproached(false);setGiftShown(false);setScare(false);}
  return <main className={`app ${page==='scare'?'horror':''}`}>
    <Snow />
    <div className="light-string" aria-hidden="true">{Array.from({length:18},(_,i)=><span key={i} style={{'--i':i}}/>)}</div>
    <header className="topbar"><div className="brand"><span>✦</span> KITTU'S CHRISTMAS <span>✦</span></div>
      <button className="sound-toggle" onClick={toggleSound} aria-label={sound?'Turn sound off':'Turn sound on'}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}<span>{sound?'Sound on':'Sound off'}</span></button>
    </header>

    {page==='welcome' && <section className="scene welcome-scene">
      <div className="eyebrow">A little magic, made just for you</div>
      <h1>Hi Kittu <span className="heart">❤️</span></h1>
      <p className="subtitle">Ready for your Christmas gift? <span>🎄🎁</span></p>
      <div className="character-stage"><div className="halo"/><Boy waving/><div className="sparkle s1">✦</div><div className="sparkle s2">✧</div><div className="sparkle s3">♡</div></div>
      <button className="primary-btn" onClick={()=>{setPage('gifts');jingle();}}>START <Sparkles size={18}/></button>
      <p className="tiny-note">Psst… there's a tiny surprise waiting for you.</p>
    </section>}

    {page==='gifts' && <section className="scene gift-scene">
      <div className="eyebrow">The North Pole delivery desk</div><h1 className="section-title">Select a Surprise Gift <span>🎁</span></h1>
      <p className="subtitle">Four little boxes. One special surprise.</p>
      <div className="gift-grid">
        {['#e84b61','#3e9b70','#d5a53d','#b66bd0'].map((c,i)=><button key={i} className={`gift-box gift-${i+1}`} style={{'--gift':c}} onClick={()=>{if(i===3){setNotice('');goToApproach();}else{setNotice('Hehe! Not this one! Click on the 4th gift! 🤭🎁');tone(440,.15);}}} aria-label={`Gift ${i+1}${i===3?', open this gift':''}`}>
          <span className="gift-lid"/><span className="gift-body"/><span className="gift-ribbon-v"/><span className="gift-ribbon-h"/><span className="gift-bow">⌘</span><span className="gift-number">{i+1}</span>
        </button>)}
      </div>
      <div className="notice" role="status">{notice || 'Choose carefully, Kittu… ✨'}</div>
    </section>}

    {page==='approach' && <section className="scene approach-scene">
      <div className="eyebrow">Someone has a present for you…</div><h1 className="section-title">Coming right up! 💗</h1>
      <div className={`approach-stage ${approached?'arrived':''}`}><Boy walking waving/><div className="footprints">· · · · ·</div></div>
      {approached && <div className="approach-action"><p className="subtitle">Your little helper brought something special.</p><button className="primary-btn" onClick={triggerScare}>Click to Collect Your Gift 🎁</button></div>}
    </section>}

    {page==='scare' && <section className={`scene scare-scene ${scare?'shake':''}`}>
      <div className="fog fog-one"/><div className="fog fog-two"/>
      <div className="scare-flash"/><Ghost/>
      <h1 className="scare-title">WANNA MORE GIFTS? 👻</h1>
      <div className="scare-buttons"><button onClick={continueGame}>YES ❤️</button><button onClick={continueGame}>NO 💔</button></div>
      <p className="scare-caption">…choose your destiny.</p>
    </section>}

    {page==='comeback' && <section className="scene comeback-scene">
      <div className="eyebrow">Okay okay… peace restored! 🎄</div><h1 className="section-title">Hehe! The Game Is Not Over Yet! <span>😈❤️</span></h1>
      <div className="character-stage comeback-boy"><div className="halo"/><Boy waving/></div>
      <p className="subtitle">I promise, this next one is the real surprise. 🥹</p>
      <button className="primary-btn" onClick={revealGift}>Collect Your Gift 🎁</button>
    </section>}

    {page==='final' && <section className="scene final-scene">
      <div className="eyebrow">A little something from the heart</div><h1 className="section-title">Just for you, Kittu <span>❤️</span></h1>
      <div className={`bouquet-stage ${giftShown?'show':''}`}><div className="heart-float">♥　✦　♥</div><Bouquet/></div>
      <article className="letter">
        <div className="letter-top">❧ A little note for you ❧</div>
        <p>Dear Kittu ❤️,</p>
        <p><strong>Surprise! 😂🎁</strong></p>
        <p>I hope I didn't scare you too much!</p>
        <p>This was just a little Christmas prank to make your day more memorable.</p>
        <p>I'm really sorry for frightening you. You deserve all the happiness, love, flowers, and beautiful surprises in the world.</p>
        <p>Merry Christmas, Kittu! 🎄❤️</p>
        <p>With lots of love! 💗</p>
      </article>
      <div className="completion"><h2>GAME COMPLETED! 🎉❤️</h2><p>Your real Christmas gift was waiting for you all along! 🎁</p><button className="replay-btn" onClick={restart}><RotateCcw size={16}/> Play again</button></div>
    </section>}
    <footer>Made with a little Christmas magic <Heart size={12} fill="currentColor"/> for Kittu</footer>
  </main>;
}
