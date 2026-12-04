import { useState } from 'react';
import { AnimatePresence,motion } from 'framer-motion';
import { Action, QuietButton, SceneTitle, Eyebrow, Confetti, artPath } from '../components/ui';
import { birthday,letter } from '../data/content';

function Rose(){
  return <svg className="paper-rose" viewBox="0 0 90 120" aria-hidden="true" focusable="false">
    <path d="M44 118c2-16 4-30 3-45" stroke="#9d5567" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
    <path d="M46 92c-9-8-20-9-28-3 8 8 18 10 28 3Z" fill="#d8a0ad" stroke="#a96878" strokeWidth=".8"/>
    <path d="M46 78c8-8 19-10 27-5-6 9-17 12-27 5Z" fill="#c98799" stroke="#a96878" strokeWidth=".8"/>
    <path d="M45 73c-7-3-12-9-12-17 0-13 10-24 23-24 12 0 22 9 22 21 0 15-13 25-27 23-7-1-13-5-15-11" fill="#eab3bf" stroke="#a96878" strokeWidth="1.2"/>
    <path d="M46 52c-4-4-4-10 1-13 5-3 12 0 13 6 1 7-7 12-13 8-5-3-5-10 1-11 5-1 8 4 5 8" fill="none" stroke="#9d5567" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M59 35c4-3 9-2 12 2-4 3-9 3-12-2Z" fill="#d8a0ad" stroke="#a96878" strokeWidth=".8"/>
  </svg>;
}

function Chocolate(){
  return <svg className="paper-chocolate" viewBox="0 0 64 48" aria-hidden="true" focusable="false">
    <rect x="6" y="12" width="52" height="30" rx="3" fill="#5c3328"/>
    <rect x="10" y="16" width="44" height="22" rx="1.5" fill="#7a4636"/>
    <path d="M10 16h44M10 27h44M25 16v22M39 16v22" stroke="#5c3328" strokeWidth="1.2"/>
    <path d="M32 5c2-4 8-4 8 1 0 4-8 8-8 8s-8-4-8-8c0-5 6-5 8-1Z" fill="#d98da6"/>
    <path d="M14 9 50 4" stroke="#b9788d" strokeWidth="1" strokeDasharray="2 3"/>
  </svg>;
}

type View='sealed'|'letter'|'finale';

export function Letter({restart,explore}:{restart:()=>void;explore:()=>void}){
  const [view,setView]=useState<View>('sealed');
  return <div className="letter-scene"><AnimatePresence mode="wait">
    {view==='sealed'&&<motion.div key="sealed" className="letter-sealed" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,y:-25,scale:.96}}>
      <SceneTitle chapter="06 / THE FUTURE" title={<>Some things can't<br/><em>be said by stars.</em></>} description="A little letter, and a wish for everything that comes next."/>
      <motion.button className="envelope-button" whileTap={{scale:.96}} onClick={()=>setView('letter')} aria-label="Open your letter"><img src={artPath('envelope')} alt="Pink envelope with a heart-shaped wax seal"/></motion.button>
      <Action onClick={()=>setView('letter')}>Break the seal <span aria-hidden="true">♡</span></Action>
      <p className="small-note">PRIVATE TRANSMISSION / FOR {birthday.name.toUpperCase()}</p>
    </motion.div>}
    {view==='letter'&&<motion.div key="open" className="letter-open" initial={{opacity:0,y:35,scale:.97}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.65}}>
      <Eyebrow>TRANSMISSION RECEIVED</Eyebrow>
      <h1 className="display">For <em>{birthday.name}.</em></h1>
      <motion.article className="letter-paper" initial={{opacity:0,y:30,rotateX:-8}} animate={{opacity:1,y:0,rotateX:0}} transition={{duration:.7,type:'tween',ease:'easeOut'}}>
        <div className="paper-top"><span className="paper-date">{birthday.date}</span><Rose/></div>
        <h2>{letter.greeting}</h2>
        {letter.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
        <div className="paper-signoff"><p className="signature">{letter.signature}</p><Chocolate/></div>
      </motion.article>
      <p className="closing-line">{birthday.closing}</p>
      <div className="action-row"><Action onClick={()=>setView('finale')}>One last wish →</Action><QuietButton onClick={()=>setView('sealed')}>Fold the letter</QuietButton><QuietButton onClick={restart}>Restart journey</QuietButton></div>
    </motion.div>}
    {view==='finale'&&<motion.section key="finale" className="finale" initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:.7}}>
      <Confetti active/>
      <div className="finale-inner">
        <Eyebrow>TRANSMISSION COMPLETE · 06.12</Eyebrow>
        <h1 className="display finale-title">{birthday.finale.heading.replace(`${birthday.name}.`, '')}<em>{birthday.name}.</em></h1>
        <p className="finale-support">{birthday.finale.support}</p>
        <p className="finale-message">{birthday.finale.message}</p>
        <div className="finale-signature">{birthday.finale.signature}</div>
        <div className="finale-status"><span className="signal-dot" aria-hidden="true"/>{birthday.finale.status}</div>
        <div className="action-row"><Action onClick={explore}>Return to the little planet</Action><QuietButton onClick={()=>setView('letter')}>Read the letter again</QuietButton><QuietButton onClick={restart}>Restart journey</QuietButton></div>
      </div>
    </motion.section>}
  </AnimatePresence></div>;
}
