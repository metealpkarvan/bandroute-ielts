import {availableTopic,levels,references,skills,topics} from "./curriculum.js?v=9";
import {cambridgeSets} from "./cambridge.js?v=9";
import {catalog,currentAttempts,percent,sets,state,tasks,weaknesses} from "./model.js?v=9";
import {saveControl} from "./library.js?v=9";
import {badge,box,button,empty,esc,external,formatDate,heading,icon,link,meter,ordered,section,skillLink} from "./ui.js?v=9";

export const trackName = track => track === "general" ? "General Training" : "Academic";
export const levelBadge = level => badge(levels[level].name,levels[level].tone);
const doc = '<a class="btn secondary" href="assets/bandroute-calisma-kilavuzu.pdf" download>'+icon("download")+'Kılavuzu indir</a>';

function metric(value,label,name,tone) {
  return `<div class="card metric">${box(name,tone)}<div class="metric-text"><div class="metric-value">${esc(value)}</div><div class="metric-label">${esc(label)}</div></div></div>`;
}

export function dashboard() {
  const attempts = currentAttempts();
  const gaps = weaknesses();
  const mode = state.active && (state.active.sector || state.active.track === state.track);
  const answered = attempts.flatMap(attempt => attempt.rows).filter(row => row.status !== "blank");
  const last = [...attempts].reverse().find(attempt => attempt.total > 0);
  const completed = Object.keys(state.lessons).filter(key => availableTopic(key.split("/")[1],state.track)).length;
  const quick = (name,tone,title,sub,url) => `<a class="row-link" href="${url}">${box(name,tone)}<div><h3>${title}</h3><p>${sub}</p></div><span>${icon("chevron")}</span></a>`;
  return `<div class="hero">
    <div class="hero-content">
      ${badge("IELTS HAZIRLIK ROTAN","purple","sparkle")}
      <h1>IELTS hazırlığına<br><span>bir planla başla.</span></h1>
      <p>Dört beceride seviyene uygun çalış. Çözümleri incele ve hata yaptığın konuları yeni sorularla tekrar et.</p>
      <div class="actions">${mode ? link("Oturuma devam et","#/oturum","primary","play") : link("Seviye tespiti yap","#/denemeler","primary","play")}
      ${link("Dersleri keşfet","#/dersler","secondary","book")}
      ${link("Sektörel İngilizce","#/sektorler","secondary","briefcase")}</div>
    </div>
    <img class="hero-art" src="assets/study-hero.webp" alt="" width="780" height="620" fetchpriority="high">
  </div>
  <section class="section" aria-label="Özet">
    <div class="cards cols-4">
      ${metric(completed,"Tamamlanan ders","book","purple")}
      ${metric(answered.length,"Cevaplanan soru","clipboard","blue")}
      ${metric(last ? "%"+percent(last.correct,last.total) : "—","Son test başarısı","chart","green")}
      ${metric(gaps.length,"Tekrar edilecek konu","target","orange")}
    </div>
  </section>
  <section class="section">
    ${section("Dört beceri","Her bölüm için ders notları ve uygulama.",'<a class="text-link" href="#/dersler">Tüm dersler</a>')}
    <div class="cards cols-4">${Object.entries(skills).map(([key,skill]) => `<a class="card skill-card" href="${skillLink(key)}">${box(skill.icon,skill.tone)}${badge("3 seviye",skill.tone)}<h3>${skill.name}</h3><p>${skill.note}</p></a>`).join("")}</div>
  </section>
  <div class="study-grid section">
    <section>${section("Hızlı pratik","Kısa bir çalışma için bir etkinlik seç.")}
      <div class="quick-grid">
        ${quick("text","purple","Paragraf çöz","Tek metin, 5 soru ve açıklamalı çözümler.",`#/pratik/reading/${state.level}`)}
        ${quick("audio","blue","Listening çalış","Kısa kayıt, 4 soru ve konuşma dökümü.",`#/pratik/listening/${state.level}`)}
        ${quick("gamepad","green","IELTS oyunu oyna","Roket yarışı, hafıza ve mağaza oyunları.","#/oyun")}
        ${quick("clipboard","orange","Çıkmış soru arşivi","Cambridge Reading ve Listening testlerini seç.","#/cambridge")}
      </div>
    </section>
    <section>${section("Tekrar planı","Çalışma sonuçlarına göre güncellenir.")}
      ${gaps.length ? `<div class="card stack">${gaps.slice(0,2).map(gap => `<div class="between"><span><b>${topics[gap.topic].name}</b><br><small class="meta">${levels[gap.level].name} · ${gap.total} hata veya işaretleme</small></span>${link("Ders notu",`#/ders/${gap.topic}/${gap.level}`,"soft")}</div>`).join("")}${link("Tüm analiz","#/analiz","plain","chart")}</div>` : empty("target","Tekrar planın hazır olduğunda burada","Bir pratik veya deneme tamamla. Sonuçlarında geliştirebileceğin konuları göreceksin.",link("Denemeleri gör","#/denemeler","soft","clipboard"))}
    </section>
  </div>`;
}

function filters(page,skill,level) {
  const filter = (label,url,on) => `<a class="filter${on ? " on" : ""}" ${on ? 'aria-current="true"' : ""} href="${url}">${label}</a>`;
  return `<div class="filter-bar" aria-label="İçerik filtreleri">
    <div class="filters">${filter("Tümü",`#/${page}/all/${level}`,skill==="all")}${Object.entries(skills).map(([key,item]) => filter(item.name,`#/${page}/${key}/${level}`,skill===key)).join("")}</div>
    <span class="divider"></span><div class="filters"><span class="filter filter-label">Seviye</span>${filter("Tümü",`#/${page}/${skill}/all`,level==="all")}${Object.entries(levels).map(([key,item]) => filter(item.name,`#/${page}/${skill}/${key}`,level===key)).join("")}</div>
  </div>`;
}

export function lessons(skill="all",level="all") {
  const rows = Object.entries(topics).filter(([key,topic]) => availableTopic(key,state.track) && (skill==="all" || topic.skill===skill));
  return heading("Dersler ve notlar","Stratejiyi oku, İngilizce örneği incele ve öğrendiklerini sorularla uygula.",doc)
    + filters("dersler",skill,level)
    + Object.entries(levels).filter(([key])=>level==="all" || key===level).map(([key,item]) => `<section class="section">
      ${section(item.name,item.aim)}<div class="cards cols-3">${rows.map(([id,topic]) => `<article class="card tile">
        <div class="tile-top">${box(skills[topic.skill].icon,skills[topic.skill].tone)}${state.lessons[`${key}/${id}`] ? badge("Tamamlandı","green","check") : badge(skills[topic.skill].name,skills[topic.skill].tone)}</div>
        <h3>${topic.name}</h3><p>${topic.intro}</p><div class="actions">${link("Dersi aç",`#/ders/${id}/${key}`,"soft")}</div>
      </article>`).join("")}</div></section>`).join("");
}

export function lesson(id,level=state.level) {
  const topic = topics[id];
  if (!topic || !availableTopic(id,state.track) || !levels[level]) return notFound();
  const skill = skills[topic.skill];
  const done = state.lessons[`${level}/${id}`];
  return heading(topic.name,topic.intro,link("Ders kataloğu",skillLink(topic.skill,"dersler",level))+saveControl(`lesson/${id}/${level}`),badge(`${skill.name} · ${levels[level].name}`,skill.tone))
    + `<div class="study-grid">
      <article class="card prose">
        <h2>Uygulama adımları</h2>${ordered(topic.steps)}
        <h3>${levels[level].name} seviye örneği</h3><div class="callout"><p>${esc(topic.examples[Object.keys(levels).indexOf(level)])}</p></div>
        <h3>Kendini kontrol et</h3><p>Çözümünün dayandığı kanıtı ya da seçtiğin yapının amacını bir cümleyle açıklamayı dene.</p>
        <div class="actions section">${button(done ? "Ders tamamlandı" : "Dersi tamamla","lesson-done",done ? "soft" : "secondary","check",`data-topic="${id}" data-level="${level}" ${done ? "disabled" : ""}`)}
        ${["reading","listening"].includes(topic.skill) ? button("Konuyu test et","retest","primary","clipboard",`data-topic="${id}" data-level="${level}"`) : link("Uygulama görevlerini gör",skillLink(topic.skill,"pratik",level),"primary","play")}</div>
      </article>
      <aside class="stack">
        <div class="card stack"><h3>Bu konunun seviyeleri</h3>${Object.entries(levels).map(([key,value]) => link(value.name,`#/ders/${id}/${key}`,key===level ? "soft" : "secondary")).join("")}</div>
        <div class="card stack"><h3>Yanında bulunsun</h3><p>Çalışma kılavuzunda sınav yapısı, örnekler ve tekrar adımları yer alıyor.</p>${doc}</div>
      </aside>
    </div>`;
}

export function practice(skill="all",level="all") {
  const items = [...catalog(sets,state.track,level),...catalog(tasks,state.track,level)].filter(item => skill==="all" || item.skill===skill);
  return heading(skill==="reading" ? "Paragraf pratiği" : "Kısa pratikler","Bir metin, ses kaydı, yazma görevi veya konuşma kartı seç. Seviyeyi istediğin zaman değiştirebilirsin.",
    button("Karışık hızlı test","quick","primary","bolt",`data-level="${level==="all" ? state.level : level}"`))
    + filters("pratik",skill,level)
    + Object.entries(levels).filter(([key])=>level==="all" || key===level).map(([key,value]) => `<section class="section">${section(value.name,value.aim)}
    <div class="cards cols-3">${items.filter(item=>item.level===key).map(item => {
      const bucket = skills[item.skill];
      const details = item.items ? `${item.skill==="reading" ? "5 soru · Paragraf" : "4 soru · Ses kaydı"}` : item.skill==="speaking" ? `Part ${item.part} · Konuşma kartı` : `${item.topic==="wessay" ? "Task 2 · 250+ kelime" : "Task 1 · 150+ kelime"}`;
      return `<article class="card tile"><div class="tile-top">${box(bucket.icon,bucket.tone)}${badge(bucket.name,bucket.tone)}</div>
      <h3 lang="en">${item.title}</h3><p>${details}</p><div class="actions">${item.items ? button("Başla","set","soft","play",`data-id="${item.id}"`) : link("Görevi aç",`#/gorev/${item.id}`,"soft","play")}${saveControl(`${item.items ? "set" : "task"}/${item.id}`,{small:true})}</div></article>`;
    }).join("")}</div></section>`).join("");
}

export function exams() {
  return heading("Denemeler","Süreli mini denemelerle Reading ve Listening performansını gör. Writing ve Speaking için ayrı uygulama oturumları bulunur.")
    + (state.active ? `<div class="card between" style="margin-bottom:14px"><div><h3>Devam eden oturum</h3><p>${esc(state.active.title)} · ${trackName(state.active.track)}</p></div>${link("Devam et","#/oturum","primary","play")}</div>` : "")
    + `<section class="card placement-card">
      ${box("compass","purple")}<div><h2>Seviye tespit testi</h2><p>Her seviyeden sorularla başla ve Reading ile Listening için çalışma seviyesi önerisi al.</p><p class="meta">18 soru · 24 dk · 3 seviye</p></div>
      ${button("Seviye testine başla","placement","primary","play")}
    </section>
    <div class="cards cols-3">${Object.entries(levels).map(([key,item]) => `<article class="card tile">
      <div class="tile-top">${box("clipboard",item.tone)}${levelBadge(key)}</div><h3>Mini deneme · ${item.name}</h3><p>${item.aim}.</p>
      <p class="meta">18 soru · 22 dk · Reading ve Listening</p>
      <div class="actions">${button("Denemeye başla","exam","primary","play",`data-level="${key}"`)}</div>
    </article>`).join("")}</div>
    <section class="section">${section("Writing ve Speaking","Süre tut, örnek yanıtı incele ve değerlendirme listesiyle kendi çalışmanı gözden geçir.")}
    <div class="cards cols-2 responsive">${["writing","speaking"].map(key => `<article class="card tile">${box(skills[key].icon,skills[key].tone)}<h3>${skills[key].name}</h3><p>${skills[key].note}</p><div class="actions">${link("Seviyelere göz at",skillLink(key,"pratik"),"soft")}</div></article>`).join("")}</div></section>
    <section class="section">${section("Orijinal sınav kâğıtları","Cambridge Reading ve Listening testlerini aç, süreli cevap kâğıdıyla çalış ve sonuçlarını kaydet.")}${link("Çıkmış soru arşivi","#/cambridge","secondary","clipboard")}</section>`;
}

export const modeLabel = {practice:"Pratik",quick:"Hızlı test",exam:"Mini deneme",placement:"Seviye tespiti",authentic:"Cambridge Reading","sector-quiz":"Sektör testi","sector-retest":"Sektör tekrar testi",retest:"Konu tekrar testi",external:"Kaynak çalışması",self:"Öz değerlendirme"};
export function analysis() {
  const attempts = currentAttempts();
  const gaps = weaknesses();
  const rows = attempts.flatMap(attempt => attempt.rows);
  return heading("Gelişim ve yanlış analizi",`${trackName(state.track)} rotasındaki sonuçlar, konu eksikleri ve tekrar testleri.`)
    + (attempts.length ? `<div class="cards cols-3">
        ${metric(attempts.length,"Tamamlanan oturum","clipboard","blue")}
        ${metric(rows.length ? "%"+percent(rows.filter(row=>row.status==="correct").length,rows.length) : "—","Test sorularında doğruluk","chart","green")}
        ${metric(gaps.length,"Tekrar edilecek konu","target","orange")}</div>` :
      empty("chart","İlk oturumunu tamamla","Sonuç, soru açıklamaları ve çalışma planı burada görünecek.",link("Seviye tespiti yap","#/denemeler","primary","play")))
    + (attempts.length ? `<section class="section">${section("Öncelikli tekrarlar","Ders notunu aç, örneği incele ve konuyu yeniden ölç.")}
      <div class="stack">${gaps.length ? gaps.map(gap => {
        const topic = topics[gap.topic];
        return `<article class="card between"><div><div class="tag-row">${levelBadge(gap.level)}${badge(skills[topic.skill].name,skills[topic.skill].tone)}</div>
        <h3>${topic.name}</h3><p>${gap.total} hata, boş soru veya değerlendirme işareti</p></div>
        <div class="actions">${link("Ders notu",`#/ders/${gap.topic}/${gap.level}`,"secondary","book")}
        ${["reading","listening"].includes(topic.skill) ? button("Tekrar testi","retest","soft","clipboard",`data-topic="${gap.topic}" data-level="${gap.level}"`) : link("Yeniden uygula",skillLink(topic.skill,"pratik",gap.level),"soft","play")}</div></article>`;
      }).join("") : empty("check","Açık tekrar konusu yok","Yeni bir teste geçebilir veya daha yüksek bir seviyeyi deneyebilirsin.")}</div></section>
      <section class="section">${section("Oturum geçmişi")}<div class="card table-scroll"><table class="log-table"><thead><tr><th scope="col">Oturum</th><th scope="col">Seviye</th><th scope="col">Tarih</th><th scope="col">Sonuç</th><th scope="col">İncele</th></tr></thead><tbody>
      ${[...attempts].reverse().map(attempt => `<tr><td><b>${esc(attempt.title)}</b><br><span class="meta">${modeLabel[attempt.mode]}</span></td><td>${attempt.mode==="placement" ? "3 seviye" : levels[attempt.level]?.name}</td><td>${formatDate(attempt.date)}</td><td>${attempt.total ? `${attempt.correct}/${attempt.total}` : `${attempt.checks} ölçüt`}</td><td><a class="text-link" href="#/sonuc/${attempt.id}">Sonucu gör</a></td></tr>`).join("")}
      </tbody></table></div></section>` : "");
}

function refCard(title,sub,url,tone="blue",name="external") {
  return `<article class="card tile">${box(name,tone)}<h3>${title}</h3><p>${sub}</p><div class="actions">${external("Kaynağı aç",url)}</div></article>`;
}

export function resources() {
  return heading("Kaynaklar ve dokümanlar","Çalışma kılavuzu, IELTS’in resmî örnekleri ve Cambridge sınav kâğıtlarının yayın sayfaları.")
    + `<div class="cards cols-3">
      <article class="card tile">${box("folder","purple")}<h3>BandRoute çalışma kılavuzu</h3><p>Sınavın yapısı, üç seviyeli çalışma rotası ve dört beceri için Türkçe notlar.</p><div class="actions">${doc}</div></article>
      ${refCard("IELTS sınav rehberi","Adaylar için sınav formatı ve uygulama bilgileri içeren resmî PDF.",references.guide,"blue","folder")}
      ${refCard("Band puanları ve ölçütler","Resmî puanlama, Writing ve Speaking ölçütleri ve değerlendirici örnekleri.",references.descriptors,"green","chart")}
    </div>
    <section class="section">${section("Resmî örnek görevler","IELTS’in yayımladığı örnek sorular, ses kayıtları ve cevap anahtarları.")}
    <div class="cards cols-2 responsive">${refCard("IELTS Academic","Academic Reading ve Writing ile ortak Listening ve Speaking görevleri.",references.academic)}${refCard("IELTS General Training","General Training Reading ve Writing ile ortak Listening ve Speaking görevleri.",references.general)}</div></section>
    <section class="section">${section("Cambridge özgün sınav kâğıtları","Cambridge’in sınav kâğıtları, cevap anahtarları ve ses kayıtları yayıncı üzerinden erişilebilir.")}
    <div class="cards cols-2 responsive">${refCard("Cambridge IELTS 20 Academic","Cambridge University Press & Assessment tarafından yayımlanan dört sınav kâğıdı.",references.cambridgeAcademic,"purple","book")}${refCard("Cambridge IELTS 20 General Training","Cambridge University Press & Assessment tarafından yayımlanan dört sınav kâğıdı.",references.cambridgeGeneral,"purple","book")}</div>
    <div class="actions section">${link("Çıkmış soru arşivi","#/cambridge","primary","clipboard")}${link("Cevaplarını karşılaştır","#/cambridge/anahtar","secondary","clipboard")}</div></section>
    <section class="section card prose"><h2>Değerlendirme ve kayıt</h2>
      <p>BandRoute’un özgün kısa testleri doğru, yanlış ve boş sayısını gösterir. Buradaki sonuçlar çalışma performansını ölçer. Band hedefin, kendi belirlediğin çalışma hedefidir.</p>
      <p>Writing ve Speaking görevlerinde örnek yanıt ve öz değerlendirme listesi bulunur. Resmî band hesabı hakkında bilgiye IELTS’in puanlama sayfasından ulaşabilirsin.</p>
      <p>Ders ilerlemesi, cevaplar ve sonuçlar bu tarayıcıda saklanır. Speaking ses kaydını dinleyebilir veya cihazına indirebilirsin. Kayıtlar oturum belleğinde tutulur.</p>
      <div class="actions section">${external("IELTS puanlaması",references.scoring)}${external("IELTS telif koşulları",references.rights)}</div>
    </section>`;
}

export function cambridge() {
  const guided = cambridgeSets.find(item=>item.track===state.track);
  return heading("Cambridge çalışma modu","Kitabında veya resmî örnek sayfasında çözdüğün Reading ya da Listening bölümünü cevap anahtarıyla karşılaştır.",
    link("Çıkmış soru arşivine dön","#/cambridge","secondary","clipboard")+external("Cambridge kitap sayfası",state.track==="general" ? references.cambridgeGeneral : references.cambridgeAcademic))
    + `<section class="card placement-card">
      ${box("book","purple")}<div><h2>Cambridge IELTS 19 · Test 1</h2>
      <p>Cambridge’in yayımladığı PDF’teki soruları çöz. Cevabını soru numarasına göre gir ve BandRoute’un Türkçe açıklamasını incele.</p>
      <p class="meta">Reading · ${guided.items.length} soru · 20 dk · ${levels[guided.level].name} çalışma seviyesi</p></div>
      <div class="actions">${external("Cambridge PDF'ini aç",guided.source)}${button("Cambridge testine başla","authentic","primary","play",`data-id="${guided.id}"`)}${saveControl("set/"+guided.id)}</div>
    </section>
    <div class="study-grid">
      <form class="card stack" id="external-form">
        <h2>Başka bir testin cevaplarını karşılaştır</h2>
        <label class="field">Kitap ve test adı<input name="source" placeholder="Cambridge IELTS 20 · Test 1" maxlength="100" required></label>
        <div class="cards cols-2">
          <label class="field">Bölüm<select name="skill"><option value="reading">Reading</option><option value="listening">Listening</option></select></label>
          <label class="field">Çalışma seviyesi<select name="level">${Object.entries(levels).map(([key,value]) => `<option value="${key}" ${key===state.level ? "selected" : ""}>${value.name}</option>`).join("")}</select></label>
        </div>
        <div class="cards cols-2 responsive">
          <label class="field">Cevapların<textarea name="mine" placeholder="1 = A&#10;2 = True&#10;3 = " maxlength="8000" spellcheck="false"></textarea></label>
          <label class="field">Cevap anahtarı<textarea name="key" placeholder="1 = B&#10;2 = True&#10;3 = 8|eight" maxlength="8000" required spellcheck="false"></textarea></label>
        </div>
        <p id="external-error" class="callout red" role="alert" hidden></p>
        <div class="actions"><button class="btn primary" type="submit">${icon("check")}Sonucu hesapla</button></div>
      </form>
      <aside class="card prose"><h2>Nasıl kullanılır?</h2>${ordered([
        "Testi Cambridge kitabından veya resmî örnek sayfasından çöz.",
        "Her cevabı ayrı satırda 1 = A biçiminde yaz. Birden çok kabul edilen cevabı 8|eight biçiminde gir. Cevap vermediğin satırı boş bırakabilir veya atlayabilirsin.",
        "Sonuçta yanlış veya boş sorularını incele. Soru türünü seçtiğinde ilgili ders ve tekrar testi kişisel planına eklenir."
      ])}<div class="actions section">${external("Resmî örnek sorular",state.track==="general" ? references.general : references.academic)}</div></aside>
    </div>`;
}

export const notFound = () => empty("info","Bu sayfa bulunamadı","Menüden çalışmak istediğin bölüme dönebilirsin.",link("Genel bakış","#/","primary","home"));
