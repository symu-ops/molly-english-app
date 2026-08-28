// ============ 유틸 ============
function todayStr(d = new Date()) {
  return d.toISOString().slice(0, 10);
}
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayStr(d);
}
function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();
}
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}
function similarityScore(target, heard) {
  const t = normalize(target), h = normalize(heard);
  if (!h) return 0;
  const dist = levenshtein(t, h);
  const maxLen = Math.max(t.length, h.length) || 1;
  return Math.max(0, Math.round((1 - dist / maxLen) * 100));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============ 저장소 ============
const STORAGE_KEY = "molly_english_state_v3";
function defaultProgress() {
  return { nextDayIndex: 0, completedDays: [] };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    level: "intermediate",
    progress: {
      beginner: defaultProgress(),
      intermediate: defaultProgress(),
      advanced: defaultProgress()
    },
    streak: 0,
    lastCompletionDate: null,
    history: {}
  };
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
let state = loadState();

// ============ 토스트 ============
let toastTimer = null;
function showToast(msg, ms = 2600) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), ms);
}

// ============ TTS (듣기 재생) ============
let cachedVoices = [];
let voicesReadyPromise = null;
function loadVoices() {
  if (voicesReadyPromise) return voicesReadyPromise;
  voicesReadyPromise = new Promise((resolve) => {
    if (!("speechSynthesis" in window)) return resolve([]);
    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0) {
      cachedVoices = existing;
      return resolve(existing);
    }
    let resolved = false;
    window.speechSynthesis.onvoiceschanged = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0 && !resolved) {
        resolved = true;
        cachedVoices = v;
        resolve(v);
      }
    };
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        cachedVoices = window.speechSynthesis.getVoices();
        resolve(cachedVoices);
      }
    }, 1200);
  });
  return voicesReadyPromise;
}
loadVoices();

async function speakEnglish(text) {
  if (!("speechSynthesis" in window)) {
    showToast("이 브라우저는 소리 재생을 지원하지 않아요. Chrome 앱으로 열어보세요.");
    return;
  }
  const voices = cachedVoices.length ? cachedVoices : await loadVoices();
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.92;
  const enVoice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang && v.lang.startsWith("en"));
  if (enVoice) utter.voice = enVoice;
  utter.onerror = () => {
    showToast("소리 재생에 실패했어요. Chrome 앱으로 열어보시면 잘 될 거예요.");
  };
  window.speechSynthesis.speak(utter);
}

// ============ 인앱 브라우저 감지 ============
function detectInAppBrowser() {
  const ua = navigator.userAgent || "";
  if (/KAKAOTALK/i.test(ua)) return "카카오톡";
  if (/NAVER/i.test(ua)) return "네이버";
  if (/FBAN|FBAV/i.test(ua)) return "페이스북";
  if (/Instagram/i.test(ua)) return "인스타그램";
  if (/Line\//i.test(ua)) return "라인";
  return null;
}
(function initInAppBanner() {
  const appName = detectInAppBrowser();
  if (!appName) return;
  if (localStorage.getItem("inapp_banner_dismissed") === "1") return;
  const banner = document.getElementById("inappBanner");
  document.getElementById("inappBannerText").textContent =
    `${appName} 안 브라우저는 설치와 소리 재생이 제한될 수 있어요.`;
  banner.style.display = "flex";
  document.getElementById("btnOpenExternal").addEventListener("click", () => {
    window.open(location.href, "_system");
    showToast("우측 상단 메뉴(⋮)에서 '다른 브라우저로 열기'를 선택해주세요.", 4000);
  });
  document.getElementById("btnDismissBanner").addEventListener("click", () => {
    banner.style.display = "none";
    localStorage.setItem("inapp_banner_dismissed", "1");
  });
})();

// ============ 설치 안내 모달 ============
document.getElementById("btnShowInstallGuide").addEventListener("click", () => {
  document.getElementById("installGuide").style.display = "flex";
});
document.getElementById("btnCloseInstallGuide").addEventListener("click", () => {
  document.getElementById("installGuide").style.display = "none";
});

// ============ 화면 전환 ============
function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}
document.querySelectorAll("[data-back]").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.back));
});

