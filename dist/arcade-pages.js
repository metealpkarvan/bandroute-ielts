import {levels} from "./curriculum.js?v=9";
import {state} from "./model.js?v=9";
import {dailyGame,gameLevel,gameStats} from "./game-model.js?v=9";
import {arcadeGames,arcadeLevels,shopColors,shopGroups,shopProducts} from "./arcade-content.js?v=9";
import {arcadeClock,arcadeHitCount,arcadeLength,arcadePlayUrl,arcadeRound,arcadeTimed,filledBasket} from "./arcade-model.js?v=9";
import {badge,button,esc,icon,link,section} from "./ui.js?v=9";

const format = new Intl.NumberFormat("tr-TR");
const number = value => format.format(value);
const profileUrl = "#/profil/oyunlar";
const hubUrl = level => `#/oyun/${level}`;
const seconds = time => Math.max(0,Math.ceil(time/1000));
const modes = {kosu:"Şerit yarışı",hafiza:"Hafıza ve eşleştirme","magaza-telasi":"Mağaza simülasyonu"};
const unitCount = (key,level) => arcadeLevels[level][{kosu:"gates",hafiza:"pairs","magaza-telasi":"orders"}[key]];
const start = (label,key,level,style="arc-btn",daily=false,attributes="") =>
  button(label,"arcade-new",style,"play",`data-game="${key}" data-level="${level}"${daily ? ' data-daily="yes"' : ""} ${attributes}`);

const rocket = () => '<span class="arc-rocket" aria-hidden="true"><i></i><b></b><em></em></span>';
const stockShape = key => `<span class="arc-garment ${key || "tee"}" aria-hidden="true"></span>`;

function cardArt(key) {
  if (key==="kosu") return `<div class="arc-card-art art-race" aria-hidden="true"><i></i><i></i><i></i>${rocket()}</div>`;
  if (key==="hafiza") return `<div class="arc-card-art art-memory" aria-hidden="true"><i>${icon("sparkle")}</i><i>${icon("layers")}</i><i>${icon("sparkle")}</i></div>`;
  return `<div class="arc-card-art art-shop" aria-hidden="true"><i></i>${stockShape("tee")}${stockShape("hoodie")}${stockShape("jacket")}</div>`;
}

export function arcadeHub(view) {
  const level=gameLevel(view);
  const active=arcadeRound();
  const {xp}=gameStats();
  const {key,completed}=dailyGame();
  return `<div class="arc-hub">
    <section class="arc-hero">
      <div class="arc-hero-copy">
        <h1>Oyun Alanı</h1>
        <p>Roketini sür, kartları keşfet veya mağazada sipariş yetiştir.</p>
        <div class="actions">
          ${active ? link("Kaldığın oyuna dön",arcadePlayUrl(active.id),"arc-btn","play") : start("Kelime Koşusu’na başla","kosu",level)}
          ${link(`${number(xp)} XP · Rekorlarım`,profileUrl,"arc-secondary","award")}
        </div>
      </div>
    </section>
    <div class="arc-library-head">
      <h2>Oyununu seç</h2>
      <nav class="arc-levels" aria-label="Oyun zorluğu">${Object.entries(levels).map(([id,data])=>
        `<a href="${hubUrl(id)}" ${id===level ? 'aria-current="page"' : ""}>${data.name}</a>`).join("")}</nav>
    </div>
    <div class="arc-cabinets">${Object.entries(arcadeGames).map(([id,game])=>{
      const high=state.game.runs.filter(run=>run.key===id && run.level===level).reduce((n,run)=>Math.max(n,run.score),0);
      return `<article class="arc-cabinet" data-arc-tone="${game.tone}">
        ${cardArt(id)}
        <div class="arc-cabinet-body">
        <div class="arc-card-info"><span>${modes[id]}</span>${high ? `<b>${number(high)} puan rekor</b>` : `<span>${unitCount(id,level)} ${game.unit}</span>`}</div>
          <h3>${game.title}</h3><p>${game.description}</p>
          ${start("Oyna",id,level,"arc-btn",false,`aria-label="${game.title} oyna"`)}
        </div>
      </article>`;
    }).join("")}</div>
    <section class="arc-daily">
      <span class="arc-daily-icon">${icon(completed ? "check" : "flag")}</span>
      <div><h2>Günlük görev</h2><p>${arcadeGames[key].title} ${completed ? "· Tamamlandı" : "· Kazanırsan +25 XP"}</p></div>
      ${completed ? badge("Ödül alındı","green","check") : start("Görevi oyna",key,level,"secondary",true)}
    </section>
  </div>`;
}

