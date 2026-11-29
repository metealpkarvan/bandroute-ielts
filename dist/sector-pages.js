import {apparelLevels,apparelReferences} from "./apparel.js?v=9";
import {levels} from "./curriculum.js?v=9";
import {sectorAttempts,sectorGaps,state,percent} from "./model.js?v=9";
import {sectorLessonById,sectorLessonPath,sectorLessons,sectors,sectorTopics} from "./sectors.js?v=9";
import {saveControl} from "./library.js?v=9";
import {badge,box,button,esc,external,formatDate,heading,lines,link,meter,ordered,section} from "./ui.js?v=9";

export const sectorPath = (sector,level="") => `#/sektorler/${sector}${level ? "/"+level : ""}`;

export {sectorLessonPath};

const levelMark = level => badge(levels[level].name,levels[level].tone);
const courseLessons = sector => sectorLessons.filter(lesson => lesson.sector===sector);
const curriculumLink = external("British Council Business English","https://learnenglish.britishcouncil.org/free-resources/business");

function progress(sector) {
  const lessons = courseLessons(sector);
  const finished = lessons.filter(item=>state.sectorLessons[item.id]).length;
  const lessonIds = new Set(lessons.map(lesson=>lesson.id));
  const recent = sectorAttempts(sector).findLast(attempt=>attempt.total && lessonIds.has(attempt.lessonId));
  const gaps = lessons.reduce((total,lesson)=> total + sectorGaps(lesson).size,0);
  return {finished,recent,gaps,total:lessons.length};
}

export function sectorCatalog() {
  const tiles = Object.entries(sectors).map(([key,sector])=>{
    const stats = progress(key);
    return `<article class="card tile sector-tile">
      <div class="tile-top">${box(sector.icon,sector.tone)}${stats.finished ? badge(`${stats.finished}/${stats.total} ders tamamlandı`,"green","check") : ""}</div>
      <h3>${sector.name}</h3><p>${sector.summary}</p>
      <div class="actions">${link("Rotayı aç",sectorPath(key),"soft")}</div>
    </article>`;
  }).join("");
  return `<section class="sector-hero">
    <div><h1>Sektörel İngilizce</h1><p>İşinde kullanacağın İngilizceyi gerçekçi e-postalar, görüşmeler ve mesleki kelimelerle geliştir.</p>
    <div class="actions">${link("Giyim satışına başla",sectorPath("satis"),"primary","hanger")}</div></div>
    <div class="sector-hero-icons" aria-hidden="true">${box("hanger","purple")}${box("wallet","green")}${box("code","blue")}</div>
    </section>
    <section class="section">
      ${section("Sektörünü seç","Her rotada Temel, Orta ve İleri seviye ders, test ve uygulama bulunur.")}
      <div class="cards cols-3">${tiles}</div>
    </section>
    <div class="section actions">${curriculumLink}</div>`;
}

export function sectorCourse(key) {
  const sector = sectors[key];
  const stats = progress(key);
  if (key==="satis") return apparelCourse(stats);
  return heading(sector.name,sector.summary,link("Tüm sektörler","#/sektorler"),badge("Sektörel İngilizce",sector.tone,sector.icon))
    + progressCard(stats,sector.tone)
    + `<section class="section">${section("Çalışma rotası","Bir seviyeyi açıp ders ve alıştırmalarla devam et.")}
      <div class="cards cols-3">${courseLessons(key).map(item=>lessonCard(item)).join("")}</div>
    </section>${history(key)}`;
}

function progressCard(stats,tone) {
  const {finished,total,recent,gaps} = stats;
  return `<div class="card sector-progress">
    <div><b>${finished}/${total} ders tamamlandı</b>${meter(percent(finished,total),"Tamamlanan sektör dersleri",tone)}</div>
    <div><b>${recent ? `%${percent(recent.correct,recent.total)}` : "—"}</b><p class="meta">Son test başarısı</p></div>
    <div><b>${gaps}</b><p class="meta">Tekrar edilecek konu</p></div>
  </div>`;
}

function lessonCard(item) {
  const done = state.sectorLessons[item.id];
  const gapCount = sectorGaps(item).size;
  const meta = gapCount ? `${gapCount} tekrar konusu` : `${item.quizSize ?? 3} test sorusu · Yazma · Konuşma${item.dialogue ? " · Sesli diyalog" : ""}`;
  return `<article class="card tile sector-tile">
    <div class="tile-top">${levelMark(item.level)}${done ? badge("Ders tamamlandı","green","check") : ""}</div>
    <h3>${item.title}</h3><p>${item.intro}</p><p class="meta">${meta}</p>
    <div class="actions">${link("Derse git",sectorLessonPath(item.id),"soft","book")}</div>
  </article>`;
}

