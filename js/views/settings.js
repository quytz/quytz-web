/**
 * Quýtz Web - Settings Modal View Component
 */
import { i18n } from "../localization/i18n.js";
import { storage } from "../services/storage.js";
import { geminiService } from "../services/gemini.js";
import { APP_CONFIG } from "../config.js";
import { renderSF } from "../components/icons.js";

export function renderSettingsModal(settingsState) {
  const isTestingKey = settingsState.isTestingKey;
  const keyValidationResult = settingsState.keyValidationResult;
  const modelStatuses = geminiService.getModelStatusList();
  const hasAnyCooldown = modelStatuses.some(m => m.isCoolingDown);
  const autoFallbackEnabled = settingsState.autoModelFallback !== false;

  return `
    <div class="modal-overlay open" id="settings-modal-overlay">
      <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title" style="max-width: min(640px, 94vw); width: 100%; max-height: 90vh; max-height: 90dvh; display: flex; flex-direction: column;">
        <!-- Header -->
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${renderSF("gearshape", { size: "20px" })}
            <h2 id="settings-modal-title" style="font-size: var(--text-lg); font-weight: 800; color: var(--text-primary);">
              ${i18n.t("settingsTitle")}
            </h2>
          </div>

          <button type="button" class="btn btn-ghost btn-icon-only" id="btn-close-settings" aria-label="Đóng cài đặt">
            ${renderSF("xmark", { size: "14px" })}
          </button>
        </div>

        <!-- Body -->
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px; overflow-y: auto; flex: 1;">
          <!-- API Key Section -->
          <div class="modal-section">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 4px;">
              <label for="input-api-key" style="font-size: var(--text-xs); font-weight: 700; color: var(--text-secondary);">
                ${i18n.t("apiKeyLabel")}
              </label>
              <a href="${APP_CONFIG.aiStudioUrl}" target="_blank" rel="noopener noreferrer" style="font-size: var(--text-xs); font-weight: 700; color: var(--ink-citrus); text-decoration: none;">
                ${i18n.t("getApiKeyFromStudio")} ↗
              </a>
            </div>

            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <input type="password" class="form-input" id="input-api-key" placeholder="${i18n.t("apiKeyHint")}" value="${escapeHtml(settingsState.apiKey || '')}" style="flex: 1 1 220px; min-width: 0;">
              <button type="button" class="btn btn-secondary" id="btn-test-api-key" ${isTestingKey ? 'disabled' : ''} style="flex: 0 1 auto; white-space: nowrap;">
                ${isTestingKey ? i18n.t("testingKey") : i18n.t("testApiKey")}
              </button>
            </div>

            ${keyValidationResult !== null ? `
              <div style="margin-top: 8px; font-size: var(--text-xs); font-weight: 700; color: ${keyValidationResult ? 'var(--ink-mint)' : 'var(--ink-coral)'};">
                ${keyValidationResult ? i18n.t("apiKeyValid") : i18n.t("apiKeyInvalid")}
              </div>
            ` : ''}
          </div>

          <!-- AI Model Selection -->
          <div class="modal-section" style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
              <div>
                <label style="font-size: var(--text-xs); font-weight: 700; color: var(--text-secondary); display: block;">
                  ${i18n.t("modelLabel")}
                </label>
                <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px;">
                  Chọn mô hình Google Gemini phục vụ phân tích, quét đề và tạo câu hỏi.
                </div>
              </div>
            </div>

            <div role="radiogroup" aria-label="${i18n.t("modelLabel")}" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; margin-top: 4px;">
              ${modelStatuses.map((m, idx) => {
                const isActive = (settingsState.model || APP_CONFIG.defaultModel) === m.id;
                return `
                  <button type="button" role="radio" aria-checked="${isActive ? 'true' : 'false'}" class="model-option-card ${isActive ? 'active' : ''}" data-setting-model="${m.id}" style="
                    padding: 12px 14px;
                    border-radius: var(--radius-md);
                    border: 1.5px solid ${isActive ? 'var(--ink-purple)' : 'var(--border-subtle)'};
                    background: ${isActive ? 'rgba(var(--color-purple-rgb), 0.08)' : 'var(--bg-tonal)'};
                    cursor: pointer;
                    transition: border-color var(--transition-fast), background-color var(--transition-fast);
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    text-align: left;
                    width: 100%;
                    font-family: inherit;
                  ">
                    <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; gap: 8px; flex-wrap: wrap;">
                      <div style="font-size: var(--text-sm); font-weight: 800; color: ${isActive ? 'var(--ink-purple)' : 'var(--text-primary)'};">
                        ${idx + 1}. ${m.name}
                      </div>
                      <span class="badge ${m.isCoolingDown ? 'badge-red' : (isActive ? 'badge-purple' : 'badge-gray')}" style="font-size: var(--text-xs); font-weight: 700;">
                        ${m.isCoolingDown ? `Tạm nghỉ (${m.remainingSeconds}s)` : m.badge}
                      </span>
                    </div>
                    <div style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.35;">
                      ${m.description}
                    </div>
                  </button>
                `;
              }).join("")}
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-top: 4px; padding: 10px 12px; background: var(--bg-tonal); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <label class="custom-checkbox" style="font-size: var(--text-xs); font-weight: 600; color: var(--text-primary); flex: 1; min-width: 220px;">
                <input type="checkbox" id="chk-auto-model-fallback" ${autoFallbackEnabled ? 'checked' : ''}>
                <span>Tự động hạ cấp mô hình khi hết hạn mức (4 Hydrogen → 3.8 Flash → 3.6 Flash → 3.5 Flash Lite)</span>
              </label>
              ${hasAnyCooldown ? `
                <button type="button" class="btn btn-secondary" id="btn-reset-model-cooldowns" style="font-size: var(--text-xs); min-height: 2rem; padding: 0.3em 0.7em;">
                  Đặt lại trạng thái hạn mức
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Display & Theme Section -->
          <div class="modal-section" style="display: flex; flex-direction: column; gap: 14px;">
            <div style="font-size: var(--text-sm); font-weight: 800; color: var(--text-primary);">
              ${i18n.t("displayAndThemeHeader")}
            </div>

            <!-- Theme Picker -->
            <div>
              <label style="font-size: var(--text-xs); font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 6px;">
                ${i18n.t("themeLabel")}
              </label>
              <div class="segmented-control" style="width: 100%; display: flex; flex-wrap: wrap;">
                <button type="button" class="segment-btn ${settingsState.theme === 'system' ? 'active' : ''}" data-setting-theme="system" style="flex: 1 1 auto; min-width: 90px;">
                  ${i18n.t("themeSystem")}
                </button>
                <button type="button" class="segment-btn ${settingsState.theme === 'light' ? 'active' : ''}" data-setting-theme="light" style="flex: 1 1 auto; min-width: 90px;">
                  ${i18n.t("themeLight")}
                </button>
                <button type="button" class="segment-btn ${settingsState.theme === 'dark' ? 'active' : ''}" data-setting-theme="dark" style="flex: 1 1 auto; min-width: 90px;">
                  ${i18n.t("themeDark")}
                </button>
              </div>
            </div>

            <!-- Dynamic Text & UI Scale -->
            <div>
              <label style="font-size: var(--text-xs); font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 6px;">
                ${i18n.t("windowScalingLabel")}
              </label>
              <div class="segmented-control" style="width: 100%; display: flex; flex-wrap: wrap;">
                <button type="button" class="segment-btn ${settingsState.uiScale === 'compact' ? 'active' : ''}" data-setting-scale="compact" style="flex: 1 1 auto; min-width: 80px;">
                  ${i18n.t("scaleSmaller")}
                </button>
                <button type="button" class="segment-btn ${!settingsState.uiScale || settingsState.uiScale === 'default' ? 'active' : ''}" data-setting-scale="default" style="flex: 1 1 auto; min-width: 80px;">
                  ${i18n.t("scaleDefault")}
                </button>
                <button type="button" class="segment-btn ${settingsState.uiScale === 'large' ? 'active' : ''}" data-setting-scale="large" style="flex: 1 1 auto; min-width: 80px;">
                  ${i18n.t("scaleLarger")}
                </button>
                <button type="button" class="segment-btn ${settingsState.uiScale === 'xlarge' ? 'active' : ''}" data-setting-scale="xlarge" style="flex: 1 1 auto; min-width: 80px;">
                  ${i18n.t("scaleExtraLarge")}
                </button>
              </div>
            </div>
          </div>

          <!-- Backup & Restore Database Section -->
          <div class="modal-section">
            <div style="font-size: var(--text-sm); font-weight: 800; color: var(--text-primary); margin-bottom: 8px;">
              Sao lưu & Khôi phục Dữ liệu
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="btn btn-secondary" id="btn-export-database" style="flex: 1 1 200px; min-width: 0;">
                Tải xuống tệp Sao lưu (JSON)
              </button>
              <input type="file" id="file-import-database" accept=".json" style="display: none;">
              <button type="button" class="btn btn-secondary" id="btn-import-database" style="flex: 1 1 200px; min-width: 0;">
                Khôi phục từ tệp Sao lưu
              </button>
            </div>
          </div>

          <!-- Feedback Section -->
          <div class="modal-section">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="font-size: var(--text-sm); font-weight: 800; color: var(--text-primary);">
                  Phản hồi & Báo lỗi hệ thống
                </div>
                <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px;">
                  Gửi báo cáo sự cố kèm nhật ký hệ thống hoặc đề xuất tính năng mới cho tác giả.
                </div>
              </div>
              <button type="button" class="btn btn-secondary" id="btn-settings-open-feedback" style="display: flex; align-items: center; gap: 6px; white-space: nowrap;">
                ${renderSF("bubble.left.and.bubble.right", { size: "14px" })} Gửi phản hồi
              </button>
            </div>
          </div>

          <!-- Author Info Section -->
          <div class="tonal-panel">
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
              <img src="assets/AppIcon.png" alt="Quýtz" style="width: 44px; height: 44px; border-radius: 8px; border: 1px solid var(--border-subtle); flex-shrink: 0;">
              <div style="flex: 1 1 200px; min-width: 0;">
                <div style="font-size: var(--text-base); font-weight: 800;">
                  Quýtz Web <span class="badge badge-blue">${APP_CONFIG.version}</span>
                </div>
                <div id="author-easter-egg-trigger" style="font-size: var(--text-xs); color: var(--ink-citrus); font-weight: 600; margin-top: 2px; cursor: pointer; user-select: none;" title="Chạm 2 lần để xem lời nhắn từ tác giả">
                  ${i18n.t("authorInfo")}
                </div>
                <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px; line-height: 1.4;">
                  ${i18n.t("appDescInfo")}
                </div>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border-subtle); flex-wrap: wrap; gap: 8px;">
              <button class="btn btn-ghost" id="btn-reopen-wizard" style="font-size: var(--text-xs); color: var(--ink-citrus);">
                ${i18n.t("reopenSetupWizard")}
              </button>

              <a href="${APP_CONFIG.githubRepo}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="font-size: var(--text-xs); text-decoration: none;">
                GitHub Repository ↗
              </a>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="modal-footer">
          <button class="btn btn-primary" id="btn-save-settings">
            ${i18n.t("saveSettings")}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function bindSettingsEvents(settingsState, handlers) {
  const closeBtn = document.getElementById("btn-close-settings");
  if (closeBtn) closeBtn.onclick = () => handlers.onClose();

  const saveBtn = document.getElementById("btn-save-settings");
  if (saveBtn) saveBtn.onclick = () => handlers.onSave();

  // API Key input & test
  const keyInput = document.getElementById("input-api-key");
  if (keyInput) {
    keyInput.oninput = (e) => { settingsState.apiKey = e.target.value; };
  }

  const testBtn = document.getElementById("btn-test-api-key");
  if (testBtn) testBtn.onclick = () => handlers.onTestKey();

  // AI Model selector
  document.querySelectorAll("[data-setting-model]").forEach(btn => {
    btn.onclick = () => {
      settingsState.model = btn.dataset.settingModel;
      handlers.onUpdateView();
    };
  });

  const fallbackChk = document.getElementById("chk-auto-model-fallback");
  if (fallbackChk) {
    fallbackChk.onchange = (e) => {
      settingsState.autoModelFallback = e.target.checked;
    };
  }

  const resetCooldownBtn = document.getElementById("btn-reset-model-cooldowns");
  if (resetCooldownBtn) {
    resetCooldownBtn.onclick = () => {
      geminiService.clearQuotaCooldowns();
      handlers.onUpdateView();
    };
  }

  // Theme chips
  document.querySelectorAll("[data-setting-theme]").forEach(btn => {
    btn.onclick = () => {
      settingsState.theme = btn.dataset.settingTheme;
      handlers.onUpdateView();
    };
  });

  // UI Scale chips
  document.querySelectorAll("[data-setting-scale]").forEach(btn => {
    btn.onclick = () => {
      settingsState.uiScale = btn.dataset.settingScale;
      settingsState.fontSize = btn.dataset.settingScale;
      handlers.onUpdateView();
    };
  });

  // Export / Import Backup
  const exportDbBtn = document.getElementById("btn-export-database");
  if (exportDbBtn) exportDbBtn.onclick = () => handlers.onExportDatabase();

  const importDbBtn = document.getElementById("btn-import-database");
  const fileImportDb = document.getElementById("file-import-database");
  if (importDbBtn && fileImportDb) {
    importDbBtn.onclick = () => fileImportDb.click();
    fileImportDb.onchange = (e) => {
      const file = e.target.files[0];
      if (file) handlers.onImportDatabase(file);
    };
  }

  // Re-open wizard
  const wizardBtn = document.getElementById("btn-reopen-wizard");
  if (wizardBtn) wizardBtn.onclick = () => handlers.onReopenWizard();

  // Open feedback modal
  const feedbackBtn = document.getElementById("btn-settings-open-feedback");
  if (feedbackBtn && handlers.onOpenFeedback) {
    feedbackBtn.onclick = () => handlers.onOpenFeedback();
  }

  // Author double click easter egg
  const authorTrigger = document.getElementById("author-easter-egg-trigger");
  if (authorTrigger && handlers.onOpenAuthorEasterEgg) {
    authorTrigger.ondblclick = () => handlers.onOpenAuthorEasterEgg();

    let lastTap = 0;
    authorTrigger.ontouchend = (e) => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;
      if (tapLength < 450 && tapLength > 0) {
        e.preventDefault();
        handlers.onOpenAuthorEasterEgg();
      }
      lastTap = currentTime;
    };
  }
}

function escapeHtml(text) {
  if (!text) return "";
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