// ============ 레벨별 콘텐츠 ============
const LESSONS_INTERMEDIATE = (typeof LESSONS !== "undefined" ? LESSONS : [])
  .concat(typeof LESSONS_INTERMEDIATE_EXTRA !== "undefined" ? LESSONS_INTERMEDIATE_EXTRA : []);
const LESSONS_BY_LEVEL = {
  beginner: typeof LESSONS_BEGINNER !== "undefined" ? LESSONS_BEGINNER : [],
  intermediate: LESSONS_INTERMEDIATE,
  advanced: typeof LESSONS_ADVANCED !== "undefined" ? LESSONS_ADVANCED : []
};
const LEVEL_LABELS = { beginner: "초급", intermediate: "중급", advanced: "고급" };
function getLessons() {
  return LESSONS_BY_LEVEL[state.level] && LESSONS_BY_LEVEL[state.level].length
    ? LESSONS_BY_LEVEL[state.level]
    : LESSONS_BY_LEVEL.intermediate;
}
function getProgress() {
  return state.progress[state.level];
}

// ============ 레벨 선택 ============
document.querySelectorAll(".level-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    state.level = btn.dataset.level;
    saveState();
    renderHome();
  });
});
function updateLevelSwitcherUI() {
  document.querySelectorAll(".level-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.level === state.level);
  });
}

// ============ 홈 화면 렌더 ============
function renderHome() {
  updateLevelSwitcherUI();
  const lessons = getLessons();
  const progress = getProgress();
  const dayIdx = progress.nextDayIndex % lessons.length;
  const lesson = lessons[dayIdx];
  document.getElementById("todayTopic").textContent = lesson.topic;
  document.getElementById("todayDayNum").textContent = lesson.day;
  document.getElementById("todayLevelLabel").textContent = LEVEL_LABELS[state.level];
  document.getElementById("streakBadge").textContent = `🔥 ${state.streak}일`;

  const messages = [
    "오늘도 같이 영어 공부해요! 🐾",
    "5분만 투자해도 실력이 쌓여요!",
    "수미가 응원할게요, 화이팅!",
    "매일 조금씩이 제일 빨라요 🐶"
  ];
  document.getElementById("mascotSpeech").textContent =
    messages[Math.floor(Math.random() * messages.length)];

  // 최근 7일 스트립
  const strip = document.getElementById("weekStrip");
  strip.innerHTML = "";
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = todayStr(d);
    const done = !!state.history[ds];
    const dot = document.createElement("div");
    dot.className = "week-dot" + (done ? " done" : "") + (ds === todayStr() ? " today" : "");
    dot.innerHTML = `<span>${done ? "✅" : "・"}</span><span>${d.getMonth() + 1}/${d.getDate()}</span>`;
    strip.appendChild(dot);
  }
}

function renderDayPicker() {
  const list = document.getElementById("dayList");
  list.innerHTML = "";
  document.getElementById("dayPickerTitle").textContent =
    `학습 날짜 선택 (${LEVEL_LABELS[state.level]})`;
  const progress = getProgress();
  getLessons().forEach((lesson, idx) => {
    const done = progress.completedDays.includes(idx);
    const item = document.createElement("div");
    item.className = "day-item";
    item.innerHTML = `
      <div>
        <div class="d-title">Day ${lesson.day} · ${lesson.topic}</div>
        <div class="d-sub">${lesson.items.length}개 표현</div>
      </div>
      <div class="d-check">${done ? "✔" : ""}</div>
    `;
    item.addEventListener("click", () => startSession(idx));
    list.appendChild(item);
  });
}

