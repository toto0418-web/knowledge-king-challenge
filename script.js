const stages = [
 {
  name:"일반 상식 월드",icon:"🌳",desc:"세상에 대한 재미있는 상식",category:"일반 상식",
  mini:{
   type:"parkour",title:"초원 블록 파쿠르",icon:"🧱",biome:"meadow",timeLimit:45,
   desc:"용암과 가시 블록을 피해 점프하며 끝의 보물상자까지 도착하세요!",
   rewardText:"+200점 · 보너스 코인"
  },
  questions:[
   ["지구의 대기 중 가장 큰 비율(약 78%)을 차지하는 기체는 무엇일까요?",["산소","질소","이산화탄소","아르곤"],1,"지구 대기는 질소 약 78%, 산소 약 21%, 아르곤과 이산화탄소 등이 약 1%를 차지해요."],
   ["세계 4대 문명 중 티그리스강과 유프라테스강 유역에서 시작된 문명은?",["이집트 문명","인더스 문명","메소포타미아 문명","황허 문명"],2,"메소포타미아 문명은 두 강 사이의 비옥한 초승달 지대에서 발달했어요."],
   ["유엔(UN)의 본부가 위치해 있는 도시는 어디일까요?",["제네바","뉴욕","런던","빈"],1,"유엔(UN) 본부는 미국 뉴욕 맨해튼에 있으며, 제네바 등에는 주요 산하기구가 있어요."],
   ["빛의 속도는 진공에서 1초에 약 몇 km를 이동할까요?",["약 3,000km","약 30,000km","약 300,000km","약 3,000,000km"],2,"진공에서의 빛의 속도는 초속 약 299,792km로 약 30만 km에 달해요."],
   ["물가 상승으로 인해 화폐의 가치가 떨어지는 경제 현상을 무엇이라 할까요?",["디플레이션","인플레이션","스태그네이션","리세션"],1,"인플레이션은 물가가 전반적으로 지속해서 오르고 돈의 가치가 하락하는 현상이에요."]
  ]
 },
 {
  name:"과학 월드",icon:"🧪",desc:"자연과 우주의 비밀을 찾아라",category:"과학",
  mini:{
   type:"treasure",title:"신비의 숲 보물 수집",icon:"🪙",biome:"forest",timeLimit:30,target:10,
   desc:"제한 시간 30초 동안 숲속을 돌아다니며 코인과 보물상자 10개 이상을 모으세요!",
   rewardText:"+150점 · 수집 코인"
  },
  questions:[
   ["원자핵을 구성하는 입자로, 양성자와 함께 전하를 띠지 않는 이 입자는?",["전자","중성자","광자","이온"],1,"원자핵은 양(+)전하를 띤 양성자와 전하가 없는 중성자로 이루어져 있어요."],
   ["식물의 잎에서 기공을 열고 닫으며 수분 증발과 기체 교환을 조절하는 세포는?",["표피세포","공변세포","체관세포","근모세포"],1,"한 쌍의 공변세포가 팽창하거나 수축하면서 기공을 열고 닫아요."],
   ["물체에 외부 힘이 작용하지 않으면 정지나 등속 직선 운동을 유지하려는 성질은?",["관성","마찰력","부력","원심력"],0,"외부 힘이 작용하지 않을 때 현재 운동 상태를 유지하려는 성질을 관성이라고 해요."],
   ["소리가 공기 중에서보다 물이나 금속 속에서 더 빠르게 전달되는 주된 이유는?",["온도가 더 낮기 때문","빛과 함께 이동하기 때문","매질의 입자가 더 촘촘하기 때문","중력이 더 약하기 때문"],2,"소리는 매질의 진동으로 전달되므로 입자가 촘촘한 액체나 고체에서 더 빨라요."],
   ["적혈구 속에서 산소와 결합해 온몸으로 산소를 운반하는 붉은 단백질 색소는?",["멜라닌","헤모글로빈","인슐린","콜라겐"],1,"철(Fe)을 포함한 헤모글로빈이 산소와 결합하여 온몸의 조직으로 산소를 운반해요."]
  ]
 },
 {
  name:"역사·사회 월드",icon:"🏛️",desc:"우리 역사와 사회를 탐험하자",category:"역사·사회",
  mini:{
   type:"dodge",title:"고대 동굴 몬스터 피하기",icon:"👾",biome:"cave",timeLimit:22,
   desc:"동굴 속에서 다가오는 크리퍼와 슬라임을 피해 제한 시간 동안 살아남으세요!",
   rewardText:"+200점 · 생존 보너스"
  },
  questions:[
   ["고려 시대 서희가 거란 장수 소손녕과의 외교 담판으로 확보한 영토는?",["탐라 3성","강동 6주","동북 9성","압록 4군"],1,"993년 서희는 외교 담판으로 압록강 동쪽의 강동 6주를 획득했어요."],
   ["고려 인종 때 김부식이 고구려·백제·신라의 역사를 기전체로 편찬한 역사서는?",["삼국유사","삼국사기","동국통감","제왕운기"],1,"삼국사기는 1145년 김부식이 편찬한 현존하는 우리나라 최고의 정사예요."],
   ["1919년 3·1 운동의 영향으로 중국 상하이에서 수립된 독립운동의 최고 기관은?",["신민회","대한광복회","대한민국 임시정부","조선의용대"],2,"3·1 운동 이후 독립운동을 이끌기 위해 1919년 상하이에 대한민국 임시정부가 세워졌어요."],
   ["삼권분립에서 입법·행정·사법을 담당하는 국가 기관이 올바르게 짝지어진 것은?",["국회-정부-법원","정부-국회-헌법재판소","대통령-국무총리-검찰","국회-법원-감사원"],0,"삼권분립은 입법부(국회), 행정부(정부), 사법부(법원)가 서로 견제와 균형을 이루는 원리예요."],
   ["18세기 영국에서 증기기관과 방적기의 발명으로 대량 생산 시대를 연 변화는?",["르네상스","종교개혁","산업 혁명","대항해 시대"],2,"18세기 후반 영국에서 일어난 산업 혁명은 사회·경제 구조를 크게 바꾸었어요."]
  ]
 },
 {
  name:"수학 월드",icon:"🔢",desc:"논리와 계산으로 길을 열어라",category:"수학",
  mini:{
   type:"parkour",title:"용암 동굴 파쿠르",icon:"🌋",biome:"lavaCave",timeLimit:45,
   desc:"불타는 용암 동굴의 돌다리를 건너 보물상자까지 점프하세요!",
   rewardText:"+220점 · 보너스 코인"
  },
  questions:[
   ["1부터 20까지의 자연수 중 소수(1과 자기 자신만을 약수로 갖는 수)는 모두 몇 개일까요?",["6개","7개","8개","9개"],2,"1부터 20까지의 소수는 2, 3, 5, 7, 11, 13, 17, 19로 모두 8개예요. (1은 소수가 아니에요!)"],
   ["연속하는 세 홀수의 합이 57일 때, 이 세 수 중 가장 큰 수는 무엇일까요?",["17","19","21","23"],2,"가운데 홀수가 57÷3=19이므로 세 홀수는 17, 19, 21이고 가장 큰 수는 21이에요."],
   ["정오각형의 한 내각의 크기는 몇 도일까요?",["90도","108도","120도","135도"],1,"오각형의 내각의 합은 (5-2)×180=540도이므로 정오각형의 한 내각은 540÷5=108도예요."],
   ["정가 10,000원인 물건을 20% 할인한 뒤, 그 가격에서 10% 추가 할인하면 얼마일까요?",["7,000원","7,200원","7,500원","8,000원"],1,"10,000원의 20% 할인은 8,000원이고, 8,000원에서 10%(800원)를 더 할인하면 7,200원이 돼요."],
   ["시속 60km로 달리는 기차가 1시간 40분 동안 이동한 거리는 몇 km일까요?",["80km","90km","100km","120km"],2,"40분은 2/3시간이므로 60km/h × (1 + 2/3)시간 = 60 + 40 = 100km예요."]
  ]
 },
 {
  name:"영어·국어 월드",icon:"📚",desc:"말과 글의 힘을 키워 보자",category:"국어·영어",
  mini:{
   type:"treasure",title:"고대 유적 보물 수집",icon:"💎",biome:"ruins",timeLimit:30,target:12,
   desc:"제한 시간 30초 동안 용암 함정을 피해 유적의 코인과 보물상자 12개를 모으세요!",
   rewardText:"+180점 · 수집 코인"
  },
  questions:[
   ["다음 중 우리말 맞춤법과 띄어쓰기가 모두 바르게 쓰인 문장은?",["할 수 있는데로 다 해 보자.","오랫만에 친구를 만났다.","금세 일이 끝날 것 같다.","어떻게 해야될지 모르겠다."],2,"'금시에'의 준말은 '금세'가 맞고, 나머지는 '있는 대로', '오랜만에', '해야 될지'가 바른 표기예요."],
   ["사자성어 '어부지리(漁夫之利)'의 뜻으로 가장 알맞은 것은?",["남의 힘을 빌려 성공함","둘이 다투는 사이에 제삼자가 이익을 얻음","노력한 만큼 대가를 얻음","어려울 때 서로 도움"],1,"도요새와 조개가 다투다 어부에게 둘 다 잡혔다는 고사에서 유래한 말이에요."],
   ["영어 관용 표현 'break the ice'의 의미로 가장 알맞은 것은?",["얼음을 깨고 낚시하다","약속을 어기다","어색한 분위기를 깨고 대화를 시작하다","큰 실수를 저지르다"],2,"'break the ice'는 처음 만나 어색하거나 긴장된 분위기를 부드럽게 푸는 것을 뜻해요."],
   ["영어 단어 'prohibit'의 뜻과 가장 가까운 것은 무엇일까요?",["허락하다","금지하다","보호하다","발견하다"],1,"'prohibit'은 법이나 규칙으로 어떤 행동을 '금지하다'라는 뜻의 동사예요."],
   ["먹는 '배'와 타는 '배'처럼 소리는 같지만 뜻이 전혀 다른 단어의 관계는?",["다의어","동음이의어","유의어","반의어"],1,"소리는 같지만 서로 연관 없는 다른 뜻을 가진 낱말을 동음이의어라고 해요."]
  ]
 },
 {
  name:"최종 보스 월드",icon:"🐉",desc:"모든 지식을 모아 최종 도전!",category:"종합 상식",
  mini:{
   type:"dodge",title:"드래곤 성채 생존전",icon:"🐉",biome:"bossCave",timeLimit:25,
   desc:"보스 몬스터와 동굴 박쥐들의 공격을 피하며 25초 동안 끝까지 버티세요!",
   rewardText:"+250점 · 보스 코인"
  },
  questions:[
   ["지구의 자전축은 공전 궤도면의 수직 방향에 대해 약 몇 도 기울어져 있을까요?",["약 12.5도","약 23.5도","약 45도","약 66.5도"],1,"지구의 자전축은 약 23.5도 기울어진 채 공전하기 때문에 계절 변화가 생겨요."],
   ["컴퓨터에서 데이터를 표현하는 단위 중 1바이트(Byte)는 몇 비트(bit)일까요?",["4비트","8비트","16비트","32비트"],1,"1비트는 0 또는 1을 저장하고, 8개의 비트가 모여 1바이트(256가지 값)를 이루어요."],
   ["아르키메데스가 발견했다고 전해지는, 물체가 유체 속에서 위로 받는 힘의 원리는?",["만유인력의 법칙","부력의 원리","작용·반작용의 법칙","파스칼의 원리"],1,"유체 속 물체는 자신이 밀어낸 유체의 무게만큼 위쪽으로 부력을 받아요."],
   ["세계에서 가장 깊은 해구로, 수심이 약 11,000m에 이르는 태평양의 해구는?",["마리아나 해구","일본 해구","필리핀 해구","통가 해구"],0,"서태평양에 있는 마리아나 해구(챌린저 해연)는 지구에서 가장 깊은 바다 지점이에요."],
   ["화학 원소 기호 'Au'가 나타내는 금속 원소는 무엇일까요?",["은(Silver)","알루미늄(Aluminum)","금(Gold)","구리(Copper)"],2,"'Au'는 라틴어 'Aurum(빛나는 새벽)'에서 유래한 금의 원소 기호예요."]
  ]
 }
];

