// =========================================================================
// 3. TRẠNG THÁI ỨNG DỤNG & LƯU TRỮ LOCALSTORAGE (AN TOÀN SANDBOX)
// =========================================================================
const STORAGE_KEYS = {
  TOPIC_PROGRESS: "onthi_thpt_topic_progress_v1",
  EXAM_HISTORY: "onthi_thpt_exam_history_v1",
  CUSTOM_EXAMS: "onthi_thpt_custom_exams_v1"
};

function safeLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore storage errors in restricted environments
  }
}

const state = {
  activeTab: "topics", // 'topics' | 'exams' | 'ai-deploy'
  selectedTopicId: TOPICS_DATA[0].id,
  topicSubTab: "theory", // 'theory' | 'examples' | 'practice'
  topicProgress: safeLoad(STORAGE_KEYS.TOPIC_PROGRESS, {}),
  topicDraftAnswers: {},

  // Exams
  customExams: safeLoad(STORAGE_KEYS.CUSTOM_EXAMS, []),
  examHistory: safeLoad(STORAGE_KEYS.EXAM_HISTORY, []),
  examView: "list", // 'list' | 'taking' | 'result'
  currentExamId: null,
  examAnswers: { part1: {}, part2: {}, part3: {} },
  flaggedQuestions: {},
  remainingSeconds: 0,
  timerInterval: null,
  lastResult: null,
  showReviewAnswers: false
};

function getAllExams() {
  return [...DEFAULT_EXAMS, ...state.customExams];
}

// =========================================================================
// 5. ĐIỀU HƯỚNG & RENDER CHÍNH
// =========================================================================
function setActiveTab(tab) {
  if (state.examView === "taking" && tab !== "exams") {
    openModal(`
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
          <i data-lucide="alert-triangle" class="w-5 h-5"></i>
        </div>
        <div>
          <h3 class="text-base font-bold text-slate-900">Đang trong giờ làm bài</h3>
          <p class="text-sm text-slate-600 mt-1">Bạn đang làm dở bài thi có tính giờ. Nếu rời đi, bài thi hiện tại sẽ bị hủy.</p>
        </div>
      </div>
      <div class="mt-5 flex justify-end gap-2">
        <button id="modal-cancel-leave" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200">Tiếp tục làm bài</button>
        <button id="modal-confirm-leave" class="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700">Rời phòng thi</button>
      </div>
    `);
    document.getElementById("modal-cancel-leave").addEventListener("click", closeModal);
    document.getElementById("modal-confirm-leave").addEventListener("click", () => {
      stopExamTimer();
      state.examView = "list";
      state.activeTab = tab;
      closeModal();
      render();
    });
    return;
  }
  state.activeTab = tab;
  document.getElementById("mobile-menu").classList.add("hidden");
  render();
}

function updateNavStyles() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const isActive = btn.dataset.nav === state.activeTab;
    btn.className = `nav-btn px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${
      isActive
        ? "bg-white text-indigo-700 shadow-xs"
        : "text-slate-600 hover:text-slate-900"
    }`;
  });
  document.querySelectorAll(".nav-btn-mobile").forEach((btn) => {
    const isActive = btn.dataset.nav === state.activeTab;
    btn.className = `nav-btn-mobile w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-50"
    }`;
  });
}

function render() {
  updateNavStyles();
  const root = document.getElementById("app-root");
  if (state.activeTab === "topics") {
    renderTopicsView(root);
  } else if (state.activeTab === "exams") {
    if (state.examView === "taking") {
      renderExamTakingView(root);
    } else if (state.examView === "result") {
      renderExamResultView(root);
    } else {
      renderExamListView(root);
    }
  } else if (state.activeTab === "ai-deploy") {
    renderAiDeployView(root);
  }
  refreshIcons();
  renderMath(root);
}

// =========================================================================
// 6. VIEW 1: CHUYÊN ĐỀ ÔN TẬP
// =========================================================================
function getTopicCompletion(topic) {
  const total = topic.practice.length;
  if (!total) return { done: 0, correct: 0, total: 0, pct: 0 };
  let done = 0;
  let correct = 0;
  topic.practice.forEach((q) => {
    const rec = state.topicProgress[q.id];
    if (rec) {
      done++;
      if (rec.isCorrect) correct++;
    }
  });
  return { done, correct, total, pct: Math.round((done / total) * 100) };
}

function renderTopicsView(root) {
  const currentTopic = TOPICS_DATA.find((t) => t.id === state.selectedTopicId) || TOPICS_DATA[0];
  const totalPractice = TOPICS_DATA.reduce((acc, t) => acc + t.practice.length, 0);
  const totalDone = Object.keys(state.topicProgress).length;
  const totalCorrect = Object.values(state.topicProgress).filter((r) => r.isCorrect).length;

  root.innerHTML = `
    <div class="fade-in space-y-6">
      <!-- Hero Summary Strip -->
      <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-5 sm:p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-full mb-2">
            <i data-lucide="layers" class="w-3.5 h-3.5"></i> Phần 1 • Hệ thống hóa kiến thức trọng tâm
          </div>
          <h2 class="text-xl sm:text-2xl font-bold">Chuyên đề ôn tập TN THPT</h2>
          <p class="text-indigo-100 text-sm mt-1 max-w-2xl">Tóm tắt lý thuyết cô đọng, ví dụ minh họa chuẩn hóa với công thức KaTeX sắc nét và bài tập luyện tập có đáp án kèm lời giải ngắn gọn.</p>
        </div>
        <div class="flex items-center gap-3 shrink-0 bg-white/10 backdrop-blur-xs rounded-xl px-4 py-3 border border-white/15">
          <div class="text-center px-2">
            <div class="text-2xl font-extrabold">${TOPICS_DATA.length}</div>
            <div class="text-xs text-indigo-100">Chuyên đề</div>
          </div>
          <div class="w-px h-8 bg-white/20"></div>
          <div class="text-center px-2">
            <div class="text-2xl font-extrabold">${totalDone}/${totalPractice}</div>
            <div class="text-xs text-indigo-100">Câu đã luyện</div>
          </div>
          <div class="w-px h-8 bg-white/20"></div>
          <div class="text-center px-2">
            <div class="text-2xl font-extrabold">${totalCorrect}</div>
            <div class="text-xs text-indigo-100">Câu đúng</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Sidebar Topic List -->
        <aside class="lg:col-span-4 space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Danh sách chuyên đề</div>
          ${TOPICS_DATA.map((t) => {
            const isSelected = t.id === currentTopic.id;
            const comp = getTopicCompletion(t);
            return `
              <button data-topic-id="${t.id}" class="topic-select-btn w-full text-left p-4 rounded-xl border transition ${
                isSelected
                  ? "bg-white border-indigo-500 ring-2 ring-indigo-100 shadow-xs"
                  : "bg-white border-slate-200 hover:border-indigo-300"
              }">
                <div class="flex items-center justify-between gap-2 mb-1">
                  <span class="text-xs font-bold ${isSelected ? "text-indigo-600" : "text-slate-500"}">${escapeHtml(t.code)}</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    comp.pct === 100 ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                  }">${comp.done}/${comp.total} bài tập</span>
                </div>
                <div class="font-semibold text-sm text-slate-900 leading-snug">${escapeHtml(t.title)}</div>
                <div class="mt-2.5 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div class="bg-indigo-600 h-full rounded-full transition-all" style="width: ${comp.pct}%"></div>
                </div>
              </button>
            `;
          }).join("")}
        </aside>

        <!-- Topic Content Area -->
        <section class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="p-5 sm:p-6 border-b border-slate-200">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">${escapeHtml(currentTopic.code)}</span>
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">${escapeHtml(currentTopic.level)}</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900">${escapeHtml(currentTopic.title)}</h3>
            <p class="text-sm text-slate-600 mt-1.5">${escapeHtml(currentTopic.summary)}</p>

            <!-- Sub-tabs -->
            <div class="mt-5 flex flex-wrap gap-2">
              <button data-subtab="theory" class="topic-subtab-btn px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                state.topicSubTab === "theory"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }">
                <i data-lucide="book-marked" class="w-4 h-4"></i> Tóm tắt lý thuyết
              </button>
              <button data-subtab="examples" class="topic-subtab-btn px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                state.topicSubTab === "examples"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }">
                <i data-lucide="lightbulb" class="w-4 h-4"></i> Ví dụ minh họa (${currentTopic.examples.length})
              </button>
              <button data-subtab="practice" class="topic-subtab-btn px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                state.topicSubTab === "practice"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }">
                <i data-lucide="pen-tool" class="w-4 h-4"></i> Luyện tập (${currentTopic.practice.length})
              </button>
            </div>
          </div>

          <div class="p-5 sm:p-6">
            ${renderTopicSubTabContent(currentTopic)}
          </div>
        </section>
      </div>
    </div>
  `;

  // Bind listeners
  root.querySelectorAll(".topic-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTopicId = btn.dataset.topicId;
      render();
    });
  });

  root.querySelectorAll(".topic-subtab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.topicSubTab = btn.dataset.subtab;
      render();
    });
  });

  bindTopicPracticeListeners(root, currentTopic);
}

