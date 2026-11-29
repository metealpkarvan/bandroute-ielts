import {levels,topics} from "./curriculum.js?v=9";
import {addAttempt,normalize,parseAnswerLines,save,state} from "./model.js?v=9";

export function paperDraft(paper) {
  return state.paperDrafts[paper.id] ?? {
    answers:{},key:"",wrongList:"",blankList:"",track:paper.track==="all" ? state.track : paper.track,
    level:state.level,deadline:0
  };
}

export function updatePaperDraft(paper,update) {
  const draft=paperDraft(paper);
  Object.assign(draft,update);
  state.paperDrafts[paper.id]=draft;
  save();
  return draft;
}

function keyEntries(text,count) {
  const entries=new Map();
  const lines=String(text).split(/\r?\n/u).map(line=>line.trim()).filter(Boolean);
  if (!lines.length) throw new Error("En az bir doğru cevap gir.");
  const numbered=lines.some(line=>/^\d{1,2}(?:\s*[-–]\s*\d{1,2})?\s*(?:[)=:]|\.\s)/u.test(line));
  const normals=[];
  const groups=[];
  if (numbered) {
    for (const line of lines) {
      const range=line.match(/^(\d{1,2})\s*[-–]\s*(\d{1,2})\s*[=:]\s*(.+)$/u);
      if (!range) {normals.push(line);continue;}
      const first=Number(range[1]),last=Number(range[2]);
      const letters=range[3].toUpperCase().split(/\s*[,/]\s*/u).map(word=>word.trim());
      const expected=last-first+1;
      if (first<1 || last>count || expected<2 || expected!==letters.length ||
        letters.some(letter=>!(/^[A-J]$/u.test(letter))) || new Set(letters).size!==letters.length) {
        throw new Error("Grup anahtarını 21–22 = A, C biçiminde gir. Her soru için farklı bir seçenek gerekli.");
      }
      groups.push({first,last,letters});
    }
  } else {
    lines.forEach((line,index)=>normals.push(`${index+1} = ${line}`));
  }
  for (const [number,value] of parseAnswerLines(normals.join("\n"),true)) {
    if (number>count) throw new Error(`Soru numarası 1 ile ${count} arasında olmalı.`);
    entries.set(number,{accepted:value.split("|").map(answer=>answer.trim())});
  }
  for (const group of groups) {
    const available=new Set(group.letters.map(normalize));
    for (let number=group.first;number<=group.last;number++) {
      if (entries.has(number)) throw new Error(`${number}. soru anahtarda birden fazla kez yer alıyor.`);
      entries.set(number,{accepted:group.letters,available,group:`${group.first}–${group.last}`});
    }
  }
  return [...entries].sort(([a],[b])=>a-b);
}

export function parsePaperNumbers(value,count) {
  const items=String(value).trim().replace(/\s*[-–]\s*/gu,"-").split(/[,;\s]+/u).filter(Boolean);
  const numbers=new Set();
  for (const item of items) {
    const range=item.match(/^(\d{1,2})(?:[-–](\d{1,2}))?$/u);
    if (!range) throw new Error("Soru numaralarını 2, 6, 12–15 biçiminde gir.");
    const first=Number(range[1]),last=Number(range[2]??range[1]);
    if (first<1 || last>count || first>last) throw new Error(`Soru numarası 1 ile ${count} arasında olmalı.`);
    for (let number=first;number<=last;number++) numbers.add(number);
  }
  return numbers;
}

function gradeWithKey(paper,draft,raw) {
  return keyEntries(raw,paper.count).map(([number,entry])=>{
    const value=draft.answers[number] || "";
    const normalized=normalize(value);
    let correct=false;
    if (entry.available) correct=entry.available.delete(normalized);
    else correct=entry.accepted.some(answer=>normalize(answer)===normalized);
    return {number,value,accepted:entry.accepted,group:entry.group,status:!normalized ? "blank" : correct ? "correct" : "wrong"};
  });
}

function reportedRows(paper,draft,{wrong,blank,verified}) {
  if (!verified) throw new Error("Sonucu kaynakta kontrol ettiğini işaretle.");
  const misses=parsePaperNumbers(wrong,paper.count);
  const skipped=parsePaperNumbers(blank,paper.count);
  for (const n of misses) if (skipped.has(n)) throw new Error(`${n}. soruyu hem yanlış hem boş işaretledin.`);
  return Array.from({length:paper.count},(_,index)=>{
    const number=index+1;
    return {number,value:draft.answers[number] || "",accepted:[],status:misses.has(number) ? "wrong" : skipped.has(number) ? "blank" : "correct"};
  });
}

export function scorePaper(paper,method,data) {
  const draft=paperDraft(paper);
  const track=paper.track==="all" ? (draft.track==="general" ? "general" : "academic") : paper.track;
  const level=Object.hasOwn(levels,draft.level) ? draft.level : state.level;
  const rows=method==="key" ? gradeWithKey(paper,draft,data.key) : reportedRows(paper,draft,data);
  const previous=new Map();
  for (const attempt of state.attempts) {
    if (attempt.paperId!==paper.id) continue;
    for (const row of attempt.rows || []) {
      if (topics[row.topic]?.skill===paper.skill) previous.set(row.number,row.topic);
    }
  }
  for (const row of rows) Object.assign(row,{
    id:`external-${paper.id}-${row.number}`,skill:paper.skill,topic:previous.get(row.number)||""
  });
  return addAttempt({title:paper.title,skill:paper.skill,track,level,mode:"external",paperId:paper.id,
    paperMethod:method,rows,total:rows.length,correct:rows.filter(row=>row.status==="correct").length});
}
