// =========================================================================
// 4. TIỆN ÍCH CHUNG (KATEX, TOAST, MODAL, COPY, FORMAT TIME, NORMALIZE)
// =========================================================================
function renderMath(container) {
  if (!container) return;
  if (typeof window.renderMathInElement === "function") {
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        macros: {
          "\\le": "\\leqslant",
          "\\ge": "\\geqslant"
        },
        throwOnError: false
      });
    } catch (e) {
      // Graceful fallback if KaTeX encounters malformed expression
    }
  }
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  const colors = {
    info: "bg-slate-900 text-white",
    success: "bg-emerald-600 text-white",
    error: "bg-rose-600 text-white",
    warning: "bg-amber-600 text-white"
  };
  el.className = `${colors[type] || colors.info} px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 pointer-events-auto fade-in`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 250);
  }, 2800);
}

function openModal(html) {
  const overlay = document.getElementById("modal-overlay");
  const box = document.getElementById("modal-box");
  box.innerHTML = html;
  overlay.classList.remove("hidden");
  refreshIcons();
  renderMath(box);
}

function closeModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

function formatTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function normalizeShortAnswer(val) {
  if (val === undefined || val === null) return "";
  const cleaned = String(val).trim().replace(/,/g, ".").replace(/\s+/g, "");
  if (cleaned === "") return "";
  const num = Number(cleaned);
  if (!Number.isNaN(num)) {
    return String(num);
  }
  return cleaned.toLowerCase();
}

function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg, "success");
    }).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg, "success");
  } catch (e) {
    showToast("Không thể sao chép tự động, vui lòng bôi đen và copy thủ công.", "error");
  }
  ta.remove();
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