function renderTopicSubTabContent(topic) {
  if (state.topicSubTab === "theory") {
    return `
      <div class="space-y-4 fade-in">
        ${topic.theory.map((sec) => `
          <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <h4 class="font-bold text-slate-900 text-base mb-2.5 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-indigo-600"></span>
              <span>${escapeHtml(sec.heading)}</span>
            </h4>
            <ul class="space-y-2.5 text-sm text-slate-700">
              ${sec.points.map((pt) => `
                <li class="flex items-start gap-2.5">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-indigo-500 shrink-0 mt-1"></i>
                  <div class="math-box flex-1 min-w-0">${escapeHtml(pt)}</div>
                </li>
              `).join("")}
            </ul>
          </div>
        `).join("")}
        <div class="pt-2 flex justify-end">
          <button data-subtab="examples" class="topic-subtab-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 font-semibold text-sm hover:bg-indigo-100 transition">
            Xem ví dụ minh họa <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  }

  if (state.topicSubTab === "examples") {
    return `
      <div class="space-y-4 fade-in">
        ${topic.examples.map((ex, idx) => `
          <div class="rounded-xl border border-slate-200 overflow-hidden">
            <div class="bg-indigo-50/70 px-4 py-3 border-b border-indigo-100 flex items-center justify-between">
              <h4 class="font-bold text-indigo-900 text-sm sm:text-base">${escapeHtml(ex.title)}</h4>
              <span class="text-xs font-semibold text-indigo-600 bg-white px-2.5 py-0.5 rounded-full border border-indigo-100">Dạng ${idx + 1}</span>
            </div>
            <div class="p-4 sm:p-5 space-y-3">
              <div class="text-sm font-medium text-slate-900 math-box">${escapeHtml(ex.problem)}</div>
              <div class="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 text-sm text-slate-700">
                <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1 flex items-center gap-1.5">
                  <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Lời giải chuẩn hóa
                </div>
                <div class="math-box">${ex.solution}</div>
              </div>
            </div>
          </div>
        `).join("")}
        <div class="pt-2 flex justify-end">
          <button data-subtab="practice" class="topic-subtab-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition">
            Làm bài tập luyện tập <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  }

  // Practice sub-tab
  return `
    <div class="space-y-5 fade-in">
      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm">
        <span class="text-slate-600">Chọn đáp án hoặc điền kết quả rồi nhấn <b>Kiểm tra</b> để xem lời giải ngắn gọn.</span>
        <button id="reset-topic-practice" class="text-xs font-semibold text-indigo-600 hover:underline">Làm lại chuyên đề này</button>
      </div>
      ${topic.practice.map((q, idx) => {
        const saved = state.topicProgress[q.id];
        const draft = state.topicDraftAnswers[q.id];
        const labels = ["A", "B", "C", "D"];
        return `
          <div class="rounded-xl border ${
            saved
              ? saved.isCorrect
                ? "border-emerald-300 bg-emerald-50/20"
                : "border-rose-300 bg-rose-50/20"
              : "border-slate-200 bg-white"
          } p-4 sm:p-5 space-y-3.5">
            <div class="flex items-start justify-between gap-3">
              <div class="font-semibold text-slate-900 text-sm sm:text-base math-box">
                <span class="inline-block px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold mr-1.5">Câu ${idx + 1}</span>
                ${escapeHtml(q.question)}
              </div>
              ${saved ? `
                <span class="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${
                  saved.isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                }">${saved.isCorrect ? "Chính xác" : "Chưa đúng"}</span>
              ` : ""}
            </div>

            ${q.type === "mcq" ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${q.options.map((opt, optIdx) => {
                  const isPicked = saved ? saved.userAnswer === optIdx : draft === optIdx;
                  let btnStyle = "border-slate-200 hover:border-indigo-300 bg-white text-slate-700";
                  if (saved) {
                    if (optIdx === q.answer) btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                    else if (isPicked && !saved.isCorrect) btnStyle = "border-rose-400 bg-rose-50 text-rose-900";
                  } else if (isPicked) {
                    btnStyle = "border-indigo-500 bg-indigo-50 text-indigo-900 font-semibold ring-1 ring-indigo-200";
                  }
                  return `
                    <button data-pq-id="${q.id}" data-opt-idx="${optIdx}" class="practice-mcq-opt text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center gap-2.5 ${btnStyle}">
                      <span class="w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${
                        isPicked ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-50 text-slate-600 border-slate-300"
                      }">${labels[optIdx]}</span>
                      <span class="math-box">${escapeHtml(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            ` : `
              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <input
                  type="text"
                  data-pq-id="${q.id}"
                  value="${escapeHtml(saved ? saved.userAnswer : (draft || ""))}"
                  placeholder="Nhập kết quả (VD: 4 hoặc 0,44)..."
                  class="practice-short-input flex-1 max-w-xs px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            `}

            <div class="flex items-center gap-3 pt-1">
              <button data-check-pq="${q.id}" class="check-pq-btn px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition">
                Kiểm tra đáp án
              </button>
            </div>

            ${saved ? `
              <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-700 fade-in">
                <div class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-1">
                  Đáp án đúng: <span class="text-emerald-700">${q.type === "mcq" ? labels[q.answer] : escapeHtml(q.answer)}</span>
                </div>
                <div class="math-box">${escapeHtml(q.explanation)}</div>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function bindTopicPracticeListeners(root, topic) {
  root.querySelectorAll(".practice-mcq-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = btn.dataset.pqId;
      state.topicDraftAnswers[qId] = Number(btn.dataset.optIdx);
      delete state.topicProgress[qId];
      render();
    });
  });

  root.querySelectorAll(".practice-short-input").forEach((inp) => {
    inp.addEventListener("input", () => {
      state.topicDraftAnswers[inp.dataset.pqId] = inp.value;
    });
  });

  root.querySelectorAll(".check-pq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = btn.dataset.checkPq;
      const q = topic.practice.find((item) => item.id === qId);
      if (!q) return;
      const ans = state.topicDraftAnswers[qId] !== undefined
        ? state.topicDraftAnswers[qId]
        : (state.topicProgress[qId] ? state.topicProgress[qId].userAnswer : undefined);

      if (ans === undefined || ans === "") {
        showToast("Vui lòng chọn hoặc nhập đáp án trước khi kiểm tra.", "warning");
        return;
      }

      let isCorrect = false;
      if (q.type === "mcq") {
        isCorrect = Number(ans) === q.answer;
      } else {
        isCorrect = normalizeShortAnswer(ans) === normalizeShortAnswer(q.answer);
      }

      state.topicProgress[qId] = { userAnswer: ans, isCorrect };
      safeSave(STORAGE_KEYS.TOPIC_PROGRESS, state.topicProgress);
      render();
    });
  });

  const resetBtn = root.querySelector("#reset-topic-practice");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      topic.practice.forEach((q) => {
        delete state.topicProgress[q.id];
        delete state.topicDraftAnswers[q.id];
      });
      safeSave(STORAGE_KEYS.TOPIC_PROGRESS, state.topicProgress);
      showToast("Đã đặt lại bài tập của chuyên đề này.", "info");
      render();
    });
  }
}

// =========================================================================
// 7. VIEW 2: DANH SÁCH ĐỀ THI & PHÒNG THI TRỰC TUYẾN
// =========================================================================
function renderExamListView(root) {
  const exams = getAllExams();
  root.innerHTML = `
    <div class="fade-in space-y-6">
      <div class="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-2xl p-5 sm:p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-full mb-2">
            <i data-lucide="clock" class="w-3.5 h-3.5"></i> Phần 2 • Thi thử trực tuyến có giới hạn thời gian
          </div>
          <h2 class="text-xl sm:text-2xl font-bold">Đề luyện tập theo cấu trúc TN THPT từ 2025</h2>
          <p class="text-slate-300 text-sm mt-1 max-w-2xl">Chấm điểm tự động chuẩn thang điểm Bộ GD&amp;ĐT: Phần I (Trắc nghiệm nhiều lựa chọn), Phần II (Đúng/Sai lũy tiến 0,1 - 0,25 - 0,5 - 1,0), Phần III (Trả lời ngắn).</p>
        </div>
        <button id="go-to-ai-import" class="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-indigo-50 transition">
          <i data-lucide="plus-circle" class="w-4 h-4 text-indigo-600"></i> Thêm đề từ AI (JSON)
        </button>
      </div>

      <!-- Exam Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${exams.map((ex) => {
          const totalQ = ex.part1.length + ex.part2.length + ex.part3.length;
          const isCustom = state.customExams.some((c) => c.id === ex.id);
          return `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4 hover:border-indigo-300 transition">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">${escapeHtml(ex.badge || "Chuẩn 2025")}</span>
                  <span class="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <i data-lucide="timer" class="w-3.5 h-3.5"></i> ${ex.durationMinutes} phút • ${totalQ} câu
                  </span>
                </div>
                <h3 class="text-lg font-bold text-slate-900">${escapeHtml(ex.title)}</h3>
                <p class="text-sm text-slate-600 mt-1.5 leading-relaxed">${escapeHtml(ex.description)}</p>

                <div class="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div class="bg-slate-50 rounded-xl p-2 border border-slate-100">
                    <div class="text-xs text-slate-500">Phần I (TN)</div>
                    <div class="font-bold text-sm text-slate-900">${ex.part1.length} câu</div>
                  </div>
                  <div class="bg-slate-50 rounded-xl p-2 border border-slate-100">
                    <div class="text-xs text-slate-500">Phần II (Đ/S)</div>
                    <div class="font-bold text-sm text-slate-900">${ex.part2.length} câu</div>
                  </div>
                  <div class="bg-slate-50 rounded-xl p-2 border border-slate-100">
                    <div class="text-xs text-slate-500">Phần III (TLN)</div>
                    <div class="font-bold text-sm text-slate-900">${ex.part3.length} câu</div>
                  </div>
                </div>
              </div>

              <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <button data-start-exam="${ex.id}" class="start-exam-btn flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition">
                  <i data-lucide="play" class="w-4 h-4"></i> Bắt đầu làm bài
                </button>
                ${isCustom ? `
                  <button data-delete-exam="${ex.id}" class="delete-custom-exam-btn p-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition" title="Xóa đề tự thêm">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                ` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Exam History -->
      <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
        <div class="flex items-center justify-between gap-2 mb-4">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <i data-lucide="history" class="w-4 h-4 text-indigo-600"></i> Lịch sử làm bài của bạn
          </h3>
          ${state.examHistory.length > 0 ? `
            <button id="clear-history-btn" class="text-xs font-semibold text-rose-600 hover:underline">Xóa lịch sử</button>
          ` : ""}
        </div>
        ${state.examHistory.length === 0 ? `
          <p class="text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            Chưa có lượt làm bài nào. Chọn một đề thi ở trên để bắt đầu luyện tập!
          </p>
        ` : `
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th class="py-2.5 pr-4">Đề thi</th>
                  <th class="py-2.5 px-3">Điểm số</th>
                  <th class="py-2.5 px-3">Chi tiết (I / II / III)</th>
                  <th class="py-2.5 px-3">Thời gian làm</th>
                  <th class="py-2.5 pl-3 text-right">Ngày nộp</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.examHistory.map((h) => `
                  <tr class="hover:bg-slate-50">
                    <td class="py-3 pr-4 font-semibold text-slate-900">${escapeHtml(h.examTitle)}</td>
                    <td class="py-3 px-3">
                      <span class="inline-block px-2.5 py-0.5 rounded-full font-bold text-xs ${
                        h.totalScore >= 8 ? "bg-emerald-100 text-emerald-700"
                        : h.totalScore >= 5 ? "bg-indigo-100 text-indigo-700"
                        : "bg-rose-100 text-rose-700"
                      }">${h.totalScore.toFixed(2)} / 10</span>
                    </td>
                    <td class="py-3 px-3 text-slate-600">${h.p1Score.toFixed(2)} / ${h.p2Score.toFixed(2)} / ${h.p3Score.toFixed(2)}</td>
                    <td class="py-3 px-3 text-slate-600">${formatTime(h.elapsedSeconds)}</td>
                    <td class="py-3 pl-3 text-right text-slate-500 text-xs">${escapeHtml(h.submittedAt)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;

  root.querySelector("#go-to-ai-import").addEventListener("click", () => setActiveTab("ai-deploy"));

  root.querySelectorAll(".start-exam-btn").forEach((btn) => {
    btn.addEventListener("click", () => startExam(btn.dataset.startExam));
  });

  root.querySelectorAll(".delete-custom-exam-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.deleteExam;
      state.customExams = state.customExams.filter((e) => e.id !== id);
      safeSave(STORAGE_KEYS.CUSTOM_EXAMS, state.customExams);
      showToast("Đã xóa đề thi tự thêm.", "info");
      render();
    });
  });

  const clearBtn = root.querySelector("#clear-history-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.examHistory = [];
      safeSave(STORAGE_KEYS.EXAM_HISTORY, []);
      showToast("Đã xóa lịch sử làm bài.", "info");
      render();
    });
  }
}

function startExam(examId) {
  const exam = getAllExams().find((e) => e.id === examId);
  if (!exam) return;
  stopExamTimer();
  state.currentExamId = examId;
  state.examAnswers = { part1: {}, part2: {}, part3: {} };
  state.flaggedQuestions = {};
  state.remainingSeconds = exam.durationMinutes * 60;
  state.examView = "taking";
  state.showReviewAnswers = false;
  startExamTimer();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startExamTimer() {
  stopExamTimer();
  state.timerInterval = setInterval(() => {
    state.remainingSeconds--;
    const timerEl = document.getElementById("exam-timer-display");
    if (timerEl) {
      timerEl.textContent = formatTime(state.remainingSeconds);
      if (state.remainingSeconds <= 300) {
        timerEl.classList.add("text-rose-600", "animate-pulse");
      }
    }
    if (state.remainingSeconds <= 0) {
      stopExamTimer();
      showToast("Hết giờ làm bài! Hệ thống tự động nộp và chấm điểm.", "warning");
      gradeAndFinishExam();
    }
  }, 1000);
}

function stopExamTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function isQuestionAnswered(exam, section, q) {
  if (section === "part1") return state.examAnswers.part1[q.id] !== undefined;
  if (section === "part2") {
    const obj = state.examAnswers.part2[q.id] || {};
    return Object.keys(obj).length === q.items.length;
  }
  if (section === "part3") {
    const val = state.examAnswers.part3[q.id];
    return val !== undefined && String(val).trim() !== "";
  }
  return false;
}

function countAnswered(exam) {
  let count = 0;
  exam.part1.forEach((q) => { if (isQuestionAnswered(exam, "part1", q)) count++; });
  exam.part2.forEach((q) => { if (isQuestionAnswered(exam, "part2", q)) count++; });
  exam.part3.forEach((q) => { if (isQuestionAnswered(exam, "part3", q)) count++; });
  return count;
}

function renderExamTakingView(root) {
  const exam = getAllExams().find((e) => e.id === state.currentExamId);
  if (!exam) {
    state.examView = "list";
    render();
    return;
  }

  const totalQ = exam.part1.length + exam.part2.length + exam.part3.length;
  const answeredCount = countAnswered(exam);
  const labels = ["A", "B", "C", "D"];
  let globalIndex = 0;

  const paletteItems = [];
  exam.part1.forEach((q) => {
    globalIndex++;
    paletteItems.push({ num: globalIndex, id: q.id, done: isQuestionAnswered(exam, "part1", q), flagged: !!state.flaggedQuestions[q.id] });
  });
  exam.part2.forEach((q) => {
    globalIndex++;
    paletteItems.push({ num: globalIndex, id: q.id, done: isQuestionAnswered(exam, "part2", q), flagged: !!state.flaggedQuestions[q.id] });
  });
  exam.part3.forEach((q) => {
    globalIndex++;
    paletteItems.push({ num: globalIndex, id: q.id, done: isQuestionAnswered(exam, "part3", q), flagged: !!state.flaggedQuestions[q.id] });
  });

  let qNum = 0;

  root.innerHTML = `
    <div class="fade-in space-y-5">
      <!-- Sticky Exam Toolbar -->
      <div class="sticky top-16 z-30 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-3.5 sm:px-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-indigo-600">${escapeHtml(exam.subject)} • ${escapeHtml(exam.badge || "Thi thử")}</div>
          <h2 class="text-sm sm:text-base font-bold text-slate-900 truncate">${escapeHtml(exam.title)}</h2>
        </div>

        <div class="flex items-center gap-3 sm:gap-4">
          <div class="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl">
            <i data-lucide="clock" class="w-4 h-4 text-slate-600"></i>
            <span id="exam-timer-display" class="font-mono font-bold text-base ${state.remainingSeconds <= 300 ? "text-rose-600 animate-pulse" : "text-slate-900"}">${formatTime(state.remainingSeconds)}</span>
          </div>
          <div class="hidden sm:block text-xs font-semibold text-slate-600">
            Đã làm: <span id="exam-answered-count" class="text-indigo-700 font-bold">${answeredCount}/${totalQ}</span>
          </div>
          <button id="submit-exam-btn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition shadow-xs">
            Nộp bài
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Questions Column -->
        <div class="lg:col-span-8 space-y-8">
          <!-- PART I -->
          <section class="space-y-4">
            <div class="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3">
              <h3 class="font-bold text-indigo-900 text-sm sm:text-base">PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn</h3>
              <p class="text-xs text-indigo-700 mt-0.5">Thí sinh trả lời từ câu 1 đến câu ${exam.part1.length}. Mỗi câu hỏi thí sinh chỉ chọn một phương án (${exam.scoring.part1PerQ} điểm/câu).</p>
            </div>

            ${exam.part1.map((q) => {
              qNum++;
              const picked = state.examAnswers.part1[q.id];
              const isFlagged = !!state.flaggedQuestions[q.id];
              return `
                <div id="q-card-${q.id}" class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3.5 scroll-mt-36">
                  <div class="flex items-start justify-between gap-2">
                    <div class="font-semibold text-slate-900 text-sm sm:text-base math-box">
                      <span class="inline-block px-2 py-0.5 rounded-md bg-indigo-600 text-white text-xs font-bold mr-1.5">Câu ${qNum}</span>
                      ${escapeHtml(q.question)}
                    </div>
                    <button data-flag-id="${q.id}" class="flag-btn shrink-0 p-1.5 rounded-lg border transition ${
                      isFlagged ? "bg-amber-50 border-amber-300 text-amber-600" : "border-slate-200 text-slate-400 hover:text-amber-600"
                    }" title="Đánh dấu xem lại">
                      <i data-lucide="flag" class="w-4 h-4"></i>
                    </button>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${q.options.map((opt, idx) => {
                      const active = picked === idx;
                      return `
                        <button data-p1-qid="${q.id}" data-opt="${idx}" class="p1-opt-btn text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center gap-2.5 ${
                          active
                            ? "border-indigo-500 bg-indigo-50 text-indigo-900 font-semibold ring-1 ring-indigo-200"
                            : "border-slate-200 hover:border-indigo-300 text-slate-700"
                        }">
                          <span class="w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${
                            active ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-50 text-slate-600 border-slate-300"
                          }">${labels[idx]}</span>
                          <span class="math-box">${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </section>

          <!-- PART II -->
          <section class="space-y-4">
            <div class="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              <h3 class="font-bold text-amber-900 text-sm sm:text-base">PHẦN II. Câu trắc nghiệm Đúng / Sai</h3>
              <p class="text-xs text-amber-800 mt-0.5">Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai. Thang điểm lũy tiến: đúng 1 ý (${exam.scoring.part2Scale[1]}đ), 2 ý (${exam.scoring.part2Scale[2]}đ), 3 ý (${exam.scoring.part2Scale[3]}đ), 4 ý (${exam.scoring.part2Scale[4]}đ).</p>
            </div>

            ${exam.part2.map((q) => {
              qNum++;
              const ansObj = state.examAnswers.part2[q.id] || {};
              const isFlagged = !!state.flaggedQuestions[q.id];
              return `
                <div id="q-card-${q.id}" class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3.5 scroll-mt-36">
                  <div class="flex items-start justify-between gap-2">
                    <div class="font-semibold text-slate-900 text-sm sm:text-base math-box">
                      <span class="inline-block px-2 py-0.5 rounded-md bg-amber-600 text-white text-xs font-bold mr-1.5">Câu ${qNum}</span>
                      ${escapeHtml(q.question)}
                    </div>
                    <button data-flag-id="${q.id}" class="flag-btn shrink-0 p-1.5 rounded-lg border transition ${
                      isFlagged ? "bg-amber-50 border-amber-300 text-amber-600" : "border-slate-200 text-slate-400 hover:text-amber-600"
                    }" title="Đánh dấu xem lại">
                      <i data-lucide="flag" class="w-4 h-4"></i>
                    </button>
                  </div>

                  <div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    ${q.items.map((item) => {
                      const val = ansObj[item.label];
                      return `
                        <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-slate-50/60">
                          <div class="text-sm text-slate-800 math-box">
                            <span class="font-bold text-slate-900 mr-1">${item.label})</span>
                            ${escapeHtml(item.text)}
                          </div>
                          <div class="flex items-center gap-2 shrink-0">
                            <button data-p2-qid="${q.id}" data-item="${item.label}" data-val="true" class="p2-opt-btn px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                              val === true
                                ? "bg-emerald-600 text-white border-emerald-600"
                                : "bg-white text-slate-600 border-slate-300 hover:border-emerald-400"
                            }">Đúng</button>
                            <button data-p2-qid="${q.id}" data-item="${item.label}" data-val="false" class="p2-opt-btn px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                              val === false
                                ? "bg-rose-600 text-white border-rose-600"
                                : "bg-white text-slate-600 border-slate-300 hover:border-rose-400"
                            }">Sai</button>
                          </div>
                        </div>
                      `;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </section>

          <!-- PART III -->
          <section class="space-y-4">
            <div class="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
              <h3 class="font-bold text-emerald-900 text-sm sm:text-base">PHẦN III. Câu trắc nghiệm trả lời ngắn</h3>
              <p class="text-xs text-emerald-800 mt-0.5">Thí sinh điền kết quả số vào ô trả lời (chấp nhận cả dấu phẩy "," hoặc dấu chấm "." cho số thập phân; ${exam.scoring.part3PerQ} điểm/câu).</p>
            </div>

            ${exam.part3.map((q) => {
              qNum++;
              const val = state.examAnswers.part3[q.id] || "";
              const isFlagged = !!state.flaggedQuestions[q.id];
              return `
                <div id="q-card-${q.id}" class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3 scroll-mt-36">
                  <div class="flex items-start justify-between gap-2">
                    <div class="font-semibold text-slate-900 text-sm sm:text-base math-box">
                      <span class="inline-block px-2 py-0.5 rounded-md bg-emerald-600 text-white text-xs font-bold mr-1.5">Câu ${qNum}</span>
                      ${escapeHtml(q.question)}
                    </div>
                    <button data-flag-id="${q.id}" class="flag-btn shrink-0 p-1.5 rounded-lg border transition ${
                      isFlagged ? "bg-amber-50 border-amber-300 text-amber-600" : "border-slate-200 text-slate-400 hover:text-amber-600"
                    }" title="Đánh dấu xem lại">
                      <i data-lucide="flag" class="w-4 h-4"></i>
                    </button>
                  </div>
                  <div class="flex items-center gap-3">
                    <label class="text-xs font-semibold text-slate-500">Đáp số:</label>
                    <input
                      type="text"
                      data-p3-qid="${q.id}"
                      value="${escapeHtml(val)}"
                      placeholder="Nhập số..."
                      class="p3-input w-44 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              `;
            }).join("")}
          </section>
        </div>

        <!-- Question Palette Sidebar -->
        <aside class="lg:col-span-4 lg:sticky lg:top-36 space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs">
            <h4 class="font-bold text-slate-900 text-sm mb-3 flex items-center justify-between">
              <span>Phiếu trả lời (${answeredCount}/${totalQ})</span>
              <span class="text-xs font-normal text-slate-500">Nhấn để nhảy câu</span>
            </h4>
            <div class="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-2">
              ${paletteItems.map((item) => `
                <button data-jump-id="${item.id}" class="palette-jump-btn relative h-9 rounded-lg text-xs font-bold border transition ${
                  item.done
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-400"
                }">
                  ${item.num}
                  ${item.flagged ? `<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-white"></span>` : ""}
                </button>
              `).join("")}
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs text-slate-500">
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-xs bg-indigo-600 inline-block"></span> Đã làm</span>
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-xs bg-slate-100 border border-slate-300 inline-block"></span> Chưa làm</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> Đánh dấu</span>
            </div>

            <button id="sidebar-submit-btn" class="mt-4 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition">
              Nộp bài &amp; Chấm điểm
            </button>
          </div>
        </aside>
      </div>
    </div>
  `;

  root.querySelectorAll(".p1-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.examAnswers.part1[btn.dataset.p1Qid] = Number(btn.dataset.opt);
      render();
    });
  });

  root.querySelectorAll(".p2-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.p2Qid;
      if (!state.examAnswers.part2[qid]) state.examAnswers.part2[qid] = {};
      state.examAnswers.part2[qid][btn.dataset.item] = btn.dataset.val === "true";
      render();
    });
  });

  root.querySelectorAll(".p3-input").forEach((inp) => {
    inp.addEventListener("input", () => {
      const qid = inp.dataset.p3Qid;
      state.examAnswers.part3[qid] = inp.value;
      const cnt = countAnswered(exam);
      const cntEl = document.getElementById("exam-answered-count");
      if (cntEl) cntEl.textContent = `${cnt}/${totalQ}`;
      const palBtn = root.querySelector(`.palette-jump-btn[data-jump-id="${qid}"]`);
      if (palBtn) {
        const done = inp.value.trim() !== "";
        palBtn.classList.toggle("bg-indigo-600", done);
        palBtn.classList.toggle("text-white", done);
        palBtn.classList.toggle("border-indigo-600", done);
        palBtn.classList.toggle("bg-slate-50", !done);
        palBtn.classList.toggle("text-slate-700", !done);
        palBtn.classList.toggle("border-slate-200", !done);
      }
    });
  });

  root.querySelectorAll(".flag-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.flagId;
      state.flaggedQuestions[id] = !state.flaggedQuestions[id];
      render();
    });
  });

  root.querySelectorAll(".palette-jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(`q-card-${btn.dataset.jumpId}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const openSubmitModal = () => {
    const done = countAnswered(exam);
    const missing = totalQ - done;
    openModal(`
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
          <i data-lucide="send" class="w-5 h-5"></i>
        </div>
        <div>
          <h3 class="text-base font-bold text-slate-900">Xác nhận nộp bài?</h3>
          <p class="text-sm text-slate-600 mt-1">
            Bạn đã hoàn thành <b>${done}/${totalQ}</b> câu hỏi.
            ${missing > 0 ? `<span class="text-amber-600 font-medium">Còn ${missing} câu chưa làm đủ.</span>` : `<span class="text-emerald-600 font-medium">Bạn đã hoàn thành tất cả các câu!</span>`}
          </p>
        </div>
      </div>
      <div class="mt-5 flex justify-end gap-2">
        <button id="modal-cancel-submit" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200">Kiểm tra lại</button>
        <button id="modal-confirm-submit" class="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700">Nộp bài ngay</button>
      </div>
    `);
    document.getElementById("modal-cancel-submit").addEventListener("click", closeModal);
    document.getElementById("modal-confirm-submit").addEventListener("click", () => {
      closeModal();
      gradeAndFinishExam();
    });
  };

  root.querySelector("#submit-exam-btn").addEventListener("click", openSubmitModal);
  root.querySelector("#sidebar-submit-btn").addEventListener("click", openSubmitModal);
}

