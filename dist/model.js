import {levels,topics} from "./curriculum.js?v=9";
import {reading} from "./reading.js?v=9";
import {listening} from "./listening.js?v=9";
import {cambridgeSets} from "./cambridge.js?v=9";
import {speaking,writing} from "./production.js?v=9";
import {sectorSets,sectorTasks} from "./sectors.js?v=9";

export const sets = [...reading,...listening];
export const tasks = [...writing,...speaking];
const allSets = [...sets,...cambridgeSets,...sectorSets];
export const setById = Object.fromEntries(allSets.map(set => [set.id,set]));
export const taskById = Object.fromEntries([...tasks,...sectorTasks].map(task => [task.id,task]));
export const questionById = Object.fromEntries(allSets.flatMap(set => set.items.map(
  ([topic,prompt,answer,why,evidence,options],index) => {
    const id = `${set.id}-${index + 1}`;
    return [id,{id,setId:set.id,skill:set.skill,level:set.level,topic,prompt,answers:answer.split("|"),why,evidence,options}];
  }
)));
const questions = Object.values(questionById);
const storageKey = "bandroute-study-v1";
const defaults = {track:"academic",level:"temel",target:7,lessons:{},sectorLessons:{},attempts:[],drafts:{},active:null,saved:{},profileName:"",paperDrafts:{},game:{active:null,arcade:null,runs:[]}};

export const state = Object.assign({},defaults,readState());
export let persistenceFailed = false;

function readState() {
  try {return JSON.parse(localStorage.getItem(storageKey)) || {};} catch {return {};}
}

export function save() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(state));
    persistenceFailed = false;
  } catch {persistenceFailed = true;}
}

export function catalog(items, track=state.track, level="all") {
  return items.filter(item => (item.track === track || item.track === "all") &&
    (level === "all" || item.level === level));
}

export function currentAttempts(track=state.track) {
  return state.attempts.filter(attempt => !attempt.sector && attempt.track === track);
}

export function sectorAttempts(sector,lessonId) {
  return state.attempts.filter(attempt => attempt.sector === sector && (!lessonId || attempt.lessonId === lessonId));
}

export function sectorGaps(lesson) {
  const gaps = new Map();
  for (const attempt of sectorAttempts(lesson.sector,lesson.id)) {
    const checked = new Set(attempt.rows.map(row=>row.topic));
    for (const topic of checked) {
      const missed = attempt.rows.filter(row=>row.topic===topic && row.status!=="correct");
      if (missed.length) gaps.set(topic,{...missed[0],misses:missed.length});
      else gaps.delete(topic);
    }
    if (attempt.mode === "self") {
      if (attempt.improve?.length) gaps.set(attempt.focusTopic,attempt.improve);
      else gaps.delete(attempt.focusTopic);
    }
  }
  return gaps;
}

export function sectorQuestions(lesson,retest=false,focus="") {
  const bank = questions.filter(question => question.setId === lesson.id);
  if (!retest) return bank.slice(0,lesson.quizSize ?? 3);
  const categories = ["terms","caseReading","tone"];
  const gaps = sectorGaps(lesson);
  const found = categories.filter(topic => focus ? topic===focus : gaps.has(topic));
  const history = sectorAttempts(lesson.sector,lesson.id).flatMap(attempt => attempt.rows);
  return (found.length ? found : categories).map(topic => {
    const candidates = bank.filter(question => question.topic === topic);
    // Rotate through the least recently seen questions first.
    candidates.sort((a,b)=>history.findLastIndex(row=>row.id===a.id)-history.findLastIndex(row=>row.id===b.id));
    return candidates[0];
  });
}

export const percent = (correct,total) => total ? Math.round(100*correct/total) : 0;
export const wordCount = text => text.trim().split(/\s+/u).filter(Boolean).length;
export const normalize = value => String(value ?? "").normalize("NFC").toLowerCase().trim()
  .replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").replace(/[.!?]+$/u,"");

