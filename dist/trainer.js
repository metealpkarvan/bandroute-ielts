import {levels,skills,topics} from "./curriculum.js?v=9";
import {hasQuestionFeedback,percent,placementReport,questionById,sectorGaps,setById,state,wordCount} from "./model.js?v=9";
import {levelBadge,modeLabel,notFound,trackName} from "./pages.js?v=9";
import {sectorLessonPath,sectorPath,sectorResultMeta} from "./sector-pages.js?v=9";
import {sectors,sectorTopics} from "./sectors.js?v=9";
import {saveControl} from "./library.js?v=9";
import {paperById} from "./paper-catalog.js?v=9";
import {voiceFilename} from "./voice.js?v=9";
import {badge,box,button,empty,esc,external,heading,icon,lines,link,meter,ordered,section} from "./ui.js?v=9";

const optionList = (question,value,locked) => question.options
  ? question.options.map(choice=>`<label class="choice"><input type="radio" name="answer" value="${esc(choice)}" ${choice===value ? "checked" : ""} ${locked ? "disabled" : ""}><span lang="en">${esc(choice)}</span></label>`).join("")
  : `<label class="field answer-control">Cevabın<input name="answer" id="current-answer" value="${esc(value)}" autocomplete="off" spellcheck="false" maxlength="140" ${locked ? "readonly" : ""}></label>`;

function sourceMaterial(set,active) {
  if (set.sector) {
    const sector = sectors[set.sector];
    return `<article class="card prose passage">
      ${badge(sector.name,sector.tone,sector.icon)}<h2 class="passage-title">İş senaryosu</h2>
      ${set.dialogue ? `<audio id="exercise-audio" class="audio" data-id="${set.id}" data-session="${active.id}" controls preload="none" src="assets/${set.id}.m4a" aria-label="Mağaza diyaloğu"></audio>` : ""}
      <div class="prose" lang="en">${lines(set.passage)}</div></article>`;
  }
  if (set.source) return `<article class="card stack">
    <div>${badge("Yayıncı kâğıdı · Reading","purple","book")}<h2>${esc(set.title)}</h2></div>
    <p>PDF’te ${set.pages} numaralı kitap sayfalarını aç. BandRoute’ta aynı soru numarasına cevap ver.</p>
    <p class="meta">${esc(set.sourceLabel)}</p>
    <div class="actions">${external("Cambridge PDF’ini aç",set.source)}</div></article>`;
  if (set.skill === "reading") return `<article class="card prose passage">
    ${badge("Reading · Özgün metin","purple","book")}<h2 class="passage-title" lang="en">${esc(set.title)}</h2>
    <div lang="en">${set.passage.map((text,index)=>`<p><b>${String.fromCharCode(65+index)}.</b> ${esc(text)}</p>`).join("")}</div></article>`;
  const exam = ["exam","placement"].includes(active.mode);
  return `<article class="card stack">
    <div>${badge("Listening · Özgün kayıt","blue","audio")}<h2 class="passage-title" lang="en">${esc(set.title)}</h2></div>
    <p>${exam ? "Soruları gözden geçir, ardından kaydı başlat. Bu oturumda her kayıt bir kez oynatılır." : "Sorulara göz at, ardından kaydı dinle. Pratikte kaydı yeniden oynatabilirsin."}</p>
    <audio id="exercise-audio" class="audio" data-id="${set.id}" data-session="${active.id}" preload="metadata" src="assets/${set.id}.m4a" ${exam ? "hidden" : "controls"}></audio>
    ${exam ? button(active.listened[set.id] ? "Kayıt tamamlandı" : "Kaydı oynat","audio-play","primary","play",`data-id="${set.id}" ${active.listened[set.id] ? "disabled" : ""}`) : ""}
    <p class="practice-audio-note">Farklı İngilizce aksanlarla seslendirilmiş sentetik çalışma kaydı.</p>
  </article>`;
}

