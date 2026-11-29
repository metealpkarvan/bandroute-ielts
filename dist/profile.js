import {levels} from "./curriculum.js?v=9";
import {percent,state,taskById,wordCount} from "./model.js?v=9";
import {sectors} from "./sectors.js?v=9";
import {attemptLabel,dayLabel,mainScopes,profileDate,profileGaps,profileRanges,profileStats,scopeLabels} from "./profile-data.js?v=9";
import {libraryOpen,libraryRow,libraryTypes,saveControl,savedEntries} from "./library.js?v=9";
import {gameProfile} from "./game-pages.js?v=9";
import {badge,box,button,empty,esc,icon,link,meter,section} from "./ui.js?v=9";

const tabs = {
  istatistikler:["İstatistikler","chart"],
  eksikler:["Eksik konular","target"],
  kaydedilenler:["Kaydedilenler","bookmark"],
  gecmis:["Çalışma geçmişi","history"],
  oyunlar:["Oyun gelişimi","gamepad"]
};
const ranges = ["all","7","30","90"];
const num = new Intl.NumberFormat("tr-TR");

export function profileRoute(tab,range,scope) {
  return {
    tab:Object.hasOwn(tabs,tab) ? tab : "istatistikler",
    range:Object.hasOwn(profileRanges,range) ? range : "all",
    scope:Object.hasOwn(scopeLabels,scope) ? scope : "all"
  };
}

export const profileUrl = ({tab,range,scope}) => `#/profil/${tab}/${range}/${scope}`;

export function profileInitial() {
  return Array.from(String(state.profileName || "").trim())[0]?.toLocaleUpperCase("tr-TR") || "B";
}

function filters(route) {
  const options = (pairs,value) => pairs.map(([id,label])=>`<option value="${id}" ${id===value ? "selected" : ""}>${esc(label)}</option>`).join("");
  return `<form class="profile-filters" aria-label="Profil filtreleri">
    <label class="field">Çalışma alanı<select id="profile-scope">${options(Object.entries(mainScopes),route.scope)}
      <optgroup label="Sektörler">${options(Object.entries(sectors).map(([id,item])=>[id,item.name]),route.scope)}</optgroup></select></label>
    ${route.tab==="eksikler" ? "" : `<label class="field">Tarih aralığı<select id="profile-range">${options(ranges.map(id=>[id,profileRanges[id]]),route.range)}</select></label>`}
  </form>`;
}

export function profilePage(route,voices) {
  const name = String(state.profileName || "").trim();
  return `<section class="profile-hero">
    <div class="profile-identity"><div class="profile-emblem" aria-hidden="true">${esc(profileInitial())}</div>
      <div><h1>Profilim</h1>${name ? `<p class="profile-name">${esc(name)}</p>` : ""}
        <div class="tag-row">${badge(`IELTS hedefi ${Number(state.target).toFixed(1)}`,"purple","target")}${badge(levels[state.level].name,"blue")}</div>
      </div>
    </div>
    <div class="actions">${button("Profil ayarları","settings","secondary","settings")}</div>
  </section>
  <nav class="profile-tabs" aria-label="Profil bölümleri">${Object.entries(tabs).map(([id,[name,mark]])=>
    `<a href="${profileUrl({...route,tab:id})}" ${id===route.tab ? 'aria-current="page"' : ""}>${icon(mark)}${name}</a>`).join("")}</nav>
  ${route.tab==="kaydedilenler" ? library(voices) : route.tab==="oyunlar" ? gameProfile() : filters(route)}
  ${route.tab==="istatistikler" ? statistics(route) : route.tab==="eksikler" ? gapsPage(route.scope) : route.tab==="gecmis" ? historyPage(route) : ""}
  <p class="profile-storage-note">${icon("info")}İlerleme, kaydedilen içerikler ve ses kayıtları bu tarayıcıda saklanır.</p>`;
}

function metric(value,label,sub,tone,mark) {
  return `<article class="card profile-metric">${box(mark,tone)}<div class="profile-number">${esc(value)}</div>
    <h2>${label}</h2><p>${esc(sub)}</p></article>`;
}

function statistics({scope,range}) {
  const data = profileStats(scope,range);
  const {results,lessons} = data;
  return `<section class="cards cols-4 profile-metrics" aria-label="Çalışma özeti">
    ${metric(num.format(data.attempts.length),"Tamamlanan çalışma",`${num.format(data.activeDays)} aktif gün`,"purple","clipboard")}
    ${metric(num.format(results.correct+results.wrong),"Cevaplanan soru",`${num.format(results.blank)} boş soru`,"blue","text")}
    ${metric(results.total ? `%${percent(results.correct,results.total)}` : "—","Test doğruluğu",`${num.format(results.correct)} doğru / ${num.format(results.total)} soru`,"green","target")}
    ${metric(`${lessons.done}/${lessons.total}`,"Tamamlanan ders","Seçili çalışma alanı · Tüm zamanlar","orange","book")}
  </section>
  <div class="profile-charts">
    ${trendChart(data.bins)}
    ${outcomeChart(results)}
  </div>
  <div class="profile-charts profile-charts-even">
    ${activityChart(data.bins,data.activeDays)}
    ${skillChart(data.skillRows,data.selfRows)}
  </div>`;
}

