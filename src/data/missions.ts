import type { MissionId } from '../lib/journey';
export interface Question { id: string; question: string; options: string[]; correctIndex?: number; correctReaction: string; otherReaction: string }
// Six playful questions about the little universe. Every answer lets her proceed.
export const questions: Question[] = [
  {
    id: 'golu',
    question: 'Who is the official golu molu in this universe?',
    options: ['Aishik', 'Sanhita', 'Both of us'],
    correctIndex: 0,
    correctReaction: 'Certified. You call me golu molu, so the title is legally mine. ♡',
    otherReaction: 'A very cute guess — but the golu molu badge belongs to Aishik, and he is keeping it.',
  },
  {
    id: 'kuchu',
    question: 'Who gets called kuchu kuchu?',
    options: ['Aishik', 'Sanhita', 'The spaceship'],
    correctIndex: 1,
    correctReaction: 'Correct. Kuchu kuchu, reporting for birthday duty. ✦',
    otherReaction: 'The spaceship wishes. But kuchu kuchu has always been you.',
  },
  {
    id: 'beginning',
    question: 'How did our little universe begin?',
    options: ['With an instant yes', 'With a little rejection and unexpected conversations', 'With a spaceship landing'],
    correctIndex: 1,
    correctReaction: 'Exactly. Not a yes, not a plan — just a conversation that kept going.',
    otherReaction: 'Close, but our story was a little less straightforward and a lot more us.',
  },
  {
    id: 'connection',
    question: 'What made our connection grow?',
    options: ['Late-night conversations', 'Teasing each other', 'Sharing little things', 'All of these'],
    correctIndex: 3,
    correctReaction: 'All of these. The little things were never little.',
    otherReaction: 'Those all count. Somehow it was everything at once.',
  },
  {
    id: 'destination',
    question: 'If our universe had a destination, what would it be?',
    options: ['Another galaxy', 'A lifetime of little adventures together', 'A spaceship with unlimited fuel'],
    correctIndex: 1,
    correctReaction: 'A lifetime of little adventures. That sounds about right.',
    otherReaction: 'A tempting detour. But the little adventures are the destination.',
  },
  {
    id: 'never-stop',
    question: "What's one thing I never want to stop doing?",
    options: ['Teasing you', 'Making you smile', 'Being there for you', 'All of these'],
    correctIndex: 3,
    correctReaction: 'All of these. You walked right into that one. ♡',
    otherReaction: 'All of these, honestly. But you can pick the order.',
  },
];
export const missions: {id:MissionId; number:string; title:string; description:string; icon:string}[] = [
  {id:'quiz',number:'01',title:'Little universe quiz',description:'Six tiny questions about us.',icon:'✦'},
  {id:'cargo',number:'02',title:'Secret cargo',description:'A small delivery, wrapped in stardust.',icon:'◇'},
  {id:'memory',number:'03',title:'Lost memories',description:'Recover three drifting photographs.',icon:'▣'},
  {id:'heart',number:'04',title:'Heartbeat sync',description:'Send a little love into the void.',icon:'♡'},
];
// The memory mission reuses these IDs from memories.ts, never a separate photograph list.
export const capsuleMemoryIds = [1, 2, 3];