function shields(round) {
  return `<span class="arc-shields" aria-label="${round.shields} can kaldı">${[0,1,2].map(i=>`<span aria-hidden="true" class="${i<round.shields ? "on" : ""}">♥</span>`).join("")}</span>`;
}

function hud(round) {
  const game=arcadeGames[round.key];
  const memory=round.key==="hafiza";
  const completed=memory ? arcadeHitCount(round) : Math.min(round.index+1,arcadeLength(round));
  return `<div class="arc-hud">
    <span class="arc-hud-item"><small>${memory ? "Bulunan eş" : game.unit}</small><strong>${completed}/${arcadeLength(round)}</strong></span>
    <span class="arc-hud-item"><small>Puan</small><strong>${number(round.score)}</strong></span>
    <span class="arc-hud-item"><small>${memory ? "Hamle" : "Seri"}</small><strong>${memory ? round.moves : `×${round.combo}`}</strong></span>
    ${memory ? "" : shields(round)}
  </div>`;
}

function countdown(round) {
  return arcadeTimed(round) ? `<div class="arc-clock"><progress id="arcade-clock" aria-label="Kalan süre" max="${arcadeClock(round)}" value="${round.remaining}"></progress>
    <span id="arcade-seconds">${seconds(round.remaining)} sn</span></div>` : "";
}

function runner(round) {
  const gate=round.plan[round.index];
  const elapsed=arcadeTimed(round) ? Math.min(1,Math.max(0,1-round.remaining/arcadeClock(round))) : .55;
  const playing=round.phase==="play";
  const hit=round.phase==="feedback" ? round.steps.at(-1).correct ? "pass" : "crash" : "";
  return `<div class="arc-race" id="arcade-race" data-hit="${hit}" style="--race-progress:${elapsed};--ship-lane:${round.lane}">
    <div class="arc-race-top"><span>Bu kelimenin eşini yakala</span><strong lang="en">${esc(gate.prompt)}</strong></div>
    <div class="arc-runway" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="arc-lanes" aria-label="Roket şeritleri">
      ${gate.choices.map((word,lane)=>`<button class="arc-gate" type="button" data-action="arcade-lane" data-lane="${lane}" aria-pressed="${round.lane===lane}" ${playing ? "" : "disabled"}>
        <span class="arc-gate-portal" aria-hidden="true"></span><span lang="en">${esc(word)}</span>
      </button>`).join("")}
    </div>
    <div class="arc-ship">${rocket()}</div>
    ${hit ? `<span class="arc-race-impact" aria-hidden="true">${icon(hit==="pass" ? "sparkle" : "close")}</span>` : ""}
  </div>
  <div class="arc-run-controls">${countdown(round)}
    ${button("Geçitten geç","arcade-gate","arc-btn","bolt",playing ? "" : "disabled")}
  </div>`;
}

function memory(round) {
  return `<div class="arc-memory" aria-label="Hafıza kartları" style="--card-columns:${round.plan.length===10 ? 5 : 4}">
    ${round.plan.map((card,index)=>{
      const matched=round.matched.includes(index);
      const open=matched || round.revealed.includes(index);
      return `<button type="button" class="arc-memory-card${open ? " open" : ""}${matched ? " matched" : ""}" data-action="arcade-flip" data-index="${index}"
        aria-label="${open ? esc(card.word)+(matched ? ", eş bulundu" : ", açık kart") : "Kapalı kart "+(index+1)}"
        ${open || round.phase!=="play" ? 'aria-disabled="true"' : ""}>
        ${open ? `<span lang="en">${esc(card.word)}</span>${matched ? icon("check") : ""}` : icon("sparkle")}
      </button>`;
    }).join("")}</div>
    <p class="arc-memory-status" id="arcade-memory-status" tabindex="-1" role="status">${round.phase==="preview" ? "Bu iki kart eşleşmedi. Yerlerini aklında tut." : round.revealed.length ? "Şimdi bu kartın eşini çevir." : round.matched.length ? "Eş bulundu. Şimdi iki kart daha çevir." : "İki kart seçerek başla."}</p>`;
}

