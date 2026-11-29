import {levels} from "./curriculum.js?v=9";
import {percent,state,uniqueId} from "./model.js?v=9";
import {dayIndex,dayLabel} from "./profile-data.js?v=9";
import {gameQuestionById,gameQuestions,games} from "./game-content.js?v=9";
import {arcadeGames} from "./arcade-content.js?v=9";

export const gameNames = {...arcadeGames,...games};

const roundSize = 5;
export const dailyReward = 25;
const ranks = [
  [0,"Çaylak"],[120,"Kâşif"],[350,"Stratejist"],[750,"Uzman"],[1400,"Usta"]
];

export const gameLevel = value => Object.hasOwn(levels,value) ? value : state.level;
export const gameHubUrl = level => `#/oyun/klasik/${gameLevel(level)}`;
const rounds = () => state.game.runs;
const shuffle = values => {
  const copy=[...values];
  for (let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
};

export function dailyGame(now=Date.now()) {
  const day=dayIndex(now);
  const keys=Object.keys(arcadeGames);
  return {day,key:keys[day%keys.length],completed:rounds().some(run=>run.dailyDay===day && run.bonus>0)};
}

export function startGame(key,level,daily=false,now=Date.now()) {
  if (!Object.hasOwn(games,key) || !Object.hasOwn(levels,level)) return null;
  const challenge=dailyGame(now);
  if (daily && (challenge.key!==key || challenge.completed)) return null;
  const last=rounds().findLast(run=>run.key===key && run.level===level);
  const seen=new Set(last?.steps.map(step=>step.questionId));
  const pool=shuffle(gameQuestions[key][level]).sort((a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id)));
  const cards=pool.slice(0,roundSize).map(question=>{
    let order=shuffle((question.pieces || question.options).map((_,index)=>index));
    if (question.pieces && order.every((value,index)=>value===index)) order=[...order.slice(1),order[0]];
    return {id:question.id,order};
  });
  const round={id:uniqueId(),key,level,cards,steps:[],pieces:[],index:0,streak:0,longest:0,dailyDay:daily ? challenge.day : null};
  state.game.active=round;
  return round;
}

export function gameCard(round) {
  const card=round?.cards[round.index];
  const question=gameQuestionById[card?.id];
  return question ? {card,question,step:round.steps[round.index]} : null;
}

export const currentGame = id => state.game.active?.id===id ? state.game.active : null;
export const gameResult = id => rounds().find(run=>run.id===id);

export function changePiece(round,index,remove=false) {
  const active=gameCard(round);
  if (!active?.question.pieces || active.step || !active.card.order.includes(index)) return false;
  if (remove) round.pieces=round.pieces.filter(piece=>piece!==index);
  else if (!round.pieces.includes(index)) round.pieces.push(index);
  return true;
}

export function answerGame(round,choice) {
  const active=gameCard(round);
  if (!active || active.step) return null;
  const {question,card}=active;
  if (question.pieces ? round.pieces.length!==question.pieces.length : !card.order.includes(choice)) return null;
  const submitted=question.pieces ? round.pieces.map(index=>question.pieces[index]).join(" ") : question.options[choice];
  const correct=submitted===question.answer;
  const xp=correct ? 10+Math.min(round.streak,4)*2 : 0;
  round.streak=correct ? round.streak+1 : 0;
  round.longest=Math.max(round.longest,round.streak);
  const step={questionId:question.id,submitted,correct,xp};
  round.steps.push(step);
  return step;
}

export function advanceGame(round,now=Date.now()) {
  if (!round || state.game.active?.id!==round.id || !round.steps[round.index]) return null;
  if (round.index+1<round.cards.length) {
    round.index++;
    round.pieces=[];
    return {finished:false};
  }
  const {steps}=round;
  const today=dailyGame(now);
  const bonus=round.dailyDay===today.day && !today.completed ? dailyReward : 0;
  const score=steps.filter(item=>item.correct).length;
  const prior=rounds().filter(item=>item.key===round.key && item.level===round.level);
  const record=score>Math.max(0,...prior.map(item=>item.score));
  const run={
    id:round.id,key:round.key,level:round.level,steps,score,record,date:now,dailyDay:round.dailyDay,
    longest:round.longest,bonus,xp:steps.reduce((sum,step)=>sum+step.xp,0)+bonus
  };
  rounds().push(run);
  state.game.active=null;
  return {finished:true,run};
}

function studyAwards() {
  return state.attempts.flatMap(attempt=>{
    const answered=attempt.rows?.filter(row=>row.status==="correct" || row.status==="wrong").length || 0;
    const xp=answered ? 3+Math.min(15,attempt.correct) : attempt.mode==="self" ? 6 : 0;
    return Number.isFinite(attempt.date) && xp ? [{date:attempt.date,xp}] : [];
  });
}

const sumXp = entries => entries.reduce((sum,item)=>sum+item.xp,0);

export function gameStats(now=Date.now()) {
  const today=dayIndex(now);
  const practice=studyAwards();
  const results=rounds();
  const lessonCount=[state.lessons,state.sectorLessons].reduce((n,items)=>n+Object.values(items).filter(Boolean).length,0);
  const activity=[...practice,...results];
  const activeDays=new Set(activity.map(item=>dayIndex(item.date)));
  let streak=0;
  for (let day=activeDays.has(today) ? today : today-1;activeDays.has(day);day--) streak++;
  const earnedByDay=new Map();
  for (const item of activity) {
    const day=dayIndex(item.date);
    earnedByDay.set(day,(earnedByDay.get(day)||0)+item.xp);
  }
  const week=Array.from({length:7},(_,index)=>{
    const day=today-6+index;
    return {label:dayLabel(day),xp:earnedByDay.get(day)||0};
  });
  const gamesXp=sumXp(results);
  const studyXp=sumXp(practice)+lessonCount*8;
  const xp=gamesXp+studyXp;
  const current=ranks.findLastIndex(([threshold])=>xp>=threshold);
  const next=ranks[current+1];
  const best=Object.keys(gameNames).map(key=>{
    const played=results.filter(run=>run.key===key);
    const last=played.at(-1);
    const highest=Math.max(0,...played.map(run=>run.score));
    const accuracy=played.length ? percent(played.reduce((sum,run)=>sum+(run.arcade ? run.correct : run.score),0),played.reduce((sum,run)=>sum+run.steps.length,0)) : 0;
    return {key,played:played.length,highest,last,accuracy};
  });
  const longest=Math.max(0,...results.map(run=>run.longest));
  const dailies=results.filter(run=>run.bonus>0).length;
  return {
    xp,gamesXp,studyXp,rank:ranks[current][1],next:next?.[1],remaining:next ? next[0]-xp : 0,
    progress:next ? percent(xp-ranks[current][0],next[0]-ranks[current][0]) : 100,
    total:results.length,streak,longest,best,dailies,week,recent:results.slice(-5).reverse()
  };
}