// ============ 복습 ============
function renderReview() {
  document.getElementById("reviewTitle").textContent = `복습 노트 (${LEVEL_LABELS[state.level]})`;

  // 자주 틀렸던 표현 (현재 레벨의 히스토리에서 모아오기)
  const weakMap = new Map();
  Object.entries(state.history)
    .filter(([, v]) => (v.level || "intermediate") === state.level)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .forEach(([, v]) => (v.weakWords || []).forEach(w => weakMap.set(w.en, w.ko)));

  const weakSection = document.getElementById("reviewWeakSection");
  const weakList = document.getElementById("reviewWeakList");
  weakList.innerHTML = "";
  if (weakMap.size > 0) {
    weakSection.style.display = "block";
    [...weakMap.entries()].forEach(([en, ko]) => {
      weakList.appendChild(buildReviewWordCard(en, ko));
    });
  } else {
    weakSection.style.display = "none";
  }

  // 학습 완료한 날짜별 표현 다시보기
  const progress = getProgress();
  const lessons = getLessons();
  const dayListEl = document.getElementById("reviewDayList");
  dayListEl.innerHTML = "";
  const completed = progress.completedDays.slice().sort((a, b) => a - b);

  completed.forEach(idx => {
    const lesson = lessons[idx];
    if (!lesson) return;
    const wrap = document.createElement("div");
    wrap.className = "review-day-item";

    const header = document.createElement("div");
    header.className = "review-day-header";
    header.innerHTML = `<span>Day ${lesson.day} · ${lesson.topic}</span><span class="r-arrow">›</span>`;

    const detail = document.createElement("div");
    detail.className = "review-day-detail";
    lesson.items.forEach(item => detail.appendChild(buildReviewWordCard(item.en, item.ko)));

    header.addEventListener("click", () => {
      header.classList.toggle("open");
      detail.classList.toggle("open");
    });

    wrap.appendChild(header);
    wrap.appendChild(detail);
    dayListEl.appendChild(wrap);
  });

  document.getElementById("reviewEmptyHint").style.display =
    (weakMap.size === 0 && completed.length === 0) ? "block" : "none";
}

function buildReviewWordCard(en, ko) {
  const card = document.createElement("div");
  card.className = "review-word-card";
  card.innerHTML = `
    <div class="review-word-text">
      <div class="review-word-en">${en}</div>
      <div class="review-word-ko">${ko}</div>
    </div>
    <button class="review-speak-btn">🔊</button>
  `;
  card.querySelector(".review-speak-btn").addEventListener("click", () => speakEnglish(en));
  return card;
}

document.getElementById("btnGoReview").addEventListener("click", () => {
  renderReview();
  showView("view-review");
});

// ============ 세션 상태 ============
let session = null;

function startSession(dayIdx) {
  const lessons = getLessons();
  session = {
    level: state.level,
    lessons,
    dayIdx,
    items: lessons[dayIdx].items,
    itemPool: lessons.flatMap(l => l.items),
    vocabIndex: 0,
    vocabResults: [],
    listenQueue: shuffle(lessons[dayIdx].items.map((_, i) => i)),
    listenIndex: 0,
    listenResults: [],
    speakIndex: 0,
    speakResults: []
  };
  showView("view-vocab");
  renderVocabCard();
}

// ===== 1) 단어/표현 확인 =====
function renderVocabCard() {
  const item = session.items[session.vocabIndex];
  document.getElementById("flashEn").textContent = item.en;
  document.getElementById("flashKo").textContent = item.ko;
  const inner = document.getElementById("flashcardInner");
  inner.classList.remove("flipped");
  document.getElementById("vocabProgress").style.width =
    Math.round((session.vocabIndex / session.items.length) * 100) + "%";
}
document.getElementById("flashcard").addEventListener("click", (e) => {
  if (e.target.id === "btnFlashSpeak") return;
  document.getElementById("flashcardInner").classList.toggle("flipped");
});
document.getElementById("btnFlashSpeak").addEventListener("click", (e) => {
  e.stopPropagation();
  speakEnglish(session.items[session.vocabIndex].en);
});

