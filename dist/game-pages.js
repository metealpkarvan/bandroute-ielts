import {levels} from "./curriculum.js?v=9";
import {sectorPath} from "./sector-pages.js?v=9";
import {percent,state} from "./model.js?v=9";
import {profileDate} from "./profile-data.js?v=9";
import {gameQuestionById,games} from "./game-content.js?v=9";
import {gameCard,gameHubUrl,gameLevel,gameNames,gameStats} from "./game-model.js?v=9";
import {arcadeGames} from "./arcade-content.js?v=9";
import {badge,box,button,esc,heading,icon,link,meter,section} from "./ui.js?v=9";

const scoreFormat = new Intl.NumberFormat("tr-TR");
const number = value => scoreFormat.format(value);
const rewardsUrl = "#/profil/oyunlar";
export const roundUrl = round => `#/oyun/tur/${round.id}`;
export const gameResultUrl = run => `#/oyun/sonuc/${run.id}`;

function gameRank(data) {
  return `<div class="game-rank"><div class="game-rank-icon">${icon("award")}</div>
    <div><div class="game-eyebrow">Oyun rütben</div><h2>${data.rank}</h2><strong>${number(data.xp)} XP</strong></div>
    <div class="game-rank-progress">${meter(data.progress,"Sonraki oyun rütbesine ilerleme")}
      <p>${data.next ? `${data.next} için ${number(data.remaining)} XP` : "En yüksek rütbeye ulaştın."}</p></div>
  </div>`;
}

export function gameHub(requestedLevel) {
  const level=gameLevel(requestedLevel);
  const data=gameStats();
  const active=state.game.active;
  return `<section class="game-hero">
    <div><h1>Soru pratikleri</h1>
      <p>IELTS becerilerini beş hamlelik oyunlarda çalıştır. Doğru cevap serileriyle daha çok XP kazan.</p>
      <div class="actions">${active ? link("Kaldığın tura dön",roundUrl(active),"game-hero-btn","play") : ""}
      ${link("Oyun Alanı","#/oyun","game-hero-btn "+(active ? "game-hero-outline" : ""),"gamepad")}</div>
    </div>${gameRank(data)}
  </section>
  <section class="section">
    ${section("Bir oyun seç","Beş soruluk turlarda cevaplarının açıklamasını hemen görürsün.")}
    <nav class="game-levels" aria-label="Oyun zorluğu">
      ${Object.entries(levels).map(([key,value])=>`<a href="${gameHubUrl(key)}" ${key===level ? 'aria-current="page"' : ""}>${value.name}</a>`).join("")}
    </nav>
    <div class="game-grid">${Object.entries(games).map(([key,item])=>{
      const best=state.game.runs.filter(run=>run.key===key && run.level===level);
      const top=best.length ? Math.max(...best.map(run=>run.score)) : null;
      return `<article class="card game-tile" data-tone="${item.tone}">
        <div class="game-tile-head">${box(item.icon,item.tone)}${top===null ? "" : badge(`Rekor ${top}/5`,item.tone,"award")}</div>
        <div><div class="game-eyebrow">${item.skill}</div><h3>${item.title}</h3><p>${item.description}</p></div>
        ${button("Oyna","game-start","secondary","play",`data-game="${key}" data-level="${level}" aria-label="${item.title} oyna"`)}
      </article>`;
    }).join("")}</div>
  </section>`;
}

function sentenceBoard(round,question,order) {
  return `<p>Bir parçayı eklemek için seç. Yerleştirdiğin parçayı geri almak için tekrar seç.</p>
  <div class="game-sentence" aria-label="Kurulan cümle">
    ${round.pieces.length ? round.pieces.map(index=>`<button type="button" class="game-piece placed" data-action="game-piece" data-index="${index}" data-remove="yes" lang="en" aria-label="Kaldır: ${esc(question.pieces[index])}">${esc(question.pieces[index])}</button>`).join("") : '<span>Parçaları buraya yerleştir</span>'}
  </div>
  <div class="game-pieces" aria-label="Cümle parçaları">
    ${order.map(index=>`<button type="button" class="game-piece" data-action="game-piece" data-index="${index}" lang="en" ${round.pieces.includes(index) ? "disabled" : ""}>${esc(question.pieces[index])}</button>`).join("")}
  </div>
  ${button("Cümleyi kontrol et","game-answer","primary","check",round.pieces.length===order.length ? "" : "disabled")}`;
}

const letters = ["A","B","C"];
function choiceBoard(question,order,step) {
  return `<div class="game-answers" aria-label="Cevap seçenekleri">
    ${order.map((index,position)=>{
      const choice=question.options[index];
      const selected=step?.submitted===choice;
      const status=step && choice===question.answer ? " correct" : selected ? " wrong" : "";
      return `<button type="button" class="game-option${status}" data-action="game-answer" data-index="${index}" ${step ? "disabled" : ""}>
        <span class="game-key" aria-hidden="true">${letters[position]}</span><span lang="en">${esc(choice)}</span>
        ${status ? `<span class="game-answer-symbol" aria-label="${status===" correct" ? "Doğru cevap" : "Yanlış cevap"}">${icon(status===" correct" ? "check" : "close")}</span>` : ""}
      </button>`;
    }).join("")}
  </div>`;
}

