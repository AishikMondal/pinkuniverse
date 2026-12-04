import { useEffect,useRef,useState } from 'react';
import { AnimatePresence,motion,MotionConfig,useReducedMotion } from 'framer-motion';
import { advance,collect,initialJourney,restoreJourney,skipMissions,visit,type Stage } from './lib/journey';
import { MusicControl } from './components/MusicControl';
import { Stars } from './components/ui';
import { Signal } from './scenes/Signal';
import { Planet } from './scenes/Planet';
import { Missions } from './scenes/Missions';
import { Reveal } from './scenes/Reveal';
import { Memories } from './scenes/Memories';
import { Letter } from './scenes/Letter';
const chapters=['The Signal','The Beginning','The Little Things','The Celebration','The Memories','The Future'];
const key='pink-void-journey-v1';
function load(){try{return restoreJourney(localStorage.getItem(key));}catch{return initialJourney();}}
export default function App(){
 const [journey,setJourney]=useState(load);const [fullscreen,setFullscreen]=useState(false);const [fullscreenError,setFullscreenError]=useState('');const main=useRef<HTMLElement>(null);const reduced=useReducedMotion();const first=useRef(true);
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(journey));}catch{/* Journey remains available during this session. */}},[journey]);
 useEffect(()=>{if(first.current){first.current=false;return;}window.scrollTo({top:0,behavior:'auto'});main.current?.focus({preventScroll:true});},[journey.stage]);
 useEffect(()=>{const update=()=>setFullscreen(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',update);return()=>document.removeEventListener('fullscreenchange',update);},[]);
 async function toggleFullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else setFullscreenError('Fullscreen is not supported here.');}catch{setFullscreenError('Fullscreen is not available here.');}}
 function restart(){if(window.confirm('Return to the beginning and reset the collected stars?'))setJourney(initialJourney());}
 const next=()=>setJourney(advance);const go=(stage:Stage)=>setJourney(p=>visit(p,stage));
 const render=()=>{switch(journey.stage){case 0:return <Signal next={next}/>;case 1:return <Planet next={next}/>;case 2:return <Missions fragments={journey.fragments} collect={id=>setJourney(p=>collect(p,id))} skip={()=>setJourney(skipMissions)} next={next}/>;case 3:return <Reveal next={next}/>;case 4:return <Memories next={next}/>;case 5:return <Letter restart={restart} explore={()=>go(1)}/>;}};
 return <MotionConfig reducedMotion="user"><div className={`app stage-${journey.stage}`}><Stars/><a className="skip-content" href="#main-scene">Skip to main content</a><header className="site-header"><div className="wordmark"><span>PINK<span className="slashes">//</span>VOID</span><small>A LITTLE UNIVERSE</small></div><div className="header-right"><div className="header-status"><span className="signal-dot"/> <span>UNIVERSE ONLINE</span></div><MusicControl/><button type="button" className="fullscreen-button" aria-label={fullscreen?'Exit fullscreen':'Enter fullscreen'} onClick={toggleFullscreen} title="Toggle fullscreen">{fullscreen?'⊡':'⛶'}</button></div></header>{fullscreenError&&<div className="fullscreen-error" role="status">{fullscreenError}<button onClick={()=>setFullscreenError('')} aria-label="Dismiss fullscreen message">×</button></div>}
 <main id="main-scene" ref={main} tabIndex={-1} className="main-scene"><AnimatePresence mode="wait" initial={false}><motion.section key={journey.stage} className="scene" aria-label={chapters[journey.stage]} initial={{opacity:0,y:reduced?0:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-12}} transition={{duration:reduced?0:.32,ease:'easeInOut'}}>{render()}</motion.section></AnimatePresence></main>
 <footer className="journey-footer"><div className="footer-top"><span>JOURNEY / {String(journey.stage+1).padStart(2,'0')} OF 06</span><span className="footer-chapter">{chapters[journey.stage]}</span>{journey.stage>0?<button onClick={()=>go((journey.stage-1) as Stage)} className="back-link">← Previous</button>:<span className="footer-frequency">FREQ. 06.12</span>}</div><nav className="chapter-nav" aria-label="Journey chapters">{chapters.map((chapter,i)=><button key={chapter} className={`chapter ${i===journey.stage?'current':''} ${i<journey.unlocked?'visited':''}`} disabled={i>journey.unlocked} aria-current={i===journey.stage?'step':undefined} aria-label={`${i+1}. ${chapter}${i>journey.unlocked?', locked':''}`} onClick={()=>go(i as Stage)}><span className="chapter-line"/><span className="chapter-number">0{i+1}</span><span className="chapter-name">{chapter}</span></button>)}</nav><div className="footer-bottom"><span>MADE OF STARDUST & LITTLE THINGS</span>{journey.stage>0&&<button className="back-link" onClick={restart}>Restart</button>}<span>♡ &nbsp; PINK//VOID</span></div></footer></div></MotionConfig>;
}
