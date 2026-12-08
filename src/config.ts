// Нативное приложение Tauri: окно приложения, а не вкладка браузера
export const IS_TAURI = "__TAURI_INTERNALS__" in window;

// Базовый путь приложения: "/" при локальном запуске и в Tauri, "/tire-braking-frontend/" в GitHub Pages
export const BASE_URL = import.meta.env.BASE_URL;
// Демонстрационная версия в GitHub Pages: бэкенда там нет, гость видит mock-услуги
export const IS_PAGES = BASE_URL !== "/";

// IP компьютера в локальной сети (не localhost): на нём запущены сервер Vite с обратным прокси и бэкенд.
// Узнать: ipconfig getifaddr en0
export const BACKEND_IP = "172.16.237.253";

// Адрес обратного прокси Vite (vite.config.ts): /api и /static -> веб-сервис :8080, /brakes -> S3 (Minio) :9000.
// В браузере пусто: запросы идут на тот адрес, с которого открыт фронтенд (localhost или IP компьютера с телефона).
// У собранного приложения Tauri своего сервера нет, поэтому оно обращается к прокси по IP локальной сети
export const PROXY_URL = IS_TAURI ? `http://${BACKEND_IP}:3000` : "";
export const API_BASE_URL = PROXY_URL;
export const S3_BASE_URL = PROXY_URL;

// сколько карточек на одной странице плитки
export const PAGE_LIMIT = 10;

// как часто лента переспрашивает услугу у бэкенда (Short Polling), мс
export const POLL_INTERVAL = 2000;

// Поиск похожих карточек по изображению (среди карточек текущей страницы):
// порог относительной близости (0–1) и максимальное количество результатов
export const SEARCH_THRESHOLD = 0.6;
export const SEARCH_TOP_K = 3;

export const DEFAULT_IMAGE = BASE_URL + "DefaultImage.jpg";
export const DEFAULT_MODEL = BASE_URL + "DefaultModel.glb";

const S3_ORIGIN = "http://localhost:9000";

// Ссылка на файл услуги: пустая — файл по умолчанию из проекта;
// ссылка на Minio (http://localhost:9000/brakes/...) — /brakes/... через прокси (в Tauri — прокси по IP);
// файл с веб-сервиса (/static/...) — тоже через прокси
export const mediaUrl = (url: string | undefined, fallback: string): string => {
  if (!url) return fallback;
  // изображения mock-услуг лежат в проекте (public/mock), а не на веб-сервисе
  if (url.startsWith("/mock/")) return BASE_URL + url.slice(1);
  if (url.startsWith(S3_ORIGIN)) return S3_BASE_URL + url.slice(S3_ORIGIN.length);
  if (url.startsWith("/")) return API_BASE_URL + url;
  return url;
};
