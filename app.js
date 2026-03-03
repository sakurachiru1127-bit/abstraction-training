// 簡易データモデル ///////////////////////////////////////

const ABSTRACT_TO_CONCRETE_QUESTIONS = [
  {
    id: "a1",
    title: "抽象 → 具体：売上アップ",
    abstractWord: "売上を伸ばす",
    prompt:
      "あなたの事業・部署をイメージして、「売上を伸ばす」を『いつまでに・誰に・どのチャネルで・どれくらい』まで具体的にしてください。",
    hint: "数字（〇件・〇％）や期限（今月中・四半期末まで）、チャネル（既存顧客へのメール・紹介など）を入れると具体度が上がります。",
    modelAnswer:
      "今四半期末までに、既存顧客向けのアップセル提案メールを週1回配信し、上位20社の案件単価を平均10％引き上げる。",
  },
  {
    id: "a2",
    title: "抽象 → 具体：顧客満足度",
    abstractWord: "顧客満足度を上げる",
    prompt:
      "最近関わっている顧客を一つ思い浮かべて、「顧客満足度を上げる」を具体的な行動に3つほど分解してみてください。",
    hint: "『誰の／どの場面の／どの不満を減らすか』まで書けると、相手とすり合わせしやすくなります。",
    modelAnswer:
      "① 月次報告MTGの前日までに、相手社内でそのまま展開できるサマリースライドを送る。\n② MTG冒頭5分で、先月のKPIの変化と要因を簡潔に説明する。\n③ MTGの最後に「来月までにこちらで必ずやること」を3つ箇条書きで約束し、議事録で24時間以内に共有する。",
  },
  {
    id: "a3",
    title: "抽象 → 具体：営業活動",
    abstractWord: "新規開拓を強化する",
    prompt:
      "あなたの扱っているサービス・商品の新規営業をイメージし、「新規開拓を強化する」を、1週間単位の具体的な行動に落とし込んでください。",
    hint: "『1週間で〇件』『1日〇件』のように、回数ベースで区切ると行動計画になりやすいです。",
    modelAnswer:
      "今月中は毎週、既存顧客からの紹介依頼を5件行い、紹介経由のオンライン商談を最低3件設定する。さらに、ターゲットリスト50社から、1日10社にアウトバウンドメールを送る。",
  },
  {
    id: "a4",
    title: "抽象 → 具体：社内連携",
    abstractWord: "社内連携を強化する",
    prompt:
      "今、仕事で関わっている他部署とのやり取りを思い浮かべてください。「社内連携を強化する」を、相手とすり合わせしやすい具体的な提案にしてください。",
    hint: "頻度（週1回など）と、議題・アウトプット（決めたいこと・共有したいこと）まで書くと強い提案になります。",
    modelAnswer:
      "営業・CS・開発の3部署で、週1回30分のオンライン定例を設定し、『今週の障害・クレーム共有』『来週リリースの影響確認』『各部署からの要望1つ』を必ず議題に入れる。",
  },
];

const CONCRETE_TO_ABSTRACT_QUESTIONS = [
  {
    id: "c1",
    title: "具体 → 抽象：クレーム対応",
    scenario:
      "ある顧客から、納期遅延に関する強めのクレーム電話が入りました。あなたは事実関係を整理し、社内調整をして、最終的に代替案を提案して納得してもらいました。",
    question:
      "この具体的な出来事から、『どんな本質的な力・姿勢が発揮されたか』を、仕事一般に通用するレベルの言葉で表現してみてください。",
    modelKeywords: ["信頼", "期待", "事前", "コミュニケーション"],
    modelAnswer:
      "相手の事前の期待と実際のギャップを素早く把握し、そのギャップを小さくするために社内外のリソースを調整する力（信頼を維持するためのコミュニケーション能力）。",
  },
  {
    id: "c2",
    title: "具体 → 抽象：提案営業",
    scenario:
      "既存顧客に対して、新しいサービスの追加提案を行いました。最初は乗り気でなかったものの、相手の業務フローを丁寧にヒアリングし、現状のムダを一緒に可視化したことで、最終的に導入を決めてくれました。",
    question:
      "このエピソードから、『どんな価値提供の型』があったと言えそうでしょうか。別の顧客にも転用できるレベルの言葉で書いてみてください。",
    modelKeywords: ["現状", "可視化", "課題", "価値"],
    modelAnswer:
      "相手の業務の現在地を一緒に可視化し、課題を言語化したうえで、それを解決する打ち手としてサービスを位置づける「課題の可視化から価値を示す」提案の型。",
  },
  {
    id: "c3",
    title: "具体 → 抽象：社内調整",
    scenario:
      "自部署の要望と、開発チームのリソース制約がぶつかり、優先順位で対立していました。あなたは双方から話を聞き、顧客影響と工数を整理して、落としどころの優先順位案を提示しました。",
    question:
      "この行動を、組織全体で使える『判断の軸』として表現すると、どんな言葉になりそうでしょうか。",
    modelKeywords: ["全体最適", "優先順位", "影響度", "工数"],
    modelAnswer:
      "個別の要望よりも、顧客影響と工数のバランスを見た全体最適を優先し、影響度×工数で優先順位を決めるという判断軸。",
  },
  {
    id: "c4",
    title: "具体 → 抽象：定例ミーティング改善",
    scenario:
      "毎週の営業定例が、情報共有だけで時間切れになっていました。あなたは議題のテンプレートを作り、『今週の学び』『来週の打ち手』『相談したい案件』を必ず話す流れに変えました。",
    question:
      "この改善から、『会議設計の原則』として言えることを一つの文章でまとめてください。",
    modelKeywords: ["目的", "アウトプット", "次の行動"],
    modelAnswer:
      "会議の場は情報共有だけで終わらせず、「何を決めるのか・どんなアウトプットを持ち帰るのか・次に誰が何をするのか」が必ず明確になるよう設計する。",
  },
];