function trendChart(bins) {
  const hasResults=bins.some(bin=>bin.accuracy!==null);
  const width=800,height=220;
  const x=index=>width*(.035+.93*(bins.length===1 ? .5 : index/(bins.length-1)));
  const y=value=>height*(.05+.9*(100-value)/100);
  const points=bins.flatMap((bin,index)=>bin.accuracy===null ? [] : [{...bin,index,x:x(index),y:y(bin.accuracy)}]);
  const line=points.slice(1).map((point,index)=>{
    const prev=points[index];
    return `<line x1="${prev.x}" x2="${point.x}" y1="${prev.y}" y2="${point.y}" class="${point.index-prev.index>1 ? "chart-line missed" : "chart-line"}"/>`;
  }).join("");
  const last=points.at(-1);
  const inner=hasResults ? `<figure class="profile-trend" aria-label="Dönemlere göre doğru cevap yüzdesi">
    <div class="profile-plot">
      <div class="profile-y-axis" aria-hidden="true"><span>%100</span><span>%75</span><span>%50</span><span>%25</span><span>%0</span></div>
      <div class="profile-coordinate">
        <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
          ${[0,25,50,75,100].map(value=>`<line x1="0" x2="${width}" y1="${y(value)}" y2="${y(value)}" class="chart-gridline"/>`).join("")}${line}
        </svg>
        ${points.map(point=>{
          const detail=`${point.label} · %${point.accuracy} · ${point.correct}/${point.total} doğru`;
          return `<button class="chart-point${point===last ? " selected" : ""}" type="button" aria-label="${esc(detail)}" title="${esc(detail)}"
            aria-pressed="${point===last}" style="left:${point.x/width*100}%;top:${point.y/height*100}%" data-action="profile-point" data-detail="${esc(detail)}"></button>`;
        }).join("")}
      </div>
    </div>
    <div class="profile-x-axis" aria-hidden="true"><span>${esc(dayLabel(bins[0].start))}</span>${bins.length>2 ? `<span>${esc(dayLabel(bins[Math.floor(bins.length/2)].start))}</span>` : ""}
    ${bins.length>1 ? `<span>${esc(dayLabel(bins.at(-1).end))}</span>` : ""}</div>
    <figcaption><output id="profile-point-detail" aria-live="polite">${esc(`${last.label} · %${last.accuracy} · ${last.correct}/${last.total} doğru`)}</output></figcaption>
  </figure>` : `<div class="profile-chart-empty">${box("chart")}<p>Tamamladığın testler burada tarih sırasıyla görünecek.</p></div>`;
  return `<article class="card profile-chart">${section("Doğruluk trendi","Doğru cevap / toplam test sorusu.")}${inner}</article>`;
}

function outcomeChart(totals) {
  const ok=totals.total ? totals.correct/totals.total*100 : 0;
  const no=totals.total ? totals.wrong/totals.total*100 : 0;
  const ring=totals.total ? `conic-gradient(var(--chart-ok) 0 ${ok}%,var(--chart-no) ${ok}% ${ok+no}%,var(--chart-blank) ${ok+no}% 100%)` : "var(--line)";
  return `<article class="card profile-chart">${section("Cevap dağılımı","Seçili dönemdeki test soruları.")}
    <div class="profile-outcomes">
      <div class="profile-donut" style="--ring:${ring}" role="img" aria-label="${totals.correct} doğru, ${totals.wrong} yanlış, ${totals.blank} boş">
        <div><b>${num.format(totals.total)}</b><span>toplam soru</span></div>
      </div>
      <ul class="profile-legend">${[["Doğru","ok",totals.correct],["Yanlış","no",totals.wrong],["Boş","blank",totals.blank]].map(([name,tone,value])=>
        `<li><span class="legend-chip ${tone}"></span><span>${name}</span><b>${num.format(value)}</b></li>`).join("")}</ul>
    </div>
  </article>`;
}

