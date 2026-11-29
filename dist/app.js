import {levels,skills,topics} from "./curriculum.js?v=9";
import {
  addAttempt,begin,catalog,compareExternal,currentAttempts,evaluate,finishActive,freshForTopic,hasQuestionFeedback,miniSets,
  percent,persistenceFailed,placementQuestions,questionsFor,save,sectorQuestions,setById,setRowTopic,sets,state,taskById,uniqueId,wordCount
} from "./model.js?v=9";
import {analysis,cambridge,dashboard,exams,lesson,lessons,notFound,practice,resources,trackName} from "./pages.js?v=9";
import {apparelLevelPage,sectorCatalog,sectorCourse,sectorLessonPage} from "./sector-pages.js?v=9";
import {sectorLessonById,sectors} from "./sectors.js?v=9";
import {saveControl,savedPractice,studyItem} from "./library.js?v=9";
import {profileInitial,profilePage,profileRoute,profileUrl,voicePlayer} from "./profile.js?v=9";
import {deleteVoice,saveVoice,voiceFilename,voiceList} from "./voice.js?v=9";
import {production,recordingControls,result,rubrics,savedQuestion,session,taskWordTarget} from "./trainer.js?v=9";
import {box,button,esc,icon,link} from "./ui.js?v=9";
import {paperById} from "./paper-catalog.js?v=9";
import {paperArchive,paperArchiveUrl,paperWorkspace} from "./paper-pages.js?v=9";
import {paperDraft,scorePaper,updatePaperDraft} from "./paper-scoring.js?v=9";
import {advanceGame,answerGame,changePiece,currentGame,dailyGame,gameResult,startGame} from "./game-model.js?v=9";
import {gameFinish,gameHub,gamePlay,gameResultUrl,roundUrl} from "./game-pages.js?v=9";
import {arcadeRound} from "./arcade-model.js?v=9";
import {arcadeFinish,arcadeHub,arcadePlay} from "./arcade-pages.js?v=9";
import {arcadeController} from "./arcade-controller.js?v=9";

const navigation = [
  ["ÇALIŞMA ALANI", [
    ["","Genel Bakış","home"],
    ["dersler","Dersler ve Notlar","book"],
    ["pratik","Kısa Pratikler","bolt"],
    ["oyun","Oyun Alanı","gamepad"],
    ["denemeler","Denemeler","clipboard"],
    ["sektorler","Sektörel İngilizce","briefcase"]
  ]],
  ["İLERLEME VE KAYNAKLAR", [
    ["profil","Profilim","user"],
    ["analiz","Gelişim Analizi","chart"],
    ["cambridge","Çıkmış Sorular","award"],
    ["kaynaklar","Kaynaklar","folder"]
  ]]
];
const pageNames = Object.fromEntries(navigation.flatMap(([,items])=>items.map(([path,label])=>[path,label])));
Object.assign(pageNames,{ders:"Ders notu",oturum:"Çalışma oturumu",sonuc:"Oturum sonucu",gorev:"Uygulama görevi",soru:"Soru incelemesi",alistirma:"Alıştırma",kagit:"Cevap kâğıdı"});

const get = id => document.getElementById(id);
const main = get("main");
const dialog = get("dialog");
const recordings = new Map();
const paperFiles = new Map();
const paperFields = {"paper-key":"key","paper-wrong":"wrongList","paper-blank":"blankList","paper-track":"track","paper-level":"level"};
let paperFileSelection = 0;
let recorder = null;
let recordingPending = false;
let recordingVersion = 0;
let route = [];
let onConfirm = null;
let toastTimer;
let lastAudioSave = 0;
let taskNotice = "";
let voiceLibrary = {status:"idle",records:[]};
let playingVoice = null;
let filterFocus = "";
const libraryFilters = {kind:"all",text:""};

document.querySelectorAll("[data-icon]").forEach(node => {node.innerHTML = icon(node.dataset.icon);});
const readRoute = () => (location.hash.startsWith("#/") ? location.hash.slice(2) : "").split("/");
const go = path => {location.hash = "#/"+path;};
const currentTask = () => route[0]==="gorev" ? taskById[route[1]] : null;
const currentPaper = () => route[0]==="kagit" && Object.hasOwn(paperById,route[1]) ? paperById[route[1]] : null;
const taskDraft = () => (state.drafts[route[1]] ??= {});
const routeFilter = (value,values) => Object.hasOwn(values,value) ? value : "all";

function persist() {
  save();
  if (persistenceFailed) notify("Tarayıcı depolaması dolu veya erişilemiyor. Bu sekme kapanırsa yeni değişiklikler kaybolabilir.");
}