function advanceVocab(known) {
  const item = session.items[session.vocabIndex];
  session.vocabResults.push({ en: item.en, ko: item.ko, known });
  session.vocabIndex++;
  if (session.vocabIndex >= session.items.length) {
    document.getElementById("vocabProgress").style.width = "100%";
    startListenPhase();
  } else {
    renderVocabCard();
  }
}
document.getElementById("btnMarkKnown").addEventListener("click", () => advanceVocab(true));
document.getElementById("btnMarkUnknown").addEventListener("click", () => advanceVocab(false));

// ===== 2) 듣기 연습 =====
function startListenPhase() {
  showView("view-listen");
  renderListenQuestion();
}
function renderListenQuestion() {
  const idx = session.listenQueue[session.listenIndex];
  const item = session.items[idx];
  document.getElementById("listenProgress").style.width =
    Math.round((session.listenIndex / session.items.length) * 100) + "%";

  const distractorPool = session.itemPool.filter(x => x.ko !== item.ko).map(x => x.ko);
  const distractors = shuffle(distractorPool).slice(0, 3);
  const choices = shuffle([item.ko, ...distractors]);

  const box = document.getElementById("listenChoices");
  box.innerHTML = "";
  let answered = false;
  choices.forEach(choiceKo => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceKo;
    btn.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const correct = choiceKo === item.ko;
      btn.classList.add(correct ? "correct" : "wrong");
      if (!correct) {
        [...box.children].find(b => b.textContent === item.ko).classList.add("correct");
      }
      session.listenResults.push({ en: item.en, ko: item.ko, correct });
      setTimeout(() => {
        session.listenIndex++;
        if (session.listenIndex >= session.items.length) {
          document.getElementById("listenProgress").style.width = "100%";
          startSpeakPhase();
        } else {
          renderListenQuestion();
        }
      }, 700);
    });
    box.appendChild(btn);
  });

  speakEnglish(item.en);
}
document.getElementById("btnListenPlay").addEventListener("click", () => {
  const idx = session.listenQueue[session.listenIndex];
  speakEnglish(session.items[idx].en);
});

// ===== 3) 말하기 연습 =====
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;
if (SpeechRecognitionAPI) {
  recognizer = new SpeechRecognitionAPI();
  recognizer.lang = "en-US";
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 1;
}

function startSpeakPhase() {
  showView("view-speak");
  renderSpeakItem();
}
function renderSpeakItem() {
  const item = session.items[session.speakIndex];
  document.getElementById("speakProgress").style.width =
    Math.round((session.speakIndex / session.items.length) * 100) + "%";
  document.getElementById("speakTargetKo").textContent = item.ko;
  document.getElementById("speakTargetEn").textContent = item.en;
  document.getElementById("speakResult").style.display = "none";
  document.getElementById("micStatus").textContent = "버튼을 눌러 말해보세요";
  document.getElementById("btnMic").classList.remove("recording");

  const micSupported = !!recognizer;
  document.getElementById("btnMic").style.display = micSupported ? "" : "none";
  document.getElementById("speakFallback").style.display = micSupported ? "none" : "block";
  document.getElementById("selfRate").style.display = micSupported ? "none" : "flex";
}
document.getElementById("btnSpeakSample").addEventListener("click", () => {
  speakEnglish(session.items[session.speakIndex].en);
});

function finishSpeakItem(score, heardText) {
  const item = session.items[session.speakIndex];
  session.speakResults.push({ en: item.en, ko: item.ko, score, heard: heardText || "" });
  document.getElementById("speakHeard").textContent = heardText || "(음성 인식 없음)";
  const label = score >= 80 ? "훌륭해요! 🎉" : score >= 60 ? "괜찮아요, 조금만 더! 💪" : "다시 연습해봐요 🐾";
  document.getElementById("speakScoreText").textContent = `정확도 ${score}점 · ${label}`;
  document.getElementById("speakResult").style.display = "block";
}

