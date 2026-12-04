import { motion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
export function Action({children, className='', ...props}:ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`action ${className}`}>{children}</button>;
}
export function QuietButton({children,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`quiet ${className}`}>{children}</button>;
}
export function Eyebrow({children}: {children:ReactNode}) { return <p className="eyebrow"><span className="signal-dot" aria-hidden="true"/>{children}</p>; }
export function SceneTitle({chapter,title,description}: {chapter:string; title:ReactNode; description?:string}) {
  return <header className="scene-heading"><Eyebrow>{chapter}</Eyebrow><h1 className="display">{title}</h1>{description && <p className="scene-description">{description}</p>}</header>;
}
export function SceneLayout({children,visual,reverse=false}: {children:ReactNode;visual:ReactNode;reverse?:boolean}) {
  return <div className={`scene-split ${reverse?'reverse':''}`}><div className="scene-copy">{children}</div><div className="scene-visual">{visual}</div></div>;
}
export function Stars() {
  return <div className="star-field" aria-hidden="true">{Array.from({length:64},(_,i)=><span key={i} className={i%7===0?'bright':''} style={{left:`${(i*73.3+11)%100}%`,top:`${(i*39.17+7)%100}%`,animationDelay:`-${i%9}s`,opacity:0.2+(i%5)*.14}}/>)}</div>;
}
export function Pulse({large=false}:{large?:boolean}) {
  return <svg className={`waveform ${large?'large':''}`} viewBox="0 0 480 88" aria-hidden="true"><defs><linearGradient id={large?'pulse-large':'pulse-small'}><stop stopColor="#ff3c96" stopOpacity="0"/><stop offset=".25" stopColor="#ff8dbe"/><stop offset=".75" stopColor="#ff8dbe"/><stop offset="1" stopColor="#ff3c96" stopOpacity="0"/></linearGradient></defs><path d="M0 44H93l14-8 11 13 19-33 14 59 16-43 12 12h104l14-8 11 13 19-33 14 59 16-43 12 12h111" stroke="#ff4fa5" strokeWidth="9" fill="none" opacity=".09"/><path className="pulse-line" d="M0 44H93l14-8 11 13 19-33 14 59 16-43 12 12h104l14-8 11 13 19-33 14 59 16-43 12 12h111" stroke={`url(#${large?'pulse-large':'pulse-small'})`} strokeWidth="1.8" fill="none"/></svg>;
}
export function Confetti({active}:{active:boolean}) {
  if(!active) return null;
  return <div className="confetti" aria-hidden="true">{Array.from({length:32},(_,i)=><motion.span key={i} initial={{opacity:0,x:0,y:0,scale:.2}} animate={{opacity:[0,1,0],x:Math.cos(i*2.4)*(100+i%6*50),y:Math.sin(i*2.4)*(120+i%5*55),rotate:i*37,scale:1}} transition={{duration:2.5,delay:i%5*.07,ease:'easeOut'}} style={{color:['#ff9bc8','#ae8bfa','#ffe1bd','#fff0f7'][i%4]}}>{i%3===0?'♡':i%3===1?'✧':'·'}</motion.span>)}</div>;
}
export const artPath=(name:string)=>`${import.meta.env.BASE_URL}art/${name}.svg`;