function chrome(page) {
  const sectorWork = (page==="oturum" && state.active?.sector) ||
    (page==="gorev" && currentTask()?.sector) ||
    (page==="sonuc" && state.attempts.some(item=>item.id===route[1] && item.sector));
  const activePage = sectorWork ? "sektorler" : {ders:"dersler",oturum:state.active?.mode==="exam"?"denemeler":"pratik",sonuc:"analiz",gorev:"pratik",soru:"profil",alistirma:"pratik",kagit:"cambridge"}[page] ?? page;
  get("navigation").innerHTML = navigation.map(([group,items])=>`<div><div class="nav-label">${group}</div><div class="nav-links">${items.map(
    ([path,text,name])=>`<a class="nav-link${activePage===path ? " on" : ""}" href="#/${path}" ${activePage===path ? 'aria-current="page"' : ""}>${icon(name)}${text}</a>`).join("")}</div></div>`).join("");
  get("sidebar-bottom").innerHTML = `<div class="target-card"><div class="target-title">${box("target")}<div><b>Band hedefi</b><small>${Number(state.target).toFixed(1)} · ${levels[state.level].name}</small></div>
    <button type="button" class="icon-button" data-action="settings" aria-label="Band hedefini düzenle">${icon("settings")}</button></div><a href="#/profil">Gelişimimi gör</a></div>`;
  get("topbar").innerHTML = `<div class="crumb"><button type="button" class="icon-button mobile-menu" data-action="menu" aria-label="Ana menüyü aç" aria-controls="sidebar" aria-expanded="false">${icon("menu")}</button>${icon("home")}<span>${esc(pageNames[page] || "BandRoute")}</span></div>
    <div class="top-actions">${["sektorler","profil","oyun"].includes(activePage) ? "" : `<label class="track-switch">${icon("globe")}<select id="track" aria-label="IELTS sınav türü">
    <option value="academic" ${state.track==="academic" ? "selected" : ""}>Academic</option><option value="general" ${state.track==="general" ? "selected" : ""}>General Training</option>
    </select></label>`}<a class="profile" href="#/profil" aria-label="Profilim" ${activePage==="profil" ? 'aria-current="page"' : ""}>${esc(profileInitial())}</a></div>`;
}