const SESSION_EXERCISES_COUNT = 3;

// 状態管理 /////////////////////////////////////////////////

const state = {
  level: 1,
  xp: 0,
  streakDays: 0,
  lastTrainingDate: null,
  history: [],
  reminderTime: null,

  currentSession: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem("tmng_state_v1");
    if (!raw) return;
    const data = JSON.parse(raw);
    Object.assign(state, data);
  } catch (e) {
    console.warn("状態の読み込みに失敗しました", e);
  }
}

function saveState() {
  const data = {
    level: state.level,
    xp: state.xp,
    streakDays: state.streakDays,
    lastTrainingDate: state.lastTrainingDate,
    history: state.history,
    reminderTime: state.reminderTime,
  };
  localStorage.setItem("tmng_state_v1", JSON.stringify(data));
}

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function updateStreak() {
  const today = getTodayKey();
  if (!state.lastTrainingDate) {
    state.streakDays = 0;
    return;
  }
  if (state.lastTrainingDate === today) {
    return;
  }
  const last = new Date(state.lastTrainingDate);
  const t = new Date(today);
  const diff = Math.round((t - last) / (1000 * 60 * 60 * 24));
  if (diff === 1) {
    state.streakDays += 1;
  } else {
    state.streakDays = 0;
  }
}

function addXp(amount) {
  state.xp += amount;
  const newLevel = Math.floor(state.xp / 30) + 1;
  if (newLevel !== state.level) {
    state.level = newLevel;
  }
}

// DOM ヘルパ ////////////////////////////////////////////////

function $(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  const el = $(id);
  if (el) el.textContent = text;
}

function showElement(id) {
  const el = $(id);
  if (el) el.classList.remove("hidden");
}

function hideElement(id) {
  const el = $(id);
  if (el) el.classList.add("hidden");
}

// フィードバックロジック ///////////////////////////////////

function evaluateConcreteness(answer) {
  const len = answer.trim().length;
  const hasNumber = /[0-9０-９]/.test(answer);
  const timeWords = ["日", "週", "月", "四半期", "まで", "毎日", "毎週"];
  const hasTime = timeWords.some((w) => answer.includes(w));
  const actionVerbs = ["行う", "実施", "設定", "提案", "連絡", "送る", "確認"];
  const hasVerb = actionVerbs.some((w) => answer.includes(w));

  let score = 1;
  let comment =
    "全体像は書けています。もっと『いつまでに・どれくらい・誰に対して』を入れると、行動レベルに落ちます。";

  const signals = [hasNumber, hasTime, hasVerb].filter(Boolean).length;

  if (len > 60 && signals >= 2) {
    score = 3;
    comment =
      "かなり具体的に書けています。相手とすり合わせるときは、このまま箇条書きにして見せれば十分に伝わるレベルです。";
  } else if (len > 30 && signals >= 1) {
    score = 2;
    comment =
      "方向性は良いです。あと一歩、数字（件数や率）か期限を足すと、実行計画としてさらに強くなります。";
  }

  return { score, comment };
}

