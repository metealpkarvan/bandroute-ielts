import {cambridgeSets} from "./cambridge.js?v=9";
import {levels,references} from "./curriculum.js?v=9";
import {saveControl} from "./library.js?v=9";
import {percent,state} from "./model.js?v=9";
import {engnovate,paperEditions,paperGroups,sourcePapers} from "./paper-catalog.js?v=9";
import {paperDraft} from "./paper-scoring.js?v=9";
import {badge,box,button,esc,external,heading,icon,link,meter,section} from "./ui.js?v=9";

export const paperArchiveUrl = (book,group) => `#/cambridge/arsiv/${book}/${group}`;

const trackLabel = track => track==="general" ? "General Training" : track==="academic" ? "Academic" : "Academic ve General Training";
function workType(paper) {
  return paper.skill==="listening" ? "Listening" : `${trackLabel(paper.track)} Reading`;
}

function paperFilters(book,group) {
  return `<div class="paper-filters card">
    <label class="field">Cambridge kitabı<select id="paper-book">
      ${paperEditions.map(item=>`<option value="${item}" ${item===book ? "selected" : ""}>Cambridge IELTS ${item}</option>`).join("")}
    </select></label>
    <label class="field">Bölüm<select id="paper-group">
      ${Object.entries(paperGroups).map(([id,name])=>`<option value="${id}" ${id===group ? "selected" : ""}>${name}</option>`).join("")}
    </select></label>
  </div>`;
}

export function paperArchive(requestedBook,requestedGroup) {
  const book=paperEditions.includes(requestedBook) ? requestedBook : paperEditions[0];
  const group=Object.hasOwn(paperGroups,requestedGroup) ? requestedGroup : "all";
  const papers=sourcePapers.filter(paper=>paper.book===book && (group==="all" || paper.group===group));
  return `<div class="paper-hero"><div>${badge("Cambridge sınav kâğıtları","purple","award")}
    <h1>Çıkmış sorular</h1>
    <p>Cambridge IELTS 18–21 serilerinden 48 tam Reading ve Listening testine ulaş. Soruları kaynağında açıp cevap kâğıdını, süreyi ve sonucunu BandRoute’ta yönet.</p>
    <div class="actions">${button("Yayıncı PDF kesitleri","paper-scroll","secondary","book",'data-id="cambridge-guided"')}${link("Başka bir cevap anahtarını karşılaştır","#/cambridge/anahtar","secondary","clipboard")}</div>
  </div><div class="paper-hero-icon" aria-hidden="true">${box("clipboard","purple")}${box("clock","blue")}</div></div>
  <section class="section">
    ${section("Engnovate test arşivi","Cambridge kitap numarasını ve çalışmak istediğin bölümü seç. Listening iki sınav türü için ortaktır.")}
    ${paperFilters(book,group)}
    ${Object.entries(paperGroups).filter(([key])=>key!=="all" && (group==="all" || key===group)).map(([key,name])=>
      `<section class="section">${section(name,`Cambridge IELTS ${book}`,external("Kaynak arşivi",engnovate[key]))}
        <div class="cards cols-2 responsive">${papers.filter(paper=>paper.group===key).map(archiveCard).join("")}</div>
      </section>`).join("")}
  </section>
  <section class="section" id="cambridge-guided" tabindex="-1">
    ${section("Yayıncı PDF kesitleri","Cambridge’in erişime açtığı PDF’i referans al. Cevaplarını BandRoute’ta işaretle ve Türkçe çözüm açıklamalarını gör.")}
    <div class="cards cols-3">${cambridgeSets.map(set=>`<article class="card tile">
      ${badge(trackLabel(set.track),"purple","book")}<h3>${esc(set.title)}</h3><p>${esc(set.sourceLabel)} · 20 dk</p>
      <div class="actions">${external("Cambridge PDF’ini aç",set.source)}
        ${button("Çözümlü testi başlat","authentic","primary","play",`data-id="${set.id}"`)}
        ${saveControl("set/"+set.id,{small:true})}</div>
    </article>`).join("")}</div>
  </section>
  <section class="section card"><h2>IELTS’in resmî örnekleri</h2><p>Reading, Listening, Writing ve Speaking biçimlerini resmî örnek görevlerle çalışabilirsin.</p>
    <div class="actions section">${external("Academic örnekleri",references.academic)}${external("General Training örnekleri",references.general)}${external("Engnovate koşulları",engnovate.terms)}</div>
  </section>`;
}

