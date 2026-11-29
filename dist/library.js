import {levels,skills,topics} from "./curriculum.js?v=9";
import {questionById,setById,state,taskById} from "./model.js?v=9";
import {paperById} from "./paper-catalog.js?v=9";
import {sectorLessonById,sectorLessonPath,sectors} from "./sectors.js?v=9";
import {badge,box,button,esc,external,heading} from "./ui.js?v=9";

export const libraryTypes = {lesson:"Ders",practice:"Alıştırma",question:"Soru",attempt:"Oturum"};
const libraryIcons = {lesson:"book",practice:"play",question:"clipboard",attempt:"history"};
const trackNames = {academic:"IELTS Academic",general:"IELTS General Training"};
const realTrack = track => Object.hasOwn(trackNames,track) ? track : "";
const levelName = level => levels[level]?.name;
const topicTrack = id => id === "wreport" ? "academic" : id === "wletter" ? "general" : "";
const metaFor = item => [sectors[item.sector]?.name || trackNames[item.track] || "IELTS",levelName(item.level)].filter(Boolean).join(" · ");
const lessonDescriptor = (id,level) => Object.hasOwn(topics,id) && Object.hasOwn(levels,level) ? {
  kind:"lesson",title:topics[id].name,meta:[skills[topics[id].skill].name,levelName(level)].join(" · "),href:`#/ders/${id}/${level}`,track:topicTrack(id)
} : null;

export function studyItem(key) {
  const [type,id,detail] = key.split("/");
  switch (type) {
    case "lesson":
      return lessonDescriptor(id,detail);
    case "sector": {
      const item = sectorLessonById[id];
      return item?.id ? {kind:"lesson",title:item.title,meta:metaFor(item),href:sectorLessonPath(id)} : null;
    }
    case "set": {
      const item = setById[id];
      return item?.id && !item.sector ? {kind:"practice",title:item.title,meta:metaFor(item),href:`#/alistirma/${id}`,track:realTrack(item.track)} : null;
    }
    case "paper": {
      const paper=paperById[id];
      return paper?.id ? {kind:"practice",title:paper.title,meta:`Engnovate · ${paper.count} soru`,href:`#/kagit/${id}`} : null;
    }
    case "task": {
      const item = taskById[id];
      return item?.id ? {kind:"practice",title:item.title,meta:metaFor(item),href:`#/gorev/${id}`,track:realTrack(item.track)} : null;
    }
    case "question": {
      const item = questionById[id];
      const source = setById[item?.setId];
      return item?.id && source ? {kind:"question",title:item.prompt,meta:source.title+" · "+levelName(item.level),href:`#/soru/${id}`,track:realTrack(source.track)} : null;
    }
    case "attempt": {
      const item = state.attempts.find(attempt=>attempt.id===id);
      return item ? {kind:"attempt",title:item.title,meta:metaFor(item),href:`#/sonuc/${id}`,track:item.sector ? "" : realTrack(item.track)} : null;
    }
    default: return null;
  }
}

export function savedEntries() {
  return Object.entries(state.saved).flatMap(([key,date])=>{
    const info = studyItem(key);
    return info ? [{...info,key,date,icon:libraryIcons[info.kind]}] : [];
  }).sort((a,b)=>b.date-a.date);
}

export const saveControl = (key,{small=false,remove=false}={}) => {
  const saved = Object.hasOwn(state.saved,key);
  const label = remove ? "Kaldır" : saved ? "Kaydedildi" : "Kaydet";
  return button(label,"save-item",`${saved ? "soft" : "secondary"} save-control${small ? " small" : ""}`,"bookmark",
    `data-id="${esc(key)}" aria-pressed="${saved}"`);
};

export function savedPractice(item,count) {
  const isAuthentic = Boolean(item.source);
  const skill = skills[item.skill];
  return heading(item.title,isAuthentic ? "Yayıncı kâğıdındaki soruları açıp cevaplarını BandRoute’ta işaretle." : "Bu alıştırmayı istediğin zaman yeniden çözebilirsin.",
    saveControl("set/"+item.id),badge(`${skill.name} · ${levelName(item.level)}`,skill.tone,skill.icon))
  + `<article class="card stack"><h2>${isAuthentic ? "Cambridge kâğıdı" : "Alıştırma"}</h2><p>${count} soru</p>
     <div class="actions">${isAuthentic ? external("Cambridge PDF’ini aç",item.source) : ""}
     ${button("Alıştırmaya başla",isAuthentic ? "authentic" : "set","primary","play",`data-id="${item.id}"`)}</div>
   </article>`;
}

export function libraryRow(item,detail,actions) {
  return `<article class="library-row" data-library-kind="${item.kind}">
    ${box(item.icon,item.kind==="voice" ? "green" : "purple")}<div class="library-copy"><h3>${esc(item.title)}</h3><p>${esc(detail)}</p></div>
    <div class="actions">${actions}</div></article>`;
}

export const libraryOpen = key => button("Aç","library-open","soft","",`data-id="${esc(key)}"`);