function explanation(question,status,value) {
  const statusName = {correct:"Doğru",wrong:"Yanlış",blank:"Boş"};
  return `<div class="callout ${status==="correct" ? "green" : "red"}" role="status">
    <b>${statusName[status]} · Doğru cevap: <span lang="en">${esc(question.answers.join(" / "))}</span></b>
    ${status==="wrong" ? `<p>Cevabın: <span lang="en">${esc(value)}</span></p>` : ""}
    <p>${esc(question.why)}</p>
    <blockquote lang="${question.topic==="caseReading" ? "tr" : "en"}">${esc(question.evidence)}</blockquote>
  </div>`;
}

export function session() {
  const active = state.active;
  if (!active) return heading("Çalışma oturumu","Bir pratik veya süreli mini deneme seç.") + empty("play","Açık oturum yok","Pratiklerde soruları çözerken geri bildirim alabilirsin.",link("Pratik seç","#/pratik","primary"));
  const question = questionById[active.ids[active.index]];
  const set = setById[question.setId];
  const answer = active.answers[question.id] || "";
  const answered = active.ids.filter(id=>active.answers[id]?.trim()).length;
  const locked = Boolean(active.feedback[question.id]);
  const last = active.index===active.ids.length-1;
  const sector = sectors[active.sector];
  const immediate = hasQuestionFeedback(active.mode);
  return `<div class="exam-top"><div><div class="tag-row">${badge(modeLabel[active.mode],"purple")}${active.mode==="placement" ? badge("3 seviye","green") : levelBadge(active.level)}${sector ? badge(sector.name,sector.tone) : badge(trackName(active.track),"blue")}</div><h1>${esc(active.title)}</h1></div>
    <div class="actions">${active.deadline ? `<span class="timer" id="session-timer" aria-label="Kalan süre">${icon("clock")}<span></span></span>` : ""}
    ${button("Oturumu bitir","finish-confirm","secondary","check")}</div></div>
    <div class="exam-progress">
      <div class="between"><span class="meta" id="answered-count">${answered}/${active.ids.length} cevaplandı</span><span class="meta">Soru ${active.index+1} / ${active.ids.length}</span></div>
      ${meter(percent(answered,active.ids.length),"Cevaplanan sorular")}
    </div>
    <div class="exam-grid">
      ${sourceMaterial(set,active)}
      <div class="stack">
        <article class="card question">
          <div class="between"><span class="meta">${["exam","placement"].includes(active.mode) ? skills[question.skill].name : sector ? sectorTopics[question.topic] : topics[question.topic].name}</span>
          <div class="actions">${saveControl("question/"+question.id,{small:true})}${button(active.flags[question.id] ? "İşaretli" : "İşaretle","flag",active.flags[question.id] ? "soft" : "plain","flag",`aria-pressed="${Boolean(active.flags[question.id])}"`)}</div></div>
          <h2 id="question-heading" lang="en" tabindex="-1">${esc(question.prompt)}</h2>
          <form id="question-form" class="question-form" aria-labelledby="question-heading">
            ${optionList(question,answer,locked)}
            ${locked ? explanation(question,active.feedback[question.id],answer) : ""}
            <div class="actions">
              ${active.index>0 ? button("Önceki soru","jump","secondary","",`data-index="${active.index-1}"`) : ""}
              ${immediate && !locked ? '<button class="btn primary" type="submit">Cevabı kontrol et</button>' : ""}
              ${last ? button("Oturumu bitir","finish-confirm",locked ? "primary" : "secondary","check") : button("Sonraki soru","jump",locked || !immediate ? "primary" : "secondary","",`data-index="${active.index+1}"`)}
            </div>
            <p id="question-error" class="callout red" role="alert" hidden></p>
          </form>
        </article>
        <div class="card stack"><h3>Soru gezgini</h3>
          <div class="question-nav">${active.ids.map((id,index) => {
            const marked = active.flags[id] ? " işaretli" : "";
            const hasAnswer = active.answers[id]?.trim() ? " cevaplandı" : "";
            return `<button type="button" data-action="jump" data-index="${index}" data-question-index="${index}" aria-label="Soru ${index+1}${marked}${hasAnswer}" ${index===active.index ? 'aria-current="step"' : ""} class="q-index${index===active.index ? " on" : ""}${marked ? " flagged" : ""}${hasAnswer ? " answered" : ""}">${index+1}</button>`;
          }).join("")}</div>
        </div>
      </div>
    </div>`;
}