function archiveCard(paper) {
  const last=state.attempts.findLast(attempt=>attempt.paperId===paper.id);
  const draft=state.paperDrafts[paper.id];
  const answered=draft ? Object.values(draft.answers).filter(value=>value.trim()).length : 0;
  return `<article class="card paper-card">
    ${box(paper.skill==="listening" ? "audio" : "book",paper.skill==="listening" ? "blue" : "purple")}
    <div><div class="tag-row">${badge("Test "+paper.test,paper.skill==="listening" ? "blue" : "purple")}
    ${last ? badge(`Son sonuç ${last.correct}/${last.total}`,"green","check") : answered ? badge(`${answered}/${paper.count} cevap girildi`,"orange") : ""}</div>
    <h3>${esc(workType(paper))}</h3><p class="meta">${paper.count} soru · ${paper.minutes} dk çalışma süresi</p>
    <div class="actions">${link("Cevap kâğıdını aç",`#/kagit/${paper.id}`,"primary","clipboard")}
    ${external("Engnovate’te aç",paper.url)}${saveControl("paper/"+paper.id,{small:true})}</div></div></article>`;
}

function sourcePreview(paper,files) {
  const pdf=files?.pdf;
  const audio=files?.audio;
  return `<aside class="stack paper-materials">
    <article class="card stack">
      <h2>Soru kaynağı</h2><p>Soruları ve kaynak çözümlerini Engnovate’te aç. Bu sayfa cevaplarını, süreyi ve tekrar planını tutar.</p>
      <div class="actions">${external("Soruları Engnovate’te aç",paper.url)}${external("Engnovate arşivi",paper.index)}</div>
    </article>
    <article class="card stack">
      <h2>Kendi dosyanı aç</h2><p>Kaynak sayfası PDF indirme seçeneği sunuyorsa kişisel çalışma PDF’ini burada açabilirsin. Dosya tarayıcıda okunur. Sekme kapandığında dosyayı yeniden seçebilirsin.</p>
      <label class="field">Soru PDF’i<input id="paper-pdf" type="file" accept=".pdf,application/pdf"></label>
      ${pdf ? `<div class="stack"><p class="meta">${esc(pdf.name)}</p><object class="paper-pdf" data="${esc(pdf.url)}" type="application/pdf" aria-label="Yerel soru PDF’i"><p>PDF önizlemesi bu tarayıcıda kullanılamıyor.</p></object>
      <div class="actions">${external("PDF’i ayrı sekmede aç",pdf.url)}${button("Dosyayı kapat","paper-file-close","plain","close",'data-kind="pdf"')}</div></div>` : ""}
      ${paper.skill==="listening" ? `<label class="field">Listening ses dosyası<input id="paper-audio" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg"></label>` : ""}
      ${audio ? `<div><p class="meta">${esc(audio.name)}</p><audio class="audio" src="${esc(audio.url)}" aria-label="Yerel Listening kaydı" preload="metadata" controls></audio>
      ${button("Sesi kapat","paper-file-close","plain","close",'data-kind="audio"')}</div>` : ""}
      <p class="callout red" id="paper-file-error" role="alert" hidden></p>
    </article>
  </aside>`;
}

function answerGrid(paper,draft) {
  return `<div id="paper-grid" class="paper-answer-grid">${Array.from({length:paper.count},(_,index)=>{
    const number=index+1;
    return `<label class="paper-answer"><span>${number}</span><input data-paper-answer="${number}" aria-label="${number}. sorunun cevabı"
      value="${esc(draft.answers[number]||"")}" maxlength="140" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
  }).join("")}</div>`;
}

function scoringCards(draft) {
  return `<section class="section" id="paper-score" tabindex="-1">
    ${section("Sonucunu kaydet","Cevap anahtarıyla puanla veya kaynakta gördüğün sonucu aktar.")}
    <div class="cards cols-2 responsive">
      <form class="card stack" id="paper-key-form">
        <h3>Cevap anahtarıyla puanla</h3>
        <label class="field">Cevap anahtarı<textarea name="key" id="paper-key" rows="5" maxlength="12000" required placeholder="1 = A&#10;2 = bike|bicycle&#10;21–22 = A, C">${esc(draft.key)}</textarea>
          <small>Her satıra bir cevap yaz. Alternatifleri | ile, sırası serbest çoklu seçenekleri 21–22 = A, C biçiminde gir. Anahtarı girdiğin sorular puanlanır.</small></label>
        <p class="callout red" id="paper-key-error" role="alert" hidden></p>
        <div class="actions"><button class="btn primary" type="submit">${icon("check")}Cevapları puanla</button></div>
      </form>
      <form class="card stack" id="paper-report-form">
        <h3>Kaynak sonucunu aktar</h3>
        <label class="field">Yanlış soru numaraları<input name="wrong" id="paper-wrong" maxlength="210" value="${esc(draft.wrongList)}" placeholder="2, 6, 12–15"></label>
        <label class="field">Boş soru numaraları<input name="blank" id="paper-blank" maxlength="210" value="${esc(draft.blankList)}" placeholder="18, 23"></label>
        <label class="choice"><input name="verified" type="checkbox" value="yes" required><span>Kaynakta sonucu kontrol ettim.</span></label>
        <small class="meta">Listelerdeki sorular yanlış veya boş, diğerleri doğru kaydedilir.</small>
        <p class="callout red" id="paper-report-error" role="alert" hidden></p>
        <div class="actions"><button class="btn primary" type="submit">${icon("clipboard")}Sonucu kaydet</button></div>
      </form>
    </div>
  </section>`;
}

export function paperWorkspace(paper,files) {
  const draft=paperDraft(paper);
  const answered=Object.values(draft.answers).filter(value=>value.trim()).length;
  const last=state.attempts.findLast(attempt=>attempt.paperId===paper.id);
  const timer=draft.deadline ? button("Süreyi yeniden başlat","paper-start-time","secondary","clock") : button("Süreyi başlat","paper-start-time","soft","clock");
  return heading(paper.title,`${paper.count} soru · ${paper.minutes} dk · Engnovate kaynak çalışması`,
    link("Arşive dön",paperArchiveUrl(paper.book,paper.group))+saveControl("paper/"+paper.id),badge("Cevap kâğıdı","purple","clipboard"))
  + `<div class="card paper-toolbar">
    <div class="actions">
      <span class="timer" id="paper-timer" aria-label="Kalan süre">${icon("clock")}<span>${paper.minutes}:00</span></span>
      ${timer}
      ${last ? link(`Son sonuç ${last.correct}/${last.total}`,`#/sonuc/${last.id}`,"secondary","chart") : ""}
    </div>
    <div class="actions">
      ${paper.track==="all" ? `<label class="field">Sonucu kaydet<select id="paper-track">
        ${["academic","general"].map(track=>`<option value="${track}" ${track===draft.track ? "selected" : ""}>${trackLabel(track)}</option>`).join("")}
        </select></label>` : ""}
      <label class="field">Çalışma seviyesi<select id="paper-level">${Object.entries(levels).map(([key,level])=>
        `<option value="${key}" ${key===draft.level ? "selected" : ""}>${level.name}</option>`).join("")}</select></label>
    </div>
  </div>
  <div class="study-grid paper-workspace section">
    ${sourcePreview(paper,files)}
    <article class="card stack">
      <div class="between"><h2>Cevap kâğıdı</h2><span class="meta" id="paper-answer-count">${answered}/${paper.count} girildi</span></div>
      <div id="paper-answer-meter">${meter(percent(answered,paper.count),"Cevap kâğıdı ilerlemesi")}</div>
      <p>Cevabı kaynakta gördüğün soru numarasıyla aynı kutuya yaz. Cevaplar bu tarayıcıda otomatik saklanır.</p>
      ${answerGrid(paper,draft)}
      <div class="actions">${button("Puanlamaya geç","paper-scroll","soft","chart",'data-id="paper-score"')}</div>
    </article>
  </div>
  ${scoringCards(draft)}`;
}