function storeBoard(round) {
  const order=round.plan[round.index];
  const playing=round.phase==="play";
  const basket=round.basket;
  return `<div class="arc-shop">
    <section class="arc-order"><div class="arc-order-head">${icon("clipboard")} Müşteri fişi</div><strong lang="en">${esc(order.prompt)}</strong>
      <div class="arc-order-queue" aria-label="${round.index+1}. müşteri">${round.plan.map((_,index)=>{
        const step=round.steps[index];
        const status=step ? step.correct ? "served" : "missed" : index===round.index ? "here" : "";
        return `<span class="${status}" aria-hidden="true">${icon(step ? step.correct ? "check" : "close" : "user")}</span>`;
      }).join("")}</div>
      ${countdown(round)}
    </section>
    <div class="arc-rack">
      ${shopGroups.map(({key,label,options})=>`<fieldset class="arc-stock-group"><legend>${label}</legend><div class="arc-stock-options">
        ${Object.entries(options).map(([id,item])=>`<button type="button" class="arc-stock" data-action="arcade-stock" data-group="${key}" data-item="${id}" ${playing ? "" : "disabled"} aria-pressed="${basket[key]===id}">
          ${key==="product" ? stockShape(id) : key==="color" ? `<i class="arc-swatch" style="--swatch:${item.swatch}" aria-hidden="true"></i>` : ""}
          <span>${esc(item.tr || id)}</span></button>`).join("")}</div></fieldset>`).join("")}
    </div>
    <div class="arc-checkout">
      <div class="arc-basket-preview" style="--garment:${shopColors[basket.color]?.swatch || "#f1c29d"}">${stockShape(basket.product)}
        <div><b>Kasadaki ürün</b><p id="arcade-basket">${[shopProducts[basket.product]?.tr,shopColors[basket.color]?.tr,basket.size].filter(Boolean).join(" · ") || "Ürün, renk ve beden seç"}</p></div>
      </div>
      ${button("Siparişi teslim et","arcade-checkout","arc-btn","check",playing && filledBasket(round) ? "" : "disabled")}
    </div>
  </div>`;
}

function feedback(round) {
  const step=round.steps.at(-1);
  return `<div class="arc-feedback ${step.correct ? "good" : "miss"}" id="arcade-feedback" tabindex="-1" role="status">
    <div><strong>${step.correct ? round.combo>=3 ? `Süper seri ×${round.combo}` : round.key==="kosu" ? "Geçit açıldı!" : "Sipariş teslim edildi!" : "Bir can gitti"}</strong>
      <p>${round.key==="kosu" ? `<span lang="en">${esc(step.prompt)} = ${esc(step.answer)}</span> · ${esc(step.detail)}` : `Doğru sipariş ${esc(step.answer)}`}</p></div>
    ${button("Devam et","arcade-next","secondary","play")}
  </div>`;
}

const instructions = {
  kosu:"Kelimenin eş anlamlısının olduğu şeride geç. Süre dolduğunda roket o geçitten uçar. Yanlış şerit bir can götürür.",
  hafiza:"İki kart aç ve aynı anlama gelen ifadeleri eşleştir. Az hamleyle bitirirsen ekstra puan kazanırsın.",
  "magaza-telasi":"Müşterinin istediği ürünü, rengi ve bedeni seçip kasaya gönder. Hızlı teslimat ekstra puan getirir."
};

function overlay(round) {
  const paused=round.phase==="paused";
  const game=arcadeGames[round.key];
  return `<div class="arc-overlay"><section class="arc-overlay-card">
    <span class="arc-overlay-icon">${icon(paused ? "clock" : game.icon)}</span>
    <h2 id="arcade-ready-heading" tabindex="-1">${paused ? "Mola" : game.title}</h2>
    <p>${paused ? "Kaldığın noktadan devam edebilirsin." : instructions[round.key]}</p>
    <div class="actions">${button(paused ? "Devam et" : "Başla","arcade-begin","arc-btn","play")}
      ${paused || round.key==="hafiza" ? "" : button("Sakin mod","arcade-begin","secondary","clock",'data-relaxed="yes"')}</div>
    ${paused || round.key==="hafiza" ? "" : "<small>Sakin modda süre sınırı yok.</small>"}
  </section></div>`;
}

