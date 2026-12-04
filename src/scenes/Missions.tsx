import { useState } from 'react';
import { AnimatePresence,motion } from 'framer-motion';
import { missions, questions, capsuleMemoryIds } from '../data/missions';
import { birthday } from '../data/content';
import { memories } from '../data/memories';
import { Action, QuietButton, SceneTitle, Eyebrow, Pulse } from '../components/ui';
import { MemoryPhoto } from '../components/SafeMedia';
import type { MissionId } from '../lib/journey';

function Quiz({finish}:{finish:()=>void}){
  const [index,setIndex]=useState(0);const [answer,setAnswer]=useState<number|null>(null);const [result,setResult]=useState(false);const q=questions[index];
  const correct=answer!==null&&(q.correctIndex===undefined||answer===q.correctIndex);
  function nextQuestion(){if(index>=questions.length-1){setResult(true);return;}setIndex(n=>n+1);setAnswer(null);}
  function reset(){setIndex(0);setAnswer(null);setResult(false);}
  if(result)return <div className="mission-inner center quiz-result">
    <span className="quiz-badge" aria-hidden="true">✦</span>
    <p className="eyebrow">ACHIEVEMENT UNLOCKED</p>
    <h3>Looks like you know this little universe quite well.</h3>
    <p className="reaction correct">Achievement unlocked: Keeper of the PINK//VOID.</p>
    <p className="subtle">Six questions, one very familiar universe. Not that I was keeping score.</p>
    <div className="action-row"><Action onClick={finish}>Collect this star →</Action><QuietButton onClick={reset}>Play again ↻</QuietButton></div>
  </div>;
  if(!q)return <Action onClick={finish}>Collect this star</Action>;
  return <div className="mission-inner quiz-inner">
    <div className="quiz-progress" aria-label={`Question ${index+1} of ${questions.length}`}>{questions.map((item,i)=><span key={item.id} className={i<=index?'lit':''}/>)}<small>{index+1} / {questions.length}</small></div>
    <AnimatePresence mode="wait">
      <motion.div key={q.id} className="quiz-question" initial={{opacity:0,x:22}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-22}} transition={{duration:.28}}>
        <h3>{q.question}</h3>
        <div className="answer-list" role="group" aria-label="Answer options">{q.options.map((option,i)=><button key={i} className={`answer ${answer===i?'selected':''}`} onClick={()=>setAnswer(i)} aria-pressed={answer===i}>{option}<span aria-hidden="true">{answer===i?'✦':'○'}</span></button>)}</div>
        {answer!==null&&<div className={`reaction ${correct?'correct':''}`} role="status">{correct?q.correctReaction:q.otherReaction}</div>}
        <div className="action-row quiz-actions"><Action disabled={answer===null} onClick={nextQuestion}>{index===questions.length-1?'See the result':'Next question'} →</Action>{answer!==null&&!correct&&<QuietButton onClick={()=>setAnswer(null)}>Try another answer ↻</QuietButton>}</div>
      </motion.div>
    </AnimatePresence>
  </div>;
}
function Cargo({finish}:{finish:()=>void}){
  const [opened,setOpened]=useState(false);
  return <div className="mission-inner center"><motion.button className={`gift ${opened?'opened':''}`} aria-label={opened?'Secret cargo opened':'Unwrap the secret cargo'} disabled={opened} onClick={()=>setOpened(true)} whileTap={{scale:.92}}><span className="gift-lid"/><span className="gift-box"/><span className="gift-ribbon"/><span className="gift-bow">∞</span><span className="gift-heart">♡</span></motion.button>{opened?<><p className="message-paper">{birthday.cargoMessage}</p><Action onClick={finish}>Collect this star →</Action></>:<><h3>A delivery from somewhere beyond the stars.</h3><QuietButton onClick={()=>setOpened(true)}>Unwrap the parcel</QuietButton></>}</div>;
}
function MemoryMission({finish}:{finish:()=>void}){
  const ids=capsuleMemoryIds.filter(id=>memories.some(m=>m.id===id));const [found,setFound]=useState<number[]>([]);const [current,setCurrent]=useState<number|null>(null);const selected=memories.find(m=>m.id===current);const done=ids.every(id=>found.includes(id));
  return <div className="mission-inner"><h3>Tap the drifting capsules.</h3><div className="capsules">{ids.map((id,i)=><button key={id} className={`capsule ${found.includes(id)?'found':''}`} aria-label={`Recover memory capsule ${i+1}`} aria-pressed={found.includes(id)} onClick={()=>{setFound(prev=>prev.includes(id)?prev:[...prev,id]);setCurrent(id);}}><span aria-hidden="true">{found.includes(id)?'✦':'◇'}</span><small>{i+1}</small></button>)}</div>{selected&&<div className="capsule-photo"><MemoryPhoto key={selected.id} memory={selected} sizes="280px"/><p>{selected.caption}</p></div>}<p className="subtle" aria-live="polite">{found.length} / {ids.length} capsules recovered</p>{done&&<p>{birthday.memoryMessage}</p>}<Action disabled={!done} onClick={finish}>Collect this star →</Action></div>;
}
function Heart({finish}:{finish:()=>void}){
  const [pulses,setPulses]=useState(0);
  return <div className="mission-inner center"><h3>Three little heartbeats are all it takes.</h3><motion.button className="heart-button" aria-label={`Send heartbeat, ${pulses} of 3 charged`} onClick={()=>setPulses(p=>Math.min(p+1,3))} whileTap={{scale:.86}} animate={{scale:1+pulses*.035}}>♡</motion.button><Pulse/><div className="heart-meter" aria-live="polite">{[0,1,2].map(i=><span key={i} className={i<pulses?'charged':''}>♡</span>)} <span>{pulses}/3</span></div><Action onClick={finish} disabled={pulses<3}>Collect this star →</Action></div>;
}
export function Missions({fragments,collect,skip,next}:{fragments:MissionId[];collect:(id:MissionId)=>void;skip:()=>void;next:()=>void}){
  const [active,setActive]=useState<MissionId|null>(null);const current=missions.find(m=>m.id===active);const all=missions.every(m=>fragments.includes(m.id));
  function finish(){if(active){collect(active);setActive(null);}}
  return <div className="missions-scene"><SceneTitle chapter="03 / THE LITTLE THINGS" title={<>The little things,<br/><em>in four pieces.</em></>} description="Late-night conversations, silly teasing and the nicknames that stuck. Find four little fragments of light — there is no wrong way to explore this universe."/>
    <div className="nickname-band" aria-label="Golu molu and kuchu kuchu"><span>GOLU MOLU</span><i aria-hidden="true">×</i><span>KUCHU KUCHU</span></div>
    <div className="mission-progress" role="status"><div className="star-trail">{missions.map(m=><span key={m.id} className={fragments.includes(m.id)?'lit':''}>✦</span>)}</div><span>{fragments.length} / {missions.length} STARS RECOVERED</span></div>
    <AnimatePresence mode="wait">{current?<motion.section key={current.id} className="mission-panel" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><div className="mission-panel-head"><div><Eyebrow>FRAGMENT {current.number}</Eyebrow><h2>{current.title}</h2></div><QuietButton onClick={()=>setActive(null)}>← All stars</QuietButton></div>{current.id==='quiz'?<Quiz finish={finish}/>:current.id==='cargo'?<Cargo finish={finish}/>:current.id==='memory'?<MemoryMission finish={finish}/>:<Heart finish={finish}/>}<QuietButton className="skip-link" onClick={finish}>Skip this mission</QuietButton></motion.section>:<motion.div key="board" className="mission-grid grid grid-cols-1 sm:grid-cols-2 gap-3" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>{missions.map(m=><button key={m.id} className={`mission-card ${fragments.includes(m.id)?'complete':''}`} onClick={()=>setActive(m.id)}><span className={`mission-icon ${m.id}`} aria-hidden="true">{m.icon}</span><span className="mission-text"><span className="eyebrow">FRAGMENT {m.number}</span><strong>{m.title}</strong><span>{m.description}</span></span><span className="mission-status" aria-hidden="true">{fragments.includes(m.id)?'✓':'↗'}</span><span className="sr-only">{fragments.includes(m.id)?'Completed. Revisit.':'Explore mission.'}</span></button>)}</motion.div>}</AnimatePresence>
    {!active&&<div className="mission-bottom"><Action onClick={next} disabled={!all}>{all?'Restore the signal':'Recover all four stars'} <span aria-hidden="true">✦</span></Action>{!all&&<QuietButton onClick={skip}>Skip remaining missions</QuietButton>}</div>}
  </div>;
}