const checkLabels = {
  wreport:["Görev ve overview","Paragraf akışı","Veri ve kelime seçimi","Dilbilgisi ve karşılaştırma"],
  wletter:["Amaç, ton ve üç istek","Paragraf akışı","Duruma uygun kelimeler","Dilbilgisi ve yazım"],
  wessay:["Görevin tüm parçaları","Mantıklı paragraf düzeni","Kelime çeşitliliği ve doğruluğu","Dilbilgisi ve cümle çeşitliliği"],
  sshort:["Akıcılık ve doğrudan cevap","Doğal kelime seçimi","Dilbilgisi ve zaman kipi","Anlaşılır telaffuz"],
  slong:["Akıcılık ve olay sırası","Farklı ifadeler ve ayrıntı","Dilbilgisi ve zaman kipi","Anlaşılır telaffuz"],
  sdiscuss:["Akıcılık ve gerekçelendirme","Fikirleri karşılayan kelimeler","Dilbilgisi ve koşul ifadeleri","Anlaşılır telaffuz"]
};
export const rubrics = task => task.rubric || checkLabels[task.topic];
export const taskWordTarget = task => task.wordTarget ?? (task.topic==="wessay" ? 250 : 150);

function taskTable(rows) {
  if (!rows) return "";
  const [columns,...values] = rows;
  return `<div class="table-scroll"><table class="chart-table" lang="en">
    <thead><tr>${columns.map(label=>`<th scope="col">${esc(label)}</th>`).join("")}</tr></thead>
    <tbody>${values.map(row=>`<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(cell=>`<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

export function production(task,draft,recording) {
  if (!task) return notFound();
  const isWriting = task.skill==="writing";
  const target = taskWordTarget(task);
  const sector = sectors[task.sector];
  const minutes = task.minutes ?? (isWriting ? (target===250 ? 40 : 20) : (task.part===2 ? 2 : 4));
  const isPartTwo = !sector && task.part===2;
  const taskLabel = sector
    ? `${sector.name} · ${levels[task.level].name} · ${isWriting ? "Yazma" : "Rol canlandırması"}`
    : `${skills[task.skill].name} · ${levels[task.level].name} · ${isWriting ? (target===250 ? "Task 2" : "Task 1") : "Part "+task.part}`;
  const back = sector ? link("Sektör dersine dön",sectorLessonPath(task.lessonId)) : link("Pratik kataloğu",`#/pratik/${task.skill}/${task.level}`);
  const opened = draft.reviewed;
  const count = wordCount(draft.text || "");
  return heading(task.title,isWriting ? "Cevabını yaz ve örnek plan üzerinden gözden geçir." : "Sesli cevap ver. İstersen mikrofonla kaydet, dinle ve kendini değerlendir.",
    back+saveControl("task/"+task.id),badge(taskLabel,sector?.tone || skills[task.skill].tone))
    + `<div class="exam-grid">
      <article class="card prose stack"><h2>Görev</h2><div lang="en">${lines(task.prompt)}</div>${taskTable(task.table)}
        ${isWriting ? `<p><b>Hedef</b> · En az ${target} kelime · ${minutes} dk</p>` : sector ? `<p>${minutes} dk konuşma pratiği</p>` : isPartTwo ? "<p>Hazırlık için 1 dk, anlatım için 2 dk.</p>" : "<p>IELTS’te bu bölüm yaklaşık 4–5 dk sürer.</p>"}
        <div class="actions">
          <span class="timer" id="task-timer" aria-label="Kalan süre">${icon("clock")}<span>Hazır</span></span>
          ${isPartTwo ? button("1 dk hazırlan","task-timer","secondary","clock",'data-minutes="1"') : ""}
          ${button(isPartTwo ? "2 dk konuş" : "Süreyi başlat","task-timer","soft","clock",`data-minutes="${minutes}"`)}
        </div>
      </article>
      <section class="card stack">
        <h2>${isWriting ? "Yanıtın" : "Hazırlık notların ve kayıt"}</h2>
        <label class="field">${isWriting ? "İngilizce metin" : "Notların (isteğe bağlı)"}<textarea id="production-text" rows="${isWriting ? 10 : 4}" lang="en" maxlength="12000" placeholder="${isWriting ? "Write your response here…" : "Keywords for your answer…"}">${esc(draft.text || "")}</textarea></label>
        ${isWriting ? `<p class="meta" id="word-count">${count} / ${target} kelime</p>` : `<div class="speaking-record">
        <div class="actions">${button("Ses kaydını başlat","record-start","secondary","mic",'id="record-start"')}${button("Kaydı durdur","record-stop","soft","check",'id="record-stop" hidden')}</div>
        <p id="record-status" class="meta" aria-live="polite">${recording ? "Kayıt hazır. Dinleyebilir, indirebilir veya profiline kaydedebilirsin." : "Mikrofon izni isteğe bağlıdır. Kayıt cihazında kalır."}</p>
        <div id="record-output">${recording ? recordingControls(recording) : ""}</div></div>`}
        ${!opened ? button("Örnek ve değerlendirmeyi aç","open-review","primary","check") : badge("Değerlendirme açık","green","check")}
      </section>
    </div>
    ${opened ? `<div class="study-grid section">
      <article class="card prose"><h2>Çözüm planı</h2>${ordered(task.plan)}<h3>${isWriting ? "Örnek yanıt" : "Örnek cevap parçaları"}</h3><div lang="en" class="prose">${lines(task.model)}</div>
        ${isWriting ? `<div id="word-count-note" class="callout section" ${count>=target ? "hidden" : ""}><p>Taslak şu an ${count} kelime. Önerilen asgari uzunluk ${target} kelime.</p></div>` : ""}
      </article>
      <form id="self-form" class="card stack">
        <h2>Öz değerlendirme</h2><p>Her ölçüt için kendi yanıtına ilişkin gözlemini seç. Tekrar işaretlerin çalışma planına eklenir.</p>
        ${rubrics(task).map((label,index)=>`<fieldset class="criterion"><legend>${esc(label)}</legend>
          <label><input type="radio" name="criterion-${index}" value="yes" ${draft.ratings?.[index]==="yes" ? "checked" : ""} required> Uyguladım</label>
          <label><input type="radio" name="criterion-${index}" value="improve" ${draft.ratings?.[index]==="improve" ? "checked" : ""}> Geliştireceğim</label></fieldset>`).join("")}
        <div class="actions"><button class="btn primary" type="submit">${icon("check")}Değerlendirmeyi kaydet</button></div>
      </form>
    </div>` : ""}`;
}

export function recordingControls(record) {
  return `<audio class="audio" controls src="${esc(record.url)}" aria-label="Konuşma kaydı"></audio>
    <div class="actions"><a class="btn secondary" href="${esc(record.url)}" download="${esc(voiceFilename(record))}">${icon("download")}Kaydı indir</a>
    ${button(record.saved ? "Profile kaydedildi" : "Profilime kaydet","voice-save",record.saved ? "soft" : "secondary","bookmark",`id="save-voice" ${record.saved ? "disabled" : ""}`)}</div>`;
}

export function savedQuestion(id) {
  const question=questionById[id];
  const set=setById[question?.setId];
  if (!question || !set) return notFound();
  return heading("Soru incelemesi",set.title,link("Kaydedilenler","#/profil/kaydedilenler")+saveControl("question/"+id),levelBadge(question.level))
    + `<div class="exam-grid">
      ${sourceMaterial(set,{id:"saved",mode:"saved"})}
      <article class="card prose stack"><h2 lang="en">${esc(question.prompt)}</h2>
      ${question.options ? `<ul lang="en">${question.options.map(value=>`<li>${esc(value)}</li>`).join("")}</ul>` : ""}
      <details class="review"><summary>Çözümü göster</summary>
        <p><b>Doğru cevap</b> · <span lang="en">${esc(question.answers.join(" / "))}</span></p>
        <p>${esc(question.why)}</p><blockquote>${esc(question.evidence)}</blockquote></details>
      ${link("Ders notu",set.sector ? sectorLessonPath(set.id) : `#/ders/${question.topic}/${question.level}`,"secondary","book")}
      </article>
    </div>`;
}

export function result(id,onlyMistakes) {
  const attempt = state.attempts.find(item => item.id===id);
  if (!attempt) return notFound();
  const title = attempt.mode==="self" ? "Öz değerlendirme sonucu" : "Oturum sonucu";
  const sector = sectorResultMeta(attempt);
  const paper = paperById[attempt.paperId];
  const intro = `${attempt.title} · ${sector?.sector.name || trackName(attempt.track)} · ${attempt.mode==="placement" ? "3 seviye" : levels[attempt.level].name}`;
  const panelLink = sector ? link("Sektör rotası",sectorPath(attempt.sector),"secondary","briefcase") : link("Gelişim paneli","#/analiz","secondary","chart");
  const paperLinks = paper ? link("Cevap kâğıdına dön",`#/kagit/${paper.id}`,"secondary","clipboard")+external("Kaynak çözümünü aç",paper.url) : "";
  const header = heading(title,intro,paperLinks+panelLink+saveControl("attempt/"+id),badge(modeLabel[attempt.mode],sector?.sector.tone || "purple"));
  if (attempt.mode==="self") {
    return header + `<article class="card prose"><h2>${attempt.checks}/4 ölçüt uygulandı</h2>
      ${attempt.improve?.length ? `<p>Bir sonraki oturumda bu ölçütlere odaklan.</p>${ordered(attempt.improve)}` : "<p>Tüm ölçütleri uyguladığını işaretledin.</p>"}
      <div class="actions section">${link("Ders notu",sector?.url || `#/ders/${attempt.focusTopic}/${attempt.level}`,"secondary","book")}${link("Uygulamaya dön",`#/gorev/${attempt.itemId}`,"primary","play")}</div></article>`;
  }
  const wrong = attempt.rows.filter(row => row.status==="wrong").length;
  const blank = attempt.rows.filter(row => row.status==="blank").length;
  const rowLevel = row => attempt.mode==="placement" ? questionById[row.id].level : attempt.level;
  const gaps = [...new Set(attempt.rows.filter(row=>row.topic && row.status!=="correct").map(row=>row.topic+"/"+rowLevel(row)))];
  const report = attempt.mode==="placement" ? placementReport(attempt.rows) : null;
  const split = ["reading","listening"].map(skill => {
    const rows = attempt.rows.filter(row=>row.skill===skill);
    return rows.length ? `${skills[skill].name} ${rows.filter(row=>row.status==="correct").length}/${rows.length}` : "";
  }).filter(Boolean);
  const label = (value,text) => `<div class="card"><div class="metric-value">${value}</div><div class="metric-label">${text}</div></div>`;
  const shown = attempt.rows.filter(row=>!onlyMistakes || row.status!=="correct");
  const sourceSummary = paper ? attempt.paperMethod==="report" ? " · Kaynakta kontrol edilen sonuç" : ` · Cevap anahtarıyla puanlanan ${attempt.total}/${paper.count} soru` : "";
  return header + `<div class="stat-grid">${label("%"+percent(attempt.correct,attempt.total),"Başarı")}${label(attempt.correct,"Doğru")}${label(wrong,"Yanlış")}${label(blank,"Boş")}</div>
    ${split.length ? `<p class="meta section">${split.join(" · ")}${sourceSummary}${attempt.mode==="authentic" ? " · Çözüm açıklamaları BandRoute tarafından hazırlanmıştır." : attempt.mode==="exam" ? " · Bu sonuç bir çalışma ölçümüdür." : ""}</p>` : ""}
    ${report ? `<section class="card stack section"><h2>${report.recommended ? "Önerilen çalışma seviyesi · "+levels[report.recommended].name : "Seviye önerisi için daha fazla cevap gerekli"}</h2>
      <p>${report.recommended ? "Bu öneri, kısa Reading ve Listening testindeki performansına dayanır. Writing ve Speaking için seviyeni ayrı görevlerde kontrol edebilirsin." : "Öneri almak için her seviyeden en az dört soruyu cevapla."}</p>
      <div class="tag-row">${report.scores.map(score=>badge(`${levels[score.level].name} · ${score.correct}/${score.total}`,levels[score.level].tone)).join("")}</div>
      <div class="actions">${report.recommended ? button("Bu seviyeyi kullan","apply-level","soft","check",`data-level="${report.recommended}"`)+link("Derslere geç",`#/dersler/all/${report.recommended}`,"secondary","book") : link("Seviye testine dön","#/denemeler","secondary","clipboard")}</div>
    </section>` : ""}
    ${attempt.mode==="retest" ? `<div class="callout section ${attempt.total>=2 && percent(attempt.correct,attempt.total)>=80 ? "green" : ""}"><p>${attempt.total>=2 && percent(attempt.correct,attempt.total)>=80 ? "Konu tekrar hedefi tamamlandı. Tekrar planın güncellendi." : "Tekrar hedefi için en az iki soruluk testte %80 doğruluk gerekiyor. Derse dönüp tekrar deneyebilirsin."}</p></div>` : ""}
    ${sector ? sectorFollowUp(attempt,sector,gaps) : gaps.length ? `<section class="section">${section("Bu oturumda tekrar edilecek konular")}
      <div class="cards cols-2 responsive">${gaps.map(key=>{
        const [id,level]=key.split("/");
        return `<article class="card stack">${levelBadge(level)}<h3>${topics[id].name}</h3><div class="actions">
      ${link("Ders notu",`#/ders/${id}/${level}`,"secondary","book")}${button("Tekrar testi","retest","soft","clipboard",`data-topic="${id}" data-level="${level}"`)}</div></article>`;
      }).join("")}</div></section>` : ""}
    <section class="section">
      ${section("Soru inceleme",attempt.mode==="external" ? "Yanlış veya boş sorulara bir konu etiketi ekleyerek tekrar planını oluştur." : "Doğru cevabı, kanıtı ve çözüm mantığını incele.",
      `<div class="actions">${link(onlyMistakes ? "Tüm sorular" : "Yanlış ve boşlar",`#/sonuc/${attempt.id}${onlyMistakes ? "" : "/hatalar"}`,"secondary")}</div>`)}
      <div class="card review-list">${shown.length ? shown.map(row => reviewRow(row,attempt,sector)).join("") : "<p>Gösterilecek yanlış veya boş soru yok.</p>"}</div>
    </section>
    ${transcripts(attempt)}`;
}

function sectorFollowUp(attempt,sector,gaps) {
  const active = sectorGaps(sector.item);
  const labels = gaps.map(key => sectorTopics[key.split("/")[0]]);
  const retry = ["terms","caseReading","tone"].some(topic=>active.has(topic));
  const message = labels.length ? "Ders notunu gözden geçir ve eksik konular için farklı soruları dene." :
    "Bu testteki bütün soruları doğru cevapladın.";
  return `<section class="card stack section">
    <h2>${labels.length ? "Bu oturumda tekrar edilecek konular" : "Test tamamlandı"}</h2>
    <p>${message}</p>
    ${labels.length ? `<div class="tag-row">${labels.map(label=>badge(label,sector.sector.tone)).join("")}</div>` : ""}
    <div class="actions">${link("Ders notuna dön",sector.url,"secondary","book")}
      ${button(retry ? "Eksikleri tekrar et" : "Alternatif soruları çöz","sector-retest","soft","clipboard",`data-id="${attempt.lessonId}"`)}</div>
  </section>`;
}

function reviewRow(row,attempt,sector) {
  const question = questionById[row.id];
  const status = {correct:"Doğru",wrong:"Yanlış",blank:"Boş"};
  const tone = {correct:"green",wrong:"pink",blank:"orange"};
  const n = attempt.rows.findIndex(item=>item.id===row.id)+1;
  const text = question?.prompt || `Kaynak sorusu ${row.number}`;
  const accepted = question?.answers || row.accepted || [];
  return `<details class="review" ${row.status!=="correct" && attempt.rows.length<=5 ? "open" : ""}>
    <summary>${question ? n+". " : ""}<span lang="${question ? "en" : "tr"}">${esc(text)}</span> ${badge(status[row.status],tone[row.status])}</summary>
    ${row.value || attempt.paperMethod!=="report" ? `<p>Cevabın: <b lang="en">${esc(row.value || "—")}</b></p>` : ""}
    ${accepted.length ? `<p>${row.group ? `Grup ${esc(row.group)} · Doğru seçenekler` : "Doğru cevap"}: <b lang="en">${esc(accepted.join(row.group ? ", " : " / "))}</b></p>` : ""}
    ${question ? `<p>${esc(question.why)}</p><blockquote lang="${question.topic==="caseReading" ? "tr" : "en"}">${esc(question.evidence)}</blockquote><a class="text-link" href="${sector?.url || `#/ders/${row.topic}/${attempt.mode==="placement" ? question.level : attempt.level}`}">${icon("book")}${esc(sector ? sectorTopics[row.topic] : topics[row.topic].name)} · Ders notu</a><div class="actions">${saveControl("question/"+question.id,{small:true})}</div>` :
      `<label class="field">Soru türü<select class="external-topic" data-attempt="${attempt.id}" data-id="${esc(row.id)}">
        <option value="">Soru türünü seç</option>${Object.entries(topics).filter(([,item])=>item.skill===row.skill)
          .map(([key,item])=>`<option value="${key}" ${row.topic===key ? "selected" : ""}>${esc(item.name)}</option>`).join("")}</select></label>`}
  </details>`;
}

function transcripts(attempt) {
  const groupIds = [...new Set(attempt.rows.map(row=>questionById[row.id]?.setId).filter(Boolean))];
  if (!groupIds.length) return "";
  return `<section class="section">${section(attempt.sector ? "İş senaryosu" : "Metin ve kayıtlar","Cevabını bağlamında yeniden incele.")}
    <div class="card review-list">${groupIds.map(id=>{
      const group = setById[id];
      const content = group.source ? external("Soruları Cambridge PDF’inde aç",group.source) : group.passage ?
        (group.dialogue ? `<audio class="audio" controls preload="none" src="assets/${id}.m4a" aria-label="Mağaza diyaloğu"></audio>` : "")+lines(group.passage) : `<audio class="audio" controls preload="none" src="assets/${id}.m4a"></audio>${lines(group.transcript.map(([,text])=>text))}`;
      return `<details class="review"><summary lang="${group.sector ? "tr" : "en"}">${esc(group.title)}</summary><div class="prose" lang="${group.source ? "tr" : "en"}">${content}</div></details>`;
    }).join("")}</div></section>`;
}