function activityChart(bins,activeDays) {
  const max=Math.max(1,...bins.map(bin=>bin.count));
  return `<article class="card profile-chart">${section("Çalışma sıklığı",`Seçili dönemde ${activeDays} aktif gün.`)}
    ${activeDays ? `<figure class="profile-activity" aria-label="Dönemlere göre tamamlanan çalışmalar">
      <div class="activity-bars" style="--bins:${bins.length}">${bins.map(bin=>{
        const description=`${bin.label} · ${bin.count} çalışma`;
        return `<button class="activity-bin" type="button" title="${esc(description)}" aria-label="${esc(description)}" data-action="profile-activity" data-detail="${esc(description)}"><span style="--ratio:${bin.count/max*100}%"></span></button>`;
      }).join("")}</div>
      <div class="profile-x-axis" aria-hidden="true"><span>${esc(dayLabel(bins[0].start))}</span>${bins.length>1 ? `<span>${esc(dayLabel(bins.at(-1).end))}</span>` : ""}</div>
      <figcaption><output id="profile-activity-detail" aria-live="polite">Bir sütun seçerek tarih ve çalışma sayısını görebilirsin.</output></figcaption>
    </figure>` : `<div class="profile-chart-empty">${box("history","blue")}<p>Tamamladığın testler ve öz değerlendirmeler etkinliğini gösterecek.</p></div>`}
  </article>`;
}

function skillChart(skillRows,selfRows) {
  const bar = (row,suffix) => `<div class="profile-skill">
    <div class="between"><b>${esc(row.label)}</b><span>${num.format(row.correct)}/${num.format(row.total)} ${suffix}</span></div>
    ${meter(percent(row.correct,row.total),`${row.label} · ${row.correct}/${row.total} ${suffix}`,row.tone)}
  </div>`;
  return `<article class="card profile-chart">${section("Beceri görünümü","Test sonuçları ve öz değerlendirmeler.")}
    ${skillRows.length || selfRows.length ? `<div class="profile-skill-list">
      ${skillRows.map(row=>bar(row,"doğru")).join("")}
      ${selfRows.length ? `<h3>Öz değerlendirmede uygulanan ölçütler</h3>${selfRows.map(row=>bar(row,"ölçüt")).join("")}` : ""}
    </div>` : `<div class="profile-chart-empty">${box("layers","green")}<p>Bir test veya öz değerlendirme tamamladığında burada görünecek.</p></div>`}
  </article>`;
}

function gapsPage(scope) {
  const gaps=profileGaps(scope);
  if (!gaps.length) return `<section class="section">${section("Tekrar planım","Tamamlanan çalışmalardan tespit edilen güncel konular.")}
    ${empty("check","Bu alanda açık tekrar konusu yok","Bir çalışma tamamladığında eksik konular, ders bağlantıları ve tekrar seçenekleri burada birleşir.",link("Pratikleri aç","#/pratik","primary","play"))}</section>`;
  const groups = [...gaps.reduce((totals,gap)=>{
    const label=scopeLabels[gap.sector || gap.track];
    totals.set(label,(totals.get(label)||0)+1);
    return totals;
  },new Map())].sort((a,b)=>b[1]-a[1]);
  const max=Math.max(...groups.map(([,total])=>total));
  return `<section class="section">${section("Tekrar planım",`${gaps.length} açık konu · Son tamamlanan çalışmalara göre`)}
    <article class="card profile-chart profile-gap-chart">
      <h3>Çalışma alanlarına göre eksikler</h3>
      <div class="profile-skill-list">${groups.map(([label,count])=>`<div class="profile-skill"><div class="between"><b>${esc(label)}</b><span>${count} konu</span></div>
        <div class="meter"><span style="width:${count/max*100}%"></span></div></div>`).join("")}</div>
    </article>
    <div class="stack">${gaps.map(gap=>{
      const attrs=`data-id="${esc(gap.key)}" data-track="${esc(gap.track || "")}"`;
      const canRetest=["sector","reading","listening"].includes(gap.skill);
      return `<article class="card profile-gap-row">
        <div><div class="tag-row">${badge(levels[gap.level]?.name || "Seviye",levels[gap.level]?.tone)}
        ${badge(`${gap.weight} ${gap.notes.length ? "ölçüt" : "yanlış veya boş"}`,"orange")}</div>
        <h3>${esc(gap.title)}</h3><p>${esc(gap.subtitle)}</p>
        ${gap.notes.length ? `<ul>${gap.notes.map(note=>`<li>${esc(note)}</li>`).join("")}</ul>` : ""}</div>
        <div class="actions">${button("Ders notu","library-open","secondary","book",attrs)}
          ${canRetest ? button("Tekrar testi","profile-retest","primary","clipboard",
            `data-id="${esc(gap.lessonId || "")}" data-topic="${esc(gap.topic)}" data-level="${esc(gap.level)}" data-track="${esc(gap.track || "")}"`) : ""}</div>
      </article>`;
    }).join("")}</div>
  </section>`;
}