function evaluateAbstractness(answer, keywords) {
  const a = answer.trim();
  if (!a) {
    return {
      score: 1,
      comment:
        "まずは、具体的な出来事を一言で説明するつもりで、ざっくりでも言葉にしてみましょう。",
    };
  }

  const hitCount = keywords.filter((k) => a.includes(k)).length;

  if (hitCount >= 3) {
    return {
      score: 3,
      comment:
        "本質的なキーワードがしっかり押さえられています。別の具体例にもそのまま転用できる抽象度です。",
    };
  }
  if (hitCount >= 1) {
    return {
      score: 2,
      comment:
        "抽象化の方向性は合っています。もう一段、『なぜそれがうまくいったのか』『他にも同じパターンがないか』を意識して言葉を磨くと良いです。",
    };
  }
  return {
    score: 1,
    comment:
      "事実の説明にとどまっている可能性があります。「この事例はどんな場面でも役に立つ学びか？」と問い直して、一段抽象度を上げてみましょう。",
  };
}

// セッション制御 ///////////////////////////////////////////

function createSession() {
  const exercises = [];
  const poolA = [...ABSTRACT_TO_CONCRETE_QUESTIONS];
  const poolC = [...CONCRETE_TO_ABSTRACT_QUESTIONS];

  function pickRandom(pool) {
    const idx = Math.floor(Math.random() * pool.length);
    return pool.splice(idx, 1)[0];
  }

  for (let i = 0; i < SESSION_EXERCISES_COUNT; i++) {
    const useAbstract = i % 2 === 0;
    if (useAbstract && poolA.length > 0) {
      exercises.push({ type: "abstractToConcrete", data: pickRandom(poolA) });
    } else if (!useAbstract && poolC.length > 0) {
      exercises.push({ type: "concreteToAbstract", data: pickRandom(poolC) });
    } else if (poolA.length > 0) {
      exercises.push({ type: "abstractToConcrete", data: pickRandom(poolA) });
    } else if (poolC.length > 0) {
      exercises.push({ type: "concreteToAbstract", data: pickRandom(poolC) });
    }
  }

  state.currentSession = {
    startedAt: new Date().toISOString(),
    exercises,
    currentIndex: 0,
    results: [],
  };
}

function renderExercise() {
  const session = state.currentSession;
  if (!session) return;

  const idx = session.currentIndex;
  const total = session.exercises.length;
  const item = session.exercises[idx];

  showElement("exercise-area");
  hideElement("session-summary");

  setText("exercise-progress-label", `${idx + 1} / ${total} 問`);

  const titleEl = $("exercise-title");
  const promptEl = $("exercise-prompt");
  const hintEl = $("hint-box");

  $("answer-input").value = "";
  $("feedback-text").textContent = "";
  $("model-answer-text").textContent = "";
  hideElement("feedback-panel");
  $("next-exercise-btn").disabled = true;

  if (item.type === "abstractToConcrete") {
    setText("exercise-type-label", "抽象 → 具体");
    if (titleEl) titleEl.textContent = item.data.title;
    if (promptEl)
      promptEl.textContent = `お題：『${item.data.abstractWord}』\n${item.data.prompt}`;
    if (hintEl) hintEl.textContent = item.data.hint;
  } else {
    setText("exercise-type-label", "具体 → 抽象");
    if (titleEl) titleEl.textContent = item.data.title;
    if (promptEl)
      promptEl.textContent = `具体的なケース：${item.data.scenario}\n\n問い：${item.data.question}`;
    if (hintEl)
      hintEl.textContent =
        "「この事例は何の良い例か？」と問いかけて、一段高いレベルの言葉（原則・型・姿勢）で表現してみましょう。";
  }
}

function showFeedback() {
  const session = state.currentSession;
  if (!session) return;

  const idx = session.currentIndex;
  const item = session.exercises[idx];
  const answer = $("answer-input").value || "";

  let score = 1;
  let comment = "";

  if (item.type === "abstractToConcrete") {
    const res = evaluateConcreteness(answer);
    score = res.score;
    comment = res.comment;
    $("model-answer-text").textContent = item.data.modelAnswer;
  } else {
    const res = evaluateAbstractness(answer, item.data.modelKeywords);
    score = res.score;
    comment = res.comment;
    $("model-answer-text").textContent = item.data.modelAnswer;
  }

  $("feedback-text").textContent = comment;
  showElement("feedback-panel");
  $("next-exercise-btn").disabled = false;

  session.results[idx] = {
    type: item.type,
    questionId: item.data.id,
    answer,
    score,
  };
}

