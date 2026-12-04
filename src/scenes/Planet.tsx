import { useState } from 'react';
import { motion,useReducedMotion } from 'framer-motion';
import { Action, QuietButton, SceneLayout, SceneTitle, artPath } from '../components/ui';
import { OptionalVideo } from '../components/SafeMedia';
import { assets } from '../data/assets';
export function Planet({next}:{next:()=>void}){
  const [reaction,setReaction]=useState(0);const [rotation,setRotation]=useState(0);const [replay,setReplay]=useState(0);const reduced=useReducedMotion();
  const messages=['Pip has been listening to all those late-night conversations.','Somewhere between the teasing and the talking, the signal got stronger.','Pip thinks some stories begin twice: once with a no, once with a conversation.','Pip says the brightest star here has a very cute nickname.'];
  return <SceneLayout visual={<div className="planet-visual"><OptionalVideo path={assets.spaceshipVideo} replay={replay} label="The little spaceship approaches the planet" fallback={<motion.div className="planet-art" animate={{rotate:rotation}} transition={{duration:reduced?0:.65,type:'tween'}}><img src={artPath('planet')} alt="Pip, a handmade-style pink astronaut, standing on a miniature lavender planet beside a tiny rocket"/><span className="orbit-ring" aria-hidden="true"/></motion.div>}/><div className="visual-coordinate"><span>SECTOR / 01</span><span>THE LITTLE COMET</span></div></div>}>
    <SceneTitle chapter="02 / THE BEGINNING" title={<>It didn't start<br/><em>with a yes.</em></>} description="Funny how a story that didn't begin with a yes became one of the most meaningful parts of my life."/>
    <div className="pip-message" aria-live="polite"><span className="pip-mini" aria-hidden="true">•ᴗ•</span><div><span className="eyebrow">PIP / FIELD NOTES</span><p>{messages[reaction]}</p></div></div>
    <div className="flex flex-wrap gap-2"><QuietButton onClick={()=>setReaction(n=>(n+1)%messages.length)}>Wave to Pip <span aria-hidden="true">✦</span></QuietButton><QuietButton onClick={()=>setRotation(n=>n===0?8:n===8?-8:0)}>Tilt the planet <span aria-hidden="true">↻</span></QuietButton>{assets.spaceshipVideo&&<QuietButton onClick={()=>setReplay(n=>n+1)}>Replay arrival</QuietButton>}</div>
    <Action onClick={next}>Find the four little stars <span aria-hidden="true">→</span></Action>
  </SceneLayout>;
}
