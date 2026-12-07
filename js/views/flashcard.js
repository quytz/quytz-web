import { i18n } from "../localization/i18n.js";
import { storage } from "../services/storage.js";
import { keyboard } from "../components/keyboard.js";
import { formatMarkdownHTML } from "../components/reading-pane.js";
import { CEFR_LEVELS } from "../models/types.js";
import { renderSF } from "../components/icons.js";

export function renderFlashcardView(project, quiz, cardState) {
  const isLL = (quiz.quizType === "languageLearning" || project.projectType === "languageLearning") && quiz.vocabularies && quiz.vocabularies.length > 0;
  const isCompleted = cardState.isCompleted;

  if (isCompleted) {
    return renderCompletionScreen(project, quiz, cardState, isLL);
  }

  const currentItem = isLL ? cardState.currentVocab : cardState.currentCard;
  const remainingCount = isLL ? (cardState.vocabQueue.length + (cardState.currentVocab ? 1 : 0)) : (cardState.cardQueue.length + (cardState.currentCard ? 1 : 0));
  const isFlipped = cardState.isFlipped;

  return `
    <div class="study-view-shell" id="flashcard-view-shell">
      <!-- Top Header -->
      <div class="study-header">
        <button class="btn btn-ghost" id="btn-quit-flashcard" title="${i18n.t("quitQuiz")}">
          ${renderSF("arrow.left", { size: "16px" })} <span class="btn-text-hide-mobile">${i18n.t("quitQuiz")}</span>
        </button>

        <div class="study-header-center">
          <div class="study-header-title">
            ${escapeHtml(quiz.title)} — <span style="color: var(--ink-purple);">${isLL ? 'Thẻ từ vựng CEFR' : i18n.t("flashcardMode")}</span>
          </div>
          <div class="study-header-counter">
            Vòng ${cardState.studyRound} — Còn lại ${remainingCount} thẻ
          </div>
        </div>

        <div class="study-header-actions">
          ${isLL ? `
            <select class="form-select" id="select-cefr-filter">
              ${Object.values(CEFR_LEVELS).map(lvl => `
                <option value="${lvl.id}" ${cardState.cefrFilter === lvl.id ? 'selected' : ''}>${lvl.badge}</option>
              `).join('')}
            </select>
          ` : ''}

          <button class="btn btn-pill ${cardState.showNavPane ? 'active' : 'btn-secondary'}" id="btn-toggle-nav-pane" title="Danh sách thẻ">
            ${renderSF("list.bullet", { size: "14px" })} <span>Danh sách thẻ</span>
          </button>
        </div>
      </div>

      <!-- Main Flashcard Stage -->
      <div class="study-body-split">
        <div class="flashcard-stage">
          ${currentItem ? `
            <div class="flashcard-3d-box ${isFlipped ? 'flipped' : ''}" id="flashcard-3d-box" role="button" tabindex="0" aria-pressed="${isFlipped ? 'true' : 'false'}" aria-label="${isFlipped ? 'Mặt đáp án, nhấn Space hoặc Enter để lật lại' : 'Mặt câu hỏi, nhấn Space hoặc Enter để lật thẻ'}">
              <!-- FRONT FACE -->
              <div class="flashcard-face face-front">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span class="badge ${isLL ? 'badge-purple' : 'badge-blue'}">
                    ${isLL ? (currentItem.wordType || 'Từ vựng') : i18n.t("questionSide")}
                  </span>
                  ${isLL && currentItem.cefrLevel ? `
                    <span class="badge badge-teal">CEFR ${currentItem.cefrLevel}</span>
                  ` : ''}
                </div>

                ${isLL ? `
                  <div style="margin: auto 0; text-align: center;">
                    <div class="flashcard-vocab-word">${escapeHtml(currentItem.word)}</div>
                    ${currentItem.phonetic ? `<div class="flashcard-vocab-ipa">${escapeHtml(currentItem.phonetic)}</div>` : ''}
                  </div>
                ` : `
                  <div class="flashcard-main-text">
                    ${formatMarkdownHTML(currentItem.text)}
                  </div>
                `}

                <div style="text-align: center; font-size: var(--text-xs); color: var(--text-secondary);">
                  💡 Nhấn phím Cách (Spacebar) hoặc chạm để lật thẻ
                </div>
              </div>

              <!-- BACK FACE -->
              <div class="flashcard-face face-back">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span class="badge badge-green">
                    ${isLL ? 'Nghĩa & ví dụ' : i18n.t("answerSide")}
                  </span>
                  ${isLL && currentItem.cefrLevel ? `
                    <span class="badge badge-teal">CEFR ${currentItem.cefrLevel}</span>
                  ` : ''}
                </div>

                ${isLL ? `
                  <div style="margin: auto 0; text-align: center;">
                    <div class="flashcard-vocab-meaning">${escapeHtml(currentItem.vietnameseMeaning)}</div>
                    ${currentItem.exampleSentence ? `
                      <div class="flashcard-example-sentence">
                        "${formatMarkdownHTML(currentItem.exampleSentence)}"
                      </div>
                    ` : ''}
                  </div>
                ` : `
                  <div style="margin: auto 0; width: 100%;">
                    <div style="font-size: var(--text-sm); font-weight: 800; color: var(--color-emerald-mint); margin-bottom: 8px;">
                      Đáp án đúng: ${currentItem.options[currentItem.correctAnswerIndex]?.label || 'A'}
                    </div>
                    <div class="flashcard-answer-text">
                      ${formatMarkdownHTML(currentItem.options[currentItem.correctAnswerIndex]?.text || '')}
                    </div>
                    ${currentItem.explanation ? `
                      <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border-subtle); line-height: 1.55;">
                        <strong style="color: var(--color-ocean-blue);">Giải thích:</strong>
                        ${formatMarkdownHTML(currentItem.explanation)}
                      </div>
                    ` : ''}
                  </div>
                `}

                <div style="text-align: center; font-size: var(--text-xs); color: var(--text-secondary);">
                  💡 Chọn Đã thuộc (1) hoặc Chưa thuộc (2)
                </div>
              </div>
            </div>

            <!-- Action Buttons Bar -->
            <div class="flashcard-actions-bar">
              <button type="button" class="btn btn-secondary" id="btn-card-prev" ${(isLL ? cardState.vocabHistory.length === 0 : cardState.historyStack.length === 0) ? 'disabled' : ''}>
                ${i18n.t("prevCard")}
              </button>

              <button type="button" class="btn ${isFlipped ? 'btn-primary btn-green' : 'btn-secondary'}" id="btn-card-correct">
                Đã thuộc bài (1)
              </button>

              <button type="button" class="btn ${isFlipped ? 'btn-primary btn-red' : 'btn-secondary'}" id="btn-card-wrong">
                Chưa thuộc (2)
              </button>
            </div>
          ` : ''}
        </div>

        <!-- Right Card Navigator -->
        ${cardState.showNavPane ? `
          <aside class="question-nav-pane">
            <div style="font-size: var(--text-xs); font-weight: 800; color: var(--text-secondary); letter-spacing: 0.05em;">
              ${isLL ? 'Danh sách từ vựng' : 'Danh sách thẻ'}
            </div>
            <div class="nav-grid">
              ${(isLL ? cardState.allVocabs : cardState.allQuestions).map((item, idx) => {
                const isCur = isLL ? cardState.currentVocab?.id === item.id : cardState.currentCard?.id === item.id;
                const isMastered = cardState.masteredIds.has(item.id);
                const isNeedRev = cardState.needReviewIds.has(item.id);

                let navClass = "";
                if (isCur) navClass = "current";
                else if (isMastered) navClass = "answered-correct";
                else if (isNeedRev) navClass = "answered-wrong";

                return `
                  <button class="nav-item-btn ${navClass}" data-card-idx="${idx}">
                    ${idx + 1}
                  </button>
                `;
              }).join('')}
            </div>
          </aside>
        ` : ''}
      </div>

      <!-- Footer Bar -->
      <footer class="study-footer">
        <div class="shortcuts-hint">
          <span>Phím tắt:</span>
          <span class="kbd-tag">Spacebar</span> <span>Lật thẻ</span>
          <span>/</span>
          <span class="kbd-tag">1</span> hoặc <span class="kbd-tag">V</span> <span>Đã thuộc</span>
          <span>/</span>
          <span class="kbd-tag">2</span> hoặc <span class="kbd-tag">X</span> <span>Chưa thuộc</span>
          <span>/</span>
          <span class="kbd-tag">←</span> <span>Thẻ trước</span>
        </div>
      </footer>
    </div>
  `;
}