function gameFeedback(step,question,last) {
  return `<div class="game-feedback ${step.correct ? "is-correct" : "is-wrong"}" id="game-feedback" tabindex="-1">
    <div class="between"><strong>${step.correct ? "Doğru cevap" : "Yanlış cevap"}</strong>${badge(step.correct ? `+${step.xp} XP` : "0 XP",step.correct ? "green" : "pink")}</div>
    ${step.correct ? "" : `<p>Doğru cevap <b lang="en">${esc(question.answer)}</b></p>`}<p>${esc(question.why)}</p>
    <div class="actions">${button(last ? "Sonucu gör" : "Sonraki soru","game-next","primary",last ? "chart" : "")}</div>
  </div>`;
}

export function gamePlay(round) {
  const active=gameCard(round);
  if (!active) return "";
  const {question,card,step}=active;
  const game=games[round.key];
  const points=round.steps.reduce((sum,item)=>sum+item.xp,0);
  return heading(game.title,`${levels[round.level].name} · ${game.skill}`,link("Oyun alanına dön",gameHubUrl(round.level),"secondary","gamepad"),
    round.dailyDay===null ? "" : badge("Günlük görev","orange","flag"))
    + `<div class="game-arena" data-tone="${game.tone}">
      <div class="game-hud"><div><span>Soru ${round.index+1} / ${round.cards.length}</span>${meter(percent(round.steps.length,round.cards.length),"Tamamlanan oyun soruları",game.tone)}</div>
        <div class="game-hud-stat">${icon("bolt")} <b>${points} XP</b></div><div class="game-hud-stat">${icon("sparkle")} <b>${round.streak}</b> seri</div></div>
      <article class="card game-question">
        ${question.scene ? badge(question.scene,game.tone,"hanger") : ""}
        ${question.passage ? `<blockquote lang="en">${esc(question.passage)}</blockquote>` : ""}
        <h2 id="game-question-heading" tabindex="-1" ${question.prompt ? 'lang="en"' : ""}>${question.prompt || "Cümleyi doğru sıraya diz"}</h2>
        ${question.pieces ? step ? `<p>Kurulan cümle <b lang="en">${esc(step.submitted)}</b></p>` : sentenceBoard(round,question,card.order) : choiceBoard(question,card.order,step)}
        ${step ? gameFeedback(step,question,round.index===round.cards.length-1) : ""}
      </article>
    </div>`;
}

function studyLink(key,level) {
  const game=games[key];
  return game.topic ? link("İlgili ders notu",`#/ders/${game.topic}/${level}`,"secondary","book") :
    link("Giyim satış derslerine git",sectorPath("satis",level),"secondary","hanger");
}

export function gameFinish(run) {
  const game=games[run.key],misses=run.steps.filter(step=>!step.correct);
  return `<section class="game-finish" data-tone="${game.tone}">
    ${box(run.record ? "award" : "flag",game.tone)}
    <div class="tag-row">${run.record ? badge("Yeni rekor","purple","award") : ""}${run.bonus ? badge("Günlük görev tamamlandı","orange","flag") : ""}</div>
    <h1>Tur tamamlandı</h1><p>${game.title} · ${levels[run.level].name}</p>
    <dl class="game-finish-stats"><div><dt>Doğru</dt><dd>${run.score}/${run.steps.length}</dd></div><div><dt>Kazanılan XP</dt><dd>+${run.xp}</dd></div><div><dt>En iyi seri</dt><dd>${run.longest}</dd></div></dl>
    ${run.bonus ? `<p>Toplama +${run.bonus} XP günlük görev ödülü dâhil.</p>` : ""}
    <div class="actions">${button("Yeniden oyna","game-start","primary","play",`data-game="${run.key}" data-level="${run.level}"`)}
      ${link("Diğer oyunlar",gameHubUrl(run.level),"secondary","gamepad")}${link("Oyun istatistiklerim",rewardsUrl,"secondary","chart")}</div>
  </section>
  <section class="section">${section(misses.length ? "Tekrar edilecek hamleler" : "Doğru hamlelerin",misses.length ? "Yanlış cevaplarının mantığını gözden geçir." : "Bu turdaki tüm hamleleri tamamladın.",studyLink(run.key,run.level))}
    <div class="card review-list">${(misses.length ? misses : run.steps).map(step=>{
      const q=gameQuestionById[step.questionId];
      if (!q) return "";
      return `<details class="review"><summary><span lang="en">${q.prompt || esc(q.answer)}</span>${badge(step.correct ? "Doğru" : "Yanlış",step.correct ? "green" : "pink")}</summary>
        ${q.passage ? `<blockquote lang="en">${esc(q.passage)}</blockquote>` : ""}
        <p>Cevabın <b lang="en">${esc(step.submitted)}</b></p>${step.correct ? "" : `<p>Doğru cevap <b lang="en">${esc(q.answer)}</b></p>`}<p>${esc(q.why)}</p></details>`;
    }).join("")}</div>
  </section>`;
}

