import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialJourney, restoreJourney, visit, advance, collect, skipMissions, allMissions, orderMemories, mediaSource, nextIndex } from '../src/lib/journey.ts';

test('new visits start at the signal and cannot jump to the reveal', () => {
  assert.equal(visit(initialJourney(), 3).stage, 0);
});
test('mission gate requires four unique fragments and allows revisiting', () => {
  let p = advance(advance(initialJourney()));
  assert.equal(p.stage, 2);
  p = collect(collect(p, 'quiz'), 'quiz');
  assert.equal(p.fragments.length, 1);
  assert.equal(advance(p).stage, 2);
  for (const id of ['cargo','memory','heart']) p = collect(p,id);
  p = advance(p);
  assert.equal(p.stage, 3);
  assert.equal(visit(p, 1).unlocked, 3);
});
test('skip missions unlocks birthday and rest of sequence can finish', () => {
  let p = skipMissions(advance(advance(initialJourney())));
  assert.deepEqual(p.fragments, allMissions);
  p = advance(advance(advance(p)));
  assert.equal(p.stage, 5);
  assert.equal(advance(p).stage, 5);
});
test('bad persistence cannot introduce invalid fragments or locked stages', () => {
  assert.deepEqual(restoreJourney('bad json'), initialJourney());
  assert.deepEqual(restoreJourney('{"stage":5,"unlocked":5,"fragments":["quiz","quiz","bogus"]}'), {stage:2,unlocked:2,fragments:['quiz']});
  assert.deepEqual(restoreJourney(JSON.stringify({stage:5,unlocked:5,fragments:allMissions})),{stage:5,unlocked:5,fragments:allMissions});
});
test('dated memories are chronological; undated ones retain configured order', () => {
  const items = [{id:1,date:''},{id:2,date:'2024-07-01'},{id:3,date:'2023-01-02'},{id:4,date:'not a date'},{id:5,date:'2024-02-30'}];
  assert.deepEqual(orderMemories(items).map(x=>x.id),[3,2,1,4,5]);
  assert.equal(items[0].id,1);
});
test('placeholder and invalid media URLs do not trigger requests', () => {
  assert.equal(mediaSource('PASTE_IMAGE_URL_HERE_01'), '');
  assert.equal(mediaSource('javascript:alert(1)'), '');
  assert.equal(mediaSource('https://example.com/photo.jpg'), 'https://example.com/photo.jpg');
  assert.equal(mediaSource('/photos/one.jpg','./'), './photos/one.jpg');
});
test('gallery wraps without losing entries', () => {
  assert.equal(nextIndex(14,1,15),0);
  assert.equal(nextIndex(0,-1,15),14);
  assert.equal(nextIndex(0,1,0),0);
});

test('personalization contains exactly fifteen unique editable memory entries', async () => {
  const {memories}=await import('../src/data/memories.ts');
  assert.equal(memories.length,15);
  assert.equal(new Set(memories.map(m=>m.id)).size,15);
  assert.ok(memories.every(m=>typeof m.imageUrl==='string'&&typeof m.caption==='string'));
});

test('gallery entries use ImageKit delivery and responsive transformations', async () => {
  const {gallery,imageKitSrc,imageKitSrcSet}=await import('../src/data/gallery.ts');
  assert.equal(gallery.length,15);
  assert.equal(new Set(gallery.map(photo=>photo.imageUrl)).size,15);
  assert.ok(gallery.every(photo=>photo.imageUrl.startsWith('https://ik.imagekit.io/s5mzdtoem/Sanhita/')));
  assert.ok(gallery.every(photo=>photo.width>0&&photo.height>0&&photo.alt.length>0&&photo.caption.length>0));
  assert.match(imageKitSrc(gallery[0],800),/\?tr=w-800,q-80,f-auto$/);
  assert.match(imageKitSrc({...gallery[0],width:453},800),/\?tr=w-453,q-80,f-auto$/);
  assert.match(imageKitSrcSet(gallery[0]),/400w/);
  assert.match(imageKitSrcSet(gallery[0]),/1600w/);
});

test('the love quiz has the six intended questions and accepts every answer', async () => {
  const {questions}=await import('../src/data/missions.ts');
  assert.equal(questions.length,6);
  assert.equal(new Set(questions.map(q=>q.id)).size,6);
  assert.deepEqual(questions.map(q=>q.correctIndex),[0,1,1,3,1,3]);
  assert.ok(questions.every(q=>q.options.length>=3&&q.options.length<=4));
  assert.ok(questions.every(q=>q.correctIndex>=0&&q.correctIndex<q.options.length));
  assert.ok(questions.every(q=>q.correctReaction.length>0&&q.otherReaction.length>0));
  const expected=['official golu molu','kuchu kuchu','How did our little universe begin','What made our connection grow','If our universe had a destination',"What's one thing I never want to stop doing"];
  expected.forEach((text,i)=>assert.ok(questions[i].question.includes(text),`question ${i+1} wording`));
});

test('personal letter and finale use the supplied copy', async () => {
  const {letter,birthday}=await import('../src/data/content.ts');
  assert.equal(letter.greeting,'My Kuchu Kuchu,');
  assert.ok(letter.paragraphs.includes('Happy birthday, you.'));
  assert.ok(letter.paragraphs.some(p=>p.includes('you call me golu molu')));
  assert.ok(letter.paragraphs.some(p=>p.includes('take care of our families')));
  assert.equal(letter.signature,'Your Golu Molu,\nAishik ❤️');
  assert.equal(birthday.finale.heading,'Happy Birthday, Sanhita.');
  assert.equal(birthday.finale.support,'One little universe. A million little feelings.');
  assert.equal(birthday.finale.signature,'AISHIK × SANHITA');
  assert.equal(birthday.finale.status,'CONNECTION: ACTIVE ❤️');
  assert.ok(birthday.finale.message.includes('everything you\'ve been quietly wishing for'));
});

test('all gallery photographs declare real dimensions for aspect-ratio tiles', async () => {
  const {gallery}=await import('../src/data/gallery.ts');
  for (const photo of gallery) {
    assert.ok(Number.isFinite(photo.width)&&photo.width>0,`width ${photo.id}`);
    assert.ok(Number.isFinite(photo.height)&&photo.height>0,`height ${photo.id}`);
    assert.ok(photo.width/photo.height>0.4&&photo.width/photo.height<3,`landscape/portrait sanity ${photo.id}`);
  }
});