export function evaluate(id,value) {
  const normalized = normalize(value);
  return {status:normalized ? (questionById[id].answers.some(answer => normalize(answer) === normalized) ? "correct" : "wrong") : "blank",
    value:value || "",id,topic:questionById[id].topic,skill:questionById[id].skill};
}

function openWeaknesses(track) {
  const mistakes = new Map();
  for (const attempt of currentAttempts(track)) {
    for (const row of attempt.rows || []) {
      if (!row.topic) continue;
      const key = `${attempt.mode === "placement" ? questionById[row.id].level : attempt.level}/${row.topic}`;
      const bucket = mistakes.get(key) || new Map();
      if (row.status === "correct") bucket.delete(row.id);
      else bucket.set(row.id,row);
      mistakes.set(key,bucket);
    }
    if (attempt.mode === "retest" && attempt.rows.length >= 2 && percent(attempt.correct,attempt.total) >= 80) {
      mistakes.delete(`${attempt.level}/${attempt.focusTopic}`);
    }
    if (attempt.mode === "self" && attempt.focusTopic) {
      const key = `${attempt.level}/${attempt.focusTopic}`;
      if (attempt.improve?.length) mistakes.set(key,new Map(attempt.improve.map(
        (label,index) => [`self-${index}`,{label,skill:attempt.skill}]
      )));
      else if (attempt.checks > 0) mistakes.delete(key);
    }
  }
  return [...mistakes].filter(([,rows]) => rows.size).map(([key,rows]) => {
    const [level,topic] = key.split("/");
    return {level,topic,rows:[...rows.values()],total:rows.size};
  }).sort((a,b) => b.total - a.total);
}

export const weaknesses = (track=state.track) => openWeaknesses(track);

function seenIds() {
  return new Set(currentAttempts().flatMap(attempt => (attempt.rows || []).filter(row => row.status !== "blank").map(row => row.id)));
}

function availableQuestions(skill,level=state.level,track=state.track) {
  const ids = new Set(catalog(sets,track,level).map(set => set.id));
  return questions.filter(q => ids.has(q.setId) && (!skill || q.skill === skill));
}

export function freshForTopic(topic,level,track=state.track) {
  const previous = new Map();
  currentAttempts(track).forEach((attempt,index) => {
    for (const row of attempt.rows) {
      if (row.status !== "blank") previous.set(row.id,index);
    }
  });
  const pool = availableQuestions(null,level,track).filter(question => question.topic === topic);
  return pool.sort((a,b) => (previous.get(a.id) ?? -1)-(previous.get(b.id) ?? -1))
    .slice(0,4)
    .sort((a,b) => a.setId.localeCompare(b.setId) || a.id.localeCompare(b.id));
}

export function miniSets(level) {
  const trackSets = catalog(sets,state.track,level);
  const tries = currentAttempts().filter(attempt => attempt.mode === "exam" && attempt.level === level).length;
  return ["reading","listening"].flatMap(skill => {
    const pool = trackSets.filter(set => set.skill === skill);
    const trackSet = pool.find(set => set.track === state.track);
    const common = pool.filter(set => set.track === "all");
    return skill === "reading"
      ? [common[tries%common.length],trackSet]
      : [common[tries%common.length],common[(tries+1)%common.length]];
  }).filter(Boolean);
}

export const questionsFor = item => questions.filter(question => question.setId === item.id).slice(0,item.source ? item.items.length : item.skill==="reading" ? 5 : 4);

export function placementQuestions() {
  const seen = seenIds();
  return Object.keys(levels).flatMap(level =>
    ["reading","listening"].flatMap(skill => {
      const pool = catalog(sets,state.track,level).filter(set => set.skill === skill);
      const selected = pool.map(set => ({set,unused:questionsFor(set).filter(q=>!seen.has(q.id)).length}))
        .sort((a,b)=>b.unused-a.unused)[0].set;
      return questionsFor(selected).slice(0,3);
    })
  );
}