function library(voices) {
  const entries=savedEntries();
  const drafts=Object.entries(state.drafts).filter(([id,draft])=>taskById[id] && draft.text?.trim());
  const records=voices.records || [];
  const types={all:"Tüm kayıtlar",...libraryTypes,draft:"Taslak",voice:"Ses kaydı"};
  return `<section class="section profile-library">${section("Kaydedilenler","Derslere, sorulara, taslaklara ve konuşma kayıtlarına geri dön.")}
    <div class="card library-filters"><label class="field">İçerik türü<select id="library-kind">${Object.entries(types).map(([key,title])=>
      `<option value="${key}">${title}</option>`).join("")}</select></label>
      <label class="field">Ara<input id="library-search" type="search" placeholder="Ders, soru veya görev ara"></label>
    </div>
    <div class="card stack" id="profile-voice-player" hidden></div>
    ${["idle","loading"].includes(voices.status) ? `<p class="meta section" role="status">Ses kayıtları yükleniyor…</p>` : voices.status==="error" ? `<p class="callout section">Bu tarayıcıdaki ses kayıtlarına ulaşılamadı.</p>` : ""}
    ${entries.length || drafts.length || records.length ? `<div class="card library-content" id="library-content">
      ${entries.map(item=>libraryRow(item,`${libraryTypes[item.kind]} · ${item.meta} · ${profileDate(item.date)}`,libraryOpen(item.key)+saveControl(item.key,{remove:true,small:true}))).join("")}
      ${drafts.map(([id,draft])=>{
        const task=taskById[id];
        const note=task.skill==="writing" ? `${wordCount(draft.text)} kelime` : "Konuşma notu";
        return libraryRow({kind:"draft",icon:"pen",title:task.title},`Taslak · ${note}`,libraryOpen("task/"+id));
      }).join("")}
      ${records.map(record=>libraryRow({kind:"voice",icon:"mic",title:taskById[record.taskId]?.title || "Konuşma çalışması"},
        `Ses kaydı · ${profileDate(record.date)}`,button("Dinle","voice-play","soft","play",`data-id="${esc(record.id)}"`)
        +button("Kaldır","voice-delete","secondary","close",`data-id="${esc(record.id)}"`))).join("")}
    </div><p class="card library-filter-empty" id="library-filter-empty" hidden>Bu aramayla eşleşen bir kayıt yok.</p>` :
      empty("bookmark","Henüz kaydedilen içerik yok","Bir derste, soruda veya test sonucunda Kaydet’e bas. Yazdığın taslakları burada açabilir, konuşma kaydını görev ekranından profiline ekleyebilirsin.",link("Dersleri aç","#/dersler","primary","book"))}
  </section>`;
}

function historyPage({scope,range}) {
  const {attempts} = profileStats(scope,range);
  return `<section class="section">${section("Çalışma geçmişi",`${num.format(attempts.length)} tamamlanan çalışma.`)}
    ${state.active ? `<div class="card profile-resume"><div><h3>${esc(state.active.title)}</h3><p>Devam eden oturum</p></div>
      ${link("Devam et","#/oturum","primary","play")}</div>` : ""}
    ${attempts.length ? `<div class="card table-scroll"><table class="log-table profile-history"><thead><tr>
      <th scope="col">Çalışma</th><th scope="col">Alan</th><th scope="col">Tarih</th><th scope="col">Sonuç</th></tr></thead><tbody>
      ${[...attempts].reverse().map(attempt=>`<tr><th scope="row"><a class="text-link" href="#/sonuc/${esc(attempt.id)}" data-action="library-open" data-id="attempt/${esc(attempt.id)}">${esc(attempt.title)}</a></th>
      <td>${esc(attemptLabel(attempt))}</td><td>${esc(profileDate(attempt.date))}</td>
      <td>${attempt.total ? `${attempt.correct}/${attempt.total} doğru` : `${attempt.checks || 0}/${(attempt.checks || 0)+(attempt.improve?.length || 0)} ölçüt`}</td></tr>`).join("")}
      </tbody></table></div>` : empty("history","Bu tarihlerde tamamlanan çalışma yok","Başka bir tarih aralığı seçebilir veya yarım kalan oturumuna dönebilirsin.")}
  </section>`;
}

export function voicePlayer(record,url,filename) {
  return `<div class="between"><div><h3>${esc(taskById[record.taskId]?.title || "Konuşma kaydı")}</h3><p>${esc(profileDate(record.date))}</p></div>
    ${button("Kapat","voice-close","secondary","close")}</div>
    <audio class="audio" controls preload="metadata" src="${esc(url)}" aria-label="Konuşma kaydı"></audio>
    <div class="actions"><a class="btn secondary" href="${esc(url)}" download="${esc(filename)}">${icon("download")}Kaydı indir</a></div>`;
}