function nextExerciseOrFinish() {
  const session = state.currentSession;
  if (!session) return;

  if (session.currentIndex < session.exercises.length - 1) {
    session.currentIndex += 1;
    renderExercise();
    return;
  }

  const totalScore = session.results.reduce(
    (sum, r) => sum + (r?.score || 0),
    0
  );
  const xpGained = totalScore * 5;
  addXp(xpGained);

  const today = getTodayKey();
  updateStreak();
  state.lastTrainingDate = today;

  state.history.unshift({
    date: today,
    xpGained,
    totalScore,
    count: session.exercises.length,
  });
  state.history = state.history.slice(0, 30);

  saveState();
  renderHeader();
  renderHistory();
  renderSummary(session, xpGained);

  state.currentSession = null;
}

function renderSummary(session, xpGained) {
  hideElement("exercise-area");
  showElement("session-summary");

  const totalScore = session.results.reduce(
    (sum, r) => sum + (r?.score || 0),
    0
  );

  const avgScore = (totalScore / (session.exercises.length * 3)) * 100;
  const levelText =
    avgScore >= 75
      ? "かなり良い抽象・具体の往復ができています。"
      : avgScore >= 50
      ? "方向性は良いです。フィードバックを参考に、数字や原則の言葉をもう一段磨いていきましょう。"
      : "まずは『数字』『期限』『本質的なキーワード』を一つずつ入れていくつもりで続けてみましょう。";

  setText(
    "summary-text",
    `今回のスコアは ${totalScore} / ${session.exercises.length * 3} 点（経験値 +${xpGained}）です。${levelText}`
  );

  const list = $("summary-list");
  list.innerHTML = "";
  session.results.forEach((r, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}問目：${
      r.type === "abstractToConcrete" ? "抽象→具体" : "具体→抽象"
    } スコア ${r.score} / 3`;
    list.appendChild(li);
  });
}

// 履歴・ヘッダ・リマインド表示 //////////////////////////////

function renderHeader() {
  setText("level-label", `Lv.${state.level}`);
  setText("streak-label", `連続 ${state.streakDays} 日`);
}

function renderHistory() {
  const list = $("history-list");
  const empty = $("history-empty");

  if (!state.history || state.history.length === 0) {
    list.innerHTML = "";
    if (empty) empty.classList.remove("hidden");
    return;
  }

  if (empty) empty.classList.add("hidden");
  list.innerHTML = "";

  state.history.forEach((h) => {
    const li = document.createElement("li");
    li.className = "history-item";

    const left = document.createElement("span");
    left.className = "history-item-date";
    left.textContent = h.date;

    const right = document.createElement("span");
    right.className = "history-item-detail";
    right.textContent = `XP +${h.xpGained} / ${h.count}問`;

    li.appendChild(left);
    li.appendChild(right);
    list.appendChild(li);
  });
}

function renderReminder() {
  const input = $("reminder-time");
  const status = $("reminder-status");
  if (!input || !status) return;

  if (state.reminderTime) {
    input.value = state.reminderTime;
    status.textContent = `毎日 ${state.reminderTime} ごろに、この画面上でリマインドします。`;
  } else {
    status.textContent = "リマインド時刻はまだ設定されていません。";
  }
}

function startReminderLoop() {
  if (!state.reminderTime) return;

  setInterval(() => {
    if (!state.reminderTime) return;
    const [h, m] = state.reminderTime.split(":").map((v) => parseInt(v, 10));
    const now = new Date();
    const diffMinutes = Math.abs(
      now.getHours() * 60 + now.getMinutes() - (h * 60 + m)
    );
    if (diffMinutes === 0) {
      alert("今日の具体化・抽象化トレーニングの時間です。5分だけやってみましょう。");
    }
  }, 60 * 1000);
}

// イベントハンドラ /////////////////////////////////////////

function setupEventHandlers() {
  $("start-session-btn")?.addEventListener("click", () => {
    createSession();
    renderExercise();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("show-feedback-btn")?.addEventListener("click", () => {
    showFeedback();
  });

  $("next-exercise-btn")?.addEventListener("click", () => {
    nextExerciseOrFinish();
  });

  $("finish-session-btn")?.addEventListener("click", () => {
    hideElement("session-summary");
    showElement("exercise-area");
    hideElement("exercise-area");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("save-reminder-btn")?.addEventListener("click", () => {
    const input = $("reminder-time");
    if (!input) return;
    const value = input.value;
    if (!value) {
      state.reminderTime = null;
    } else {
      state.reminderTime = value;
    }
    saveState();
    renderReminder();
  });
}

// 初期化 ////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  renderHeader();
  renderHistory();
  renderReminder();
  setupEventHandlers();
  startReminderLoop();
});

