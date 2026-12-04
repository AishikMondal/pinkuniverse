import { useEffect,useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { birthday } from '../data/content';
import { Action, Eyebrow, Pulse, QuietButton } from '../components/ui';
const lines=['Initializing cosmic environment...','An unexpected connection was detected.','Scanning the little universe...','Destination locked: SANHITA. Connection ready.'];
export function Signal({next}:{next:()=>void}){
  const reduced=useReducedMotion();
  const [count,setCount]=useState(reduced?lines.length:1);
  useEffect(()=>{if(reduced){setCount(lines.length);return;}if(count>=lines.length)return;const timer=window.setTimeout(()=>setCount(n=>Math.min(n+1,lines.length)),650);return()=>window.clearTimeout(timer);},[reduced,count]);
  const ready=count===lines.length;
  return <div className="signal-scene">
    <div className="signal-orb" aria-hidden="true"><span/><span/><span/><div className="orb-core">♡</div></div>
    <div className="signal-main"><Eyebrow>INCOMING TRANSMISSION <span className="subtle">/ {birthday.frequency}</span></Eyebrow><h1 className="display">A signal is<br/><em>waiting for you.</em></h1><p className="scene-description">Destination: SANHITA. Somewhere in the infinite void, a little universe is trying to reach you.</p></div>
    <div className="terminal"><div className="terminal-bar"><span><i/><i/><i/></span><span>PINK//VOID OS <span className="subtle">— BUILD {birthday.frequency}</span></span><span className="terminal-online">● ONLINE</span></div><div className="terminal-lines" aria-live="polite">{lines.slice(0,count).map((line,i)=><p key={line} className={i===3?'terminal-success':''}><span>›</span> {line}</p>)}</div><Pulse/><div className="terminal-foot"><span>ORIGIN: UNKNOWN</span><span>FREQ: {birthday.frequency} HZ</span></div></div>
    <div className="action-row"><Action onClick={next} disabled={!ready}>Establish connection <span aria-hidden="true">↗</span></Action>{!ready&&<QuietButton onClick={()=>setCount(lines.length)}>Skip boot</QuietButton>}</div>
    <p className="small-note">A private little adventure. Take your time.</p>
  </div>;
}
