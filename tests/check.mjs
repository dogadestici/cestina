import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const files = JSON.parse(await readFile(new URL('../sources.json', import.meta.url), 'utf8'));
const units=files.filter(x=>/^Cekce_\d\d_/.test(x.title));
assert.equal(units.length,36);
assert.deepEqual(units.map(x=>Number(x.title.slice(6,8))).sort((a,b)=>a-b),Array.from({length:36},(_,i)=>i+1));
assert.ok(files.some(x=>x.title==='Cekce_00.pdf'));
assert.ok(files.every(x=>new URL(x.url).hostname==='drive.google.com'));
const day=d=>Math.floor((Date.parse(d+'T00:00:00Z')-Date.parse('2026-12-04T00:00:00Z'))/86400000)+1;
assert.equal(day('2026-12-04'),1);assert.equal(day('2026-12-09'),6);assert.equal(day('2027-01-01'),29);
console.log('36 ünite, kaynaklar ve takvim hesapları doğrulandı.');
const source=await readFile(new URL('../app.js', import.meta.url),'utf8');
const validator=source.match(/^function validBackup\(x\)\{.*\}$/m)?.[0];
assert.ok(validator,'Yedek doğrulama işlevi bulunmalı');
const { runInNewContext } = await import('node:vm');
const validate=runInNewContext(`(${validator})`);
assert.equal(validate({version:1,data:{reports:{'2026-12-09':{topic:'Cinsiyet',text:'Not',done:true,unit:2,step:'1'}},entries:[],completed:[1]}}),true);
assert.equal(validate({version:1,data:{reports:{'2026-12-09':null},entries:[],completed:[]}}),false);
assert.equal(validate({version:1,data:{reports:{},entries:[{id:'1',type:'errors',date:'2026-12-09',title:{},body:'x'}],completed:[]}}),false);
assert.equal(validate({version:1,data:{reports:{},entries:[],completed:[37]}}),false);
console.log('Yedek doğrulama kontrolleri geçti.');
const first=JSON.parse(await readFile(new URL('../unit1.json', import.meta.url),'utf8'));
assert.equal(first.questions.length,40);
assert.equal(first.mixed.length,12);
for(const q of [...first.questions,...first.mixed]) {assert.ok(q.prompt && q.answer);if(q.options)assert.ok(q.options.includes(q.answer));}
assert.ok(first.questions[27].alternatives.includes('Kde jsou oni?'));
assert.ok(first.mixed[3].prompt.includes('dişil tekil'));
console.log('01. ünite soruları ve çoklu cevaplar doğrulandı.');
const third=JSON.parse(await readFile(new URL('../unit3.json', import.meta.url),'utf8'));
assert.equal(third.questions.length,70);
for(const q of third.questions){assert.ok(q.prompt && q.answer);if(q.options)assert.ok(q.options.includes(q.answer));}
assert.ok(third.questions[16].alternatives.includes('sází'));
assert.ok(third.questions[69].alternatives.includes('Zítra napíši dopis.'));
console.log('03. ünite: 70 soru ve standart alternatifler doğrulandı.');
const fourth=JSON.parse(await readFile(new URL('../unit4.json', import.meta.url),'utf8'));
assert.equal(fourth.questions.length,52);
for(const q of fourth.questions){assert.ok(q.prompt && q.answer);if(q.options)assert.ok(q.options.includes(q.answer));}
assert.ok(fourth.questions[15].alternatives.includes('umí'));
assert.ok(fourth.questions[45].alternatives.includes('nemohu'));
console.log('04. ünite: 52 soru ve standart alternatifler doğrulandı.');
for (const [n,count] of [[5,52],[6,52],[7,62]]) {
  const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`, import.meta.url),'utf8'));
  assert.equal(unit.questions.length,count);
  for (const q of unit.questions) {assert.ok(q.prompt && q.answer);if(q.options){assert.ok(q.options.every(o=>o.trim()));assert.ok(q.options.some(o=>o.toLocaleLowerCase('cs')===q.answer.toLocaleLowerCase('cs')));}}
  console.log(`${String(n).padStart(2,'0')}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[8,62],[9,52],[10,52]]) {
  const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`, import.meta.url),'utf8'));
  assert.equal(unit.questions.length,count);
  for(const q of unit.questions){assert.ok(q.prompt && q.answer);assert.doesNotMatch(JSON.stringify(q),/CZECH GRAMMAR|ANSWER KEY/);if(q.options){assert.ok(q.options.every(o=>o.trim()));assert.ok(q.options.some(o=>o.toLocaleLowerCase('cs')===q.answer.toLocaleLowerCase('cs')));}}
  console.log(`${String(n).padStart(2,'0')}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[11,52],[12,32],[13,62]]) {
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 assert.equal(unit.questions.length,count);
 for(const q of unit.questions){assert.ok(q.prompt && q.answer);assert.doesNotMatch(JSON.stringify(q),/CZECH GRAMMAR|ANSWER KEY/);if(q.options){assert.ok(q.options.every(o=>o.trim()));assert.ok(q.options.some(o=>o.toLocaleLowerCase('cs')===q.answer.toLocaleLowerCase('cs')));}}
 console.log(`${n}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[14,62],[15,62],[16,52],[17,70]]) {
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 assert.equal(unit.questions.length,count);
 for(const q of unit.questions){assert.ok(q.prompt && q.answer);assert.doesNotMatch(JSON.stringify(q),/CZECH GRAMMAR|ANSWER KEY/);if(q.options){assert.ok(q.options.every(o=>o.trim()));assert.ok(q.options.some(o=>o.toLocaleLowerCase('cs')===q.answer.toLocaleLowerCase('cs')));}}
 console.log(`${n}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[18,52],[19,52],[20,52]]) {
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 assert.equal(unit.questions.length,count);
 for(const q of unit.questions){assert.ok(q.prompt && q.answer);assert.doesNotMatch(JSON.stringify(q),/CZECH GRAMMAR|ANSWER KEY/);if(q.options){assert.ok(q.options.every(o=>o.trim()));assert.ok(q.options.some(o=>o.toLocaleLowerCase('cs')===q.answer.toLocaleLowerCase('cs')));}}
 console.log(`${n}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[21,70],[22,70],[23,52],[24,52],[25,32]]) {
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 assert.equal(unit.questions.length,count);
 for(const q of unit.questions){assert.ok(q.prompt && q.answer);assert.doesNotMatch(JSON.stringify(q),/CZECH GRAMMAR|ANSWER KEY/);if(q.options){assert.ok(q.options.every(o=>o.trim()));assert.ok(q.options.some(o=>o.toLocaleLowerCase('cs')===q.answer.toLocaleLowerCase('cs')));}}
 console.log(`${n}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[26,32],[27,62],[28,52],[29,52],[30,52]]) {
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 assert.equal(unit.questions.length,count);
 for (const q of unit.questions) {
  assert.ok(q.prompt && q.answer);
  assert.doesNotMatch(JSON.stringify(q), /CZECH GRAMMAR|ANSWER KEY/);
  if (q.options) assert.ok(q.options.length >= 2 && q.options.includes(q.answer));
 }
 console.log(`${n}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
for (const [n,count] of [[31,52],[32,52],[33,52],[34,62],[35,62],[36,70]]) {
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 assert.equal(unit.questions.length,count);
 for (const q of unit.questions) {
  assert.ok(q.prompt && q.answer);
  assert.doesNotMatch(JSON.stringify(q), /CZECH GRAMMAR|ANSWER KEY/);
  if (q.options) assert.ok(q.options.length >= 2 && q.options.includes(q.answer));
 }
 console.log(`${n}. ünite: ${count} soru ve seçenekler doğrulandı.`);
}
const vocabulary=JSON.parse(await readFile(new URL('../vocabulary.json',import.meta.url),'utf8'));
for (const level of ['A1','A2','B1','B2','C1','C2']) for (const type of ['İsim','Sıfat','Fiil']) assert.ok(vocabulary.some(x=>x.level===level&&x.type===type),`${level} ${type} bulunmalı`);
for (const entry of vocabulary) assert.ok(entry.word && entry.meaning);
assert.equal(new Set(vocabulary.map(x=>`${x.level}:${x.type}:${x.word}`)).size,vocabulary.length);
console.log(`${vocabulary.length} sözlük kaydı, seviyeler ve sözcük türleri doğrulandı.`);
const questionSelector=source.match(/^function currentQuestions\(\)\{.*\}$/m)?.[0];
assert.ok(questionSelector);
for (let n=1;n<=36;n++) {
 if (n===2) continue;
 const unit=JSON.parse(await readFile(new URL(`../unit${n}.json`,import.meta.url),'utf8'));
 const sections=n===12||n===25||n===26?3:[3,17,21,22,36].includes(n)?7:[7,8,13,14,15,27,34,35].includes(n)?6:n===1?4:5;
 const context={quizUnit:n,quizSection:'1',unit1:unit,unit3:unit,unit4:unit,extraUnits:{[n]:unit}};
 const selected=[];
 for(let i=1;i<=sections;i++){context.quizSection=String(i);selected.push(...runInNewContext(`(${questionSelector})()`,context));}
 assert.deepEqual(selected.map(q=>q.prompt),unit.questions.map(q=>q.prompt),`${n}. ünite bölümleri`);
}
console.log('Ünite bölümleri soruları eksiksiz ve sıralı gösteriyor.');