document.getElementById("btnMic").addEventListener("click", () => {
  if (!recognizer) return;
  const btn = document.getElementById("btnMic");
  btn.classList.add("recording");
  document.getElementById("micStatus").textContent = "듣고 있어요...";
  const item = session.items[session.speakIndex];

  recognizer.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const score = similarityScore(item.en, transcript);
    btn.classList.remove("recording");
    document.getElementById("micStatus").textContent = "버튼을 눌러 다시 말해보세요";
    finishSpeakItem(score, transcript);
  };
  recognizer.onerror = () => {
    btn.classList.remove("recording");
    document.getElementById("micStatus").textContent = "인식에 실패했어요. 다시 시도해 주세요";
  };
  recognizer.onend = () => {
    btn.classList.remove("recording");
  };
  try { recognizer.start(); } catch (e) {}
});

document.querySelectorAll("#selfRate button").forEach(btn => {
  btn.addEventListener("click", () => {
    finishSpeakItem(parseInt(btn.dataset.score, 10), "");
  });
});

document.getElementById("btnNextSpeak").addEventListener("click", () => {
  session.speakIndex++;
  if (session.speakIndex >= session.items.length) {
    document.getElementById("speakProgress").style.width = "100%";
    finalizeSession();
  } else {
    renderSpeakItem();
  }
});

// ===== 세션 마무리 & 평가 코멘트 =====
function finalizeSession() {
  const total = session.items.length;
  const vocabScore = Math.round(session.vocabResults.filter(r => r.known).length / total * 100);
  const listenScore = Math.round(session.listenResults.filter(r => r.correct).length / total * 100);
  const speakScore = Math.round(session.speakResults.reduce((s, r) => s + r.score, 0) / total);
  const overall = Math.round((vocabScore + listenScore + speakScore) / 3);

  const weakSet = new Map();
  session.vocabResults.filter(r => !r.known).forEach(r => weakSet.set(r.en, r.ko));
  session.speakResults.filter(r => r.score < 70).forEach(r => weakSet.set(r.en, r.ko));
  const weakWords = [...weakSet.entries()].map(([en, ko]) => ({ en, ko }));

  // 코멘트 생성
  let comments = [];
  if (overall >= 85) {
    comments.push("오늘 학습 정말 훌륭했어요! 이 페이스를 유지하면 금방 실력이 늘 거예요.");
  } else if (overall >= 65) {
    comments.push("전반적으로 잘 해내고 있어요. 조금만 더 반복하면 완벽해질 거예요.");
  } else {
    comments.push("오늘은 조금 어려웠나봐요. 내일 같은 표현을 한 번 더 복습해보는 걸 추천해요.");
  }
  if (listenScore < 70) comments.push("듣기에서 놓친 표현이 있었어요. 문장을 소리 내어 여러 번 들어보세요.");
  if (speakScore < 70) comments.push("발음 정확도가 다소 낮았어요. 예시 음성을 천천히 따라 말하는 연습을 늘려보세요.");
  if (vocabScore < 70) comments.push("처음 보는 표현이 많았어요. 단어 카드를 반복해서 훑어보면 좋아요.");
  if (weakWords.length > 0) {
    comments.push(`특히 "${weakWords.slice(0, 2).map(w => w.en).join('", "')}" 표현을 위주로 복습해보세요.`);
  }

  document.getElementById("scoreVocab").textContent = vocabScore + "%";
  document.getElementById("scoreListen").textContent = listenScore + "%";
  document.getElementById("scoreSpeak").textContent = speakScore + "%";
  document.getElementById("feedbackText").textContent = comments.join(" ");

  const weakCard = document.getElementById("weakWordsCard");
  const weakList = document.getElementById("weakWordList");
  weakList.innerHTML = "";
  if (weakWords.length > 0) {
    weakCard.style.display = "block";
    weakWords.forEach(w => {
      const li = document.createElement("li");
      li.textContent = `${w.en} — ${w.ko}`;
      weakList.appendChild(li);
    });
  } else {
    weakCard.style.display = "none";
  }

  // 저장 & 스트릭 갱신
  const today = todayStr();
  const firstTimeToday = !state.history[today];
  state.history[today] = {
    level: session.level,
    dayIdx: session.dayIdx,
    topic: session.lessons[session.dayIdx].topic,
    vocabScore, listenScore, speakScore, overall,
    weakWords
  };
  const progress = state.progress[session.level];
  if (!progress.completedDays.includes(session.dayIdx)) {
    progress.completedDays.push(session.dayIdx);
  }
  if (firstTimeToday) {
    if (state.lastCompletionDate === yesterdayStr()) {
      state.streak += 1;
    } else {
      state.streak = 1;
    }
    state.lastCompletionDate = today;
  }
  if (session.dayIdx === progress.nextDayIndex) {
    progress.nextDayIndex = (progress.nextDayIndex + 1) % session.lessons.length;
  }
  saveState();

  showView("view-session-report");
}

