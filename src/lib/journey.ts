export const allMissions = ['quiz', 'cargo', 'memory', 'heart'] as const;
export type MissionId = typeof allMissions[number];
export type Stage = 0 | 1 | 2 | 3 | 4 | 5;
export interface Journey { stage: Stage; unlocked: Stage; fragments: MissionId[] }
export const initialJourney = (): Journey => ({stage:0,unlocked:0,fragments:[]});
const validStage = (value: unknown): value is Stage => typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 5;
export const complete = (p: Journey) => allMissions.every(id => p.fragments.includes(id));
export function restoreJourney(raw: string | null): Journey {
  try {
    const data = JSON.parse(raw || 'null');
    if (!data || !validStage(data.stage) || !validStage(data.unlocked) || !Array.isArray(data.fragments)) return initialJourney();
    const fragments = allMissions.filter(id => data.fragments.includes(id));
    const unlocked = Math.min(data.unlocked, fragments.length === 4 ? 5 : 2) as Stage;
    return {stage: Math.min(data.stage, unlocked) as Stage, unlocked, fragments};
  } catch { return initialJourney(); }
}
export function visit(p: Journey, stage: number): Journey {
  return validStage(stage) && stage <= p.unlocked ? {...p,stage} : p;
}
export function advance(p: Journey): Journey {
  if (p.stage === 5 || (p.stage === 2 && !complete(p))) return p;
  const stage = (p.stage+1) as Stage;
  return {...p, stage, unlocked: Math.max(p.unlocked,stage) as Stage};
}
export function collect(p: Journey, id: MissionId): Journey {
  return p.stage === 2 && allMissions.includes(id) && !p.fragments.includes(id) ? {...p, fragments:[...p.fragments,id]} : p;
}
export function skipMissions(p: Journey): Journey {
  return p.stage === 2 ? {...p,fragments:[...allMissions]} : p;
}
function timestamp(value?: string): number | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const ms = Date.parse(value+'T00:00:00Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0,10) === value ? ms : null;
}
export function orderMemories<T extends {date?:string}>(items:readonly T[]): T[] {
  return [...items].sort((a,b) => {
    const x=timestamp(a.date), y=timestamp(b.date);
    if (x===null) return y===null ? 0 : 1;
    return y===null ? -1 : x-y;
  });
}
export function mediaSource(value: string, base='./'): string {
  const url = value.trim();
  if (!url || url.startsWith('PASTE_')) return '';
  if (/^https?:\/\//i.test(url)) return url;
  if (/^(\/\/|[a-z][a-z0-9+.-]*:)/i.test(url)) return '';
  return base + url.replace(/^\.?\//,'');
}
export function nextIndex(current: number, delta: number, length: number): number {
  return length > 0 ? ((current+delta)%length+length)%length : 0;
}