function render({chromeOnly=false,focus=false,questionFocus=false}={}) {
  const [page,arg,extra,slug] = route;
  if (!chromeOnly) chrome(page);
  const audio = get("exercise-audio");
  const previousSource = audio?.dataset.id;
  const previousSession = audio?.dataset.session;
  const level = routeFilter(extra,levels);
  const skill = routeFilter(arg,skills);
  let content;
  switch(page) {
    case "": content = dashboard(); break;
    case "dersler": content = lessons(skill,level); break;
    case "ders": content = lesson(arg,extra); break;
    case "pratik": content = practice(skill,level); break;
    case "oyun": content = gameRoute(arg,extra); break;
    case "denemeler": content = exams(); break;
    case "analiz": content = analysis(); break;
    case "profil": {
      const view=profileRoute(arg,extra,slug);
      content=profilePage(view,voiceLibrary);
      break;
    }
    case "soru": content = savedQuestion(arg); break;
    case "alistirma": {
      const item=setById[arg];
      content=item?.id && !item.sector && catalog([item]).length ? savedPractice(item,questionsFor(item).length) : notFound();
      break;
    }
    case "cambridge": content = arg==="anahtar" ? cambridge() : paperArchive(extra,slug); break;
    case "kagit": {
      const paper=currentPaper();
      content=paper ? paperWorkspace(paper,paperFiles.get(paper.id)) : notFound();
      break;
    }
    case "kaynaklar": content = resources(); break;
    case "oturum": content = session(); break;
    case "sonuc": content = result(arg,extra==="hatalar"); break;
    case "gorev": {
      const task = currentTask();
      content = task && (task.sector || catalog([task]).length) ? production(task,taskDraft(),recordings.get(task.id)) : notFound();
      break;
    }
    case "sektorler":
      content = sectorRoute(arg,extra,slug);
      break;
    default: content = notFound();
  }
  main.innerHTML = content;
  if (page==="profil" && arg==="kaydedilenler") {
    restoreLibraryFilters();
    if (playingVoice) showVoicePlayer();
    if (voiceLibrary.status==="idle") void loadVoiceLibrary();
  }
  const nextAudio = get("exercise-audio");
  if (audio && nextAudio?.dataset.id === previousSource && nextAudio.dataset.session === previousSession) {
    const playing = !audio.paused && !audio.ended;
    // Keep the media state and playing position when questions share one recording.
    nextAudio.replaceWith(audio);
    if (playing) {
      audio.play().catch(()=>{});
      const control=main.querySelector('[data-action="audio-play"]');
      if (control) {control.disabled=true;control.textContent="Kayıt oynatılıyor";}
    }
  }
  if (page==="gorev" && taskNotice && get("record-status")) get("record-status").textContent = taskNotice;
  syncRecord();
  tick();
  arcade.refresh();
  if (questionFocus) get("question-heading")?.focus({preventScroll:true});
  if (focus) {
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  document.title = page ? `${pageNames[page] || "Çalışma"} · BandRoute` : "BandRoute · IELTS Hazırlık";
}

function sectorRoute(key,level,slug) {
  if (!key) return sectorCatalog();
  if (!Object.hasOwn(sectors,key)) return notFound();
  if (!level) return sectorCourse(key);
  if (!Object.hasOwn(levels,level)) return notFound();
  if (key==="satis" && !slug) return apparelLevelPage(level);
  const id = `sector-${key}-${level}`;
  const lesson = key==="satis" && slug!=="arsiv" ? sectorLessonById[`${id}-${slug}`] : sectorLessonById[id];
  return lesson ? sectorLessonPage(lesson) : notFound();
}

function gameRoute(view,id) {
  if (view==="oyna") {
    const round=playingArcade();
    const complete=gameResult(id);
    return round ? arcadePlay(round) : complete?.arcade ? arcadeFinish(complete) : arcadeHub();
  }
  if (view==="tur") {
    const round=currentGame(id);
    const complete=gameResult(id);
    return round ? gamePlay(round) : complete ? gameFinish(complete) : gameHub();
  }
  if (view==="sonuc") {
    const complete=gameResult(id);
    return complete ? complete.arcade ? arcadeFinish(complete) : gameFinish(complete) : notFound();
  }
  return view==="klasik" ? gameHub(id) : arcadeHub(view);
}

function playingArcade() {
  const round=arcadeRound();
  return route[0]==="oyun" && route[1]==="oyna" && round?.id===route[2] ? round : null;
}

function playingGame() {
  return route[0]==="oyun" && route[1]==="tur" ? currentGame(route[2]) : null;
}

function launchGame({game,level,daily}) {
  const today=dailyGame();
  const dailyDay=daily==="yes" ? today.day : null;
  const active=state.game.active;
  if (active?.key===game && active.level===level && active.dailyDay===dailyDay) {
    location.hash=roundUrl(active);
    return;
  }
  const launch=()=>{
    const round=startGame(game,level,daily==="yes");
    if (!round) {
      render({chromeOnly:true});
      notify("Günlük görev güncellendi. Oyun alanından yeni bir tur seçebilirsin.");
      return;
    }
    persist();
    location.hash=roundUrl(round);
  };
  if (active) confirm("Devam eden oyun var","Yeni bir tur başlatırsan yarım kalan turun silinir.","Yeni turu başlat",launch);
  else launch();
}

function notify(message) {
  clearTimeout(toastTimer);
  get("toast").textContent = message;
  toastTimer = setTimeout(()=>{get("toast").textContent="";},4200);
}

function closeMenu() {
  get("sidebar").classList.remove("open");
  document.querySelector(".mobile-menu")?.setAttribute("aria-expanded","false");
}

function confirm(title,message,submit,callback) {
  onConfirm = callback;
  dialog.innerHTML = `<form method="dialog" id="confirm-form"><h2>${esc(title)}</h2><p>${esc(message)}</p>
    <div class="actions"><button type="submit" value="cancel" class="btn secondary" autofocus>Vazgeç</button><button type="submit" value="confirm" class="btn primary">${esc(submit)}</button></div></form>`;
  dialog.showModal();
}

function settings() {
  dialog.innerHTML = `<form id="settings-form" class="stack">
    <div class="between"><h2>Profil ayarları</h2><button type="button" class="icon-button" data-action="close-dialog" aria-label="Kapat">${icon("close")}</button></div>
    <label class="field">Görünen ad<input name="profile-name" value="${esc(state.profileName)}" maxlength="40" autocomplete="off" placeholder="İsteğe bağlı"></label>
    <label class="field">Varsayılan çalışma seviyesi<select name="level">${Object.entries(levels).map(([key,value])=>`<option value="${key}" ${key===state.level ? "selected" : ""}>${value.name}</option>`).join("")}</select></label>
    <label class="field">IELTS band hedefi<input type="number" name="target" min="4" max="9" step="0.5" value="${state.target}" required></label>
    <div class="actions"><button type="submit" class="btn primary">${icon("check")}Ayarları kaydet</button></div>
  </form>`;
  dialog.showModal();
}

function requestSession(config) {
  const launch = () => {
    if (config.track) state.track=config.track;
    begin(config);
    if (route[0]==="oturum") render({focus:true});
    else go("oturum");
  };
  if (state.active) confirm("Devam eden oturum var",
    "Yeni bir oturum açtığında mevcut oturumun tamamlanmamış cevapları silinir. Kaldığın yerden devam etmek için Genel Bakış sayfasındaki oturum bağlantısını kullan.",
    "Yeni oturumu başlat",launch);
  else launch();
}

function doFinish() {
  if (!state.active) return;
  const id = finishActive();
  if (dialog.open) dialog.close();
  if (id) go("sonuc/"+id);
}

function updateAnswer(value) {
  const active = state.active;
  if (!active) return;
  const id = active.ids[active.index];
  if (active.feedback[id]) return;
  active.answers[id] = value;
  persist();
  const total = active.ids.length;
  const answered = active.ids.filter(key=>active.answers[key]?.trim()).length;
  const count = get("answered-count");
  if (count) count.textContent = `${answered}/${total} cevaplandı`;
  const meter = main.querySelector(".meter");
  if (meter) {
    meter.setAttribute("aria-valuenow",percent(answered,total));
    meter.firstElementChild.style.width = `${percent(answered,total)}%`;
  }
  const jump = main.querySelector(`[data-question-index="${active.index}"]`);
  if (jump) {
    const hasAnswer = Boolean(value.trim());
    jump.classList.toggle("answered",hasAnswer);
    jump.setAttribute("aria-label",`Soru ${active.index+1}${active.flags[id] ? " işaretli" : ""}${hasAnswer ? " cevaplandı" : ""}`);
  }
}

function tick() {
  const now = Date.now();
  const active = state.active;
  if (active?.deadline) {
    if (active.deadline<=now) {
      doFinish();
      notify("Süre doldu. Oturumun kaydedildi.");
    } else showTimer("session-timer",active.deadline-now);
  }
  const timer = get("task-timer");
  if (timer && currentTask() && taskDraft().deadline) {
    const rest = taskDraft().deadline-now;
    showTimer("task-timer",rest);
    if (rest<=0) {
      delete taskDraft().deadline;
      persist();
      notify("Görev süresi doldu.");
    }
  }
  const paper=currentPaper();
  if (paper && paperDraft(paper).deadline) showTimer("paper-timer",paperDraft(paper).deadline-now);
}
function showTimer(id,time) {
  const node = get(id);
  if (!node) return;
  const seconds = Math.max(0,Math.ceil(time/1000));
  node.lastElementChild.textContent = `${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
  node.classList.toggle("low",seconds<60);
}

function storePaperDraft(paper,changes) {
  const draft=updatePaperDraft(paper,changes);
  if (persistenceFailed) notify("Tarayıcı depolaması dolu veya erişilemiyor. Bu sekme kapanırsa yeni değişiklikler kaybolabilir.");
  return draft;
}

function updatePaperInput(control) {
  const paper=currentPaper();
  if (!paper) return;
  const field=paperFields[control.id];
  if (field) storePaperDraft(paper,{[field]:control.value});
  if (!control.dataset.paperAnswer) return;
  const answers={...paperDraft(paper).answers,[control.dataset.paperAnswer]:control.value};
  storePaperDraft(paper,{answers});
  const answered=Object.values(answers).filter(value=>value.trim()).length;
  const progress=percent(answered,paper.count);
  get("paper-answer-count").textContent=`${answered}/${paper.count} girildi`;
  const meter=get("paper-answer-meter").firstElementChild;
  meter.setAttribute("aria-valuenow",String(progress));
  meter.firstElementChild.style.width=`${progress}%`;
}

function showPaperError(id,message) {
  const field=get(id);
  if (!field) return;
  field.textContent=message;
  field.hidden=!message;
}

async function attachPaperFile(control,kind) {
  const paper=currentPaper();
  const file=control.files?.[0];
  if (!paper || !file) return;
  const selection=++paperFileSelection;
  try {
    const valid=kind==="pdf" ? (await file.slice(0,1024).text()).includes("%PDF-") :
      file.size>0 && (file.type.startsWith("audio/") || /\.(aac|flac|m4a|mp3|oga|ogg|opus|wav|webm)$/iu.test(file.name));
    if (selection!==paperFileSelection || currentPaper()?.id!==paper.id) return;
    if (!valid) throw new Error(kind==="pdf" ? "Geçerli bir PDF dosyası seç." : "Geçerli bir ses dosyası seç.");
    const files=paperFiles.get(paper.id) || {};
    const url=URL.createObjectURL(kind==="pdf" ? file.slice(0,file.size,"application/pdf") : file);
    if (files[kind]) URL.revokeObjectURL(files[kind].url);
    files[kind]={name:file.name,url};
    paperFiles.set(paper.id,files);
    render({chromeOnly:true});
    get(control.id)?.focus({preventScroll:true});
  } catch (error) {
    if (selection===paperFileSelection && currentPaper()?.id===paper.id) {
      control.value="";
      showPaperError("paper-file-error",error.message);
    }
  }
}

function syncRecord() {
  const start = get("record-start");
  const stop = get("record-stop");
  if (start && stop) {
    start.hidden = Boolean(recorder);
    start.disabled = recordingPending;
    stop.hidden = !recorder;
  }
}

function recordStatus(text) {
  taskNotice = text;
  const status = get("record-status");
  if (status) status.textContent = text;
}

async function startRecording() {
  const task = currentTask();
  if (!task || recorder || recordingPending) return;
  if (!navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
    recordStatus("Mikrofon kaydı bu tarayıcıda kullanılamıyor. Süre tutup kendi cihazında sesli pratik yapabilirsin.");
    return;
  }
  const request = ++recordingVersion;
  recordingPending = true;
  syncRecord();
  recordStatus("Mikrofon izni bekleniyor…");
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio:true});
    if (request!==recordingVersion || currentTask()?.id!==task.id) return;
    const chunks = [];
    const capture = new MediaRecorder(stream);
    capture.addEventListener("dataavailable",event=>{if (event.data.size) chunks.push(event.data);});
    capture.addEventListener("stop",()=>{
      stream.getTracks().forEach(track=>track.stop());
      if (recorder===capture) recorder = null;
      syncRecord();
      if (!chunks.length) return;
      const previous=recordings.get(task.id);
      if (previous) URL.revokeObjectURL(previous.url);
      const blob=new Blob(chunks,{type:capture.mimeType || chunks[0].type});
      const record={id:uniqueId(),taskId:task.id,date:Date.now(),blob,url:URL.createObjectURL(blob)};
      recordings.set(task.id,record);
      if (currentTask()?.id===task.id && get("record-output")) {
        get("record-output").innerHTML = recordingControls(record);
        recordStatus("Kayıt hazır. Dinleyebilir, indirebilir veya profiline kaydedebilirsin.");
      }
    },{once:true});
    capture.start();
    recorder = capture;
    recordStatus("Kayıt yapılıyor…");
  } catch {
    if (request===recordingVersion) recordStatus("Mikrofona erişilemedi. Tarayıcı izinlerini kontrol edebilir veya kayıtsız devam edebilirsin.");
  } finally {
    if (!recorder || request!==recordingVersion) stream?.getTracks().forEach(track=>track.stop());
    if (request===recordingVersion) {
      recordingPending = false;
      syncRecord();
    }
  }
}

function clearRecording() {
  recordingPending = false;
  recordingVersion++;
  if (recorder?.state==="recording") recorder.stop();
  recorder = null;
  taskNotice = "";
}

function launchSectorSession(id,retest=false,focus="") {
  const lesson=sectorLessonById[id];
  if (!lesson) return;
  requestSession({
    mode:retest ? "sector-retest" : "sector-quiz",title:lesson.title,level:lesson.level,
    items:sectorQuestions(lesson,retest,focus),sector:lesson.sector,lessonId:lesson.id
  });
}

function openLibraryItem({id,track}) {
  const item=studyItem(id);
  if (!item) return;
  const needed=item.track || track;
  if ((needed==="general" || needed==="academic") && needed!==state.track) {
    state.track=needed;
    persist();
  }
  if (location.hash===item.href) render();
  else location.hash=item.href;
}

function toggleLibraryItem(id,control) {
  if (!studyItem(id)) return;
  const already=Object.hasOwn(state.saved,id);
  if (already) delete state.saved[id];
  else state.saved[id]=Date.now();
  persist();
  if (route[0]==="profil" && route[1]==="kaydedilenler") {
    render({chromeOnly:true});
    get("library-search")?.focus({preventScroll:true});
  } else {
    const container=document.createElement("div");
    container.innerHTML=saveControl(id,{small:control.classList.contains("small")});
    const replacement=container.firstElementChild;
    control.replaceWith(replacement);
    replacement.focus({preventScroll:true});
  }
  notify(already ? "Kaydedilenlerden kaldırıldı." : "Profiline kaydedildi.");
}

function restoreLibraryFilters() {
  const kind=get("library-kind");
  const search=get("library-search");
  if (!kind || !search) return;
  kind.value=libraryFilters.kind;
  search.value=libraryFilters.text;
  const word=libraryFilters.text.trim().toLocaleLowerCase("tr-TR");
  const rows=[...main.querySelectorAll("[data-library-kind]")];
  for (const row of rows) row.hidden=(libraryFilters.kind!=="all" && row.dataset.libraryKind!==libraryFilters.kind) ||
    !row.querySelector(".library-copy").textContent.toLocaleLowerCase("tr-TR").includes(word);
  const noMatches=get("library-filter-empty");
  if (noMatches) noMatches.hidden=!rows.length || rows.some(row=>!row.hidden);
}

const viewingLibrary = () => route[0]==="profil" && route[1]==="kaydedilenler";

async function loadVoiceLibrary() {
  voiceLibrary.status="loading";
  try {
    const records=await voiceList();
    voiceLibrary={status:"ready",records:records.sort((a,b)=>b.date-a.date)};
  } catch {
    voiceLibrary={status:"error",records:[]};
  }
  if (viewingLibrary()) render({chromeOnly:true});
}

function closeVoicePlayer() {
  if (playingVoice) URL.revokeObjectURL(playingVoice.url);
  playingVoice=null;
  const player=get("profile-voice-player");
  if (player) {player.replaceChildren();player.hidden=true;}
}

function showVoicePlayer() {
  const player=get("profile-voice-player");
  if (!player || !playingVoice) return;
  const {record,url}=playingVoice;
  player.innerHTML=voicePlayer(record,url,voiceFilename(record));
  player.hidden=false;
}

function startVoicePlayer(id) {
  const record=voiceLibrary.records.find(item=>item.id===id);
  if (!record) return;
  closeVoicePlayer();
  playingVoice={record,url:URL.createObjectURL(record.blob)};
  showVoicePlayer();
  const player=get("profile-voice-player");
  player.scrollIntoView({block:"nearest"});
  player.querySelector("audio")?.play().catch(()=>{});
}

async function saveCurrentVoice() {
  const record=recordings.get(currentTask()?.id);
  if (!record || record.saved || record.saving) return;
  record.saving=true;
  get("save-voice").disabled=true;
  try {
    const {id,taskId,date,blob}=record;
    await saveVoice({id,taskId,date,blob});
    record.saved=true;
    notify("Ses kaydı profiline kaydedildi.");
    if (viewingLibrary()) await loadVoiceLibrary();
    else voiceLibrary.status="idle";
  } catch {
    notify("Ses kaydı saklanamadı. Kaydı indirerek saklayabilirsin.");
  } finally {
    record.saving=false;
    if (currentTask()?.id===record.taskId && recordings.get(record.taskId)===record) {
      const control=get("save-voice");
      if (control) {
        control.disabled=Boolean(record.saved);
        control.innerHTML=icon("bookmark")+(record.saved ? "Profile kaydedildi" : "Profilime kaydet");
      }
    }
  }
}

function removeSavedVoice(id) {
  confirm("Ses kaydını kaldır","Ses kaydı bu tarayıcıdan silinecek.","Kaydı kaldır",async()=>{
    try {
      await deleteVoice(id);
      if (playingVoice?.record.id===id) closeVoicePlayer();
      for (const record of recordings.values()) if (record.id===id) record.saved=false;
      await loadVoiceLibrary();
      notify("Ses kaydı kaldırıldı.");
    } catch {
      notify("Ses kaydı kaldırılamadı.");
    }
  });
}

const arcade=arcadeController({
  current:playingArcade,render:()=>render({chromeOnly:true}),persist,confirm,notify,
  navigate:hash=>{location.hash=hash;}
});

const actions = {
  ...arcade.actions,
  "menu":()=>{const open=get("sidebar").classList.toggle("open");document.querySelector(".mobile-menu")?.setAttribute("aria-expanded",String(open));},
  "settings":settings,
  "close-dialog":()=>dialog.close(),
  "lesson-done":({topic,level})=>{state.lessons[`${level}/${topic}`]=true;persist();render();notify("Ders tamamlandı.");},
  "sector-lesson-done":({id})=>{
    if (!sectorLessonById[id]) return;
    state.sectorLessons[id]=true;
    persist();
    render();
    notify("Sektör dersi tamamlandı.");
  },
  "print-lesson":()=>window.print(),
  "game-start":launchGame,
  "game-piece":({index,remove})=>{
    if (!changePiece(playingGame(),Number(index),remove==="yes")) return;
    persist();
    render({chromeOnly:true});
    const next=remove==="yes" ? `.game-pieces [data-index="${Number(index)}"]` : ".game-pieces button:enabled";
    (main.querySelector(next) || main.querySelector('[data-action="game-answer"]'))?.focus();
  },
  "game-answer":({index})=>{
    if (!answerGame(playingGame(),Number(index))) return;
    persist();
    render({chromeOnly:true});
    get("game-feedback")?.focus();
  },
  "game-next":()=>{
    const progress=advanceGame(playingGame());
    if (!progress) return;
    persist();
    if (progress.finished) location.hash=gameResultUrl(progress.run);
    else {
      render({chromeOnly:true});
      get("game-question-heading")?.focus();
    }
  },
  "library-open":(data,control,event)=>{
    if (control.tagName==="A" && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    openLibraryItem(data);
  },
  "save-item":({id},control)=>toggleLibraryItem(id,control),
  "voice-save":saveCurrentVoice,
  "voice-play":({id})=>startVoicePlayer(id),
  "voice-close":closeVoicePlayer,
  "voice-delete":({id})=>removeSavedVoice(id),
  "profile-point":({detail},control)=>{
    const selected=main.querySelector(".chart-point.selected");
    selected?.classList.remove("selected");
    selected?.setAttribute("aria-pressed","false");
    control.classList.add("selected");
    control.setAttribute("aria-pressed","true");
    get("profile-point-detail").textContent=detail;
  },
  "profile-activity":({detail})=>{get("profile-activity-detail").textContent=detail;},
  "profile-retest":({id,topic,level,track})=>id ? launchSectorSession(id,true,topic) : actions.retest({topic,level,track}),
  "sector-quiz":({id})=>launchSectorSession(id),
  "sector-retest":({id})=>launchSectorSession(id,true),
  "set":({id})=>{
    const set=setById[id];
    if (set && catalog([set]).length) requestSession({mode:"practice",title:set.title,level:set.level,items:questionsFor(set)});
  },
  "authentic":({id})=>{
    const set=setById[id];
    if (set?.source) requestSession({mode:"authentic",title:set.title,level:set.level,track:set.track,items:questionsFor(set),minutes:20});
  },
  "paper-start-time":(_,control)=>{
    const paper=currentPaper();
    if (!paper) return;
    storePaperDraft(paper,{deadline:Date.now()+paper.minutes*60000});
    control.innerHTML=icon("clock")+"Süreyi yeniden başlat";
    control.classList.replace("soft","secondary");
    tick();
  },
  "paper-file-close":({kind})=>{
    const paper=currentPaper();
    const files=paperFiles.get(paper?.id);
    if ((kind!=="pdf" && kind!=="audio") || !files?.[kind]) return;
    ++paperFileSelection;
    URL.revokeObjectURL(files[kind].url);
    delete files[kind];
    if (!files.pdf && !files.audio) paperFiles.delete(paper.id);
    render({chromeOnly:true});
    get(`paper-${kind}`)?.focus({preventScroll:true});
  },
  "paper-scroll":({id})=>{
    if (id!=="cambridge-guided" && id!=="paper-score") return;
    const section=get(id);
    section?.focus({preventScroll:true});
    section?.scrollIntoView({block:"start"});
  },
  "quick":({level})=>{
    const pool=catalog(sets,state.track,level);
    const tries=currentAttempts().filter(item=>item.mode==="quick"&&item.level===level).length;
    const items=["reading","listening"].flatMap(skill=>{
      const bank=pool.filter(set=>set.skill===skill);
      return questionsFor(bank[tries%bank.length]).slice(0,skill==="reading"?4:3);
    });
    requestSession({mode:"quick",title:"Karışık hızlı test",level,items});
  },
  "placement":()=>requestSession({mode:"placement",title:"Seviye tespit testi",level:state.level,items:placementQuestions(),minutes:24}),
  "apply-level":({level})=>{if (levels[level]) {state.level=level;persist();render();notify("Çalışma seviyen güncellendi.");}},
  "exam":({level})=>requestSession({mode:"exam",title:`Mini deneme · ${levels[level].name}`,level,items:miniSets(level).flatMap(questionsFor),minutes:22}),
  "retest":({topic,level,track=state.track})=>{
    if (!topics[topic]) return;
    const items=freshForTopic(topic,level,track);
    if (items.length) requestSession({mode:"retest",title:topics[topic].name,level,items,track,focusTopic:topic,minutes:Math.max(6,items.length*2)});
  },
  "jump":({index})=>{
    if (!state.active?.ids[Number(index)]) return;
    state.active.index=Number(index);
    persist();
    render({chromeOnly:true,questionFocus:true});
  },
  "flag":()=>{
    const active=state.active;
    const id=active.ids[active.index];
    active.flags[id]=!active.flags[id];
    persist();
    render({chromeOnly:true});
    main.querySelector('[data-action="flag"]')?.focus();
  },
  "finish-confirm":()=>{
    const active=state.active;
    if (!active) return;
    const skipped=active.ids.filter(id=>!active.answers[id]?.trim()).length;
    if (skipped) confirm("Oturumu bitir",`${skipped} soru boş bırakıldı. Oturumu bitirdiğinde sonucunu ve çözümleri göreceksin.`,"Sonucu göster",doFinish);
    else doFinish();
  },
  "audio-play":({id})=>{
    const audio=get("exercise-audio");
    if (!audio || state.active?.listened[id]) return;
    const position=state.active.audioProgress[id] || 0;
    if (audio.paused && position && audio.readyState>0 && Math.abs(audio.currentTime-position)>1) audio.currentTime=position;
    audio.play().then(()=>{
      const control=main.querySelector('[data-action="audio-play"]');
      if (control) {control.disabled=true;control.textContent="Kayıt oynatılıyor";}
    }).catch(()=>notify("Ses kaydı başlatılamadı. Bir kez daha dene."));
  },
  "task-timer":({minutes})=>{
    taskDraft().deadline=Date.now()+Number(minutes)*60000;
    persist();
    tick();
  },
  "open-review":()=>{
    taskDraft().reviewed=true;
    persist();
    render({chromeOnly:true});
    get("self-form")?.scrollIntoView({block:"nearest"});
  },
  "record-start":startRecording,
  "record-stop":()=>{if (recorder?.state==="recording") recorder.stop();}
};

document.addEventListener("click",event=>{
  const control=event.target.closest("[data-action]");
  if (control && !control.disabled) {
    if (control.dataset.action==="settings") closeMenu();
    actions[control.dataset.action]?.(control.dataset,control,event);
  } else if (!event.target.closest("#sidebar")) closeMenu();
});
document.addEventListener("keydown",event=>{
  if (event.key==="Escape") closeMenu();
  arcade.keyDown(event);
});
dialog.addEventListener("close",()=>{
  const callback=onConfirm;
  onConfirm=null;
  if (dialog.returnValue==="confirm") callback?.();
  dialog.returnValue="";
});
document.addEventListener("input",event=>{
  const control=event.target;
  if (control.dataset.paperAnswer || ["paper-key","paper-wrong","paper-blank"].includes(control.id)) updatePaperInput(control);
  if (control.id==="current-answer") updateAnswer(control.value);
  if (control.id==="library-search") {
    libraryFilters.text=control.value;
    restoreLibraryFilters();
  }
  if (control.id==="production-text" && currentTask()) {
    taskDraft().text=control.value;
    persist();
    const count=get("word-count");
    if (count) {
      const words=wordCount(control.value);
      const target=taskWordTarget(currentTask());
      count.textContent=`${words} / ${target} kelime`;
      const note=get("word-count-note");
      if (note) {
        note.hidden=words>=target;
        note.firstElementChild.textContent=`Taslak şu an ${words} kelime. Önerilen asgari uzunluk ${target} kelime.`;
      }
    }
  }
});
document.addEventListener("change",event=>{
  const control=event.target;
  if (control.id==="paper-book" || control.id==="paper-group") {
    filterFocus=control.id;
    location.hash=paperArchiveUrl(get("paper-book").value,get("paper-group").value);
  }
  if (control.id==="paper-track" || control.id==="paper-level") updatePaperInput(control);
  if (control.id==="paper-pdf" || control.id==="paper-audio") void attachPaperFile(control,control.id.slice(6));
  if (control.id==="profile-range" || control.id==="profile-scope") {
    const view=profileRoute(route[1],route[2],route[3]);
    view[control.id==="profile-range" ? "range" : "scope"]=control.value;
    filterFocus=control.id;
    location.hash=profileUrl(view);
  }
  if (control.id==="library-kind") {
    libraryFilters.kind=control.value;
    restoreLibraryFilters();
  }
  if (control.id==="track") {
    state.track=control.value;
    persist();
    render();
    get("track").focus();
  }
  if (control.name==="answer" && control.type==="radio") updateAnswer(control.value);
  if (control.classList.contains("external-topic")) {
    setRowTopic(control.dataset.attempt,control.dataset.id,control.value);
    notify(control.value ? "Soru türü kaydedildi. Tekrar planın güncellendi." : "Soru türü kaldırıldı.");
    const open=[...main.querySelectorAll(".review")].map(node=>node.open);
    render({chromeOnly:true});
    main.querySelectorAll(".review").forEach((node,index)=>{node.open=Boolean(open[index]);});
    [...main.querySelectorAll(".external-topic")].find(node=>node.dataset.id===control.dataset.id)?.focus();
  }
  if (control.name?.startsWith("criterion-") && currentTask()) {
    (taskDraft().ratings ??= {})[control.name.slice(10)]=control.value;
    persist();
  }
});
document.addEventListener("submit",event=>{
  const form=event.target;
  if (form.id==="confirm-form") return;
  event.preventDefault();
  if (form.id==="settings-form") {
    const values=new FormData(form);
    state.profileName=String(values.get("profile-name") || "").trim();
    state.level=values.get("level");
    state.target=Number(values.get("target"));
    persist();
    dialog.close();
    render();
    notify("Çalışma ayarları güncellendi.");
  }
  if (form.id==="question-form") {
    const active=state.active;
    if (!active || !hasQuestionFeedback(active.mode)) return;
    const id=active.ids[active.index];
    const value=active.answers[id];
    if (active.feedback[id]) return;
    if (!value?.trim()) {
      get("question-error").hidden=false;
      get("question-error").textContent="Önce bir cevap seç veya yaz.";
      return;
    }
    active.feedback[id]=evaluate(id,value).status;
    persist();
    render({chromeOnly:true});
    main.querySelector('[data-action="jump"], [data-action="finish-confirm"]')?.focus({preventScroll:true});
  }
  if (form.id==="external-form") {
    const values=new FormData(form);
    try {
      const source=values.get("source").trim();
      if (!source) throw new Error("Kitap veya test adını gir.");
      go("sonuc/"+compareExternal(source,values.get("skill"),values.get("level"),values.get("mine"),values.get("key")));
    } catch (error) {
      get("external-error").textContent=error.message;
      get("external-error").hidden=false;
    }
  }
  if (form.id==="paper-key-form" || form.id==="paper-report-form") {
    const paper=currentPaper();
    if (!paper) return;
    const method=form.id==="paper-key-form" ? "key" : "report";
    const values=new FormData(form);
    try {
      const id=scorePaper(paper,method,{
        key:values.get("key"),wrong:values.get("wrong"),blank:values.get("blank"),verified:values.get("verified")==="yes"
      });
      if (persistenceFailed) notify("Sonuç bu oturumda görünüyor. Tarayıcı depolamasına kaydedilemedi.");
      go("sonuc/"+id);
    } catch (error) {
      showPaperError(`paper-${method}-error`,error.message);
    }
  }
  if (form.id==="self-form") {
    const task=currentTask();
    if (!task) return;
    const values=new FormData(form);
    const criteria=rubrics(task);
    const improve=criteria.filter((_,index)=>values.get("criterion-"+index)==="improve");
    const id=addAttempt({title:task.title,mode:"self",itemId:task.id,level:task.level,skill:task.skill,
      focusTopic:task.topic,improve,checks:criteria.length-improve.length,
      ...(task.sector ? {sector:task.sector,lessonId:task.lessonId} : {})});
    go("sonuc/"+id);
  }
});
document.addEventListener("loadedmetadata",event=>{
  const audio=event.target;
  if (audio.id==="exercise-audio" && state.active?.id===audio.dataset.session) {
    const position=state.active.audioProgress[audio.dataset.id];
    if (position && position<audio.duration) audio.currentTime=position;
  }
},true);
document.addEventListener("timeupdate",event=>{
  const audio=event.target;
  if (audio.id!=="exercise-audio" || !["exam","placement"].includes(state.active?.mode) || Date.now()-lastAudioSave<1200) return;
  state.active.audioProgress[audio.dataset.id]=audio.currentTime;
  lastAudioSave=Date.now();
  save();
},true);
document.addEventListener("ended",event=>{
  const audio=event.target;
  if (audio.id==="exercise-audio" && ["exam","placement"].includes(state.active?.mode)) {
    state.active.listened[audio.dataset.id]=true;
    persist();
    const control=main.querySelector('[data-action="audio-play"]');
    if (control) {control.disabled=true;control.textContent="Kayıt tamamlandı";}
  }
},true);

window.addEventListener("hashchange",()=>{
  const next=readRoute();
  if (playingArcade() && (next[0]!=="oyun" || next[1]!=="oyna" || next[2]!==route[2])) arcade.leave();
  if (route[0]==="gorev" && (next[0]!=="gorev" || next[1]!==route[1])) clearRecording();
  if (viewingLibrary() && (next[0]!=="profil" || next[1]!=="kaydedilenler")) closeVoicePlayer();
  route=next;
  closeMenu();
  render({focus:!filterFocus});
  if (filterFocus) get(filterFocus)?.focus({preventScroll:true});
  filterFocus="";
});
window.addEventListener("storage",event=>{
  if (event.key!=="bandroute-study-v1" || !event.newValue) return;
  try {
    const previous = state.active?.id;
    const previousRound = state.game.active;
    const previousArcade = arcadeRound();
    Object.assign(state,JSON.parse(event.newValue));
    const nextRound = state.game.active;
    const nextArcade = arcadeRound();
    const gameChanged=previousRound?.id!==nextRound?.id || previousRound?.index!==nextRound?.index ||
      previousRound?.steps.length!==nextRound?.steps.length || previousArcade?.id!==nextArcade?.id ||
      previousArcade?.phase!==nextArcade?.phase || previousArcade?.index!==nextArcade?.index ||
      previousArcade?.steps.length!==nextArcade?.steps.length;
    if (previous!==state.active?.id || (route[0]==="oyun" && gameChanged) || !main.querySelector(":focus")) render();
  } catch {}
});
document.addEventListener("visibilitychange",()=>{
  if (document.hidden) arcade.leave();
  else if (playingArcade()) render({chromeOnly:true});
});
window.addEventListener("pagehide",arcade.leave);
route=readRoute();
render();
setInterval(tick,500);