const $ = id => document.getElementById(id);
const screens = ["homeScreen","stageScreen","gameScreen","miniIntroScreen","miniGameScreen","miniFailScreen","resultScreen","gameOverScreen"];
let currentStage = 0, questions = [], qIndex = 0, score = 0, lives = 3, combo = 0, bestCombo = 0, correct = 0, wrong = 0;
let answered = false, soundOn = true, used = {hint:false,fifty:false,life:false}, toastTimer = null, bannerTimer = null;
let lastMiniScore = 0, lastMiniCoins = 0;

function loadProgress(){
 try{
  const raw = JSON.parse(localStorage.getItem("kk_progress"));
  if(!raw || typeof raw !== "object") return {unlocked:0,best:0,coins:0,stages:{}};
  return {
   unlocked: Number.isFinite(raw.unlocked) ? raw.unlocked : 0,
   best: Number.isFinite(raw.best) ? raw.best : 0,
   coins: Number.isFinite(raw.coins) ? raw.coins : 0,
   stages: raw.stages && typeof raw.stages === "object" ? raw.stages : {}
  };
 }catch(e){
  return {unlocked:0,best:0,coins:0,stages:{}};
 }
}
let progress = loadProgress();

function computeTotalKnowledgeScore(){
 let sum = 0;
 for(let i = 0; i < stages.length; i++){
  const st = progress.stages[i];
  if(st && Number.isFinite(st.best)) sum += st.best;
 }
 return Math.max(sum, progress.best || 0);
}

function save(){
 progress.best = computeTotalKnowledgeScore();
 try{ localStorage.setItem("kk_progress", JSON.stringify(progress)); }catch(e){}
 updateTopStats();
}

function updateTopStats(){
 $("topCoins").textContent = progress.coins || 0;
 $("topTotal").textContent = computeTotalKnowledgeScore();
}

function showScreen(id){
 if(id !== "miniGameScreen") stopMiniGame();
 screens.forEach(s => $(s).classList.toggle("active", s === id));
}

function toast(msg){
 $("toast").textContent = msg;
 $("toast").classList.add("show");
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => $("toast").classList.remove("show"), 1900);
}

function miniBanner(msg){
 const b = $("miniBanner");
 if(!b) return;
 b.textContent = msg;
 b.classList.add("show");
 clearTimeout(bannerTimer);
 bannerTimer = setTimeout(() => b.classList.remove("show"), 1500);
}

function renderLives(){
 const safeLives = Math.max(0, Math.min(3, lives));
 $("lives").textContent = "❤️ ".repeat(safeLives) + "🖤 ".repeat(3 - safeLives);
}

