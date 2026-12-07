/**
 * QuizMaster Web - Configuration & Constants
 */
export const APP_CONFIG = {
  version: "v2.0.2",
  buildNumber: "1-web",
  author: "@tozn607",
  authorName: "Anh Vinh",
  githubRepo: "https://github.com/tozn607/quizmaster",
  aiStudioUrl: "https://aistudio.google.com/api-keys",
  defaultModel: "gemini-4-hydrogen",
  modelFallbackOrder: [
    "gemini-4-hydrogen",
    "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash-lite"
  ],
  availableModels: [
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      badge: "Cao cấp nhất",
      description: "Mô hình thế hệ mới nhất với năng lực suy luận sâu, xử lý đề thi khó và phân tích ngữ cảnh phức tạp."
    },
    {
      id: "gemini-3.8-flash",
      name: "Gemini 3.8 Flash",
      badge: "Nhanh & Thông minh",
      description: "Tốc độ phản hồi nhanh với khả năng phân tích cấu trúc và bóc tách dữ liệu chính xác cao."
    },
    {
      id: "gemini-3.6-flash",
      name: "Gemini 3.6 Flash",
      badge: "Cân bằng & Ổn định",
      description: "Hiệu năng ổn định, cân bằng giữa độ chính xác học thuật và hạn mức sử dụng hàng ngày."
    },
    {
      id: "gemini-3.5-flash-lite",
      name: "Gemini 3.5 Flash Lite",
      badge: "Siêu tốc & Tiết kiệm",
      description: "Tốc độ xử lý siêu nhanh, tối ưu hóa hạn mức miễn phí cho quét đề và tạo câu hỏi trắc nghiệm."
    }
  ],
  geminiBaseUrl: "https://generativelanguage.googleapis.com/v1beta/models",
  telemetryUrl: "https://quizmaster-telemetry.nm5w6rth9d.workers.dev",
  storageKeys: {
    settings: "QuytzAppSettings",
    projects: "QuytzProjects",
    backup: "QuytzProjectsBackup",
    legacySettings: "QuizMasterAppSettings",
    legacyProjects: "QuizMasterProjects",
    legacyBackup: "QuizMasterProjectsBackup"
  }
};