export function arcadePlay(round) {
  const game=arcadeGames[round.key];
  const sound=Boolean(state.game.sound);
  const board=round.key==="kosu" ? runner(round) : round.key==="hafiza" ? memory(round) : storeBoard(round);
  return `<div class="arc-session" data-arc-tone="${game.tone}">
    <div class="arc-session-top">
      <div><h1>${game.title}</h1><p>${levels[round.level].name} · ${round.relaxed ? "Sakin mod" : game.controls}${round.dailyDay===null ? "" : " · Günlük görev"}</p></div>
      <div class="actions">${button(sound ? "Sesi kapat" : "Sesi aç","arcade-sound","secondary","audio",`aria-pressed="${sound}"`)}
        ${arcadeTimed(round) && round.phase==="play" ? button("Mola ver","arcade-pause","secondary","clock") : ""}
        ${link("Oyun Alanı",hubUrl(round.level),"secondary","gamepad")}
      </div>
    </div>
    ${hud(round)}
    <div class="arc-board">
      ${board}
      ${round.phase==="ready" || round.phase==="paused" ? overlay(round) : ""}
    </div>
    ${round.phase==="feedback" ? feedback(round) : ""}
  </div>`;
}

export function arcadeFinish(run) {
  const game=arcadeGames[run.key];
  const misses=run.steps.filter(step=>!step.correct);
  const memory=run.key==="hafiza";
  const shop=run.key==="magaza-telasi";
  const successLabel=memory ? "Bulunan eş" : shop ? "Doğru teslimat" : "Açılan geçit";
  const study=run.key==="magaza-telasi" ? `#/sektorler/satis/${run.level}` : `#/ders/vocabulary/${run.level}`;
  return `<div class="arc-session" data-arc-tone="${game.tone}">
    <section class="arc-finish">
      <div class="arc-finish-intro"><span class="arc-overlay-icon">${icon(run.cleared ? "award" : "flag")}</span>
        <div><h1>${run.cleared ? "Oyun tamamlandı!" : "Canların tükendi"}</h1><p>${game.title} · ${levels[run.level].name}${run.relaxed ? " · Sakin mod" : ""}</p></div></div>
      <div class="tag-row">${run.record ? badge("Yeni rekor","purple","award") : ""}${run.bonus ? badge("Günlük görev · +25 XP","orange","flag") : ""}</div>
      <dl class="arc-finish-stats">
        <div><dt>Toplam puan</dt><dd>${number(run.score)}</dd></div><div><dt>${successLabel}</dt><dd>${run.correct}/${run.total}</dd></div>
        <div><dt>${memory ? "Hamle" : "En iyi seri"}</dt><dd>${memory ? run.moves : "×"+run.longest}</dd></div><div><dt>Kazanılan XP</dt><dd>+${run.xp}</dd></div>
      </dl>
      <div class="actions">${start("Yeniden oyna",run.key,run.level)}${link("Diğer oyunlar",hubUrl(run.level),"secondary","gamepad")}${link("Rekorlarım",profileUrl,"secondary","chart")}</div>
    </section>
    <section class="section">${section(misses.length ? "Kaçan hamleler" : "Oyun özeti","",link("İlgili ders notu",study,"secondary","book"))}
      <div class="card review-list">${(misses.length ? misses : run.steps).map(step=>`<details class="review">
        <summary><span lang="en">${esc(step.prompt)}</span> ${badge(step.correct ? "Doğru" : "Kaçtı",step.correct ? "green" : "pink")}</summary>
        <p>Seçimin <b>${esc(step.submitted)}</b></p><p>${shop ? "Doğru sipariş" : "Doğru eş"} ${esc(step.answer)} · ${esc(step.detail)}</p>
      </details>`).join("")}</div>
    </section>
  </div>`;
}
