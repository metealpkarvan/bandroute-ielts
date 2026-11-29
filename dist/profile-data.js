import {availableTopic,levels,skills,topics} from "./curriculum.js?v=9";
import {percent,sectorGaps,state,weaknesses} from "./model.js?v=9";
import {sectorLessons,sectorTopics,sectors} from "./sectors.js?v=9";

export const profileRanges = {all:"Tüm zamanlar",7:"Son 7 gün",30:"Son 30 gün",90:"Son 90 gün"};
export const mainScopes = {all:"Tüm çalışmalar",academic:"IELTS Academic",general:"IELTS General Training",sectors:"Tüm sektörler"};
export const scopeLabels = {...mainScopes,...Object.fromEntries(Object.entries(sectors).map(([key,value])=>[key,value.name]))};

const timezone = "Europe/Istanbul";
const dayMs = 86400000;
const parts = new Intl.DateTimeFormat("en-CA",{timeZone:timezone,year:"numeric",month:"2-digit",day:"2-digit"});
const dayFormat = new Intl.DateTimeFormat("tr-TR",{timeZone:"UTC",day:"numeric",month:"short"});
const longFormat = new Intl.DateTimeFormat("tr-TR",{timeZone:timezone,day:"numeric",month:"short",year:"numeric"});

export const profileDate = date => longFormat.format(date);
export const dayLabel = day => dayFormat.format(new Date(day*dayMs));
export const dayIndex = date => {
  const values=Object.fromEntries(parts.formatToParts(date).map(item=>[item.type,item.value]));
  return Date.UTC(values.year,values.month-1,values.day)/dayMs;
};

export function matchScope(attempt,scope) {
  if (scope==="all") return true;
  if (scope==="academic" || scope==="general") return !attempt.sector && attempt.track===scope;
  return scope==="sectors" ? Boolean(attempt.sector) : attempt.sector===scope;
}

export function scopedAttempts(scope,range,now=Date.now()) {
  const today = dayIndex(now);
  const from = range==="all" ? -Infinity : today - Number(range) + 1;
  return state.attempts.filter(item=>matchScope(item,scope) && Number.isFinite(item.date) && item.date<=now && dayIndex(item.date)>=from)
    .sort((a,b)=>a.date-b.date);
}

export function answerTotals(rows) {
  const counts = {correct:0,wrong:0,blank:0,total:0};
  for (const row of rows) {
    if (row.status==="correct" || row.status==="wrong" || row.status==="blank") counts[row.status]++;
  }
  counts.total = counts.correct+counts.wrong+counts.blank;
  return counts;
}

export function completionStats(scope) {
  const objective = Object.keys(topics);
  const selectedTrack = scope==="academic" || scope==="general" ? scope : "";
  const currentTopics = selectedTrack ? objective.filter(key=>availableTopic(key,selectedTrack)) : objective;
  const eligibleSectors = sectorLessons.filter(item=>scope==="all" || scope==="sectors" || item.sector===scope);
  const ielts = scope==="all" || selectedTrack ? currentTopics.flatMap(topic=>Object.keys(levels).map(level=>`${level}/${topic}`)) : [];
  return {
    done:ielts.filter(id=>state.lessons[id]).length + eligibleSectors.filter(item=>state.sectorLessons[item.id]).length,
    total:ielts.length + eligibleSectors.length
  };
}

export function attemptLabel(attempt) {
  return sectors[attempt.sector]?.name || mainScopes[attempt.track] || "IELTS";
}

function periodBins(attempts,range,now) {
  const today=dayIndex(now);
  const first=range==="all" ? (attempts.length ? dayIndex(attempts[0].date) : today) : today-Number(range)+1;
  const size=today-first+1;
  const step=size<=17 ? 1 : size<=34 ? 2 : size<=100 ? 7 : Math.ceil(size/15);
  const bins=Array.from({length:Math.ceil(size/step)},(_,index)=>{
    const start=first+index*step;
    const end=Math.min(today,start+step-1);
    return {start,end,label:start===end ? dayLabel(start) : `${dayLabel(start)} – ${dayLabel(end)}`,count:0,correct:0,total:0};
  });
  for (const attempt of attempts) {
    const bin=bins[Math.floor((dayIndex(attempt.date)-first)/step)];
    const totals=answerTotals(attempt.rows || []);
    bin.count++;
    bin.correct+=totals.correct;
    bin.total+=totals.total;
  }
  return bins.map(bin=>({...bin,accuracy:bin.total ? percent(bin.correct,bin.total) : null}));
}

export function profileStats(scope,range,now=Date.now()) {
  const attempts=scopedAttempts(scope,range,now);
  const rows=attempts.flatMap(attempt=>attempt.rows || []);
  const skillRows=[
    ["Reading",rows.filter(row=>row.skill==="reading"),"purple"],
    ["Listening",rows.filter(row=>row.skill==="listening"),"blue"],
    ...["terms","caseReading","tone"].map((topic,index)=>[sectorTopics[topic],rows.filter(row=>row.skill==="sector" && row.topic===topic),["purple","blue","green"][index]])
  ].map(([label,items,tone])=>({label,tone,...answerTotals(items)})).filter(row=>row.total);
  const selfRows=["writing","speaking"].map(skill=>{
    const items=attempts.filter(attempt=>attempt.mode==="self" && attempt.skill===skill && Number.isFinite(attempt.checks));
    return {label:skills[skill].name,tone:skills[skill].tone,correct:items.reduce((sum,item)=>sum+item.checks,0),
      total:items.reduce((sum,item)=>sum+item.checks+(item.improve?.length || 0),0),sessions:items.length};
  }).filter(row=>row.total);

  return {attempts,results:answerTotals(rows),lessons:completionStats(scope),bins:periodBins(attempts,range,now),
    activeDays:new Set(attempts.map(attempt=>dayIndex(attempt.date))).size,skillRows,selfRows};
}

export function profileGaps(scope) {
  const ielts=["academic","general"].filter(track=>scope==="all" || scope===track).flatMap(track=>
    weaknesses(track).map(item=>{
      const topic=topics[item.topic];
      if (!topic) return null;
      return {title:topic.name,subtitle:mainScopes[track],level:item.level,weight:item.total,notes:item.rows.map(row=>row.label).filter(Boolean),
        track,topic:item.topic,skill:topic.skill,key:`lesson/${item.topic}/${item.level}`};
    }).filter(Boolean)
  );
  const professional=sectorLessons.filter(lesson=>["all","sectors",lesson.sector].includes(scope)).flatMap(lesson=>
    [...sectorGaps(lesson)].map(([topic,value])=>({
      title:sectorTopics[topic],subtitle:`${sectors[lesson.sector].name} · ${lesson.title}`,level:lesson.level,
      weight:Array.isArray(value) ? value.length : value.misses || 1,notes:Array.isArray(value) ? value : [],sector:lesson.sector,
      topic,key:`sector/${lesson.id}`,lessonId:lesson.id,skill:Array.isArray(value) ? topic : "sector"
    }))
  );
  return [...ielts,...professional].sort((a,b)=>b.weight-a.weight);
}