function apparelCourse(stats) {
  const sector = sectors.satis;
  const first = courseLessons("satis").find(item=>!state.sectorLessons[item.id]);
  return `<div class="page-head"><div></div><div class="actions">${link("Tüm sektörler","#/sektorler")}</div></div>
    <section class="sector-hero apparel-hero">
      <div>${badge("Giyim perakendesi","purple","hanger")}<h1>${sector.name}</h1><p>${sector.summary} Mağaza İngilizcesini 12 özgün iş senaryosuyla uygula.</p>
      <div class="actions">${link(first ? "Derse başla" : "İleri derslere dön",first ? sectorLessonPath(first.id) : sectorPath("satis","ileri"),"primary","book")}</div></div>
      <img src="assets/apparel-retail.webp" alt="" width="820" height="615">
    </section>
    <div class="section">${progressCard(stats,sector.tone)}</div>
    <section class="section">${section("Seviyelere göre çalışma rotası")}
      <div class="cards cols-3">${Object.entries(apparelLevels).map(([key,level])=>{
        const lessons = courseLessons("satis").filter(item=>item.level===key);
        const done = lessons.filter(item=>state.sectorLessons[item.id]).length;
        return `<article class="card tile sector-tile"><div class="tile-top">${levelMark(key)}${badge(`${done}/${lessons.length} ders`)}</div>
          <h3>${level.title}</h3><p>${level.summary}</p>
          <div class="actions">${link("Dersleri aç",sectorPath("satis",key),"soft","book")}</div></article>`;
      }).join("")}</div>
    </section>
    ${history("satis")}
    <section class="section card"><details class="review"><summary>Giyim perakendesi kaynakları</summary>
      <p>Mağaza dili, beden tabloları, bakım etiketleri ve mağaza göstergeleri için kaynaklar.</p>
      <ul class="apparel-references">${apparelReferences.map(ref=>`<li><a class="text-link" href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.label)}</a></li>`).join("")}</ul>
    </details></section>`;
}

function levelTabs(sector,level) {
  return `<div class="filter-bar" aria-label="Ders seviyesi"><div class="filters">${Object.entries(levels).map(([key,value])=>
    `<a class="filter${key===level ? " on" : ""}" ${key===level ? 'aria-current="page"' : ""} href="${sectorPath(sector,key)}">${value.name}</a>`).join("")}</div></div>`;
}

export function apparelLevelPage(level) {
  const data = apparelLevels[level];
  const lessons = courseLessons("satis").filter(item=>item.level===level);
  return heading(data.title,data.summary,link("Giyim satış rotası",sectorPath("satis")),badge(`Giyim satış danışmanlığı · ${levels[level].name}`,"purple","hanger"))
    + levelTabs("satis",level)
    + `<section class="section">${section("Bu seviyenin dersleri","Ders notunu oku, senaryoyu incele ve aynı beceriyi yazılı ya da sesli uygula.")}
      <div class="cards cols-2 responsive">${lessons.map(lessonCard).join("")}</div>
    </section>`;
}

function history(key) {
  const records = sectorAttempts(key).filter(attempt=>attempt.total || attempt.mode==="self").slice(-8).reverse();
  if (!records.length) return "";
  return `<section class="section">${section("Son çalışmalar")}
    <div class="card table-scroll"><table class="log-table">
    <thead><tr><th scope="col">Çalışma</th><th scope="col">Seviye</th><th scope="col">Tarih</th><th scope="col">Sonuç</th></tr></thead>
    <tbody>${records.map(attempt=>`<tr><td><a class="text-link" href="#/sonuc/${attempt.id}">${esc(attempt.title)}</a></td>
      <td>${levels[attempt.level].name}</td><td>${formatDate(attempt.date)}</td>
      <td>${attempt.total ? `${attempt.correct}/${attempt.total}` : `${attempt.checks}/4 ölçüt`}</td></tr>`).join("")}</tbody>
    </table></div></section>`;
}

