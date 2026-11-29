import {state} from "./model.js?v=9";
import {dailyGame} from "./game-model.js?v=9";
import {arcadeClock,arcadePlayUrl,arcadeRound,arcadeTimed,advanceArcade,createArcade,finishArcade,flipCard,passGate,pickStock,selectLane,sendOrder} from "./arcade-model.js?v=9";

export function arcadeController({current,render,persist,navigate,confirm,notify}) {
  const get=id=>document.getElementById(id);
  let frame=0;
  let lastStamp=0;
  let audio;

  function enableSound() {
    if (!state.game.sound) return;
    try {
      const Context=window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      audio ??= new Context();
      void audio.resume().catch(()=>{});
    } catch {}
  }

  function chime(correct) {
    if (!state.game.sound || audio?.state!=="running") return;
    const source=audio.createOscillator(), gain=audio.createGain();
    const now=audio.currentTime;
    source.type="sine";
    source.frequency.setValueAtTime(correct ? 440 : 205,now);
    source.frequency.setValueAtTime(correct ? 660 : 146,now+.075);
    gain.gain.setValueAtTime(.075,now);
    gain.gain.exponentialRampToValueAtTime(.001,now+.17);
    source.connect(gain).connect(audio.destination);
    source.start(now);
    source.stop(now+.18);
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame=0;
    lastStamp=0;
  }

  function liveClock(round) {
    const progress=get("arcade-clock");
    if (progress) {
      progress.value=round.remaining;
      progress.parentElement.classList.toggle("danger",round.remaining<=Math.min(3000,arcadeClock(round)*.25));
      const label=get("arcade-seconds");
      const text=`${Math.ceil(round.remaining/1000)} sn`;
      if (label.textContent!==text) label.textContent=text;
    }
    if (round.key==="kosu") get("arcade-race")?.style.setProperty("--race-progress",1-round.remaining/arcadeClock(round));
  }

  function update({focus="",end=false}={}) {
    const round=current();
    const run=end ? finishArcade(round) : null;
    persist();
    if (run) navigate(`#/oyun/sonuc/${run.id}`);
    else {
      render();
      if (focus) get(focus)?.focus({preventScroll:true});
    }
  }

  function moveNext() {
    const round=current();
    if (advanceArcade(round)) update({end:round.phase==="clear"});
  }

  function score(change) {
    const round=current();
    if (!change(round)) return;
    chime(round.steps.at(-1).correct);
    update({focus:"arcade-feedback"});
  }

  function tick(stamp) {
    frame=0;
    const round=current();
    if (!round || document.hidden) return;
    const delta=Math.max(0,stamp-lastStamp);
    lastStamp=stamp;
    if (round.phase==="play" && arcadeTimed(round)) {
      round.remaining=Math.max(0,round.remaining-delta);
      liveClock(round);
      if (!round.remaining) {
        score(round.key==="kosu" ? passGate : item=>sendOrder(item,true));
        return;
      }
    } else if (round.phase==="preview" || round.phase==="feedback") {
      round.delay=Math.max(0,round.delay-delta);
      if (!round.delay) {
        moveNext();
        return;
      }
    } else return;
    frame=requestAnimationFrame(tick);
  }

  function refresh() {
    if (frame || document.hidden) return;
    const round=current();
    if (!round || !(round.phase==="preview" || round.phase==="feedback" || round.phase==="play" && arcadeTimed(round))) return;
    lastStamp=performance.now();
    frame=requestAnimationFrame(tick);
  }

  function leave() {
    stop();
    const round=current();
    if (!round || round.phase==="ready" || round.phase==="paused") return;
    if (round.phase==="play" && arcadeTimed(round)) round.phase="paused";
    persist();
  }

  function lane(index) {
    const round=current();
    if (!selectLane(round,index)) return;
    const race=get("arcade-race");
    race?.style.setProperty("--ship-lane",index);
    race?.querySelectorAll("[data-lane]").forEach(gate=>gate.setAttribute("aria-pressed",gate.dataset.lane===String(index)));
    persist();
  }

  function keyDown(event) {
    const round=current();
    if (round?.key!=="kosu" || round.phase!=="play" || event.altKey || event.ctrlKey ||
      event.metaKey || document.querySelector("dialog[open]") || event.target.matches("input, textarea, select")) return;
    const move={"ArrowLeft":-1,"ArrowRight":1}[event.key];
    if (move) {
      event.preventDefault();
      lane(Math.min(2,Math.max(0,round.lane+move)));
    }
  }

  const actions = {
    "arcade-new":({game,level,daily})=>{
      const active=arcadeRound();
      const challenge=dailyGame();
      const day=daily==="yes" ? challenge.day : null;
      if (active?.key===game && active.level===level && active.dailyDay===day) {
        navigate(arcadePlayUrl(active.id));
        return;
      }
      const start=()=>{
        const round=createArcade(game,level,{daily:daily==="yes"});
        if (!round) {
          render();
          notify("Günlük görevi tamamladın veya gün değişti.");
          return;
        }
        stop();
        persist();
        navigate(arcadePlayUrl(round.id));
      };
      if (active) confirm("Devam eden oyun var","Yeni tura geçersen yarım kalan turun kapanır.","Yeni oyun başlat",start);
      else start();
    },
    "arcade-begin":({relaxed})=>{
      const round=current();
      if (!round || (round.phase!=="ready" && round.phase!=="paused")) return;
      if (round.phase==="ready") round.relaxed=relaxed==="yes";
      round.phase="play";
      enableSound();
      update();
      (get("arcade-race")?.querySelector('[aria-pressed="true"]') || document.querySelector(".arc-memory-card, .arc-stock"))?.focus({preventScroll:true});
    },
    "arcade-pause":()=>{leave();render();get("arcade-ready-heading")?.focus({preventScroll:true});},
    "arcade-sound":()=>{
      if (!current()) return;
      state.game.sound=!state.game.sound;
      enableSound();
      update();
      document.querySelector('[data-action="arcade-sound"]')?.focus({preventScroll:true});
    },
    "arcade-lane":({lane:index})=>lane(Number(index)),
    "arcade-gate":()=>score(passGate),
    "arcade-next":moveNext,
    "arcade-flip":({index})=>{
      const round=current();
      if (!flipCard(round,Number(index))) return;
      if (round.revealed.length!==1) chime(round.steps.at(-1).correct);
      update({end:round.phase==="clear"});
      document.querySelector(`[data-action="arcade-flip"][data-index="${Number(index)}"]`)?.focus({preventScroll:true});
    },
    "arcade-stock":({group,item})=>{
      if (!pickStock(current(),group,item)) return;
      update();
      const picked=[...document.querySelectorAll('[data-action="arcade-stock"]')].find(node=>node.dataset.group===group && node.dataset.item===item);
      picked?.focus({preventScroll:true});
    },
    "arcade-checkout":()=>score(sendOrder)
  };

  return {actions,refresh,leave,keyDown};
}