const achievements = [
  ["play","İlk tur","1 oyun turu bitir.",data=>data.total>=1],
  ["sparkle","Kusursuz seri","Bir turda 5 doğruyu art arda yap.",data=>data.longest>=5],
  ["flag","Görev takipçisi","3 günlük görevi tamamla.",data=>data.dailies>=3],
  ["gamepad","Dört oyun ustası","Dört soru pratiğinin her birini en az bir kez bitir.",data=>data.best.filter(item=>Object.hasOwn(games,item.key)).every(item=>item.played>0)],
  ["target","Salon şampiyonu","Üç yeni oyunun her birinde en az bir turu başarıyla tamamla.",data=>Object.keys(arcadeGames).every(key=>state.game.runs.some(run=>run.key===key && run.cleared))]
];

function xpChart(data) {
  const max=Math.max(1,...data.week.map(day=>day.xp));
  return `<section class="card game-chart">
    ${section("Son 7 gün","Oyun, test ve öz değerlendirme oturumlarından kazanılan XP.")}
    <div class="game-bars" aria-label="Günlük XP grafiği">
      ${data.week.map(day=>`<div class="game-bar" aria-label="${day.label} · ${number(day.xp)} XP">
        <span>${number(day.xp)}</span><div class="game-bar-track"><i style="--bar:${percent(day.xp,max)}%"></i></div><small>${day.label}</small></div>`).join("")}
    </div>
  </section>`;
}

export function gameProfile() {
  const data=gameStats();
  return `<section class="game-profile-head">
    ${gameRank(data)}
    <div class="card game-profile-summary">
      <h2>Oyun gelişimin</h2>
      <dl class="game-summary-numbers"><div><dt>Tamamlanan tur</dt><dd>${number(data.total)}</dd></div><div><dt>Çalışma serisi</dt><dd>${number(data.streak)} gün</dd></div><div><dt>En iyi cevap serisi</dt><dd>${data.longest}</dd></div></dl>
      <p>${number(data.gamesXp)} oyun XP’si · ${number(data.studyXp)} ders ve çalışma XP’si</p>
      <div class="actions">${link("Oyun Alanı’na git","#/oyun","primary","gamepad")}</div>
    </div>
  </section>
  <div class="section">${xpChart(data)}</div>
  <section class="section">${section("Oyun rekorları","En iyi tur ve tüm turların ortalama doğruluğu.")}
    <div class="game-grid compact">${data.best.filter(item=>item.played || Object.hasOwn(arcadeGames,item.key)).map(({key,played,highest,last,accuracy})=>{
      const item=gameNames[key], arcade=Object.hasOwn(arcadeGames,key);
      const tone=arcade ? ({mint:"green",peach:"orange",violet:"purple"})[item.tone] : item.tone;
      return `<article class="card stack" data-tone="${tone}">${box(item.icon,tone)}<h3>${item.title}</h3>
        ${played ? `<p><b>${arcade ? number(highest)+" puan" : highest+"/5"}</b> rekor · ${played} tur</p>${meter(accuracy,`${item.title} doğruluğu`,tone)}<p>Ortalama doğruluk %${accuracy}</p>${link("Son turu incele",gameResultUrl(last),"plain")}` : "<p>İlk turunu tamamladığında burada görünür.</p>"}`
        + "</article>";
    }).join("")}</div>
  </section>
  <section class="section">${section("Rozetler")}
    <div class="game-grid compact">${achievements.map(([mark,title,description,reached])=>`<article class="card stack game-achievement">
      ${box(mark,reached(data) ? "purple" : "blue")}<h3>${title}</h3><p>${description}</p>${badge(reached(data) ? "Kazanıldı" : "Kilitli",reached(data) ? "green" : "",reached(data) ? "check" : "")}</article>`).join("")}</div>
  </section>
  ${data.recent.length ? `<section class="section">${section("Son oyun turları")}
    <div class="card game-recent">${data.recent.map(run=>`<div class="between"><div><b>${gameNames[run.key].title}</b><p>${profileDate(run.date)} · ${levels[run.level].name} · ${run.arcade ? number(run.score)+" puan" : run.score+"/"+run.steps.length} · +${run.xp} XP</p></div>
      ${link("Turu incele",gameResultUrl(run),"secondary","chart")}</div>`).join("")}</div></section>` : ""}
  <p class="profile-storage-note">${icon("info")}Her tamamlanan ders 8 XP kazandırır. Test ve öz değerlendirme oturumları da toplam XP’ye eklenir.</p>`;
}