document.getElementById("btnStartLesson").addEventListener("click", () => {
  const lessons = getLessons();
  startSession(getProgress().nextDayIndex % lessons.length);
});
document.getElementById("btnGoDayPicker").addEventListener("click", () => {
  renderDayPicker();
  showView("view-daypicker");
});
document.getElementById("btnGoReport").addEventListener("click", () => {
  renderOverallReport();
  showView("view-report");
});
document.getElementById("btnBackHomeFromReport").addEventListener("click", () => {
  renderHome();
  showView("view-home");
});

// ============ 전체 학습 리포트 ============
function renderOverallReport() {
  const entries = Object.entries(state.history).sort((a, b) => b[0].localeCompare(a[0]));
  document.getElementById("statTotalDays").textContent = entries.length;
  document.getElementById("statStreak").textContent = state.streak;
  const avg = entries.length
    ? Math.round(entries.reduce((s, [, v]) => s + v.overall, 0) / entries.length)
    : 0;
  document.getElementById("statAvg").textContent = avg + "%";

  let overallComment;
  if (entries.length === 0) {
    overallComment = "아직 학습 기록이 없어요. 오늘의 학습을 시작해보세요!";
  } else if (avg >= 80) {
    overallComment = `전체 평균 정확도 ${avg}%! 꾸준히 아주 잘 하고 있어요. 새로운 주제로 어휘를 넓혀보는 것도 좋겠어요.`;
  } else if (avg >= 60) {
    overallComment = `전체 평균 정확도 ${avg}%예요. 꾸준함이 느껴져요. 특히 말하기 정확도를 조금 더 끌어올리면 좋겠어요.`;
  } else {
    overallComment = `전체 평균 정확도 ${avg}%예요. 조급해하지 말고, 하루하루 복습 위주로 천천히 다져보세요.`;
  }
  document.getElementById("overallFeedbackText").textContent = overallComment;

  const list = document.getElementById("historyList");
  list.innerHTML = "";
  entries.forEach(([date, v]) => {
    const div = document.createElement("div");
    div.className = "history-item";
    const levelTag = LEVEL_LABELS[v.level] || "중급";
    div.innerHTML = `<span>${date} · [${levelTag}] ${v.topic}</span><span>${v.overall}%</span>`;
    list.appendChild(div);
  });
}

// ============ PWA 설치 유도 ============
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById("btnInstall").style.display = "block";
});
document.getElementById("btnInstall").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById("btnInstall").style.display = "none";
});

// ============ 서비스 워커 등록 ============
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

// ============ 초기 렌더 ============
renderHome();