// 8-bit Pixel Web Audio Synthesizer
let audioCtx = null;
function getAudioCtx(){
 if(!audioCtx){
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if(Ctx) audioCtx = new Ctx();
 }
 if(audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
 return audioCtx;
}

function beep(freq = 520, duration = .09, type = "square", vol = .045){
 if(!soundOn) return;
 try{
  const c = getAudioCtx();
  if(!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.connect(g); g.connect(c.destination);
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(.001, c.currentTime + duration);
  o.start();
  o.stop(c.currentTime + duration);
 }catch(e){}
}

const sfx = {
 jump(){ beep(340, .08, "square", .04); setTimeout(() => beep(520, .09, "square", .035), 40); },
 dash(){ beep(460, .06, "triangle", .045); setTimeout(() => beep(640, .06, "triangle", .035), 35); },
 coin(){ beep(880, .06, "square", .04); setTimeout(() => beep(1180, .1, "square", .04), 50); },
 chest(){ beep(660, .07, "square", .045); setTimeout(() => beep(880, .07, "square", .045), 60); setTimeout(() => beep(1320, .14, "square", .045), 120); },
 hurt(){ beep(190, .12, "sawtooth", .055); setTimeout(() => beep(130, .16, "sawtooth", .05), 80); },
 win(){ [523,659,784,1046].forEach((f, idx) => setTimeout(() => beep(f, .13, "square", .045), idx * 90)); },
 fail(){ [330,277,220,165].forEach((f, idx) => setTimeout(() => beep(f, .15, "sawtooth", .045), idx * 110)); }
};

function shuffle(arr){
 let a = [...arr];
 for(let i = a.length - 1; i > 0; i--){
  let j = Math.floor(Math.random() * (i + 1));
  [a[i], a[j]] = [a[j], a[i]];
 }
 return a;
}

function renderStages(){
 const totalScore = computeTotalKnowledgeScore();
 $("homeBest").textContent = totalScore;
 updateTopStats();
 $("stageGrid").innerHTML = "";
 stages.forEach((s, i) => {
  const unlocked = i <= progress.unlocked, st = progress.stages[i] || {};
  const b = document.createElement("button");
  b.className = "stage-card" + (unlocked ? "" : " locked");
  b.disabled = !unlocked;
  b.innerHTML = `<div class="stage-art">${unlocked ? s.icon : "🔒"}<span class="stage-mini-badge">${s.mini.icon} ${s.mini.title}</span></div><div class="stage-info"><strong>${i + 1}. ${s.name}</strong><small>${s.desc}</small><div class="stage-foot"><span>${unlocked ? (st.stars ? "⭐".repeat(st.stars) : "도전 가능") : "잠김"}</span><span>최고 ${st.best || 0}점</span></div></div>`;
  b.addEventListener("click", () => startStage(i));
  $("stageGrid").appendChild(b);
 });
}

function startStage(i){
 currentStage = i;
 questions = shuffle(stages[i].questions);
 qIndex = 0; score = 0; lives = 3; combo = 0; bestCombo = 0; correct = 0; wrong = 0;
 answered = false; used = {hint:false,fifty:false,life:false};
 lastMiniScore = 0; lastMiniCoins = 0;
 showScreen("gameScreen");
 renderQuestion();
}

function renderQuestion(){
 let q = questions[qIndex];
 answered = false;
 $("player").textContent = "🧑‍🚀";
 $("stageName").textContent = stages[currentStage].name;
 $("scoreValue").textContent = score;
 $("questionCount").textContent = `문제 ${qIndex + 1} / 5`;
 $("questionNumber").textContent = `QUESTION ${String(qIndex + 1).padStart(2, "0")}`;
 $("categoryTag").textContent = stages[currentStage].category;
 $("questionText").textContent = q[0];
 renderLives();
 $("combo").textContent = `🔥 콤보 ${combo}`;
 $("progressBar").style.width = ((qIndex) / 5 * 100) + "%";
 $("feedback").textContent = "정답을 선택하세요!";
 $("feedback").className = "feedback";
 $("nextBtn").disabled = true;
 $("nextBtn").innerHTML = qIndex === 4 ? "미니게임 입장 <span>▶</span>" : "다음 문제 <span>▶</span>";
 $("nextBtn").onclick = nextQuestion;
 $("hintBtn").disabled = used.hint;
 $("fiftyBtn").disabled = used.fifty;
 $("lifeBtn").disabled = used.life || lives === 3;
 let grid = $("answerGrid");
 grid.innerHTML = "";
 q[1].forEach((a, j) => {
  let b = document.createElement("button");
  b.className = "answer-btn";
  b.innerHTML = `<span class="letter">${"ABCD"[j]}</span>${a}`;
  b.addEventListener("click", () => chooseAnswer(j, b));
  grid.appendChild(b);
 });
}

function chooseAnswer(choice, button){
 if(answered) return;
 answered = true;
 let q = questions[qIndex], buttons = [...$("answerGrid").children], ok = choice === q[2];
 buttons.forEach((b, i) => { b.disabled = true; if(i === q[2]) b.classList.add("correct"); });
 if(ok){
  correct++; combo++; bestCombo = Math.max(bestCombo, combo);
  let gained = 100 + (combo > 0 && combo % 3 === 0 ? 100 : 0);
  score += gained;
  button.classList.add("correct");
  $("feedback").textContent = `정답이에요! +${gained}점 — ${q[3]}`;
  $("feedback").className = "feedback good";
  $("player").textContent = "😎";
  beep(760, .14);
  if(combo % 3 === 0) toast("🔥 3연속 정답! 보너스 100점!");
 } else {
  wrong++; lives--; combo = 0;
  button.classList.add("wrong");
  $("feedback").textContent = `아쉬워요! 정답은 ${"ABCD"[q[2]]}. ${q[3]}`;
  $("feedback").className = "feedback bad";
  $("player").textContent = "😵";
  beep(180, .2);
 }
 $("scoreValue").textContent = score;
 renderLives();
 $("combo").textContent = `🔥 콤보 ${combo}`;
 $("progressBar").style.width = ((qIndex + 1) / 5 * 100) + "%";
 $("nextBtn").disabled = false;
 $("hintBtn").disabled = true;
 $("fiftyBtn").disabled = true;
 if(lives <= 0){
  $("lifeBtn").disabled = true;
  $("nextBtn").innerHTML = "결과 확인 <span>▶</span>";
  $("nextBtn").onclick = () => gameOver();
 } else {
  $("nextBtn").onclick = nextQuestion;
 }
}

function nextQuestion(){
 if(!answered) return;
 if(lives <= 0){ gameOver(); return; }
 if(qIndex < 4){
  qIndex++;
  $("player").textContent = "🧑‍🚀";
  renderQuestion();
 } else {
  openMiniIntro();
 }
}

function openMiniIntro(){
 const m = stages[currentStage].mini;
 $("miniIntroIcon").textContent = m.icon;
 $("miniIntroTitle").textContent = m.title;
 $("miniIntroDesc").textContent = m.desc;
 $("miniIntroQuizScore").textContent = score + "점";
 $("miniIntroTime").textContent = m.timeLimit + "초";
 $("miniIntroReward").textContent = m.rewardText;
 if(m.type === "parkour"){
  $("miniIntroControls").innerHTML = "PC: <b>← → / A D</b> 이동 · <b>스페이스바 / ↑ / W</b> 점프<br>모바일: 화면 좌우 방향키와 점프 버튼 사용";
 } else {
  $("miniIntroControls").innerHTML = "PC: <b>방향키 또는 WASD</b> 4방향 이동 · <b>스페이스바</b> 대시<br>모바일: 화면 방향키와 점프(대시) 버튼 사용";
 }
 showScreen("miniIntroScreen");
 sfx.chest();
}

function finishStage(miniBonusScore, miniCoinsEarned){
 lastMiniScore = miniBonusScore;
 lastMiniCoins = miniCoinsEarned;
 const totalStageScore = score + miniBonusScore;
 const stars = totalStageScore >= 700 ? 3 : totalStageScore >= 450 ? 2 : 1;
 const old = progress.stages[currentStage] || {};
 progress.stages[currentStage] = {
  best: Math.max(old.best || 0, totalStageScore),
  quizBest: Math.max(old.quizBest || 0, score),
  miniBest: Math.max(old.miniBest || 0, miniBonusScore),
  stars: Math.max(old.stars || 0, stars),
  cleared: true
 };
 progress.coins = (progress.coins || 0) + miniCoinsEarned;
 if(currentStage < stages.length - 1){
  progress.unlocked = Math.max(progress.unlocked, currentStage + 1);
 }
 save();

 $("resultTitle").textContent = currentStage === 5 ? "🎉 전설의 지식왕 탄생!" : "월드 클리어!";
 $("stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
 $("resultScore").textContent = totalStageScore;
 $("resultQuizScore").textContent = score + "점";
 $("resultMiniScore").textContent = "+" + miniBonusScore + "점";
 $("resultCoins").textContent = "🪙 +" + miniCoinsEarned;
 $("resultTotalKing").textContent = "👑 " + computeTotalKnowledgeScore();
 $("correctCount").textContent = correct;
 $("wrongCount").textContent = wrong;
 $("bestCombo").textContent = bestCombo;
 $("resultMessage").textContent = currentStage === 5
  ? "6개 월드의 퀴즈와 미니게임을 모두 정복했어요! 당신이 바로 지식왕입니다!"
  : "퀴즈와 미니게임을 모두 통과했어요! 다음 월드가 열렸습니다.";
 $("resultNextBtn").style.display = currentStage === 5 ? "none" : "inline-block";
 $("resultNextBtn").innerHTML = "다음 월드 <span>▶</span>";
 showScreen("resultScreen");
 renderStages();
 sfx.win();
}

function failMiniGame(reason, miniScoreEarned, miniCoinsEarned){
 stopMiniGame();
 lastMiniScore = miniScoreEarned;
 lastMiniCoins = miniCoinsEarned;
 $("miniFailReason").textContent = reason;
 $("miniFailQuizScore").textContent = score + "점";
 $("miniFailCoins").textContent = "🪙 " + miniCoinsEarned;
 $("miniFailMiniScore").textContent = miniScoreEarned + "점";
 showScreen("miniFailScreen");
 sfx.fail();
}

function gameOver(){ showScreen("gameOverScreen"); sfx.fail(); }

// Quiz item buttons & navigation
$("hintBtn").onclick = () => {
 if(used.hint || answered) return;
 used.hint = true;
 let q = questions[qIndex];
 $("feedback").textContent = "💡 힌트: " + q[3];
 $("feedback").className = "feedback";
 $("hintBtn").disabled = true;
 toast("힌트를 사용했어요!");
};
$("fiftyBtn").onclick = () => {
 if(used.fifty || answered) return;
 used.fifty = true;
 let q = questions[qIndex], wrongIndexes = shuffle([0,1,2,3].filter(x => x !== q[2])).slice(0, 2);
 wrongIndexes.forEach(i => {
  $("answerGrid").children[i].disabled = true;
  $("answerGrid").children[i].style.visibility = "hidden";
 });
 $("fiftyBtn").disabled = true;
 toast("오답 2개를 제거했어요!");
};
$("lifeBtn").onclick = () => {
 if(used.life || lives >= 3 || lives <= 0) return;
 used.life = true;
 lives++;
 renderLives();
 $("lifeBtn").disabled = true;
 toast("생명 1개를 회복했어요!");
};
$("nextBtn").onclick = nextQuestion;
$("startBtn").onclick = () => startStage(Math.min(progress.unlocked || 0, stages.length - 1));
$("continueBtn").onclick = () => { renderStages(); showScreen("stageScreen"); };
$("quitBtn").onclick = () => { renderStages(); showScreen("stageScreen"); };
$("miniStartBtn").onclick = () => startMiniGame();
$("miniQuitBtn").onclick = () => { stopMiniGame(); renderStages(); showScreen("stageScreen"); };
$("miniRetryBtn").onclick = () => startMiniGame();
$("miniFailFullRetryBtn").onclick = () => startStage(currentStage);
$("resultNextBtn").onclick = () => startStage(Math.min(5, currentStage + 1));
$("retryBtn").onclick = () => startStage(currentStage);
$("gameOverRetry").onclick = () => startStage(currentStage);
document.querySelectorAll("[data-screen]").forEach(b => b.onclick = () => {
 stopMiniGame(); renderStages(); showScreen(b.dataset.screen);
});
$("soundToggle").onclick = () => {
 soundOn = !soundOn;
 $("soundToggle").textContent = soundOn ? "🔊 사운드 ON" : "🔇 사운드 OFF";
 if(soundOn) beep();
};
$("padToggleBtn").onclick = () => {
 $("touchControls").classList.toggle("force-show");
};

// =========================================================================
// MINECRAFT-STYLE PIXEL MINI-GAME ENGINE (3 PLAYABLE MODES)
// =========================================================================
const TILE = 32, CW = 640, CH = 384, COLS = 20, ROWS = 12;
const canvas = $("miniCanvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const keys = {left:false, right:false, up:false, down:false, jump:false};
const touchKeys = {left:false, right:false, up:false, down:false, jump:false};
let jumpEdge = false; // single-press trigger for jump/dash

function held(dir){ return !!(keys[dir] || touchKeys[dir]); }
function clearInput(){
 for(const k in keys) keys[k] = false;
 for(const k in touchKeys) touchKeys[k] = false;
 jumpEdge = false;
 document.querySelectorAll(".pad-btn, .jump-btn").forEach(el => el.classList.remove("active"));
}

const keyMap = {
 ArrowLeft:"left", KeyA:"left",
 ArrowRight:"right", KeyD:"right",
 ArrowUp:"up", KeyW:"up",
 ArrowDown:"down", KeyS:"down",
 Space:"jump"
};

window.addEventListener("keydown", e => {
 if(!$("miniGameScreen").classList.contains("active")) return;
 const dir = keyMap[e.code];
 if(!dir) return;
 e.preventDefault();
 if((dir === "jump" || dir === "up") && !keys[dir]) jumpEdge = true;
 keys[dir] = true;
});

window.addEventListener("keyup", e => {
 const dir = keyMap[e.code];
 if(dir) keys[dir] = false;
});
window.addEventListener("blur", clearInput);

document.querySelectorAll("[data-dir]").forEach(btn => {
 const dir = btn.dataset.dir;
 const press = e => {
  e.preventDefault();
  if(!touchKeys[dir]) jumpEdge = jumpEdge || dir === "jump" || dir === "up";
  touchKeys[dir] = true;
  btn.classList.add("active");
 };
 const release = e => {
  if(e) e.preventDefault();
  touchKeys[dir] = false;
  btn.classList.remove("active");
 };
 btn.addEventListener("pointerdown", press);
 btn.addEventListener("pointerup", release);
 btn.addEventListener("pointercancel", release);
 btn.addEventListener("pointerleave", release);
});

let mg = null, mgRaf = null, mgLast = 0;

function stopMiniGame(){
 if(mgRaf){ cancelAnimationFrame(mgRaf); mgRaf = null; }
 mg = null;
 clearInput();
}

function rectOverlap(a, b){
 return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function addParticle(x, y, color, count = 6, speed = 80){
 if(!mg) return;
 for(let i = 0; i < count; i++){
  const ang = Math.random() * Math.PI * 2;
  const sp = (0.4 + Math.random() * 0.8) * speed;
  mg.particles.push({
   x, y,
   vx: Math.cos(ang) * sp,
   vy: Math.sin(ang) * sp - 20,
   life: 0.35 + Math.random() * 0.25,
   maxLife: 0.6,
   size: 3 + Math.floor(Math.random() * 3),
   color
  });
 }
}

// Procedural Pixel Art Drawing
function drawBlock(type, x, y, t){
 const px = Math.round(x), py = Math.round(y);
 if(type === "grass"){
  ctx.fillStyle = "#8b5e3c"; ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#70482b"; ctx.fillRect(px+4, py+14, 6, 4); ctx.fillRect(px+18, py+22, 6, 4);
  ctx.fillStyle = "#a2724a"; ctx.fillRect(px+20, py+12, 4, 4); ctx.fillRect(px+8, py+24, 4, 4);
  ctx.fillStyle = "#5aa443"; ctx.fillRect(px, py, TILE, 10);
  ctx.fillStyle = "#84cc58"; ctx.fillRect(px, py, TILE, 4);
  ctx.fillStyle = "#468634"; ctx.fillRect(px+6, py+7, 6, 4); ctx.fillRect(px+20, py+8, 8, 4);
 } else if(type === "dirt"){
  ctx.fillStyle = "#8b5e3c"; ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#70482b"; ctx.fillRect(px+3, py+5, 6, 5); ctx.fillRect(px+18, py+16, 7, 5);
  ctx.fillStyle = "#a4744b"; ctx.fillRect(px+16, py+6, 5, 4); ctx.fillRect(px+6, py+21, 6, 5);
 } else if(type === "stone"){
  ctx.fillStyle = "#7c8288"; ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#969ca2"; ctx.fillRect(px+2, py+2, 13, 12); ctx.fillRect(px+17, py+16, 13, 13);
  ctx.fillStyle = "#5f646a"; ctx.fillRect(px, py+15, TILE, 2); ctx.fillRect(px+15, py, 2, 15); ctx.fillRect(px+9, py+17, 2, 15);
 } else if(type === "cave"){
  ctx.fillStyle = "#404550"; ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#555c6a"; ctx.fillRect(px+2, py+2, 12, 11); ctx.fillRect(px+16, py+17, 13, 12);
  ctx.fillStyle = "#2b2f38"; ctx.fillRect(px, py+15, TILE, 2); ctx.fillRect(px+14, py, 2, 16);
 } else if(type === "wood"){
  ctx.fillStyle = "#a3703f"; ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#bd864e"; ctx.fillRect(px+2, py+2, 28, 6); ctx.fillRect(px+2, py+17, 28, 6);
  ctx.fillStyle = "#764d28"; ctx.fillRect(px, py+15, TILE, 2); ctx.fillRect(px, py+30, TILE, 2); ctx.fillRect(px+15, py, 2, 15);
 } else if(type === "leaf"){
  ctx.fillStyle = "#3f7d32"; ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#57a645"; ctx.fillRect(px+3, py+3, 8, 8); ctx.fillRect(px+18, py+6, 9, 8); ctx.fillRect(px+8, py+18, 10, 9);
  ctx.fillStyle = "#2b5922"; ctx.fillRect(px+14, py+14, 6, 6); ctx.fillRect(px+22, py+22, 6, 6);
  ctx.fillStyle = "#6e4b2b"; ctx.fillRect(px+13, py+26, 6, 6);
 } else if(type === "lava"){
  ctx.fillStyle = "#dc3e1d"; ctx.fillRect(px, py, TILE, TILE);
  const shift = Math.floor(t * 4) % 8;
  ctx.fillStyle = "#ff851b"; ctx.fillRect(px+2+shift%4, py+4, 10, 8); ctx.fillRect(px+14, py+18-(shift%4), 12, 8);
  ctx.fillStyle = "#ffd633"; ctx.fillRect(px+6, py+6, 5, 4); ctx.fillRect(px+18, py+20-(shift%3), 6, 4);
 } else if(type === "spike"){
  ctx.fillStyle = "#292735";
  ctx.fillRect(px+3, py+22, 10, 10); ctx.fillRect(px+19, py+22, 10, 10);
  ctx.fillRect(px+5, py+12, 6, 10); ctx.fillRect(px+21, py+12, 6, 10);
  ctx.fillStyle = "#8f6bd6";
  ctx.fillRect(px+7, py+6, 2, 8); ctx.fillRect(px+23, py+6, 2, 8);
 }
}

function drawChest(x, y, t, isGoal){
 const px = Math.round(x), py = Math.round(y + (isGoal ? Math.sin(t * 4) * 2 : 0));
 if(isGoal){
  ctx.fillStyle = "rgba(255, 224, 92, 0.25)";
  ctx.fillRect(px - 4, py - 4, 34, 34);
 }
 ctx.fillStyle = "#7a4a22"; ctx.fillRect(px+2, py+4, 24, 22);
 ctx.fillStyle = "#b57439"; ctx.fillRect(px+4, py+6, 20, 18);
 ctx.fillStyle = "#4d2f17"; ctx.fillRect(px+2, py+13, 24, 3);
 ctx.fillStyle = "#ffd447"; ctx.fillRect(px+11, py+11, 6, 7);
 ctx.fillStyle = "#fff5b8"; ctx.fillRect(px+12, py+12, 2, 2);
}

function drawCoin(x, y, t){
 const bob = Math.sin(t * 6 + x * 0.1) * 2;
 const px = Math.round(x), py = Math.round(y + bob);
 ctx.fillStyle = "#c98b18"; ctx.fillRect(px+3, py+2, 12, 14);
 ctx.fillStyle = "#ffd73b"; ctx.fillRect(px+5, py+3, 8, 12);
 ctx.fillStyle = "#fff8b8"; ctx.fillRect(px+7, py+5, 3, 6);
}

function drawTorch(x, y, t){
 const px = Math.round(x), py = Math.round(y);
 ctx.fillStyle = "#6e4726"; ctx.fillRect(px+13, py+12, 6, 16);
 const flick = Math.sin(t * 14 + x) > 0 ? 1 : 0;
 ctx.fillStyle = "#ff7a1a"; ctx.fillRect(px+11, py+5+flick, 10, 8);
 ctx.fillStyle = "#ffe552"; ctx.fillRect(px+13, py+7+flick, 6, 5);
}

function drawPlayer(p, t){
 if(p.invuln > 0 && Math.floor(t * 18) % 2 === 0) return;
 const px = Math.round(p.x), py = Math.round(p.y);
 const moving = Math.abs(p.vx) > 15 || Math.abs(p.vy) > 15;
 const walk = moving ? Math.sin(t * 18) * 3 : 0;
 // Shadow
 ctx.fillStyle = "rgba(0,0,0,0.22)";
 ctx.fillRect(px + 2, py + p.h - 2, p.w - 4, 4);
 // Legs
 ctx.fillStyle = "#324c8a";
 ctx.fillRect(px + 4, py + 19 + (walk > 0 ? -1 : 1), 6, 7);
 ctx.fillRect(px + 14, py + 19 + (walk < 0 ? -1 : 1), 6, 7);
 // Body tunic
 ctx.fillStyle = p.dashTime > 0 ? "#ffe05c" : "#3da6a0";
 ctx.fillRect(px + 3, py + 10, 18, 10);
 ctx.fillStyle = "#2c7c77";
 ctx.fillRect(px + 3, py + 17, 18, 3);
 // Head
 ctx.fillStyle = "#f2c197";
 ctx.fillRect(px + 4, py + 1, 16, 10);
 // Explorer Cap
 ctx.fillStyle = "#5aa443";
 ctx.fillRect(px + 3, py - 2, 18, 5);
 ctx.fillStyle = "#ffd447";
 ctx.fillRect(px + 9, py - 1, 6, 3);
 // Eyes
 const eyeOffset = p.dir < 0 ? -2 : 2;
 ctx.fillStyle = "#1b2820";
 ctx.fillRect(px + 7 + eyeOffset, py + 5, 2, 3);
 ctx.fillRect(px + 13 + eyeOffset, py + 5, 2, 3);
}

function drawMonster(m, t){
 const px = Math.round(m.x), py = Math.round(m.y + Math.sin(t * 8 + m.seed) * 2);
 if(m.type === "creeper"){
  ctx.fillStyle = "#48a63c"; ctx.fillRect(px, py, m.w, m.h);
  ctx.fillStyle = "#6bc75a"; ctx.fillRect(px+3, py+2, 6, 5); ctx.fillRect(px+16, py+14, 5, 6);
  ctx.fillStyle = "#142412";
  ctx.fillRect(px+5, py+6, 4, 4); ctx.fillRect(px+15, py+6, 4, 4);
  ctx.fillRect(px+9, py+11, 6, 4);
  ctx.fillRect(px+7, py+14, 3, 5); ctx.fillRect(px+14, py+14, 3, 5);
 } else if(m.type === "slime"){
  ctx.fillStyle = "#4ec9b0"; ctx.fillRect(px+1, py+4, m.w-2, m.h-4);
  ctx.fillStyle = "#8ceee0"; ctx.fillRect(px+4, py+6, m.w-8, 5);
  ctx.fillStyle = "#103b34"; ctx.fillRect(px+6, py+11, 3, 4); ctx.fillRect(px+15, py+11, 3, 4);
 } else if(m.type === "bat"){
  const flap = Math.sin(t * 20 + m.seed) > 0 ? 4 : -2;
  ctx.fillStyle = "#5c3b80";
  ctx.fillRect(px-4, py+6+flap, 8, 6); ctx.fillRect(px+m.w-4, py+6+flap, 8, 6);
  ctx.fillStyle = "#7a52a8"; ctx.fillRect(px+3, py+4, m.w-6, m.h-6);
  ctx.fillStyle = "#ff4f5e"; ctx.fillRect(px+7, py+9, 3, 3); ctx.fillRect(px+14, py+9, 3, 3);
 } else if(m.type === "boss"){
  ctx.fillStyle = "#261a38"; ctx.fillRect(px, py, m.w, m.h);
  ctx.fillStyle = "#432c63"; ctx.fillRect(px+4, py+4, m.w-8, m.h-8);
  ctx.fillStyle = "#ff3864";
  ctx.fillRect(px+7, py+10, 6, 5); ctx.fillRect(px+m.w-13, py+10, 6, 5);
  ctx.fillStyle = "#ffd447";
  ctx.fillRect(px+10, py+2, 4, 5); ctx.fillRect(px+m.w-14, py+2, 4, 5);
 }
}

// ---------------- MINI-GAME STARTUP ----------------
function startMiniGame(){
 stopMiniGame();
 const cfg = stages[currentStage].mini;
 $("miniStageName").textContent = stages[currentStage].name;
 $("miniModeLabel").textContent = cfg.title;
 showScreen("miniGameScreen");

 if(cfg.type === "parkour") initParkour(cfg);
 else if(cfg.type === "treasure") initTreasure(cfg);
 else initDodge(cfg);

 mgLast = performance.now();
 updateMiniHud();
 miniBanner(`${cfg.icon} ${cfg.title} 시작!`);
 mgRaf = requestAnimationFrame(loopMiniGame);
}

function updateMiniHud(){
 if(!mg) return;
 $("miniTimer").textContent = Math.max(0, Math.ceil(mg.timeLeft));
 const h = Math.max(0, Math.min(3, mg.hearts));
 $("miniHearts").textContent = "❤️ ".repeat(h) + "🖤 ".repeat(3 - h);
 $("miniCoins").textContent = mg.coins;
 $("miniScore").textContent = mg.score;
 $("miniGoal").textContent = mg.goalText();
}

function loopMiniGame(now){
 if(!mg) return;
 const dt = Math.min(0.05, Math.max(0.001, (now - mgLast) / 1000));
 mgLast = now;
 mg.time += dt;
 mg.timeLeft -= dt;

 if(mg.player.invuln > 0) mg.player.invuln = Math.max(0, mg.player.invuln - dt);
 if(mg.player.dashCd > 0) mg.player.dashCd = Math.max(0, mg.player.dashCd - dt);
 if(mg.player.dashTime > 0) mg.player.dashTime = Math.max(0, mg.player.dashTime - dt);

 mg.update(dt);
 // Update particles
 for(let i = mg.particles.length - 1; i >= 0; i--){
  const pt = mg.particles[i];
  pt.x += pt.vx * dt;
  pt.y += pt.vy * dt;
  pt.vy += 180 * dt;
  pt.life -= dt;
  if(pt.life <= 0) mg.particles.splice(i, 1);
 }

 jumpEdge = false;
 if(!mg) return;
 mg.draw();
 updateMiniHud();
 mgRaf = requestAnimationFrame(loopMiniGame);
}

// ---------------- MODE 1: BLOCK PARKOUR ----------------
function initParkour(cfg){
 // 46 cols x 12 rows. Legend: .=air, G=grass, D=dirt, S=stone, C=cave, W=wood, L=lava, ^=spike, o=coin, X=goal chest, T=torch
 const meadowMap = [
  "..............................................",
  "..............................................",
  "..............................................",
  "..............................................",
  ".......................o..o...................",
  "..........o..o........GGGGGG.....o..o.........",
  ".....o...WWWWW..................WWWWWW.....X..",
  "....GGG............^......................GGGG",
  "...........GGG....GGGG........GGG........GGGGG",
  "GGGGGGG..GGGGGGG..GGGGGGG...GGGGGGG...GGGGGGGG",
  "DDDDDDDLLDDDDDDDLLDDDDDDDLLLDDDDDDDLLLDDDDDDDD",
  "DDDDDDDLLDDDDDDDLLDDDDDDDLLLDDDDDDDLLLDDDDDDDD"
 ];
 const lavaCaveMap = [
  "..............................................",
  "..T......T......T......T......T......T......T.",
  "..............................................",
  "..............................................",
  "...................o..o.......................",
  ".........o..o.....CCCCCC......o..o............",
  "...o....WWWWWW...............WWWWWW........X..",
  "..CCC............^........................CCCC",
  "........CCCCCCC..CCCCCC.....CCCCCCCC....^CCCCC",
  "CCCCCC..CCCCCCCC.CCCCCCC....CCCCCCCC...CCCCCCC",
  "CCCCCCLLCCCCCCCCLLCCCCCCLLLLCCCCCCCCLLLCCCCCCC",
  "CCCCCCLLCCCCCCCCLLCCCCCCLLLLCCCCCCCCLLLCCCCCCC"
 ];
 const raw = cfg.biome === "lavaCave" ? lavaCaveMap : meadowMap;
 const grid = raw.map(r => r.split(""));
 const cols = grid[0].length;
 const solidSet = new Set(["G","D","S","C","W"]);
 const coinItems = [], torches = [];
 let goal = {x: 43 * TILE + 2, y: 6 * TILE + 6, w: 28, h: 26};

 for(let r = 0; r < ROWS; r++){
  for(let c = 0; c < cols; c++){
   const ch = grid[r][c];
   if(ch === "o"){ coinItems.push({x: c * TILE + 7, y: r * TILE + 7, w: 18, h: 18, taken:false}); grid[r][c] = "."; }
   else if(ch === "X"){ goal = {x: c * TILE + 2, y: r * TILE + 6, w: 28, h: 26}; grid[r][c] = "."; }
   else if(ch === "T"){ torches.push({x: c * TILE, y: r * TILE}); grid[r][c] = "."; }
  }
 }

 mg = {
  type:"parkour", biome:cfg.biome, time:0, timeLeft:cfg.timeLimit, hearts:3, coins:0, score:0,
  cols, grid, coinItems, torches, goal, particles:[], camX:0,
  player:{x: 1 * TILE + 4, y: 7 * TILE, w:24, h:26, vx:0, vy:0, dir:1, onGround:false, coyote:0, invuln:0, dashTime:0, dashCd:0, safeX: 1 * TILE + 4, safeY: 7 * TILE},
  goalText(){ return "목표: 보물상자 도착"; },
  update(dt){
   const p = this.player;
   const move = (held("right") ? 1 : 0) - (held("left") ? 1 : 0);
   if(move !== 0) p.dir = move;
   p.vx = move * 215;

   if(p.onGround) p.coyote = 0.11;
   else p.coyote = Math.max(0, p.coyote - dt);

   if((jumpEdge || held("jump") || held("up")) && p.coyote > 0){
    p.vy = -475;
    p.onGround = false;
    p.coyote = 0;
    addParticle(p.x + p.w/2, p.y + p.h, "#dfe8c5", 5, 55);
    sfx.jump();
   }

   p.vy = Math.min(720, p.vy + 1280 * dt);

   // Move X + tile collision
   p.x += p.vx * dt;
   p.x = Math.max(0, Math.min(this.cols * TILE - p.w, p.x));
   this.resolveTiles(true);

   // Move Y + tile collision
   p.y += p.vy * dt;
   p.onGround = false;
   this.resolveTiles(false);

   // Record safe respawn platform
   if(p.onGround){
    const cMid = Math.floor((p.x + p.w/2) / TILE);
    const rBelow = Math.floor((p.y + p.h + 2) / TILE);
    if(rBelow < ROWS && grid[rBelow] && solidSet.has(grid[rBelow][cMid]) && grid[Math.floor((p.y + p.h/2)/TILE)][cMid] !== "^"){
     p.safeX = p.x; p.safeY = p.y - 2;
    }
   }

   // Hazards (lava / spikes / pit)
   if(p.y > CH + 20 || this.touchesHazard()){
    if(p.invuln <= 0){
     this.hearts--;
     sfx.hurt();
     addParticle(p.x + p.w/2, p.y + p.h/2, "#ff6833", 10, 110);
     if(this.hearts <= 0){
      failMiniGame("용암이나 장애물에 부딪혀 체력을 모두 잃었어요!", this.score, this.coins);
      return;
     }
     p.x = p.safeX; p.y = p.safeY; p.vx = 0; p.vy = 0; p.invuln = 1.2;
     miniBanner(`💔 아야! 남은 목숨 ${this.hearts}개`);
    } else {
     p.x = p.safeX; p.y = p.safeY; p.vx = 0; p.vy = 0;
    }
   }

   // Coins
   for(const cn of this.coinItems){
    if(!cn.taken && rectOverlap(p, cn)){
     cn.taken = true;
     this.coins++;
     this.score += 20;
     addParticle(cn.x + 9, cn.y + 9, "#ffd73b", 7, 90);
     sfx.coin();
    }
   }

   // Goal check
   if(rectOverlap(p, this.goal)){
    const baseBonus = currentStage === 3 ? 220 : 200;
    const timeBonus = Math.max(0, Math.floor(this.timeLeft) * 3);
    const totalMini = this.score + baseBonus + timeBonus;
    const totalCoins = this.coins + 3;
    stopMiniGame();
    finishStage(totalMini, totalCoins);
    return;
   }

   if(this.timeLeft <= 0){
    failMiniGame("제한 시간 45초가 모두 지났어요!", this.score, this.coins);
    return;
   }

   // Smooth camera
   const targetCam = Math.max(0, Math.min(this.cols * TILE - CW, p.x - CW * 0.36));
   this.camX += (targetCam - this.camX) * Math.min(1, dt * 10);
  },
  resolveTiles(isX){
   const p = this.player;
   const c0 = Math.max(0, Math.floor(p.x / TILE));
   const c1 = Math.min(this.cols - 1, Math.floor((p.x + p.w - 0.01) / TILE));
   const r0 = Math.max(0, Math.floor(p.y / TILE));
   const r1 = Math.min(ROWS - 1, Math.floor((p.y + p.h - 0.01) / TILE));
   for(let r = r0; r <= r1; r++){
    for(let c = c0; c <= c1; c++){
     if(!solidSet.has(this.grid[r][c])) continue;
     const bx = c * TILE, by = r * TILE;
     if(isX){
      if(p.vx > 0) p.x = bx - p.w;
      else if(p.vx < 0) p.x = bx + TILE;
      p.vx = 0;
     } else {
      if(p.vy > 0){ p.y = by - p.h; p.vy = 0; p.onGround = true; }
      else if(p.vy < 0){ p.y = by + TILE; p.vy = 0; }
     }
    }
   }
  },
  touchesHazard(){
   const p = this.player;
   const c0 = Math.max(0, Math.floor((p.x + 4) / TILE));
   const c1 = Math.min(this.cols - 1, Math.floor((p.x + p.w - 4) / TILE));
   const r0 = Math.max(0, Math.floor((p.y + 4) / TILE));
   const r1 = Math.min(ROWS - 1, Math.floor((p.y + p.h - 2) / TILE));
   for(let r = r0; r <= r1; r++){
    for(let c = c0; c <= c1; c++){
     const ch = this.grid[r][c];
     if(ch === "L" && p.y + p.h > r * TILE + 4) return true;
     if(ch === "^" && p.y + p.h > r * TILE + 10) return true;
    }
   }
   return false;
  },
  draw(){
   const t = this.time;
   if(this.biome === "lavaCave"){
    ctx.fillStyle = "#1f1d28"; ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = "#2b2838";
    for(let x = 0; x < CW; x += 64) ctx.fillRect(x - (this.camX * 0.3 % 64), 0, 32, CH);
   } else {
    ctx.fillStyle = "#8cd1e3"; ctx.fillRect(0, 0, CW, CH);
    // Pixel sun & clouds
    ctx.fillStyle = "#ffe885"; ctx.fillRect(530, 26, 42, 42);
    ctx.fillStyle = "#f6fff2";
    for(let i = 0; i < 4; i++){
     const cx = ((i * 220 - this.camX * 0.25) % (CW + 120) + CW + 120) % (CW + 120) - 80;
     ctx.fillRect(cx, 38 + (i % 2) * 32, 72, 20);
     ctx.fillRect(cx + 16, 26 + (i % 2) * 32, 38, 14);
    }
   }

   ctx.save();
   ctx.translate(-Math.round(this.camX), 0);

   for(const tc of this.torches) drawTorch(tc.x, tc.y, t);

   const cStart = Math.max(0, Math.floor(this.camX / TILE));
   const cEnd = Math.min(this.cols - 1, Math.ceil((this.camX + CW) / TILE));
   const tileType = {G:"grass",D:"dirt",S:"stone",C:"cave",W:"wood",L:"lava","^":"spike"};
   for(let r = 0; r < ROWS; r++){
    for(let c = cStart; c <= cEnd; c++){
     const tp = tileType[this.grid[r][c]];
     if(tp) drawBlock(tp, c * TILE, r * TILE, t);
    }
   }

   for(const cn of this.coinItems){ if(!cn.taken) drawCoin(cn.x, cn.y, t); }
   drawChest(this.goal.x, this.goal.y, t, true);
   drawPlayer(this.player, t);

   for(const pt of this.particles){
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
   }
   ctx.restore();
  }
 };
}

// ---------------- MODE 2: TREASURE HUNT (30s) ----------------
function initTreasure(cfg){
 const forestMap = [
  "TTTTTTTTTTTTTTTTTTTT",
  "T....T........T....T",
  "T.SS.....TT.....SS.T",
  "T..................T",
  "T...T..SS..SS..T...T",
  "T..................T",
  "T..TT..........TT..T",
  "T..................T",
  "T.SS...T....T...SS.T",
  "T..................T",
  "T....T........T....T",
  "TTTTTTTTTTTTTTTTTTTT"
 ];
 const ruinsMap = [
  "SSSSSSSSSSSSSSSSSSSS",
  "SL................LS",
  "S...SS..WWWW..SS...S",
  "S..................S",
  "S..S............S..S",
  "S.....WW....WW.....S",
  "S..S............S..S",
  "S..................S",
  "S...SS..WWWW..SS...S",
  "S..................S",
  "SL................LS",
  "SSSSSSSSSSSSSSSSSSSS"
 ];
 const raw = cfg.biome === "ruins" ? ruinsMap : forestMap;
 const grid = raw.map(r => r.split(""));
 const solidSet = new Set(["T","S"]);
 const target = cfg.target || 10;

 const freeTiles = [];
 for(let r = 1; r < ROWS - 1; r++){
  for(let c = 1; c < COLS - 1; c++){
   if(!solidSet.has(grid[r][c]) && grid[r][c] !== "L" && !(r >= 5 && r <= 6 && c >= 9 && c <= 10)){
    freeTiles.push({r, c});
   }
  }
 }

 const items = [];
 function spawnTreasure(kind){
  for(let tries = 0; tries < 30; tries++){
   const cell = freeTiles[Math.floor(Math.random() * freeTiles.length)];
   const x = cell.c * TILE + (kind === "chest" ? 3 : 7);
   const y = cell.r * TILE + (kind === "chest" ? 3 : 7);
   if(items.some(it => Math.abs(it.x - x) < 28 && Math.abs(it.y - y) < 28)) continue;
   if(mg && Math.abs(mg.player.x - x) < 48 && Math.abs(mg.player.y - y) < 48) continue;
   items.push({kind, x, y, w: kind === "chest" ? 26 : 18, h: kind === "chest" ? 26 : 18});
   return;
  }
 }

 mg = {
  type:"treasure", biome:cfg.biome, time:0, timeLeft:cfg.timeLimit, hearts:3, coins:0, score:0,
  collected:0, target, notifiedGoal:false, grid, items, particles:[],
  player:{x: 9 * TILE + 4, y: 5 * TILE + 4, w:24, h:24, vx:0, vy:0, dir:1, invuln:0, dashTime:0, dashCd:0},
  goalText(){ return `목표: ${this.collected} / ${this.target}개`; },
  update(dt){
   const p = this.player;
   let mx = (held("right") ? 1 : 0) - (held("left") ? 1 : 0);
   let my = (held("down") ? 1 : 0) - (held("up") ? 1 : 0);
   if(mx !== 0) p.dir = mx;
   if(mx !== 0 && my !== 0){ const inv = 1 / Math.SQRT2; mx *= inv; my *= inv; }

   if(jumpEdge && p.dashCd <= 0){
    p.dashTime = 0.18; p.dashCd = 0.85;
    addParticle(p.x + p.w/2, p.y + p.h/2, "#fff0a8", 7, 90);
    sfx.dash();
   }

   const spd = p.dashTime > 0 ? 345 : 200;
   p.vx = mx * spd; p.vy = my * spd;

   p.x += p.vx * dt;
   this.resolveTopDown(true);
   p.y += p.vy * dt;
   this.resolveTopDown(false);

   // Lava check in ruins
   const c0 = Math.floor((p.x + 4) / TILE), c1 = Math.floor((p.x + p.w - 4) / TILE);
   const r0 = Math.floor((p.y + 4) / TILE), r1 = Math.floor((p.y + p.h - 4) / TILE);
   let hitLava = false;
   for(let r = r0; r <= r1; r++){
    for(let c = c0; c <= c1; c++){
     if(this.grid[r] && this.grid[r][c] === "L") hitLava = true;
    }
   }
   if(hitLava && p.invuln <= 0){
    this.hearts--; p.invuln = 1.2;
    p.x = 9 * TILE + 4; p.y = 5 * TILE + 4;
    addParticle(p.x + p.w/2, p.y + p.h/2, "#ff6833", 10, 100);
    sfx.hurt();
    if(this.hearts <= 0){
     failMiniGame("용암 함정에 빠져 체력을 모두 잃었어요!", this.score, this.coins);
     return;
    }
    miniBanner(`🔥 용암 주의! 남은 목숨 ${this.hearts}개`);
   }

   // Collect coins & chests
   for(let i = this.items.length - 1; i >= 0; i--){
    const it = this.items[i];
    if(rectOverlap(p, it)){
     this.items.splice(i, 1);
     if(it.kind === "chest"){
      this.collected += 3; this.coins += 3; this.score += 50;
      addParticle(it.x + 13, it.y + 13, "#ffe052", 12, 120);
      sfx.chest();
      spawnTreasure("chest");
     } else {
      this.collected += 1; this.coins += 1; this.score += 15;
      addParticle(it.x + 9, it.y + 9, "#ffd73b", 7, 85);
      sfx.coin();
      spawnTreasure("coin");
     }
     if(!this.notifiedGoal && this.collected >= this.target){
      this.notifiedGoal = true;
      miniBanner("✨ 목표 달성! 남은 시간 동안 보너스 수집!");
     }
    }
   }

   if(this.timeLeft <= 0){
    if(this.collected >= this.target){
     const baseBonus = currentStage === 4 ? 180 : 150;
     stopMiniGame();
     finishStage(this.score + baseBonus, this.coins);
    } else {
     failMiniGame(`보물을 ${this.collected}개만 모았어요! (목표 ${this.target}개)`, this.score, this.coins);
    }
   }
  },
  resolveTopDown(isX){
   const p = this.player;
   const c0 = Math.max(0, Math.floor(p.x / TILE));
   const c1 = Math.min(COLS - 1, Math.floor((p.x + p.w - 0.01) / TILE));
   const r0 = Math.max(0, Math.floor(p.y / TILE));
   const r1 = Math.min(ROWS - 1, Math.floor((p.y + p.h - 0.01) / TILE));
   for(let r = r0; r <= r1; r++){
    for(let c = c0; c <= c1; c++){
     if(!solidSet.has(this.grid[r][c])) continue;
     const bx = c * TILE, by = r * TILE;
     if(isX){
      if(p.vx > 0) p.x = bx - p.w;
      else if(p.vx < 0) p.x = bx + TILE;
     } else {
      if(p.vy > 0) p.y = by - p.h;
      else if(p.vy < 0) p.y = by + TILE;
     }
    }
   }
  },
  draw(){
   const t = this.time;
   const isRuins = this.biome === "ruins";
   // Floor tiles
   for(let r = 0; r < ROWS; r++){
    for(let c = 0; c < COLS; c++){
     const px = c * TILE, py = r * TILE;
     if(isRuins){
      ctx.fillStyle = (r + c) % 2 === 0 ? "#676b64" : "#5e625b";
      ctx.fillRect(px, py, TILE, TILE);
      ctx.fillStyle = "#52554e"; ctx.fillRect(px+4, py+14, 6, 4);
     } else {
      ctx.fillStyle = (r + c) % 2 === 0 ? "#77b552" : "#6ca848";
      ctx.fillRect(px, py, TILE, TILE);
      ctx.fillStyle = "#8bc862"; ctx.fillRect(px+5, py+6, 4, 4);
     }
     const ch = this.grid[r][c];
     if(ch === "T") drawBlock("leaf", px, py, t);
     else if(ch === "S") drawBlock("stone", px, py, t);
     else if(ch === "W") drawBlock("wood", px, py, t);
     else if(ch === "L") drawBlock("lava", px, py, t);
    }
   }

   for(const it of this.items){
    if(it.kind === "chest") drawChest(it.x, it.y, t, false);
    else drawCoin(it.x, it.y, t);
   }
   drawPlayer(this.player, t);
   for(const pt of this.particles){
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
   }
  }
 };

 for(let i = 0; i < 6; i++) spawnTreasure("coin");
 spawnTreasure("chest");
 spawnTreasure("chest");
}

// ---------------- MODE 3: MONSTER DODGE ----------------
function initDodge(cfg){
 const isBoss = cfg.biome === "bossCave";
 const caveMap = [
  "CCCCCCCCCCCCCCCCCCCC",
  "C..................C",
  "C..................C",
  "C...C..........C...C",
  "C..................C",
  "C..................C",
  "C..................C",
  "C..................C",
  "C...C..........C...C",
  "C..................C",
  "C..................C",
  "CCCCCCCCCCCCCCCCCCCC"
 ];
 const bossMap = [
  "CCCCCCCCCCCCCCCCCCCC",
  "CL................LC",
  "C..................C",
  "C...C..........C...C",
  "C..................C",
  "C..................C",
  "C..................C",
  "C..................C",
  "C...C..........C...C",
  "C..................C",
  "CL................LC",
  "CCCCCCCCCCCCCCCCCCCC"
 ];
 const grid = (isBoss ? bossMap : caveMap).map(r => r.split(""));
 const torches = [{x: 3*TILE, y: 2*TILE}, {x: 16*TILE, y: 2*TILE}, {x: 3*TILE, y: 9*TILE}, {x: 16*TILE, y: 9*TILE}];
 const monsters = [], warnings = [], coinItems = [];

 mg = {
  type:"dodge", biome:cfg.biome, time:0, timeLeft:cfg.timeLimit, hearts:3, coins:0, score:0,
  spawnTimer:0.4, coinTimer:1.4, grid, torches, monsters, warnings, coinItems, particles:[],
  player:{x: 9 * TILE + 4, y: 5 * TILE + 4, w:24, h:24, vx:0, vy:0, dir:1, invuln:0, dashTime:0, dashCd:0},
  goalText(){ return `목표: ${Math.max(0, Math.ceil(this.timeLeft))}초 버티기`; },
  spawnWarning(type){
   for(let tries = 0; tries < 20; tries++){
    const edge = Math.floor(Math.random() * 4);
    let sx, sy;
    if(edge === 0){ sx = (2 + Math.floor(Math.random() * 16)) * TILE + 4; sy = TILE + 6; }
    else if(edge === 1){ sx = (2 + Math.floor(Math.random() * 16)) * TILE + 4; sy = (ROWS - 2) * TILE - 4; }
    else if(edge === 2){ sx = TILE + 6; sy = (2 + Math.floor(Math.random() * 8)) * TILE + 4; }
    else { sx = (COLS - 2) * TILE - 4; sy = (2 + Math.floor(Math.random() * 8)) * TILE + 4; }
    const cell = this.grid[Math.floor(sy / TILE)][Math.floor(sx / TILE)];
    if(cell !== "C" && cell !== "L"){
     this.warnings.push({x:sx, y:sy, type, wait:0.85});
     return;
    }
   }
  },
  spawnMonster(type, x, y){
   const p = this.player;
   const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
   const size = type === "boss" ? 30 : 24;
   const baseSpeed = type === "bat" ? 145 : type === "boss" ? 112 : type === "creeper" ? 105 : 95;
   this.monsters.push({
    type, x, y, w:size, h:size,
    vx: (dx / d) * baseSpeed,
    vy: (dy / d) * baseSpeed,
    speed: baseSpeed,
    chaser: type === "creeper" || type === "boss",
    seed: Math.random() * 10
   });
  },
  update(dt){
   const p = this.player;
   let mx = (held("right") ? 1 : 0) - (held("left") ? 1 : 0);
   let my = (held("down") ? 1 : 0) - (held("up") ? 1 : 0);
   if(mx !== 0) p.dir = mx;
   if(mx !== 0 && my !== 0){ const inv = 1 / Math.SQRT2; mx *= inv; my *= inv; }

   if(jumpEdge && p.dashCd <= 0){
    p.dashTime = 0.2; p.dashCd = 0.95;
    addParticle(p.x + p.w/2, p.y + p.h/2, "#b5f5ff", 8, 95);
    sfx.dash();
   }

   const spd = p.dashTime > 0 ? 370 : 210;
   p.vx = mx * spd; p.vy = my * spd;
   p.x += p.vx * dt; this.resolveWalls(true);
   p.y += p.vy * dt; this.resolveWalls(false);

   // Lava corners in boss stage
   const c0 = Math.floor((p.x + 4) / TILE), c1 = Math.floor((p.x + p.w - 4) / TILE);
   const r0 = Math.floor((p.y + 4) / TILE), r1 = Math.floor((p.y + p.h - 4) / TILE);
   for(let r = r0; r <= r1; r++){
    for(let c = c0; c <= c1; c++){
     if(this.grid[r] && this.grid[r][c] === "L" && p.invuln <= 0){
      this.hitPlayer();
      if(!mg) return;
      p.x = 9 * TILE + 4; p.y = 5 * TILE + 4;
     }
    }
   }

   // Spawn monster waves
   this.spawnTimer -= dt;
   const maxM = isBoss ? 8 : 6;
   if(this.spawnTimer <= 0 && (this.monsters.length + this.warnings.length) < maxM){
    const pool = isBoss ? ["creeper","bat","bat","boss"] : ["creeper","slime","slime"];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    this.spawnWarning(pick);
    this.spawnTimer = isBoss ? 1.8 : 2.2;
   }

   // Update warnings -> materialize monsters
   for(let i = this.warnings.length - 1; i >= 0; i--){
    const w = this.warnings[i];
    w.wait -= dt;
    if(w.wait <= 0){
     this.warnings.splice(i, 1);
     this.spawnMonster(w.type, w.x, w.y);
    }
   }

   // Update monsters
   for(const m of this.monsters){
    if(m.chaser){
     const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1;
     const targetVx = (dx / d) * m.speed, targetVy = (dy / d) * m.speed;
     m.vx += (targetVx - m.vx) * Math.min(1, dt * 2.2);
     m.vy += (targetVy - m.vy) * Math.min(1, dt * 2.2);
    }
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    if(m.x < TILE){ m.x = TILE; m.vx = Math.abs(m.vx); }
    if(m.x + m.w > CW - TILE){ m.x = CW - TILE - m.w; m.vx = -Math.abs(m.vx); }
    if(m.y < TILE){ m.y = TILE; m.vy = Math.abs(m.vy); }
    if(m.y + m.h > CH - TILE){ m.y = CH - TILE - m.h; m.vy = -Math.abs(m.vy); }

    if(p.invuln <= 0 && rectOverlap(p, m)){
     this.hitPlayer();
     if(!mg) return;
    }
   }

   // Bonus coins
   this.coinTimer -= dt;
   if(this.coinTimer <= 0 && this.coinItems.length < 3){
    const cx = (2 + Math.floor(Math.random() * 16)) * TILE + 7;
    const cy = (2 + Math.floor(Math.random() * 8)) * TILE + 7;
    const cell = this.grid[Math.floor(cy/TILE)][Math.floor(cx/TILE)];
    if(cell !== "C" && cell !== "L"){
     this.coinItems.push({x:cx, y:cy, w:18, h:18});
    }
    this.coinTimer = 2.4;
   }
   for(let i = this.coinItems.length - 1; i >= 0; i--){
    if(rectOverlap(p, this.coinItems[i])){
     const cn = this.coinItems.splice(i, 1)[0];
     this.coins++;
     this.score += 25;
     addParticle(cn.x + 9, cn.y + 9, "#ffd73b", 7, 85);
     sfx.coin();
    }
   }

   if(this.timeLeft <= 0){
    const baseBonus = isBoss ? 250 : 200;
    const heartBonus = this.hearts * 30;
    const totalMini = this.score + baseBonus + heartBonus;
    const totalCoins = this.coins + (isBoss ? 5 : 3);
    stopMiniGame();
    finishStage(totalMini, totalCoins);
   }
  },
  hitPlayer(){
   const p = this.player;
   this.hearts--;
   p.invuln = 1.3;
   addParticle(p.x + p.w/2, p.y + p.h/2, "#ff4d4d", 12, 120);
   sfx.hurt();
   if(this.hearts <= 0){
    failMiniGame("몬스터에게 부딪혀 체력을 모두 잃었어요!", this.score, this.coins);
    return;
   }
   miniBanner(`💥 몬스터 충돌! 남은 목숨 ${this.hearts}개`);
  },
  resolveWalls(isX){
   const p = this.player;
   const c0 = Math.max(0, Math.floor(p.x / TILE));
   const c1 = Math.min(COLS - 1, Math.floor((p.x + p.w - 0.01) / TILE));
   const r0 = Math.max(0, Math.floor(p.y / TILE));
   const r1 = Math.min(ROWS - 1, Math.floor((p.y + p.h - 0.01) / TILE));
   for(let r = r0; r <= r1; r++){
    for(let c = c0; c <= c1; c++){
     if(this.grid[r][c] !== "C") continue;
     const bx = c * TILE, by = r * TILE;
     if(isX){
      if(p.vx > 0) p.x = bx - p.w;
      else if(p.vx < 0) p.x = bx + TILE;
     } else {
      if(p.vy > 0) p.y = by - p.h;
      else if(p.vy < 0) p.y = by + TILE;
     }
    }
   }
  },
  draw(){
   const t = this.time;
   for(let r = 0; r < ROWS; r++){
    for(let c = 0; c < COLS; c++){
     const px = c * TILE, py = r * TILE;
     ctx.fillStyle = isBoss
      ? ((r + c) % 2 === 0 ? "#241f31" : "#2c253c")
      : ((r + c) % 2 === 0 ? "#2b303a" : "#323742");
     ctx.fillRect(px, py, TILE, TILE);
     const ch = this.grid[r][c];
     if(ch === "C") drawBlock("cave", px, py, t);
     else if(ch === "L") drawBlock("lava", px, py, t);
    }
   }
   for(const tc of this.torches) drawTorch(tc.x, tc.y, t);
   for(const cn of this.coinItems) drawCoin(cn.x, cn.y, t);

   // Spawn warning indicators
   for(const w of this.warnings){
    if(Math.floor(t * 14) % 2 === 0){
     ctx.fillStyle = "#ff4e50";
     ctx.fillRect(w.x + 2, w.y + 2, 20, 20);
     ctx.fillStyle = "#fff";
     ctx.fillRect(w.x + 10, w.y + 5, 4, 8);
     ctx.fillRect(w.x + 10, w.y + 15, 4, 3);
    }
   }

   for(const m of this.monsters) drawMonster(m, t);
   drawPlayer(this.player, t);
   for(const pt of this.particles){
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
   }
  }
 };

 mg.spawnWarning(isBoss ? "boss" : "creeper");
 mg.spawnWarning(isBoss ? "bat" : "slime");
}

renderStages();
