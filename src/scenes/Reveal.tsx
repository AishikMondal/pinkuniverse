import { useEffect,useState } from 'react';
import { motion,useReducedMotion } from 'framer-motion';
import { birthday } from '../data/content';
import { assets } from '../data/assets';
import { Action, QuietButton, SceneLayout, Eyebrow, Confetti, artPath } from '../components/ui';
import { OptionalVideo } from '../components/SafeMedia';
function Cake({wish}:{wish:boolean}){
  return <div className="cake-art"><div className="opening-shell" aria-hidden="true"><span/><span/></div><motion.div className="cake-rise" initial={{scale:.6,y:40,opacity:0}} animate={{scale:1,y:0,opacity:1}} transition={{duration:1.35,delay:.15,type:'tween',ease:'easeOut'}}><img src={artPath('cake')} alt="A miniature two-tier pink birthday cake with three candles, rising from an open planet"/>{!wish&&[44.35,50,55.65].map((x,i)=><span key={x} className="candle-flame" style={{left:`${x}%`,top:`${i===1?24:27.5}%`,animationDelay:`${.6+i*.35}s`}}/>)}{wish&&<span className="wish-heart" aria-hidden="true">♡</span>}</motion.div></div>;
}
export function Reveal({next}:{next:()=>void}){
  const reduced=useReducedMotion();const [revealed,setRevealed]=useState(Boolean(reduced));const [wish,setWish]=useState(false);const [replay,setReplay]=useState(0);
  useEffect(()=>{if(reduced){setRevealed(true);return;}const t=window.setTimeout(()=>setRevealed(true),2300);return()=>window.clearTimeout(t);},[replay,reduced]);
  function restart(){setWish(false);setRevealed(Boolean(reduced));setReplay(n=>n+1);}
  return <SceneLayout visual={<div className="reveal-visual"><OptionalVideo path={assets.birthdayRevealVideo} replay={replay} label="A planet opens to reveal a birthday cake" fallback={<Cake key={replay} wish={wish}/>}/>{!reduced&&<Confetti key={replay} active={revealed}/>}<div className="visual-coordinate"><span>SECTOR / 04</span><span>CELESTIAL EVENT · {birthday.frequency}</span></div></div>}>
    <Eyebrow>04 / THE CELEBRATION · SIGNAL ORIGIN IDENTIFIED</Eyebrow><p className="birthday-date">✦ &nbsp; {birthday.date.toUpperCase()} &nbsp; ✦</p>
    <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:reduced?0:.45}}><h1 className="display birthday-heading">{birthday.greeting}</h1><p className="scene-description">{birthday.revealLine}</p><p className="reveal-ending">{birthday.revealEnding}</p></motion.div>
    {!wish?<Action onClick={()=>{setWish(true);setRevealed(true);}}>Make a wish <span aria-hidden="true">♡</span></Action>:<div className="reaction" role="status">{birthday.wish}</div>}
    <div className="flex flex-wrap gap-2"><QuietButton onClick={next}>Open our memories →</QuietButton><QuietButton onClick={restart}>Replay reveal ↻</QuietButton></div>
  </SceneLayout>;
}