function activity(item,skill) {
  const name = skill==="writing" ? "Yazma görevi" : "Rol canlandırması";
  const iconName = skill==="writing" ? "pen" : "mic";
  return `<article class="card tile">
    ${badge(name,skill==="writing" ? "orange" : "green",iconName)}
    <h3>${item[skill].title}</h3><p lang="en">${esc(item[skill].prompt[0])}</p>
    <div class="actions">${link("Uygulamayı aç",`#/gorev/${item.id}-${skill}`,"soft","play")}</div>
  </article>`;
}

export function sectorLessonPage(item) {
  const sector = sectors[item.sector];
  const gaps = sectorGaps(item);
  const quizGaps = [...gaps].filter(([,value])=>!Array.isArray(value));
  const done = state.sectorLessons[item.id];
  const name = (item.sector==="satis" && !item.slug ? "Genel satış danışmanlığı" : sector.name)+" · "+levels[item.level].name;
  const resume = state.active?.lessonId === item.id;
  const catalog = item.slug ? link("Seviye dersleri",sectorPath(item.sector,item.level)) : link("Sektör rotası",sectorPath(item.sector));
  const actions = catalog + saveControl("sector/"+item.id) + button("Ders notunu yazdır","print-lesson","secondary","download");
  return heading(item.title,item.intro,actions,badge(name,sector.tone,sector.icon))
    + levelTabs(item.sector,item.level)
    + `<div class="study-grid">
      <article class="card prose stack sector-notes">
        <div><h2>Ders notu</h2>${ordered(item.steps)}</div>
        <div><h2>İş senaryosu</h2>
          ${item.dialogue ? `<audio class="audio" controls preload="none" src="assets/${item.id}.m4a" aria-label="Mağaza diyaloğu"></audio>
          <p class="practice-audio-note">İngilizce mağaza diyaloğu · Sentetik seslendirme</p>` : ""}
          <div class="prose" lang="en">${lines(item.passage)}</div>
        </div>
        <div class="actions">${button(done ? "Ders tamamlandı" : "Dersi tamamla","sector-lesson-done",done ? "soft" : "secondary","check",`data-id="${item.id}" ${done ? "disabled" : ""}`)}</div>
      </article>
      <aside class="card stack"><h2>Mesleki kelimeler</h2>
        <dl class="sector-glossary">${item.terms.map(([term,meaning,example])=>`<div><dt lang="en">${esc(term)}</dt><dd>${esc(meaning)}<small lang="en">${esc(example)}</small></dd></div>`).join("")}</dl>
      </aside>
    </div>
    ${item.phrases ? apparelPracticeNotes(item) : ""}
    <section class="section sector-activities">${section("Uygulama","Senaryoyu çöz veya kendi İngilizce yanıtını üret.")}
      <div class="cards cols-3">
        <article class="card tile">${badge("Çözümlü test","purple","clipboard")}<h3>Senaryoyu test et</h3>
          <p>${item.quizSize ?? 3} soru. Kelimeyi, senaryodaki bilgiyi ve en uygun yanıtı kontrol et.</p>
          <div class="actions">${resume ? link("Teste devam et","#/oturum","primary","play") : button("Teste başla","sector-quiz","primary","play",`data-id="${item.id}"`)}
            ${sectorAttempts(item.sector,item.id).some(attempt=>attempt.mode==="sector-quiz") ? button(quizGaps.length ? "Eksikleri tekrar et" : "Alternatif soruları çöz","sector-retest","secondary","clipboard",`data-id="${item.id}"`) : ""}
          </div>
        </article>
        ${activity(item,"writing")}${activity(item,"speaking")}
      </div>
    </section>
    ${gaps.size ? `<section class="section">${section("Tekrar planı","Bu dersin çalışmalarında geliştirmek üzere işaretlenen konular.")}
      <div class="card stack">${[...gaps].map(([topic,value])=> `<div><h3>${sectorTopics[topic]}</h3>
      ${Array.isArray(value) ? `<p>${esc(value.join(" · "))}</p>` : ""}</div>`).join("")}</div>
    </section>` : ""}`;
}

function apparelPracticeNotes(item) {
  const table = item.table;
  return `<div class="study-grid section">
    <article class="card prose stack">
      <h2>Mağazada kullanabileceğin ifadeler</h2>
      <dl class="sector-glossary">${item.phrases.map(([phrase,meaning,note])=>`<div>
        <dt lang="en">${esc(phrase)}</dt><dd>${esc(meaning)}<small>${esc(note)}</small></dd>
      </div>`).join("")}</dl>
    </article>
    <article class="card prose stack"><h2>Üslubu iyileştir</h2>
      ${item.pitfalls.map(([avoid,prefer,why])=>`<div class="apparel-rephrase">
        <p><b>Sık hata</b> <span lang="en">${esc(avoid)}</span></p>
        <p><b>Daha uygun</b> <span lang="en">${esc(prefer)}</span></p><p>${esc(why)}</p>
      </div>`).join("")}
    </article>
  </div>
  ${table ? `<section class="card section table-scroll"><h2 id="apparel-table-title">${esc(table.caption)}</h2>
    <table class="chart-table apparel-reference-table" aria-labelledby="apparel-table-title">
      <thead><tr>${table.headings.map(label=>`<th scope="col">${esc(label)}</th>`).join("")}</tr></thead>
      <tbody>${table.rows.map(([label,...cells])=>`<tr><th scope="row">${esc(label)}</th>${cells.map(value=>`<td>${esc(value)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></section>` : ""}`;
}

export function sectorResultMeta(attempt) {
  if (!attempt.sector) return null;
  const item = sectorLessonById[attempt.lessonId];
  const sector = sectors[attempt.sector];
  return {item,sector,url:sectorLessonPath(attempt.lessonId)};
}
