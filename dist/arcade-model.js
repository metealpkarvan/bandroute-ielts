import {state,uniqueId} from "./model.js?v=9";
import {dailyGame,dailyReward} from "./game-model.js?v=9";
import {arcadeGames,arcadeLevels,arcadeWords,shopColors,shopProducts,shopSizes} from "./arcade-content.js?v=9";

const shuffle = items => {
  const copy=[...items];
  for (let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
};
const sample = items => items[Math.floor(Math.random()*items.length)];
const shopKeys = [Object.keys(shopProducts),Object.keys(shopColors),Object.keys(shopSizes)];

function runnerPlan(level) {
  const bank=arcadeWords[level];
  return shuffle(bank).slice(0,arcadeLevels[level].gates).map(([prompt,answer,meaning])=>({
    prompt,answer,meaning,choices:shuffle([answer,...shuffle(bank.filter(item=>item[1]!==answer)).slice(0,2).map(item=>item[1])])
  }));
}

function memoryPlan(level) {
  const chosen=shuffle(arcadeWords[level]).slice(0,arcadeLevels[level].pairs);
  return shuffle(chosen.flatMap(([term,match,meaning],pair)=>[
    {word:term,partner:match,meaning,pair},{word:match,partner:term,meaning,pair}
  ]));
}

function shopOrder(level,previous) {
  const sizes=shopKeys[2];
  const product=sample(shopKeys[0].filter(item=>item!==previous?.product));
  const color=sample(shopKeys[1]);
  const size=sample(sizes);
  const productName=shopProducts[product].en;
  const colorName=shopColors[color].en;
  const sizeName=shopSizes[size].en;
  const item=`${colorName} ${productName}`;
  const article=color==="olive" ? "an" : "a";
  let prompt=`Could I have ${article} ${item} in ${sizeName}, please?`;
  if (level==="orta") {
    const other=shopColors[sample(shopKeys[1].filter(item=>item!==color))].en;
    prompt=`I tried the ${other} ${productName}. Could I get the same style in ${colorName}, size ${size}?`;
  }
  if (level==="ileri") {
    const index=sizes.indexOf(size);
    const up=index>0 && (index===sizes.length-1 || Math.random()<.5);
    const from=sizes[index+(up ? -1 : 1)];
    prompt=`The ${item} in ${from} was too ${up ? "small" : "large"}. Could I try one size ${up ? "up" : "down"}, please?`;
  }
  return {product,color,size,prompt,answer:`${shopProducts[product].tr} · ${shopColors[color].tr} · ${size}`};
}

function shopPlan(level) {
  const orders=[];
  for (let i=0;i<arcadeLevels[level].orders;i++) orders.push(shopOrder(level,orders.at(-1)));
  return orders;
}

export const arcadeRound = () => state.game.arcade ?? null;
export const arcadePlayUrl = id => `#/oyun/oyna/${id}`;
export const arcadeClock = round => round.key==="kosu" ? arcadeLevels[round.level].gateTime : arcadeLevels[round.level].orderTime;
export const arcadeLength = round => round.key==="hafiza" ? round.plan.length/2 : round.plan.length;
export const arcadeHitCount = round => round.steps.filter(step=>step.correct).length;
export const arcadeTimed = round => round.key!=="hafiza" && !round.relaxed;

export function createArcade(key,level,{daily=false,relaxed=false,now=Date.now()}={}) {
  if (!Object.hasOwn(arcadeGames,key) || !Object.hasOwn(arcadeLevels,level)) return null;
  const challenge=dailyGame(now);
  if (daily && (challenge.key!==key || challenge.completed)) return null;
  const plan=key==="kosu" ? runnerPlan(level) : key==="hafiza" ? memoryPlan(level) : shopPlan(level);
  const round={
    id:uniqueId(),key,level,plan,relaxed,dailyDay:daily ? challenge.day : null,
    index:0,score:0,combo:0,longest:0,steps:[],phase:"ready",
    lane:1,shields:arcadeLevels[level].shields,matched:[],revealed:[],moves:0,basket:{}
  };
  round.remaining=arcadeClock(round);
  state.game.arcade=round;
  return round;
}

function record(round,step,points) {
  round.steps.push(step);
  round.combo=step.correct ? round.combo+1 : 0;
  round.longest=Math.max(round.longest,round.combo);
  if (step.correct) round.score+=points+Math.max(0,round.combo-1)*20;
}

export function selectLane(round,lane) {
  if (round?.key!=="kosu" || round.phase!=="play" || ![0,1,2].includes(lane)) return false;
  round.lane=lane;
  return true;
}

export function passGate(round) {
  if (round?.key!=="kosu" || round.phase!=="play") return false;
  const {prompt,answer,meaning,choices}=round.plan[round.index];
  const submitted=choices[round.lane];
  const correct=submitted===answer;
  record(round,{prompt,answer,submitted,correct,detail:meaning},100);
  if (!correct) round.shields--;
  round.phase="feedback";
  round.delay=correct ? 720 : 2200;
  return true;
}

export function flipCard(round,index) {
  if (round?.key!=="hafiza" || round.phase!=="play" || !round.plan[index] ||
    round.matched.includes(index) || round.revealed.includes(index)) return false;
  round.revealed.push(index);
  if (round.revealed.length<2) return true;
  round.moves++;
  const pair=round.revealed.map(card=>round.plan[card]);
  const [first,second]=pair;
  const correct=first.pair===second.pair;
  record(round,{prompt:first.word,answer:first.partner,submitted:second.word,correct,detail:first.meaning},100);
  if (correct) {
    round.matched.push(...round.revealed);
    round.revealed=[];
    if (round.matched.length===round.plan.length) round.phase="clear";
  } else {
    round.phase="preview";
    round.delay=1150;
  }
  return true;
}

export function pickStock(round,group,id) {
  if (round?.key!=="magaza-telasi" || round.phase!=="play") return false;
  const keys={product:shopProducts,color:shopColors,size:shopSizes}[group];
  if (!keys || !Object.hasOwn(keys,id)) return false;
  round.basket[group]=id;
  return true;
}

export const filledBasket = round => Boolean(round.basket.product && round.basket.color && round.basket.size);

export function sendOrder(round,expired=false) {
  if (round?.key!=="magaza-telasi" || round.phase!=="play" || (!expired && !filledBasket(round))) return false;
  const order=round.plan[round.index];
  const {product,color,size}=round.basket;
  const correct=!expired && [product,color,size].every((choice,index)=>choice===order[["product","color","size"][index]]);
  const submitted=expired ? "Süre doldu" : `${shopProducts[product].tr} · ${shopColors[color].tr} · ${size}`;
  const speed=arcadeTimed(round) ? Math.floor(round.remaining/1000)*2 : 0;
  record(round,{prompt:order.prompt,answer:order.answer,submitted,correct,detail:`${shopProducts[order.product].en} · ${shopColors[order.color].en} · ${order.size}`},120+speed);
  if (!correct) round.shields--;
  round.phase="feedback";
  round.delay=correct ? 830 : 2400;
  return true;
}

export function advanceArcade(round) {
  if (round?.phase==="preview") {
    round.revealed=[];
    round.phase="play";
    return true;
  }
  if (round?.phase!=="feedback") return false;
  if (!round.shields || round.index===round.plan.length-1) {
    round.phase="clear";
  } else {
    round.index++;
    round.remaining=arcadeClock(round);
    round.basket={};
    round.phase="play";
  }
  return true;
}

export function finishArcade(round,now=Date.now()) {
  if (round?.phase!=="clear" || arcadeRound()?.id!==round.id) return null;
  const challenge=dailyGame(now);
  const correct=arcadeHitCount(round);
  const cleared=round.key==="hafiza" || round.steps.length===round.plan.length && round.shields>0;
  const bonus=cleared && challenge.day===round.dailyDay && !challenge.completed ? dailyReward : 0;
  const efficiency=round.key==="hafiza" ? Math.max(0,(round.plan.length-round.moves)*25) : 0;
  const score=round.score+efficiency;
  const record=score>Math.max(0,...state.game.runs.filter(run=>run.key===round.key && run.level===round.level).map(run=>run.score));
  const run={
    id:round.id,arcade:true,key:round.key,level:round.level,date:now,dailyDay:round.dailyDay,
    score,correct,cleared,total:arcadeLength(round),longest:round.longest,steps:round.steps,bonus,
    xp:Math.round(score/22)+bonus,record,moves:round.key==="hafiza" ? round.moves : null,relaxed:round.relaxed
  };
  state.game.runs.push(run);
  state.game.arcade=null;
  return run;
}