function renderCompletionScreen(project, quiz, cardState, isLL) {
  const activeItems = isLL ? (cardState.allVocabs || []) : (cardState.allQuestions || []);
  const totalCount = activeItems.length;
  const masteredCount = activeItems.filter(it => cardState.masteredIds.has(it.id)).length;
  const wrongCount = activeItems.filter(it => cardState.needReviewIds.has(it.id)).length;
  const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
  const is100Percent = wrongCount === 0 && masteredCount === totalCount && totalCount > 0;
  const showDetails = !!cardState.showRoundProgress;
  const filter = cardState.roundProgressFilter || "all";

  const filteredItems = activeItems.map((it, idx) => ({ it, idx })).filter(({ it }) => {
    if (filter === "mastered") return cardState.masteredIds.has(it.id);
    if (filter === "review") return cardState.needReviewIds.has(it.id);
    return true;
  });

  return `
    <div class="study-view-shell" id="flashcard-view-shell">
      <div class="study-header">
        <button type="button" class="btn btn-ghost" id="btn-quit-flashcard" title="${i18n.t("quitQuiz")}">
          ${renderSF("arrow.left", { size: "16px" })} <span class="btn-text-hide-mobile">${i18n.t("quitQuiz")}</span>
        </button>

        <div class="study-header-center">
          <div class="study-header-title">
            ${escapeHtml(quiz.title)} — <span style="color: var(--ink-purple);">${isLL ? 'Thẻ từ vựng CEFR' : i18n.t("flashcardMode")}</span>
          </div>
          <div class="study-header-counter">
            Kết thúc Vòng ${cardState.studyRound} — ${masteredCount}/${totalCount} thẻ đã thuộc
          </div>
        </div>

        <div class="study-header-actions">
          <button type="button" class="btn btn-pill ${showDetails ? 'active' : 'btn-secondary'}" id="btn-toggle-round-progress" aria-expanded="${showDetails ? 'true' : 'false'}">
            ${renderSF("list.bullet", { size: "14px" })} <span>Xem tiến độ</span>
          </button>
        </div>
      </div>

      <div style="flex: 1; overflow-y: auto; padding: 24px 16px; display: flex; flex-direction: column; align-items: center;">
        <div class="glass-card has-reg-marks" style="width: 100%; max-width: 620px; text-align: center; padding: 28px 24px;">
          <div class="score-stamp ${is100Percent ? '' : 'is-review'}">
            ${is100Percent ? `HOÀN THÀNH 100%` : `TIẾN ĐỘ ${progressPct}%`}
          </div>

          <div style="font-size: var(--text-xl); font-weight: 800; color: var(--text-primary);">
            ${i18n.t("roundCompleted")} — Vòng ${cardState.studyRound}
          </div>

          <p style="margin: 8px 0 16px; color: var(--text-secondary); font-size: var(--text-sm); line-height: 1.55;">
            ${is100Percent
              ? `Bạn đã ghi nhớ toàn bộ ${totalCount}/${totalCount} thẻ trong bộ đề này.`
              : `Đã thuộc ${masteredCount}/${totalCount} thẻ. Còn lại ${wrongCount} thẻ cần ôn tập ở vòng tiếp theo.`
            }
          </p>

          <!-- Linear Mastery Progress Bar -->
          <div class="progress-bar-container" style="height: 8px; margin-bottom: 16px;" aria-label="Tiến độ ghi nhớ ${progressPct}%">
            <div class="progress-bar-fill" style="width: ${progressPct}%; --progress-color: ${is100Percent ? 'var(--btn-mint-bg)' : 'var(--btn-primary-bg)'};"></div>
          </div>

          <!-- 3-Column Tabular Stats -->
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 18px;">
            <div class="tonal-panel" style="padding: 10px 8px; text-align: center;">
              <div style="font-size: var(--text-xl); font-weight: 800; color: var(--text-primary); font-family: var(--font-family-mono); font-variant-numeric: tabular-nums;">${totalCount}</div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary);">Tổng số thẻ</div>
            </div>
            <div class="tonal-panel" style="padding: 10px 8px; text-align: center;">
              <div style="font-size: var(--text-xl); font-weight: 800; color: var(--ink-mint); font-family: var(--font-family-mono); font-variant-numeric: tabular-nums;">${masteredCount}</div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary);">Đã thuộc</div>
            </div>
            <div class="tonal-panel" style="padding: 10px 8px; text-align: center;">
              <div style="font-size: var(--text-xl); font-weight: 800; color: var(--ink-coral); font-family: var(--font-family-mono); font-variant-numeric: tabular-nums;">${wrongCount}</div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary);">Chưa thuộc</div>
            </div>
          </div>

          <!-- Expandable Card-by-Card Progress Breakdown -->
          ${showDetails ? `
            <div style="text-align: left; border-top: 1px solid var(--border-subtle); padding-top: 16px; margin-bottom: 18px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
                <span style="font-size: var(--text-sm); font-weight: 800; color: var(--text-primary);">Chi tiết tiến độ từng thẻ</span>
                <div class="segmented-control" role="group" aria-label="Lọc danh sách thẻ">
                  <button type="button" class="segment-btn ${filter === 'all' ? 'active' : ''}" data-round-filter="all">Tất cả (${totalCount})</button>
                  <button type="button" class="segment-btn ${filter === 'review' ? 'active' : ''}" data-round-filter="review">Chưa thuộc (${wrongCount})</button>
                  <button type="button" class="segment-btn ${filter === 'mastered' ? 'active' : ''}" data-round-filter="mastered">Đã thuộc (${masteredCount})</button>
                </div>
              </div>

              <div style="max-height: 260px; overflow-y: auto; border: 1px solid var(--border-subtle); background: var(--bg-tonal);">
                ${filteredItems.length === 0 ? `
                  <div style="padding: 16px; text-align: center; font-size: var(--text-xs); color: var(--text-secondary);">
                    Không có thẻ nào trong mục này.
                  </div>
                ` : filteredItems.map(({ it, idx }) => {
                  const isM = cardState.masteredIds.has(it.id);
                  const isR = cardState.needReviewIds.has(it.id);
                  const labelText = isLL ? (it.word || '') : (it.text || '');
                  const cleanPreview = labelText.replace(/[#*`_\n]+/g, ' ').trim();
                  const statusBadge = isM
                    ? `<span class="badge badge-green">✓ Đã thuộc</span>`
                    : (isR ? `<span class="badge badge-red">✕ Chưa thuộc</span>` : `<span class="badge badge-gray">— Chưa học</span>`);
                  return `
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border-bottom: 1px solid var(--border-subtle);">
                      <div style="display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1;">
                        <span style="font-family: var(--font-family-mono); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 700; color: var(--text-muted); flex-shrink: 0;">#${idx + 1}</span>
                        <span style="font-size: var(--text-xs); color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(cleanPreview)}</span>
                      </div>
                      <div style="flex-shrink: 0;">${statusBadge}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div style="display: flex; flex-direction: column; gap: 10px;">
            <button type="button" class="btn btn-secondary" id="btn-toggle-round-progress-inline" style="width: 100%;" aria-expanded="${showDetails ? 'true' : 'false'}">
              ${renderSF("list.bullet", { size: "14px" })} ${showDetails ? 'Ẩn tiến độ chi tiết' : 'Xem tiến độ chi tiết từng thẻ'}
            </button>

            ${wrongCount > 0 ? `
              <button type="button" class="btn btn-primary btn-orange" id="btn-continue-round" style="width: 100%;">
                Tiếp tục học Vòng ${cardState.studyRound + 1} (${wrongCount} thẻ chưa thuộc)
              </button>
            ` : ''}

            <button type="button" class="btn btn-primary" id="btn-study-again" style="width: 100%;">
              ${i18n.t("studyAgain")}
            </button>

            <button type="button" class="btn btn-secondary" id="btn-finish-dashboard" style="width: 100%;">
              ${i18n.t("backToDashboard")}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function bindFlashcardEvents(project, quiz, cardState, handlers) {
  // Quit
  const quitBtn = document.getElementById("btn-quit-flashcard");
  if (quitBtn) quitBtn.onclick = () => handlers.onQuit();

  const finishBtn = document.getElementById("btn-finish-dashboard");
  if (finishBtn) finishBtn.onclick = () => handlers.onQuit();

  // 3D Card Tap & Keyboard Flip
  const cardBox = document.getElementById("flashcard-3d-box");
  if (cardBox) {
    const toggleFlip = () => {
      cardBox.classList.toggle("flipped");
      cardState.isFlipped = cardBox.classList.contains("flipped");
      cardBox.setAttribute("aria-pressed", cardState.isFlipped ? "true" : "false");
      if (handlers.onFlip) handlers.onFlip(cardState.isFlipped);
    };
    cardBox.onclick = toggleFlip;
    cardBox.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    };
  }

  // Prev / Wrong / Correct
  const prevBtn = document.getElementById("btn-card-prev");
  if (prevBtn) prevBtn.onclick = () => handlers.onPrev();

  const wrongBtn = document.getElementById("btn-card-wrong");
  if (wrongBtn) wrongBtn.onclick = () => handlers.onMark(false);

  const correctBtn = document.getElementById("btn-card-correct");
  if (correctBtn) correctBtn.onclick = () => handlers.onMark(true);

  // CEFR Filter
  const cefrSelect = document.getElementById("select-cefr-filter");
  if (cefrSelect) {
    cefrSelect.onchange = (e) => handlers.onChangeCEFR(e.target.value);
  }

  // Toggle Nav
  const navToggle = document.getElementById("btn-toggle-nav-pane");
  if (navToggle) {
    navToggle.onclick = () => {
      cardState.showNavPane = !cardState.showNavPane;
      handlers.onUpdateView();
    };
  }

  // Jump
  document.querySelectorAll(".nav-item-btn").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.cardIdx, 10);
      handlers.onJump(idx);
    };
  });

  // Completion screen buttons
  const continueBtn = document.getElementById("btn-continue-round");
  if (continueBtn) continueBtn.onclick = () => handlers.onContinueNextRound();

  const againBtn = document.getElementById("btn-study-again");
  if (againBtn) againBtn.onclick = () => handlers.onStudyAgain();

  const toggleProgressBtn = document.getElementById("btn-toggle-round-progress");
  if (toggleProgressBtn && handlers.onToggleRoundProgress) {
    toggleProgressBtn.onclick = () => handlers.onToggleRoundProgress();
  }

  const toggleProgressInlineBtn = document.getElementById("btn-toggle-round-progress-inline");
  if (toggleProgressInlineBtn && handlers.onToggleRoundProgress) {
    toggleProgressInlineBtn.onclick = () => handlers.onToggleRoundProgress();
  }

  document.querySelectorAll("[data-round-filter]").forEach(btn => {
    btn.onclick = () => {
      if (handlers.onFilterRoundProgress) {
        handlers.onFilterRoundProgress(btn.dataset.roundFilter);
      }
    };
  });

  // Keyboard shortcuts
  keyboard.setHandler((e) => {
    if (e.key === "Escape") {
      handlers.onQuit();
      return;
    }

    if (e.key === " " || e.code === "Space") {
      e.preventDefault();
      if (cardBox) {
        cardBox.classList.toggle("flipped");
        cardState.isFlipped = cardBox.classList.contains("flipped");
        if (handlers.onFlip) handlers.onFlip(cardState.isFlipped);
      }
      return;
    }

    if (e.key === "ArrowLeft") {
      handlers.onPrev();
      e.preventDefault();
      return;
    }

    const key = e.key.toLowerCase();
    if (key === "1" || key === "v") {
      handlers.onMark(true);
      e.preventDefault();
      return;
    }

    if (key === "2" || key === "x") {
      handlers.onMark(false);
      e.preventDefault();
      return;
    }
  });
}

function escapeHtml(text) {
  if (!text) return "";
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