export function placementReport(rows) {
  const scores = Object.keys(levels).map(level => {
    const selected = rows.filter(row => questionById[row.id]?.level === level);
    return {level,correct:selected.filter(row=>row.status==="correct").length,total:selected.length,answered:selected.filter(row=>row.status!=="blank").length};
  });
  if (scores.some(score=>score.answered<4)) return {scores,recommended:null};
  let recommended = "temel";
  if (scores[0].correct>=5 && scores[1].correct>=3) recommended = "orta";
  if (recommended==="orta" && scores[1].correct>=5 && scores[2].correct>=4) recommended = "ileri";
  return {scores,recommended};
}


export const hasQuestionFeedback = mode => ["practice","sector-quiz","sector-retest"].includes(mode);

export function begin({mode,title,level,items,minutes=0,focusTopic=null,sector,lessonId}) {
  state.active = {
    id:uniqueId(),mode,title,level,track:state.track,ids:items.map(q => q.id),index:0,answers:{},
    feedback:{},flags:{},listened:{},audioProgress:{},focusTopic,deadline:minutes ? Date.now()+minutes*60000 : 0,
    ...(sector ? {sector,lessonId} : {})
  };
  save();
}

export function finishActive() {
  const active = state.active;
  if (!active || !active.ids.length) return null;
  const rows = active.ids.map(id => evaluate(id,active.answers[id]));
  const attempt = {...active,rows,correct:rows.filter(row => row.status === "correct").length,total:rows.length,date:Date.now()};
  const {answers,feedback,flags,listened,audioProgress,deadline,index,ids,...summary} = attempt;
  state.attempts.push(summary);
  state.active = null;
  save();
  return summary.id;
}

export function uniqueId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function addAttempt(attempt) {
  const record = {track:state.track,date:Date.now(),id:uniqueId(),rows:[],...attempt};
  state.attempts.push(record);
  save();
  return record.id;
}

export function setRowTopic(attemptId, id, topic) {
  const attempt = state.attempts.find(item => item.id === attemptId);
  const row = attempt?.rows.find(item => item.id === id);
  if (row && (!topic || topics[topic]?.skill === row.skill)) {
    row.topic = topic;
    save();
  }
}

export function parseAnswerLines(text, key=false) {
  const answers = new Map();
  const lines = text.split(/\r?\n/u).filter(line => line.trim());
  for (const line of lines) {
    const match = line.trim().match(/^(\d{1,2})\s*[.)=:]\s*(.*)$/u);
    if (!match || +match[1] < 1 || +match[1] > 40) {
      throw new Error("Her satırı soru numarası ve eşittir işaretiyle yaz. Örnek biçim 1 = A.");
    }
    const number = Number(match[1]);
    if (answers.has(number)) throw new Error(`${number}. soru birden fazla satırda yer alıyor.`);
    const value = match[2].trim();
    if (key && !value.split("|").every(answer => normalize(answer))) {
      throw new Error(`Cevap anahtarındaki ${number}. soru için geçerli bir cevap gir.`);
    }
    answers.set(number,value);
  }
  return answers;
}

export function compareExternal(source,skill,level,answerText,keyText) {
  const mine = parseAnswerLines(answerText);
  const key = parseAnswerLines(keyText,true);
  if (!key.size) throw new Error("En az bir sorunun doğru cevabını gir.");
  for (const number of mine.keys()) {
    if (!key.has(number)) throw new Error(`${number}. sorunun cevap anahtarı eksik.`);
  }
  const rows = [...key].sort(([a],[b]) => a-b).map(([number, answer]) => {
    const value = mine.get(number) || "";
    const accepted = answer.split("|").map(entry => entry.trim());
    return {
      id:`external-${normalize(source)}-${skill}-${number}`,number,skill,topic:"",
      status:!normalize(value) ? "blank" : accepted.some(entry => normalize(entry) === normalize(value)) ? "correct" : "wrong",
      value,accepted
    };
  });
  return addAttempt({title:source,skill,level,mode:"external",rows,total:rows.length,correct:rows.filter(row => row.status === "correct").length});
}