function gradeAndFinishExam() {
  stopExamTimer();
  const exam = getAllExams().find((e) => e.id === state.currentExamId);
  if (!exam) return;

  let p1Correct = 0;
  exam.part1.forEach((q) => {
    if (state.examAnswers.part1[q.id] === q.answer) p1Correct++;
  });
  const p1Score = p1Correct * exam.scoring.part1PerQ;
  const p1Max = exam.part1.length * exam.scoring.part1PerQ;

  let p2Score = 0;
  let p2Details = {};
  exam.part2.forEach((q) => {
    const userObj = state.examAnswers.part2[q.id] || {};
    let rightItems = 0;
    q.items.forEach((item) => {
      if (userObj[item.label] === item.answer) rightItems++;
    });
    const qScore = exam.scoring.part2Scale[rightItems] || 0;
    p2Score += qScore;
    p2Details[q.id] = { rightItems, qScore };
  });
  const p2Max = exam.part2.length * exam.scoring.part2Scale[4];

  let p3Correct = 0;
  exam.part3.forEach((q) => {
    const u = normalizeShortAnswer(state.examAnswers.part3[q.id]);
    const k = normalizeShortAnswer(q.answer);
    if (u !== "" && u === k) p3Correct++;
  });
  const p3Score = p3Correct * exam.scoring.part3PerQ;
  const p3Max = exam.part3.length * exam.scoring.part3PerQ;

  const totalScore = Math.round((p1Score + p2Score + p3Score) * 100) / 100;
  const elapsedSeconds = Math.max(1, exam.durationMinutes * 60 - Math.max(0, state.remainingSeconds));
  const nowStr = new Date().toLocaleString("vi-VN", { hour12: false });

  const resultObj = {
    examId: exam.id,
    examTitle: exam.title,
    totalScore,
    p1Score, p1Max, p1Correct, p1Total: exam.part1.length,
    p2Score, p2Max, p2Details, p2Total: exam.part2.length,
    p3Score, p3Max, p3Correct, p3Total: exam.part3.length,
    elapsedSeconds,
    submittedAt: nowStr
  };

  state.lastResult = resultObj;
  state.examHistory.unshift(resultObj);
  if (state.examHistory.length > 20) state.examHistory = state.examHistory.slice(0, 20);
  safeSave(STORAGE_KEYS.EXAM_HISTORY, state.examHistory);

  state.examView = "result";
  state.showReviewAnswers = true;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderExamResultView(root) {
  const res = state.lastResult;
  const exam = getAllExams().find((e) => e.id === res.examId);
  if (!res || !exam) {
    state.examView = "list";
    render();
    return;
  }

  const labels = ["A", "B", "C", "D"];
  let verdict = "Cần ôn tập lại các chuyên đề trọng tâm.";
  let verdictColor = "text-rose-600 bg-rose-50 border-rose-200";
  if (res.totalScore >= 8.5) {
    verdict = "Xuất sắc! Bạn đã sẵn sàng chinh phục mục tiêu điểm cao TN THPT.";
    verdictColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
  } else if (res.totalScore >= 6.5) {
    verdict = "Khá tốt! Hãy xem lại các câu sai ở Phần II & III để bứt phá lên 8+.";
    verdictColor = "text-indigo-700 bg-indigo-50 border-indigo-200";
  } else if (res.totalScore >= 5) {
    verdict = "Đạt mức trung bình. Nên rèn thêm tốc độ và độ chắc chắn ở Phần I.";
    verdictColor = "text-amber-700 bg-amber-50 border-amber-200";
  }

  let qNum = 0;

  root.innerHTML = `
    <div class="fade-in space-y-6">
      <!-- Score Summary Card -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex items-center gap-5">
            <div class="w-24 h-24 rounded-2xl bg-indigo-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
              <span class="text-3xl font-extrabold leading-none">${res.totalScore.toFixed(2)}</span>
              <span class="text-xs text-indigo-200 mt-1">/ 10 điểm</span>
            </div>
            <div>
              <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Kết quả chấm điểm tự động</div>
              <h2 class="text-xl font-bold text-slate-900 mt-0.5">${escapeHtml(res.examTitle)}</h2>
              <p class="text-xs text-slate-500 mt-1">Thời gian làm bài: <b>${formatTime(res.elapsedSeconds)}</b> • Nộp lúc ${escapeHtml(res.submittedAt)}</p>
              <div class="mt-2.5 inline-block text-xs font-semibold px-3 py-1 rounded-full border ${verdictColor}">
                ${verdict}
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <button id="retake-exam-btn" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition flex items-center gap-2">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Làm lại đề này
            </button>
            <button id="back-to-exams-btn" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition flex items-center gap-2">
              <i data-lucide="list" class="w-4 h-4"></i> Danh sách đề
            </button>
          </div>
        </div>

        <!-- Breakdown by Part -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div class="rounded-xl bg-indigo-50/60 border border-indigo-100 p-4">
            <div class="text-xs font-semibold text-indigo-700">Phần I • Nhiều lựa chọn</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${res.p1Score.toFixed(2)} <span class="text-sm font-normal text-slate-500">/ ${res.p1Max.toFixed(1)}đ</span></div>
            <div class="text-xs text-slate-600 mt-1">Đúng ${res.p1Correct}/${res.p1Total} câu</div>
          </div>
          <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-4">
            <div class="text-xs font-semibold text-amber-800">Phần II • Đúng / Sai</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${res.p2Score.toFixed(2)} <span class="text-sm font-normal text-slate-500">/ ${res.p2Max.toFixed(1)}đ</span></div>
            <div class="text-xs text-slate-600 mt-1">Chấm thang lũy tiến chuẩn Bộ GD&amp;ĐT</div>
          </div>
          <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4">
            <div class="text-xs font-semibold text-emerald-800">Phần III • Trả lời ngắn</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${res.p3Score.toFixed(2)} <span class="text-sm font-normal text-slate-500">/ ${res.p3Max.toFixed(1)}đ</span></div>
            <div class="text-xs text-slate-600 mt-1">Đúng ${res.p3Correct}/${res.p3Total} câu</div>
          </div>
        </div>
      </div>

      <!-- Detailed Answer Review -->
      <div class="space-y-4">
        <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
          <i data-lucide="file-search" class="w-5 h-5 text-indigo-600"></i> Chi tiết đáp án &amp; Lời giải ngắn gọn
        </h3>

        <!-- Part I Review -->
        ${exam.part1.map((q) => {
          qNum++;
          const uAns = state.examAnswers.part1[q.id];
          const isOk = uAns === q.answer;
          return `
            <div class="bg-white rounded-2xl border ${isOk ? "border-emerald-200" : "border-rose-200"} p-4 sm:p-5 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div class="font-semibold text-sm sm:text-base text-slate-900 math-box">
                  <span class="inline-block px-2 py-0.5 rounded-md ${isOk ? "bg-emerald-600" : "bg-rose-600"} text-white text-xs font-bold mr-1.5">Câu ${qNum}</span>
                  ${escapeHtml(q.question)}
                </div>
                <span class="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${isOk ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}">
                  ${isOk ? `+${exam.scoring.part1PerQ}đ` : "0đ"}
                </span>
              </div>
              <div class="text-xs sm:text-sm flex flex-wrap gap-4 math-box">
                <span>Bạn chọn: <b class="${isOk ? "text-emerald-700" : "text-rose-600"}">${uAns !== undefined ? `${labels[uAns]}. ${escapeHtml(q.options[uAns])}` : "Chưa chọn"}</b></span>
                <span>Đáp án đúng: <b class="text-emerald-700">${labels[q.answer]}. ${escapeHtml(q.options[q.answer])}</b></span>
              </div>
              <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-700 math-box">
                <span class="font-bold text-slate-900 text-xs uppercase mr-1">Lời giải:</span> ${escapeHtml(q.explanation)}
              </div>
            </div>
          `;
        }).join("")}

        <!-- Part II Review -->
        ${exam.part2.map((q) => {
          qNum++;
          const uObj = state.examAnswers.part2[q.id] || {};
          const det = res.p2Details[q.id] || { rightItems: 0, qScore: 0 };
          return `
            <div class="bg-white rounded-2xl border border-amber-200 p-4 sm:p-5 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div class="font-semibold text-sm sm:text-base text-slate-900 math-box">
                  <span class="inline-block px-2 py-0.5 rounded-md bg-amber-600 text-white text-xs font-bold mr-1.5">Câu ${qNum} (Đ/S)</span>
                  ${escapeHtml(q.question)}
                </div>
                <span class="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                  Đúng ${det.rightItems}/4 ý (+${det.qScore}đ)
                </span>
              </div>
              <div class="space-y-2">
                ${q.items.map((item) => {
                  const uVal = uObj[item.label];
                  const ok = uVal === item.answer;
                  return `
                    <div class="p-3 rounded-xl border ${ok ? "bg-emerald-50/50 border-emerald-200" : "bg-rose-50/50 border-rose-200"} text-sm space-y-1">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-medium text-slate-900 math-box"><b>${item.label})</b> ${escapeHtml(item.text)}</span>
                        <span class="text-xs font-bold ${ok ? "text-emerald-700" : "text-rose-700"}">
                          Bạn chọn: ${uVal === true ? "Đúng" : uVal === false ? "Sai" : "Bỏ trống"} • Đáp án: ${item.answer ? "Đúng" : "Sai"}
                        </span>
                      </div>
                      <div class="text-xs text-slate-600 math-box">${escapeHtml(item.explanation)}</div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}

        <!-- Part III Review -->
        ${exam.part3.map((q) => {
          qNum++;
          const rawU = state.examAnswers.part3[q.id] || "";
          const isOk = normalizeShortAnswer(rawU) !== "" && normalizeShortAnswer(rawU) === normalizeShortAnswer(q.answer);
          return `
            <div class="bg-white rounded-2xl border ${isOk ? "border-emerald-200" : "border-rose-200"} p-4 sm:p-5 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div class="font-semibold text-sm sm:text-base text-slate-900 math-box">
                  <span class="inline-block px-2 py-0.5 rounded-md ${isOk ? "bg-emerald-600" : "bg-rose-600"} text-white text-xs font-bold mr-1.5">Câu ${qNum} (TLN)</span>
                  ${escapeHtml(q.question)}
                </div>
                <span class="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${isOk ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}">
                  ${isOk ? `+${exam.scoring.part3PerQ}đ` : "0đ"}
                </span>
              </div>
              <div class="text-xs sm:text-sm flex flex-wrap gap-4">
                <span>Bạn nhập: <b class="${isOk ? "text-emerald-700" : "text-rose-600"}">${rawU ? escapeHtml(rawU) : "Bỏ trống"}</b></span>
                <span>Đáp án đúng: <b class="text-emerald-700">${escapeHtml(q.answer)}</b></span>
              </div>
              <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-700 math-box">
                <span class="font-bold text-slate-900 text-xs uppercase mr-1">Lời giải:</span> ${escapeHtml(q.explanation)}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  root.querySelector("#retake-exam-btn").addEventListener("click", () => startExam(exam.id));
  root.querySelector("#back-to-exams-btn").addEventListener("click", () => {
    state.examView = "list";
    render();
  });
}

// =========================================================================
// 8. VIEW 3: CHUẨN HÓA TÀI LIỆU BẰNG AI & TRIỂN KHAI GITHUB PAGES
// =========================================================================

function renderAiDeployView(root) {
  root.innerHTML = `
    <div class="fade-in space-y-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Left: AI Standardization & JSON Import -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <i data-lucide="sparkles" class="w-5 h-5"></i>
            </div>
            <div>
              <h2 class="text-base sm:text-lg font-bold text-slate-900">Chuẩn hóa &amp; Nhập đề từ AI (JSON + LaTeX)</h2>
              <p class="text-xs text-slate-500">Mở rộng ngân hàng đề cho bất kỳ môn học nào (Toán, Lý, Hóa, Sinh, Anh...)</p>
            </div>
          </div>

          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-slate-700 uppercase">Bước 1: Sao chép Prompt chuẩn hóa</span>
              <button id="copy-ai-prompt-btn" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i> Sao chép Prompt
              </button>
            </div>
            <p class="text-xs text-slate-600">Dán prompt này vào Gemini hoặc ChatGPT để AI tạo đề thi đúng cấu trúc JSON và công thức LaTeX tương thích KaTeX.</p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label for="ai-json-input" class="text-xs font-bold text-slate-700 uppercase">Bước 2: Dán mã JSON đề thi vào đây</label>
              <button id="fill-sample-json-btn" class="text-xs font-semibold text-indigo-600 hover:underline">Điền đề mẫu Vật lí 12</button>
            </div>
            <textarea
              id="ai-json-input"
              rows="10"
              placeholder='{ "id": "...", "title": "...", "part1": [...], "part2": [...], "part3": [...] }'
              class="w-full p-3 rounded-xl border border-slate-300 font-mono text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
          </div>

          <div class="flex flex-wrap gap-2">
            <button id="import-json-exam-btn" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition flex items-center gap-2">
              <i data-lucide="upload" class="w-4 h-4"></i> Thêm vào danh sách đề thi
            </button>
          </div>
        </div>

        <!-- Right: GitHub Pages Deployment Guide -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <i data-lucide="globe" class="w-5 h-5"></i>
            </div>
            <div>
              <h2 class="text-base sm:text-lg font-bold text-slate-900">Triển khai miễn phí trên GitHub Pages</h2>
              <p class="text-xs text-slate-500">Trang web là 1 file tĩnh duy nhất (index.html), không cần máy chủ</p>
            </div>
          </div>

          <ol class="space-y-3 text-sm text-slate-700">
            <li class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
              <div>
                <div class="font-bold text-slate-900">Tạo Repository mới trên GitHub</div>
                <p class="text-xs text-slate-600 mt-0.5">Đăng nhập <b>github.com</b> → nhấn <b>New</b> → đặt tên (VD: <code>onthi-thpt</code>), chọn chế độ <b>Public</b> rồi nhấn <b>Create repository</b>.</p>
              </div>
            </li>
            <li class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
              <div>
                <div class="font-bold text-slate-900">Tải file <code>index.html</code> lên</div>
                <p class="text-xs text-slate-600 mt-0.5">Chọn <b>uploading an existing file</b> → kéo thả file <code>index.html</code> này vào → nhấn <b>Commit changes</b>.</p>
              </div>
            </li>
            <li class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">3</span>
              <div>
                <div class="font-bold text-slate-900">Bật GitHub Pages</div>
                <p class="text-xs text-slate-600 mt-0.5">Vào tab <b>Settings</b> → mục <b>Pages</b> (menu trái) → ở phần <b>Branch</b> chọn <code>main</code> và thư mục <code>/ (root)</code> → nhấn <b>Save</b>.</p>
              </div>
            </li>
            <li class="flex gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <span class="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">4</span>
              <div>
                <div class="font-bold text-emerald-900">Chia sẻ link cho học sinh</div>
                <p class="text-xs text-emerald-800 mt-0.5">Sau 1–2 phút, trang web sẽ hoạt động tại địa chỉ <code>https://&lt;tên-github&gt;.github.io/onthi-thpt/</code>. Học sinh làm bài được ngay trên điện thoại và máy tính!</p>
              </div>
            </li>
          </ol>

          <div class="rounded-xl bg-indigo-50 border border-indigo-100 p-3.5 text-xs text-indigo-800 leading-relaxed">
            <b>Mẹo mở rộng lâu dài:</b> Để mọi học sinh cùng thấy các đề mới bạn tạo bằng AI, hãy mở file <code>index.html</code> và dán JSON đề mới vào mảng <code>DEFAULT_EXAMS</code> rồi commit lại lên GitHub.
          </div>
        </div>
      </div>
    </div>
  `;

  root.querySelector("#copy-ai-prompt-btn").addEventListener("click", () => {
    copyTextToClipboard(AI_PROMPT_TEMPLATE, "Đã sao chép Prompt chuẩn hóa đề thi!");
  });

  root.querySelector("#fill-sample-json-btn").addEventListener("click", () => {
    root.querySelector("#ai-json-input").value = SAMPLE_IMPORT_JSON;
    showToast("Đã điền dữ liệu mẫu đề Vật lí 12.", "info");
  });

  root.querySelector("#import-json-exam-btn").addEventListener("click", () => {
    const raw = root.querySelector("#ai-json-input").value.trim();
    if (!raw) {
      showToast("Vui lòng dán mã JSON đề thi trước.", "warning");
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      if (!parsed.title || !Array.isArray(parsed.part1) || !Array.isArray(parsed.part2) || !Array.isArray(parsed.part3)) {
        throw new Error("Thiếu trường bắt buộc (title, part1, part2, part3).");
      }
      parsed.id = parsed.id || ("exam-custom-" + Date.now());
      parsed.durationMinutes = Number(parsed.durationMinutes) || 45;
      parsed.subject = parsed.subject || "Tổng hợp";
      parsed.scoring = parsed.scoring || {
        part1PerQ: 0.25,
        part2Scale: [0, 0.1, 0.25, 0.5, 1.0],
        part3PerQ: 0.5
      };

      const idx = state.customExams.findIndex((e) => e.id === parsed.id);
      if (idx >= 0) state.customExams[idx] = parsed;
      else state.customExams.push(parsed);

      safeSave(STORAGE_KEYS.CUSTOM_EXAMS, state.customExams);
      showToast(`Đã thêm "${parsed.title}" thành công!`, "success");
      state.activeTab = "exams";
      state.examView = "list";
      render();
    } catch (err) {
      showToast("JSON không hợp lệ: " + err.message, "error");
    }
  });
}

// =========================================================================
// 9. KHỞI TẠO SỰ KIỆN TOÀN CỤC & TỰ ĐỘNG RENDER KATEX KHI TẢI XONG
// =========================================================================
document.querySelectorAll(".nav-btn, .nav-btn-mobile").forEach((btn) => {
  btn.addEventListener("click", () => setActiveTab(btn.dataset.nav));
});

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

document.getElementById("modal-overlay").addEventListener("click", (e) => {
  if (e.target.id === "modal-overlay") closeModal();
});

// Initial render
render();

// Ensure KaTeX renders once deferred scripts finish loading
window.addEventListener("load", () => {
  renderMath(document.getElementById("app-root"));
});
