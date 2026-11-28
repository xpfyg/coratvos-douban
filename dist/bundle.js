const St = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: It,
  FocusGroup: Z,
  FocusScope: kt,
  useFocusable: Mi,
  useIsFocused: _i,
  useSystem: st,
  useIsAppActive: ji,
  useParallax: xi,
  useDesignUnit: Li,
  spring: $i,
  ease: Ce,
  duration: Ui,
  fade: Ei,
  stagger: Di,
  NativeBridge: Be,
  isNativeHost: zi,
  CoraSpeech: Ri,
  useSystemPrefs: Nt,
  updateSystemPrefs: Pi,
  triggerScreensaverNow: Bi,
  getActiveProfile: ye,
  getSystemPrefs: Te,
  useI18n: Oi,
  t: Fi,
  translate: Hi,
  getActiveLocale: Gi,
  resolveSystemLocale: Zi,
  localizeAppManifest: Wi,
  localizeProfileName: qi,
  registerAppI18n: Yi,
  useAppI18n: Vi,
  LOCALE_DESCRIPTORS: Ki,
  LANGUAGE_CYCLE_ORDER: Ji,
  useCommercialEntitlement: Qi,
  getEntitlementSnapshot: Xi,
  validateProLicenseKey: er,
  generateProLicenseKey: tr,
  hasProFeature: ir,
  TRIAL_DAYS: rr,
  PinPadSheet: sr,
  useBack: at,
  useRemoteCommand: ar,
  useRemoteProfile: wt,
  useInputPassthrough: nr,
  useRawKey: or,
  useAIContext: At,
  useAIAction: se,
  TVScrollView: me,
  TVButton: U,
  TVTabs: de,
  Poster: Oe,
  Shelf: nt,
  PosterGrid: ve,
  TVCard: be,
  TVTextField: Tt,
  TVSection: lr,
  TVListRow: cr,
  TVToggleRow: dr,
  TVCycleRow: ur,
  Sheet: Me,
  ProgressBar: mr,
  TVNavigationStack: Ct,
  useNavigationStack: Mt,
  createAppStore: _t,
  useAppStore: jt,
  shallowEqual: pr,
  TVVideoPlayer: xt,
  usePlaybackProgress: hr,
  createProgressTracker: gr,
  useDrmAuth: fr,
  acquireUnderlaySurface: br,
  releaseUnderlaySurface: yr,
  resolveCachedImageUrl: Lt,
  resolveProxiedMediaUrl: $t,
  QRCodeSVG: vr,
  encodeQRMatrix: Sr,
  AudioSession: Ir,
  useAudioSession: kr,
  useAudioTime: Nr,
  AppAIRegistry: wr
} = St, Ut = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='db-bg-grad'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0%25'%20stop-color='%2322863A'/%3e%3cstop%20offset='52%25'%20stop-color='%23145826'/%3e%3cstop%20offset='100%25'%20stop-color='%23092912'/%3e%3c/linearGradient%3e%3cradialGradient%20id='db-bg-glow'%20cx='0.24'%20cy='0.12'%20r='0.82'%3e%3cstop%20offset='0%25'%20stop-color='%236EE787'%20stop-opacity='0.34'/%3e%3cstop%20offset='55%25'%20stop-color='%232E963D'%20stop-opacity='0.12'/%3e%3cstop%20offset='100%25'%20stop-color='%23092912'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23db-bg-grad)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23db-bg-glow)'/%3e%3c/svg%3e", Et = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3ccircle%20cx='400'%20cy='240'%20r='188'%20fill='none'%20stroke='%23FFFFFF'%20stroke-opacity='0.12'%20stroke-width='2.5'/%3e%3ccircle%20cx='400'%20cy='240'%20r='256'%20fill='none'%20stroke='%23FFFFFF'%20stroke-opacity='0.06'%20stroke-width='2'/%3e%3cpath%20d='M150%20340%20Q260%20285%20375%20335%20T650%20305'%20fill='none'%20stroke='%2386EFAC'%20stroke-opacity='0.2'%20stroke-width='4'%20stroke-linecap='round'/%3e%3ccircle%20cx='622'%20cy='142'%20r='22'%20fill='%23FFD60A'%20fill-opacity='0.22'/%3e%3ccircle%20cx='178'%20cy='158'%20r='14'%20fill='%23FFFFFF'%20fill-opacity='0.14'/%3e%3c/svg%3e", Dt = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgNDgwIj4KICA8ZGVmcz4KICAgIDxmaWx0ZXIgaWQ9ImRiLXNoYWRvdyIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+CiAgICAgIDxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxMCIgc3RkRGV2aWF0aW9uPSIxNCIgZmxvb2QtY29sb3I9IiMwNDE4MEEiIGZsb29kLW9wYWNpdHk9IjAuNDgiLz4KICAgIDwvZmlsdGVyPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJkYi1zdGFyLWdyYWQiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0ZGRTY2RCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGRkI4MDAiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxnIGZpbHRlcj0idXJsKCNkYi1zaGFkb3cpIj4KICAgIDx0ZXh0IHg9IjQwMCIgeT0iMjc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iUGluZ0ZhbmcgU0MsIEhpcmFnaW5vIFNhbnMgR0IsIC1hcHBsZS1zeXN0ZW0sIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI4MDAiIGZvbnQtc2l6ZT0iMTY4IiBsZXR0ZXItc3BhY2luZz0iMTAiIGZpbGw9IiNGRkZGRkYiPuixhueTozwvdGV4dD4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMwMiwgMzE0KSIgZmlsbD0idXJsKCNkYi1zdGFyLWdyYWQpIj4KICAgICAgPHBhdGggZD0iTTE4IDAgTDIyLjYgMTEuNCBMMzUgMTIuMiBMMjUuNCAyMC4xIEwyOC40IDMyLjIgTDE4IDI1LjUgTDcuNiAzMi4yIEwxMC42IDIwLjEgTDEgMTIuMiBMMTMuNCAxMS40IFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDAsMCkiIGQ9Ik0xOCAwIEwyMi42IDExLjQgTDM1IDEyLjIgTDI1LjQgMjAuMSBMMjguNCAzMi4yIEwxOCAyNS41IEw3LjYgMzIuMiBMMTAuNiAyMC4xIEwxIDEyLjIgTDEzLjQgMTEuNCBaIi8+CiAgICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgwLDApIiBkPSJNMTggMCBMMjIuNiAxMS40IEwzNSAxMi4yIEwyNS40IDIwLjEgTDI4LjQgMzIuMiBMMTggMjUuNSBMNy42IDMyLjIgTDEwLjYgMjAuMSBMMSAxMi4yIEwxMy40IDExLjQgWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjAsMCkiIGQ9Ik0xOCAwIEwyMi42IDExLjQgTDM1IDEyLjIgTDI1LjQgMjAuMSBMMjguNCAzMi4yIEwxOCAyNS41IEw3LjYgMzIuMiBMMTAuNiAyMC4xIEwxIDEyLjIgTDEzLjQgMTEuNCBaIi8+CiAgICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MCwwKSIgZD0iTTE4IDAgTDIyLjYgMTEuNCBMMzUgMTIuMiBMMjUuNCAyMC4xIEwyOC40IDMyLjIgTDE4IDI1LjUgTDcuNiAzMi4yIEwxMC42IDIwLjEgTDEgMTIuMiBMMTMuNCAxMS40IFoiLz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=", zt = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  Referer: "https://m.douban.com/movie/"
}, Rt = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  Referer: "https://movie.douban.com/"
}, _e = "coraos.douban.api.v1", ot = "coraos.douban.topshelf.v1", Ke = 1200 * 1e3, Pt = 1800 * 1e3, Bt = 60, lt = [
  "热门",
  "豆瓣高分",
  "最新",
  "冷门佳片",
  "华语",
  "欧美",
  "韩国",
  "日本",
  "科幻",
  "悬疑",
  "喜剧",
  "动画"
], ct = [
  "热门",
  "国产剧",
  "美剧",
  "英剧",
  "韩剧",
  "日剧",
  "日本动画",
  "纪录片",
  "综艺"
], Ot = [
  { id: "movie_weekly_best", title: "一周口碑电影榜", kind: "movie" },
  { id: "movie_showing", title: "影院热映", kind: "movie" },
  { id: "tv_hot", title: "近期热门剧集", kind: "tv" },
  { id: "tv_chinese_best_weekly", title: "华语口碑剧集榜", kind: "tv" },
  { id: "movie_top250", title: "豆瓣电影 Top 250", kind: "movie" }
], je = /* @__PURE__ */ new Map();
function Ft(e, t = "poster") {
  if (!e) return "";
  let s = e.trim();
  if (s.startsWith("//") && (s = `https:${s}`), s.startsWith("http://") && (s = s.replace(/^http:\/\//, "https://")), t === "avatar")
    return s;
  const n = s.match(/\/view\/photo\/[^/]+\/public\/(p\d+)\.(jpg|jpeg|png|webp)/i);
  if (n) {
    const a = n[1];
    return t === "still" ? `https://img3.doubanio.com/view/photo/l/public/${a}.jpg` : `https://img3.doubanio.com/view/photo/l_ratio_poster/public/${a}.jpg`;
  }
  return s.split("?")[0];
}
function W(e, t = "poster") {
  const s = Ft(e, t);
  return Lt(s);
}
function Ht(e) {
  return $t(e);
}
function Gt(e) {
  const t = je.get(e);
  if (t && Date.now() - t.ts < Ke)
    return t.data;
  try {
    const s = localStorage.getItem(_e);
    if (!s) return null;
    const a = JSON.parse(s)[e];
    if (a && Date.now() - a.ts < Ke)
      return je.set(e, a), a.data;
  } catch {
  }
  return null;
}
function Zt(e, t) {
  const s = { ts: Date.now(), data: t };
  je.set(e, s);
  try {
    const n = localStorage.getItem(_e), a = n ? JSON.parse(n) : {};
    a[e] = s;
    const i = Object.entries(a).sort((o, c) => c[1].ts - o[1].ts).slice(0, Bt);
    localStorage.setItem(_e, JSON.stringify(Object.fromEntries(i)));
  } catch {
  }
}
async function Y(e, t = {}) {
  const s = t.cacheKey || e;
  if (!t.skipCache) {
    const a = Gt(s);
    if (a !== null) return a;
  }
  const n = t.referer === "web" ? Rt : zt;
  try {
    const a = await Be.proxyFetch({ url: e, method: "GET", headers: n });
    if (a.ok && a.body) {
      const i = JSON.parse(a.body);
      return Zt(s, i), i;
    }
  } catch {
  }
  return null;
}
function G(e, t = 0) {
  const s = Number(e);
  return Number.isFinite(s) ? s : t;
}
function Wt(e) {
  const t = e.split("/").map((i) => i.trim()).filter(Boolean);
  let s = "", n = [], a = [];
  return t.length > 0 && /^\d{4}$/.test(t[0]) ? (s = t[0], t[1] && (n = t[1].split(/\s+/).filter(Boolean)), t[2] && (a = t[2].split(/\s+/).filter(Boolean))) : t.length >= 2 && (n = t[0].split(/\s+/).filter(Boolean), a = t[1].split(/\s+/).filter(Boolean)), { year: s, countries: n, genres: a };
}
function Fe(e, t = "movie") {
  var O;
  const s = String(e.id || "").trim(), n = String(e.title || "").trim();
  if (!s || !n) return null;
  const a = e.rating && typeof e.rating == "object" ? e.rating : {}, i = G(a.value ?? e.rate, 0), o = G(a.count, 0) || void 0, c = e.pic && typeof e.pic == "object" ? e.pic : {}, h = e.cover && typeof e.cover == "object" ? e.cover : {}, k = String(c.large || c.normal || e.cover_url || h.url || ""), T = (Array.isArray(e.photos) ? e.photos : [])[0] || "", b = String(e.card_subtitle || e.info || "").trim(), C = Wt(b), R = String(e.year || "").match(/\d{4}/), x = R ? R[0] : C.year, $ = String(e.type || e.subtype || "").toLowerCase() === "tv" || e.is_tv === !0 ? "tv" : t, P = Array.isArray(e.honor_infos) ? e.honor_infos : [], B = typeof e.rank == "number" ? e.rank : typeof e.rank_value == "number" ? e.rank_value : void 0;
  return {
    id: s,
    title: n,
    year: x,
    rating: i,
    ratingCount: o,
    kind: $,
    posterUrl: W(k, "poster"),
    backdropUrl: T ? W(T, "still") : void 0,
    subtitle: b,
    genres: C.genres,
    countries: C.countries,
    overview: typeof e.description == "string" && e.description ? e.description : typeof e.comment == "string" ? e.comment : void 0,
    rank: B,
    honorTitle: (O = P[0]) == null ? void 0 : O.title,
    episodesInfo: typeof e.episodes_info == "string" ? e.episodes_info : void 0,
    isPlayable: !!e.has_linewatch
  };
}
function qt(e, t) {
  const s = String(e.id || "").trim(), n = String(e.title || "").trim();
  if (!s || !n) return null;
  const a = G(e.rate, 0), i = typeof e.episodes_info == "string" ? e.episodes_info : "", o = W(String(e.cover || ""), "poster");
  return {
    id: s,
    title: n,
    year: "",
    rating: a,
    kind: t,
    posterUrl: o,
    subtitle: [i, a > 0 ? `豆瓣 ${a.toFixed(1)}` : ""].filter(Boolean).join(" · "),
    genres: [],
    countries: [],
    episodesInfo: i,
    isPlayable: !!e.playable
  };
}
const xe = [
  {
    id: "1292052",
    title: "肖申克的救赎",
    originalTitle: "The Shawshank Redemption",
    year: "1994",
    rating: 9.7,
    ratingCount: 3368558,
    kind: "movie",
    posterUrl: W("https://img3.doubanio.com/view/photo/l_ratio_poster/public/p2936346968.jpg", "poster"),
    subtitle: "1994 / 美国 / 剧情 犯罪 / 弗兰克·德拉邦特",
    genres: ["剧情", "犯罪"],
    countries: ["美国"],
    overview: "希望让人自由。",
    rank: 1,
    honorTitle: "豆瓣电影Top250"
  },
  {
    id: "1291546",
    title: "霸王别姬",
    year: "1993",
    rating: 9.6,
    kind: "movie",
    posterUrl: W("https://img3.doubanio.com/view/photo/l_ratio_poster/public/p2561716440.jpg", "poster"),
    subtitle: "1993 / 中国大陆 中国香港 / 剧情 爱情 同性 / 陈凯歌",
    genres: ["剧情", "爱情"],
    countries: ["中国大陆"],
    overview: "风华绝代。",
    rank: 2,
    honorTitle: "豆瓣电影Top250"
  },
  {
    id: "1889243",
    title: "星际穿越",
    originalTitle: "Interstellar",
    year: "2014",
    rating: 9.4,
    kind: "movie",
    posterUrl: W("https://img3.doubanio.com/view/photo/l_ratio_poster/public/p2614988097.jpg", "poster"),
    subtitle: "2014 / 美国 英国 / 剧情 科幻 冒险 / 克里斯托弗·诺兰",
    genres: ["科幻", "冒险"],
    countries: ["美国"],
    overview: "爱是一种力量，让我们超越时空维度感知它的存在。",
    rank: 8,
    honorTitle: "豆瓣电影Top250"
  },
  {
    id: "26266893",
    title: "流浪地球",
    year: "2019",
    rating: 7.9,
    kind: "movie",
    posterUrl: W("https://img3.doubanio.com/view/photo/l_ratio_poster/public/p2545472803.jpg", "poster"),
    subtitle: "2019 / 中国大陆 / 科幻 冒险 灾难 / 郭帆",
    genres: ["科幻", "冒险"],
    countries: ["中国大陆"],
    overview: "太阳即将毁灭，人类开启“流浪地球”计划。"
  }
];
async function ke(e, t = 0, s = 20, n = "movie", a = !1) {
  const i = `https://m.douban.com/rexxar/api/v2/subject_collection/${encodeURIComponent(e)}/items?start=${t}&count=${s}`, o = await Y(i, {
    referer: "mobile",
    skipCache: a
  });
  if (!o || !Array.isArray(o.subject_collection_items))
    return e === "movie_top250" || e === "movie_weekly_best" ? { items: xe, total: xe.length } : { items: [], total: 0 };
  const c = o.subject_collection_items.map((h) => Fe(h, n)).filter((h) => h !== null);
  return {
    items: c,
    total: G(o.total, c.length)
  };
}
function Le() {
  try {
    const e = localStorage.getItem(ot);
    if (!e) return null;
    const t = JSON.parse(e);
    if (Array.isArray(t.items) && t.items.length > 0)
      return t;
  } catch {
  }
  return null;
}
function Yt(e) {
  return e ? Date.now() - e.ts < Pt : !1;
}
function dt(e) {
  if (e.length !== 0)
    try {
      const t = { ts: Date.now(), items: e.slice(0, 6) };
      localStorage.setItem(ot, JSON.stringify(t));
    } catch {
    }
}
async function Vt(e = !1) {
  var a;
  const s = (await Promise.all(
    Ot.map(async (i) => {
      const o = await ke(i.id, 0, 18, i.kind, e);
      return { id: i.id, title: i.title, items: o.items };
    })
  )).filter((i) => i.items.length > 0), n = ((a = s[0]) == null ? void 0 : a.items.filter((i) => i.backdropUrl || i.posterUrl)) || [];
  return n.length > 0 && dt(n.slice(0, 5)), s.length > 0 ? s : [{ id: "fallback", title: "豆瓣高分经典", items: xe }];
}
async function Kt(e, t, s = "recommend", n = 0, a = 24) {
  const i = `https://movie.douban.com/j/search_subjects?type=${e}&tag=${encodeURIComponent(t)}&sort=${s}&page_limit=${a}&page_start=${n}`, o = await Y(i, { referer: "web" });
  return !o || !Array.isArray(o.subjects) ? [] : o.subjects.map((c) => qt(c, e)).filter((c) => c !== null);
}
async function J(e) {
  var c;
  const t = e.trim();
  if (!t) return [];
  const s = `https://m.douban.com/rexxar/api/v2/search/subjects?type=movie&q=${encodeURIComponent(t)}&count=20`, n = await Y(s, { referer: "mobile" }), a = (((c = n == null ? void 0 : n.subjects) == null ? void 0 : c.items) || []).map((h) => {
    if (!(h != null && h.target)) return null;
    const k = h.target_type === "tv" ? "tv" : "movie";
    return Fe(h.target, k);
  }).filter((h) => h !== null);
  if (a.length > 0) return a;
  const i = `https://movie.douban.com/j/subject_suggest?q=${encodeURIComponent(t)}`, o = await Y(i, { referer: "web" });
  return Array.isArray(o) ? o.map((h) => {
    const k = String(h.id || "").trim(), M = String(h.title || "").trim();
    if (!k || !M) return null;
    const T = h.type === "tv" ? "tv" : "movie";
    return {
      id: k,
      title: M,
      originalTitle: typeof h.sub_title == "string" ? h.sub_title : void 0,
      year: String(h.year || ""),
      rating: 0,
      kind: T,
      posterUrl: W(String(h.img || ""), "poster"),
      subtitle: [h.year, h.sub_title].filter(Boolean).map(String).join(" · "),
      genres: [],
      countries: []
    };
  }).filter((h) => h !== null) : [];
}
async function Se(e, t = "movie") {
  var ae, q, u, D, K;
  const s = e.trim();
  if (!s) return null;
  const n = t === "movie" ? "tv" : "movie";
  let a = t, i = await Y(
    `https://m.douban.com/rexxar/api/v2/${t}/${encodeURIComponent(s)}`,
    { referer: "mobile" }
  );
  if (!i || !i.id) {
    const l = await Y(
      `https://m.douban.com/rexxar/api/v2/${n}/${encodeURIComponent(s)}`,
      { referer: "mobile" }
    );
    l && l.id && (i = l, a = n);
  }
  if (!i || !i.id) {
    const l = await Y(
      `https://movie.douban.com/j/subject_abstract?subject_id=${encodeURIComponent(s)}`,
      { referer: "web" }
    );
    if (l != null && l.subject) {
      const w = l.subject, j = w.short_comment && typeof w.short_comment == "object" ? w.short_comment : {};
      return {
        id: s,
        title: String(w.title || s),
        originalTitle: "",
        year: String(w.release_year || ""),
        kind: w.is_tv ? "tv" : a,
        rating: G(w.rate, 0),
        ratingCount: 0,
        starCount: G(w.star, 0),
        posterUrl: "",
        backdropUrl: "",
        genres: Array.isArray(w.types) ? w.types.map(String) : [],
        countries: w.region ? [String(w.region)] : [],
        durations: w.duration ? [String(w.duration)] : [],
        episodesCount: G(w.episodes_count, 0),
        pubdates: [],
        aka: [],
        intro: "",
        honorTitles: [],
        directors: Array.isArray(w.directors) ? w.directors.map(String) : [],
        actors: Array.isArray(w.actors) ? w.actors.map(String) : [],
        cast: [],
        stills: [],
        trailers: [],
        comments: j.content ? [
          {
            id: "abstract-cmt",
            author: String(j.author || "豆瓣影迷"),
            avatarUrl: "",
            rating: 5,
            content: String(j.content),
            voteCount: 0,
            createTime: ""
          }
        ] : [],
        recommendations: [],
        vendors: []
      };
    }
    return null;
  }
  const o = `https://m.douban.com/rexxar/api/v2/${a}/${encodeURIComponent(s)}`, [c, h, k, M] = await Promise.all([
    Y(`${o}/credits`, { referer: "mobile" }),
    Y(
      `${o}/photos?type=S&count=8`,
      { referer: "mobile" }
    ),
    Y(`${o}/interests?count=8&order_by=hot`, {
      referer: "mobile"
    }),
    Y(`${o}/recommendations?count=10`, { referer: "mobile" })
  ]), T = i.rating && typeof i.rating == "object" ? i.rating : {}, b = i.pic && typeof i.pic == "object" ? i.pic : {}, C = i.cover && typeof i.cover == "object" ? i.cover : {}, R = C.image && typeof C.image == "object" ? C.image : {}, x = R.large && typeof R.large == "object" ? R.large : {}, L = String(x.url || b.large || b.normal || i.cover_url || ""), $ = W(L, "poster"), P = [];
  for (const l of (h == null ? void 0 : h.photos) || []) {
    const w = ((q = (ae = l == null ? void 0 : l.image) == null ? void 0 : ae.large) == null ? void 0 : q.url) || ((D = (u = l == null ? void 0 : l.image) == null ? void 0 : u.normal) == null ? void 0 : D.url) || "";
    if (!w) continue;
    const j = W(w, "still");
    j && !P.includes(j) && P.push(j);
  }
  const O = (Array.isArray(i.trailers) ? i.trailers : []).filter((l) => typeof l.video_url == "string" && l.video_url).map((l, w) => ({
    id: String(l.id || w),
    title: String(l.title || "官方预告片"),
    runtime: String(l.runtime || ""),
    coverUrl: W(String(l.cover_url || ""), "still"),
    videoUrl: Ht(String(l.video_url)),
    rawVideoUrl: String(l.video_url)
  })), V = P[0] || ((K = O[0]) == null ? void 0 : K.coverUrl) || $, X = ((c == null ? void 0 : c.items) || []).slice(0, 16).map((l, w) => {
    const j = l.avatar && typeof l.avatar == "object" ? l.avatar : {}, te = Array.isArray(l.roles) ? l.roles.map(String) : [];
    return {
      id: String(l.id || w),
      name: String(l.name || ""),
      latinName: typeof l.latin_name == "string" ? l.latin_name : void 0,
      role: String(l.character || te.join(" / ") || ""),
      avatarUrl: W(String(j.large || j.normal || ""), "avatar")
    };
  }).filter((l) => l.name), E = ((k == null ? void 0 : k.interests) || []).map((l, w) => {
    const j = l.user && typeof l.user == "object" ? l.user : {}, te = l.rating && typeof l.rating == "object" ? l.rating : {}, he = j.loc && typeof j.loc == "object" ? j.loc : {};
    return {
      id: String(l.id || w),
      author: String(j.name || "豆瓣网友"),
      avatarUrl: W(String(j.avatar || ""), "avatar"),
      rating: G(te.value ?? te.star_count, 0),
      content: String(l.comment || "").trim(),
      voteCount: G(l.vote_count, 0),
      createTime: String(l.create_time || "").slice(0, 10),
      location: typeof l.ip_location == "string" && l.ip_location ? l.ip_location : typeof he.name == "string" ? he.name : void 0
    };
  }).filter((l) => l.content), I = Array.isArray(M) ? M.map((l) => Fe(l, a)).filter((l) => l !== null) : [], d = (Array.isArray(i.vendors) ? i.vendors : []).map((l) => ({
    id: String(l.id || ""),
    title: String(l.title || ""),
    paymentDesc: String(l.payment_desc || ""),
    isPaid: !!l.is_paid
  })).filter((l) => l.id && l.title), H = Array.isArray(i.directors) ? i.directors.map((l) => String(l.name || "")).filter(Boolean) : [], ee = Array.isArray(i.actors) ? i.actors.map((l) => String(l.name || "")).filter(Boolean) : [], ce = Array.isArray(i.honor_infos) ? i.honor_infos.map((l) => l.rank ? `${l.title} · 第 ${l.rank} 名` : String(l.title || "")).filter(Boolean) : [];
  return {
    id: String(i.id || s),
    title: String(i.title || s),
    originalTitle: String(i.original_title || ""),
    year: String(i.year || ""),
    kind: i.is_tv === !0 || a === "tv" ? "tv" : "movie",
    rating: G(T.value, 0),
    ratingCount: G(T.count, 0),
    starCount: G(T.star_count, 0),
    posterUrl: $,
    backdropUrl: V,
    genres: Array.isArray(i.genres) ? i.genres.map(String) : [],
    countries: Array.isArray(i.countries) ? i.countries.map(String) : [],
    durations: Array.isArray(i.durations) ? i.durations.map(String) : [],
    episodesCount: G(i.episodes_count, 0),
    pubdates: Array.isArray(i.pubdate) ? i.pubdate.map(String) : [],
    aka: Array.isArray(i.aka) ? i.aka.map(String) : [],
    intro: String(i.intro || "").trim(),
    honorTitles: ce,
    directors: H,
    actors: ee,
    cast: X,
    stills: P,
    trailers: O,
    comments: E,
    recommendations: I,
    vendors: d
  };
}
const Jt = "coraos.douban.watchlist.v1", Qt = "coraos.douban.searches.v1", Xt = [
  "肖申克的救赎",
  "星际穿越",
  "流浪地球",
  "千与千寻",
  "漫长的季节",
  "繁花",
  "奥本海默",
  "周处除三害"
];
function ei() {
  let e = {}, t = [];
  try {
    const s = localStorage.getItem(Jt);
    if (s) {
      const a = JSON.parse(s);
      a && typeof a == "object" && !Array.isArray(a) && (e = a);
    }
    const n = localStorage.getItem(Qt);
    if (n) {
      const a = JSON.parse(n);
      Array.isArray(a) && (t = a.map(String).filter(Boolean).slice(0, 8));
    }
  } catch {
  }
  return { watchlists: e, searchHistory: t };
}
const pe = _t("douban", ei());
function Je(e = "default") {
  const s = pe.get().watchlists[e];
  return Array.isArray(s) ? s : [];
}
function $e(e, t, s) {
  let n = [];
  return pe.set((a) => {
    const o = (Array.isArray(a.watchlists[e]) ? a.watchlists[e] : []).filter((c) => c.id !== t.id);
    return s === null ? n = o : n = [{
      id: t.id,
      title: t.title,
      year: t.year,
      rating: t.rating,
      kind: t.kind,
      posterUrl: t.posterUrl,
      backdropUrl: t.backdropUrl,
      subtitle: t.subtitle || [t.year, t.genres.slice(0, 2).join(" / ")].filter(Boolean).join(" · "),
      genres: t.genres || [],
      status: s,
      updatedAt: Date.now()
    }, ...o], {
      ...a,
      watchlists: {
        ...a.watchlists,
        [e]: n
      }
    };
  }), n;
}
function Ue() {
  const e = pe.get().searchHistory;
  return Array.isArray(e) ? e.slice(0, 8) : [];
}
function ti(e) {
  const t = e.trim();
  if (!t) return Ue();
  let s = [];
  return pe.set((n) => {
    const a = Array.isArray(n.searchHistory) ? n.searchHistory : [];
    return s = [t, ...a.filter((i) => i !== t)].slice(0, 8), { ...n, searchHistory: s };
  }), s;
}
function le(e) {
  return e.toLowerCase().replace(/[\s·•:：\-—_.,，。!?！？'"“”‘’()（）\[\]【】]/g, "");
}
function Qe(e, t, s, n) {
  const a = le(t), i = s ? le(s) : "";
  if (!a && !i) return null;
  for (const o of e) {
    const c = le(o.title || ""), h = o.originalTitle ? le(o.originalTitle) : "";
    if ((a && (c === a || h === a) || i && (c === i || h === i)) && (!n || !o.year || o.year === n))
      return {
        id: o.id,
        title: o.title,
        year: o.year || "",
        kind: o.kind === "tvSeries" ? "tvSeries" : "movie",
        resolutionBadge: o.resolutionBadge,
        rating: o.rating
      };
  }
  for (const o of e) {
    const c = le(o.title || ""), h = o.originalTitle ? le(o.originalTitle) : "";
    if (a.length >= 2 && (c && (c.includes(a) || a.includes(c)) || h && (h.includes(a) || a.includes(h))) || i.length >= 3 && (c && c.includes(i) || h && h.includes(i)))
      return {
        id: o.id,
        title: o.title,
        year: o.year || "",
        kind: o.kind === "tvSeries" ? "tvSeries" : "movie",
        resolutionBadge: o.resolutionBadge,
        rating: o.rating
      };
  }
  return null;
}
async function He(e, t, s) {
  try {
    const n = await Be.loadPersistentStore();
    if (Array.isArray(n == null ? void 0 : n.items) && n.items.length > 0)
      return Qe(
        n.items,
        e,
        t,
        s
      );
  } catch {
  }
  for (const n of ["coraos_react_nas_store_v1", "mactv_react_nas_store_v1", "mactv.nas.store.v3"])
    try {
      const a = localStorage.getItem(n);
      if (!a) continue;
      const i = JSON.parse(a);
      if (Array.isArray(i.items) && i.items.length > 0) {
        const o = Qe(
          i.items,
          e,
          t,
          s
        );
        if (o) return o;
      }
    } catch {
    }
  return null;
}
function Ge(e, t = []) {
  const s = e.trim(), n = encodeURIComponent(s), a = (k) => t.find((M) => k.some((T) => M.id.toLowerCase().includes(T) || M.title.toLowerCase().includes(T))), i = a(["iqiyi", "爱奇艺"]), o = a(["qq", "tencent", "腾讯"]), c = a(["bili", "哔哩"]);
  return [
    {
      appId: "iqiyi",
      label: "爱奇艺搜索",
      searchUrl: `https://www.iqiyi.com/search/${n}.html`,
      hasOfficialVendor: !!i,
      vendorHint: (i == null ? void 0 : i.paymentDesc) || (i ? "正版片源" : void 0)
    },
    {
      appId: "qqvideo",
      label: "腾讯视频搜索",
      searchUrl: `https://v.qq.com/x/search/?q=${n}`,
      hasOfficialVendor: !!o,
      vendorHint: (o == null ? void 0 : o.paymentDesc) || (o ? "正版片源" : void 0)
    },
    {
      appId: "bilibili",
      label: "哔哩哔哩搜索",
      searchUrl: `https://search.bilibili.com/all?keyword=${n}`,
      hasOfficialVendor: !!c,
      vendorHint: (c == null ? void 0 : c.paymentDesc) || "解说 / 正片"
    },
    {
      appId: "youtube-tv",
      label: "YouTube 搜预告",
      searchUrl: `https://www.youtube.com/tv#/results?search_query=${n}`,
      hasOfficialVendor: !1
    }
  ].sort((k, M) => Number(M.hasOfficialVendor) - Number(k.hasOfficialVendor));
}
const Ar = {
  id: "douban",
  tier: "external",
  category: "影视口碑",
  kind: "react",
  name: "豆瓣电影",
  description: "豆瓣口碑热榜、Top 250、预告片与热评，一键联动 NAS 影院与全网片源。",
  tint: "#2E963D",
  icon: {
    layers: [
      { src: Ut, depth: 0 },
      { src: Et, depth: 0.45 },
      { src: Dt, depth: 1 }
    ]
  },
  topShelf: () => Promise.resolve().then(() => ri).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => Ci),
  ai: {
    summary: "CoraOS 原生豆瓣电影应用：浏览一周口碑电影榜、影院热映、剧集榜与豆瓣 Top 250，按分类标签筛选或搜索影片，查看高清海报/演职员/预告片/豆瓣热评，管理个人「想看/看过」片单，并自动匹配 NAS 影院或联动 B站/爱奇艺/腾讯视频播放。",
    getState() {
      const e = ye(Te()), t = Je(e.id), s = Le();
      return {
        profile: e.name,
        wishCount: t.filter((n) => n.status === "wish").length,
        watchedCount: t.filter((n) => n.status === "watched").length,
        cachedHotTitles: ((s == null ? void 0 : s.items) || []).slice(0, 6).map((n) => ({
          id: n.id,
          title: n.title,
          rating: n.rating,
          year: n.year
        }))
      };
    },
    tools: [
      {
        name: "get_browse_state",
        description: "读取当前豆瓣电影浏览界面、热榜条目或正在查看的影片详情与精选短评",
        async handler() {
          var a;
          const e = Le(), t = (a = e == null ? void 0 : e.items) != null && a.length ? e.items : (await ke("movie_weekly_best", 0, 8, "movie")).items, s = ye(Te()), n = Je(s.id);
          return {
            ok: !0,
            mounted: !1,
            hotTitles: t.slice(0, 10).map((i) => ({
              id: i.id,
              title: i.title,
              rating: i.rating,
              year: i.year,
              kind: i.kind
            })),
            watchlistCount: n.length
          };
        }
      },
      {
        name: "switch_section",
        description: "切换豆瓣电影页面栏目或分类标签",
        parameters: {
          section: {
            type: "string",
            description: "目标栏目：featured(精选) | movie(选电影) | tv(选剧集) | top250(Top 250) | watchlist(片单)",
            required: !0,
            enum: ["featured", "movie", "tv", "top250", "watchlist"]
          },
          tag: {
            type: "string",
            description: "可选分类标签（如 热门、豆瓣高分、科幻、悬疑、国产剧、美剧 等）"
          }
        },
        handler(e, t) {
          const s = String(e.section || "featured") || "featured", n = typeof e.tag == "string" ? e.tag.trim() : void 0;
          return t.launch({ route: "browse", params: { section: s, tag: n } }), { ok: !0, section: s, tag: n };
        }
      },
      {
        name: "search_movies",
        description: "按关键词在豆瓣电影搜索影片并返回评分结果，同时打开大屏搜索结果",
        parameters: {
          query: { type: "string", description: "电影或剧集名称、英文原名或人名", required: !0 }
        },
        async handler(e, t) {
          const s = String(e.query || "").trim();
          if (!s) return { ok: !1, error: "请提供搜索关键词" };
          const n = await J(s);
          return t.launch({ route: "search", params: { query: s } }), {
            ok: !0,
            query: s,
            count: n.length,
            results: n.slice(0, 10).map((a) => ({
              id: a.id,
              title: a.title,
              year: a.year,
              rating: a.rating,
              kind: a.kind
            }))
          };
        }
      },
      {
        name: "open_subject",
        description: "按豆瓣 subjectId 或片名打开影片详情页，并返回完整评分、演职员、预告与热评",
        parameters: {
          subjectId: { type: "string", description: "豆瓣条目 ID（如 1292052）" },
          title: { type: "string", description: "影片名称（未提供 subjectId 时按名称搜索并打开第一条匹配）" },
          mediaType: { type: "string", description: "可选类型 movie | tv", enum: ["movie", "tv"] }
        },
        async handler(e, t) {
          var o;
          let s = String(e.subjectId || "").trim(), n = e.mediaType === "tv" ? "tv" : "movie";
          const a = String(e.title || "").trim();
          if (!s && a) {
            const c = await J(a);
            if (c.length === 0) return { ok: !1, error: `豆瓣未找到「${a}」` };
            s = c[0].id, n = c[0].kind;
          }
          if (!s) return { ok: !1, error: "请提供 subjectId 或 title" };
          t.launch({ route: "detail", params: { subjectId: s, mediaType: n } });
          const i = await Se(s, n);
          return {
            ok: !0,
            subjectId: s,
            title: (i == null ? void 0 : i.title) || a,
            rating: i == null ? void 0 : i.rating,
            year: i == null ? void 0 : i.year,
            genres: i == null ? void 0 : i.genres,
            intro: (o = i == null ? void 0 : i.intro) == null ? void 0 : o.slice(0, 180),
            topComments: (i == null ? void 0 : i.comments.slice(0, 3).map((c) => c.content)) || []
          };
        }
      },
      {
        name: "play_trailer",
        description: "播放当前详情影片或指定影片的官方高清预告片",
        parameters: {
          subjectId: { type: "string", description: "可选豆瓣条目 ID" },
          title: { type: "string", description: "可选影片名称" }
        },
        async handler(e, t) {
          let s = String(e.subjectId || "").trim(), n = "movie";
          const a = String(e.title || "").trim();
          if (!s && a) {
            const i = await J(a);
            i[0] && (s = i[0].id, n = i[0].kind);
          }
          return s ? (t.launch({ route: "detail", params: { subjectId: s, mediaType: n, autoplayTrailer: !0 } }), { ok: !0, subjectId: s, autoplayTrailer: !0 }) : { ok: !1, error: "请先打开一部影片或指定影片名称" };
        }
      },
      {
        name: "manage_watchlist",
        description: "将影片标记为想看、看过，或从当前成员片单移除",
        parameters: {
          status: {
            type: "string",
            description: "wish(想看) | watched(看过) | remove(移出片单)",
            required: !0,
            enum: ["wish", "watched", "remove"]
          },
          subjectId: { type: "string", description: "可选豆瓣条目 ID" },
          title: { type: "string", description: "可选片名" }
        },
        async handler(e) {
          const t = String(e.status || ""), s = t === "wish" ? "wish" : t === "watched" ? "watched" : null;
          let n = String(e.subjectId || "").trim();
          const a = String(e.title || "").trim();
          if (!n && a) {
            const c = await J(a);
            c[0] && (n = c[0].id);
          }
          if (!n) return { ok: !1, error: "请提供影片 ID 或片名" };
          const i = await Se(n, "movie");
          if (!i) return { ok: !1, error: `未找到条目 ${n}` };
          const o = ye(Te());
          return $e(o.id, i, s), { ok: !0, profile: o.name, title: i.title, status: s ?? "removed" };
        }
      },
      {
        name: "watch_on_platform",
        description: "联动打开 NAS 影院播放，或前往哔哩哔哩/爱奇艺/腾讯视频/YouTube 搜索观看该片",
        parameters: {
          platform: {
            type: "string",
            description: "目标平台：auto(自动优先 NAS 影院) | nas-cinema | bilibili | iqiyi | qqvideo | youtube-tv",
            required: !0,
            enum: ["auto", "nas-cinema", "bilibili", "iqiyi", "qqvideo", "youtube-tv"]
          },
          title: { type: "string", description: "影片标题（默认使用当前详情页影片）" }
        },
        async handler(e, t) {
          const s = String(e.title || "").trim(), n = String(e.platform || "auto");
          if (!s) return { ok: !1, error: "请提供影片名称" };
          if (n === "auto" || n === "nas-cinema") {
            const o = await He(s);
            if (o)
              return { ok: !0, platform: "nas-cinema", matchedTitle: o.title, itemId: o.id };
            if (n === "nas-cinema")
              return { ok: !1, error: `NAS 影院暂未收录《${s}》` };
          }
          const a = Ge(s), i = a.find((o) => o.appId === n) || a.find((o) => o.appId === "bilibili") || a[0];
          return t.toast(`正在打开 ${i.label}`), { ok: !0, platform: i.appId, searchUrl: i.searchUrl };
        }
      }
    ]
  }
};
function Xe(e) {
  return e.filter((t) => t.backdropUrl || t.posterUrl).slice(0, 5).map((t) => {
    const s = t.backdropUrl || t.posterUrl, n = [
      t.year,
      t.genres.slice(0, 2).join(" / "),
      t.rating > 0 ? `豆瓣 ★ ${t.rating.toFixed(1)}` : "",
      t.honorTitle || (t.rank ? `榜第 ${t.rank} 名` : "")
    ].filter(Boolean);
    return {
      id: t.id,
      title: t.title,
      meta: n,
      overview: t.overview || t.subtitle || "豆瓣高分口碑佳作精选",
      image: s,
      actionLabel: "查看口碑与片源",
      action: {
        appId: "douban",
        route: "detail",
        params: { subjectId: t.id, mediaType: t.kind }
      }
    };
  });
}
async function et() {
  try {
    const t = (await ke("movie_weekly_best", 0, 6, "movie", !1)).items.filter((s) => s.backdropUrl || s.posterUrl);
    if (t.length > 0)
      return dt(t), t;
  } catch {
  }
  return [];
}
const ii = {
  async load() {
    const e = Le();
    if (e && e.items.length > 0) {
      Yt(e) || et();
      const n = Xe(e.items);
      return n.length > 0 ? { style: "carousel", items: n } : null;
    }
    const t = et(), s = await Promise.race([
      t,
      new Promise((n) => window.setTimeout(() => n(null), 260))
    ]);
    if (s && s.length > 0) {
      const n = Xe(s);
      return n.length > 0 ? { style: "carousel", items: n } : null;
    }
    return null;
  }
}, ri = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: ii
}, Symbol.toStringTag, { value: "Module" })), si = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: Ee, jsx: r, jsxs: p } = si, ai = globalThis.__CORA_RUNTIME__.React, {
  Children: Tr,
  Component: Cr,
  Fragment: Mr,
  PureComponent: _r,
  StrictMode: jr,
  Suspense: xr,
  cloneElement: Lr,
  createContext: $r,
  createElement: De,
  createRef: Ur,
  forwardRef: ut,
  isValidElement: Er,
  lazy: Dr,
  memo: zr,
  startTransition: Rr,
  useCallback: ue,
  useContext: Pr,
  useDebugValue: Br,
  useDeferredValue: Or,
  useEffect: Q,
  useId: Fr,
  useImperativeHandle: Hr,
  useInsertionEffect: Gr,
  useLayoutEffect: Zr,
  useMemo: ze,
  useReducer: Wr,
  useRef: mt,
  useState: A,
  useSyncExternalStore: qr,
  useTransition: Yr,
  version: Vr
} = ai, ni = globalThis.__CORA_RUNTIME__.MotionReact, { motion: Re, AnimatePresence: tt } = ni;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), pt = (...e) => e.filter((t, s, n) => !!t && t.trim() !== "" && n.indexOf(t) === s).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var li = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ci = ut(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: s = 2,
    absoluteStrokeWidth: n,
    className: a = "",
    children: i,
    iconNode: o,
    ...c
  }, h) => De(
    "svg",
    {
      ref: h,
      ...li,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(s) * 24 / Number(t) : s,
      className: pt("lucide", a),
      ...c
    },
    [
      ...o.map(([k, M]) => De(k, M)),
      ...Array.isArray(i) ? i : [i]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z = (e, t) => {
  const s = ut(
    ({ className: n, ...a }, i) => De(ci, {
      ref: i,
      iconNode: t,
      className: pt(`lucide-${oi(e)}`, n),
      ...a
    })
  );
  return s.displayName = `${e}`, s;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pe = z("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const di = z("BookmarkCheck", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ze = z("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ht = z("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gt = z("Film", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M7 3v18", key: "bbkbws" }],
  ["path", { d: "M3 7.5h4", key: "zfgn84" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["path", { d: "M3 16.5h4", key: "1230mu" }],
  ["path", { d: "M17 3v18", key: "in4fa5" }],
  ["path", { d: "M17 7.5h4", key: "myr1c1" }],
  ["path", { d: "M17 16.5h4", key: "go4c1d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ft = z("Flame", [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ui = z("HardDrive", [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = z("MessageSquareQuote", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
  ["path", { d: "M8 12a2 2 0 0 0 2-2V8H8", key: "1jfesj" }],
  ["path", { d: "M14 12a2 2 0 0 0 2-2V8h-2", key: "1dq9mh" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const it = z("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rt = z("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bt = z("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pi = z("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ie = z("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hi = z("ThumbsUp", [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yt = z("Tv", [
  ["rect", { width: "20", height: "15", x: "2", y: "7", rx: "2", ry: "2", key: "10ag99" }],
  ["polyline", { points: "17 2 12 7 7 2", key: "11pgbg" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gi = z("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fi = z("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), bi = [
  { id: "featured", label: "精选", icon: /* @__PURE__ */ r(ft, { size: "1em" }) },
  { id: "movie", label: "选电影", icon: /* @__PURE__ */ r(gt, { size: "1em" }) },
  { id: "tv", label: "选剧集", icon: /* @__PURE__ */ r(yt, { size: "1em" }) },
  { id: "top250", label: "Top 250", icon: /* @__PURE__ */ r(Ie, { size: "1em" }) },
  { id: "watchlist", label: "片单", icon: /* @__PURE__ */ r(Ze, { size: "1em" }) }
], yi = [
  { id: "0", label: "NO. 1–50", start: 0 },
  { id: "50", label: "NO. 51–100", start: 50 },
  { id: "100", label: "NO. 101–150", start: 100 },
  { id: "150", label: "NO. 151–200", start: 150 },
  { id: "200", label: "NO. 201–250", start: 200 }
], vi = [
  { id: "recommend", label: "热度" },
  { id: "rank", label: "高分" },
  { id: "time", label: "最新" }
], Si = ({
  section: e,
  shelves: t,
  shelvesLoading: s,
  movieTag: n,
  tvTag: a,
  sortMode: i,
  catalogItems: o,
  catalogLoading: c,
  top250Items: h,
  top250RangeStart: k,
  top250Loading: M,
  watchlist: T,
  watchlistTab: b,
  onChangeSection: C,
  onChangeMovieTag: R,
  onChangeTvTag: x,
  onChangeSort: L,
  onLoadMoreCatalog: $,
  onChangeTop250Range: P,
  onChangeWatchlistTab: B,
  onRefresh: O,
  onOpenSearch: V,
  onSelectSubject: X,
  onFocusSubjectChange: E
}) => {
  const [I, F] = A(null), d = mt(null);
  Q(() => {
    var u;
    if (e === "featured" && !I && ((u = t[0]) != null && u.items[0])) {
      const D = t[0].items[0];
      F(D), E == null || E(D);
    }
  }, [e, t, I, E]), Q(() => {
    var u;
    (u = d.current) == null || u.scrollTo({ top: 0 });
  }, [e, n, a, i, k, b]);
  const H = ze(
    () => T.filter((u) => u.status === b).map(
      (u) => ({
        id: u.id,
        title: u.title,
        year: u.year,
        rating: u.rating,
        kind: u.kind,
        posterUrl: u.posterUrl,
        backdropUrl: u.backdropUrl,
        subtitle: u.subtitle,
        genres: u.genres,
        countries: []
      })
    ),
    [T, b]
  ), ee = (I == null ? void 0 : I.backdropUrl) || (I == null ? void 0 : I.posterUrl) || "", ce = !!I && !I.backdropUrl, ae = (u) => {
    F(u), E == null || E(u);
  }, q = (u, D, K = !1, l = !1) => {
    const w = l && u.rank ? `#${u.rank}${u.rating > 0 ? ` · ★ ${u.rating.toFixed(1)}` : ""}` : u.rating > 0 ? `★ ${u.rating.toFixed(1)}` : u.episodesInfo || void 0;
    return /* @__PURE__ */ r(
      Oe,
      {
        autoFocus: K,
        aspect: "poster",
        image: u.posterUrl,
        title: u.title,
        subtitle: [u.year, u.genres.slice(0, 2).join(" / ") || u.episodesInfo].filter(Boolean).join(" · ") || u.subtitle,
        badge: w,
        onFocus: () => ae(u),
        onSelect: () => X(u)
      },
      `${D}-${u.id}`
    );
  };
  return /* @__PURE__ */ p("div", { className: "db-root", children: [
    /* @__PURE__ */ p("div", { className: "db-backdrop-wrap", children: [
      /* @__PURE__ */ r(tt, { initial: !1, children: ee && /* @__PURE__ */ r(
        Re.img,
        {
          src: ee,
          className: `db-backdrop ${ce ? "is-poster" : ""}`,
          initial: { opacity: 0, scale: 1.03 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.7, ease: Ce.out },
          alt: ""
        },
        ee
      ) }),
      /* @__PURE__ */ r("div", { className: "db-ambient-glow" }),
      /* @__PURE__ */ r("div", { className: "db-scrim" })
    ] }),
    /* @__PURE__ */ p("header", { className: "db-header", children: [
      /* @__PURE__ */ p("div", { className: "db-brand", children: [
        /* @__PURE__ */ r("span", { className: "db-brand-mark", children: "豆" }),
        /* @__PURE__ */ r("span", { className: "t-headline", children: "豆瓣电影" })
      ] }),
      /* @__PURE__ */ r(de, { id: "douban-nav", items: bi, value: e, onChange: C }),
      /* @__PURE__ */ p(Z, { id: "douban-tools", className: "db-header-tools", children: [
        /* @__PURE__ */ r(U, { icon: /* @__PURE__ */ r(bt, { size: "1em" }), aiLabel: "搜索电影或剧集", onSelect: V, children: "搜索" }),
        /* @__PURE__ */ r(U, { icon: /* @__PURE__ */ r(rt, { size: "1em" }), aiLabel: "刷新豆瓣榜单", onSelect: O, children: "刷新" })
      ] })
    ] }),
    e === "featured" && /* @__PURE__ */ p(Ee, { children: [
      /* @__PURE__ */ r("section", { className: "db-spotlight", children: /* @__PURE__ */ r(tt, { mode: "wait", initial: !1, children: I && /* @__PURE__ */ p(
        Re.div,
        {
          className: "db-spot-inner",
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, transition: { duration: 0.14 } },
          transition: { duration: 0.42, ease: Ce.out },
          children: [
            /* @__PURE__ */ p("div", { className: "db-meta-row t-caption", children: [
              I.honorTitle && /* @__PURE__ */ r("span", { className: "db-honor-chip t-footnote", children: I.rank ? `${I.honorTitle} · No.${I.rank}` : I.honorTitle }),
              I.rating > 0 && /* @__PURE__ */ p("span", { className: "db-rating-pill", children: [
                /* @__PURE__ */ r(Ie, { size: "0.9em", fill: "currentColor", strokeWidth: 0 }),
                "豆瓣 ",
                I.rating.toFixed(1)
              ] }),
              [I.year, I.countries.slice(0, 2).join(" "), I.genres.slice(0, 3).join(" / "), I.episodesInfo].filter(Boolean).map((u) => /* @__PURE__ */ r("span", { children: u }, u))
            ] }),
            /* @__PURE__ */ r("h1", { className: "db-spot-title t-title2 t-ellipsis", children: I.title }),
            (I.overview || I.subtitle) && /* @__PURE__ */ r("p", { className: "db-spot-overview t-callout t-clamp2", children: I.overview || I.subtitle })
          ]
        },
        I.id
      ) }) }),
      s && t.length === 0 ? /* @__PURE__ */ p("div", { className: "db-center-state", children: [
        /* @__PURE__ */ r("div", { className: "db-spinner" }),
        /* @__PURE__ */ r("div", { className: "t-headline", children: "正在获取豆瓣口碑榜单…" })
      ] }) : /* @__PURE__ */ p(me, { maskTop: !0, className: "db-shelves-scroll", children: [
        t.map((u, D) => /* @__PURE__ */ r(nt, { id: `db-shelf-${u.id}`, title: u.title, children: u.items.map(
          (K, l) => q(K, u.id, D === 0 && l === 0, u.id === "movie_top250")
        ) }, u.id)),
        /* @__PURE__ */ r("div", { className: "db-rows-tail" })
      ] })
    ] }),
    (e === "movie" || e === "tv") && /* @__PURE__ */ p("div", { className: "db-catalog-wrap", children: [
      /* @__PURE__ */ p("div", { className: "db-filter-bar", children: [
        /* @__PURE__ */ r(
          de,
          {
            id: `db-tags-${e}`,
            variant: "glass",
            scroll: "center",
            className: "db-filter-tags",
            items: (e === "movie" ? lt : ct).map((u) => ({ id: u, label: u })),
            value: e === "movie" ? n : a,
            onChange: (u) => e === "movie" ? R(u) : x(u)
          }
        ),
        /* @__PURE__ */ r(
          de,
          {
            id: "db-sort-group",
            variant: "pill",
            items: vi,
            value: i,
            onChange: L
          }
        )
      ] }),
      /* @__PURE__ */ r(me, { ref: d, className: "db-grid-scroll", children: c && o.length === 0 ? /* @__PURE__ */ p("div", { className: "db-inline-state", children: [
        /* @__PURE__ */ r("div", { className: "db-spinner" }),
        /* @__PURE__ */ r("div", { className: "t-callout t-secondary", children: "正在加载分类影片…" })
      ] }) : o.length === 0 ? /* @__PURE__ */ p("div", { className: "db-inline-state", children: [
        /* @__PURE__ */ r("div", { className: "t-title3", children: "暂无符合条件的条目" }),
        /* @__PURE__ */ r(U, { autoFocus: !0, icon: /* @__PURE__ */ r(rt, { size: "1em" }), aiLabel: "重试加载", onSelect: O, children: "重试加载" })
      ] }) : /* @__PURE__ */ p(Ee, { children: [
        /* @__PURE__ */ r(ve, { id: `db-grid-${e}`, columns: 6, children: o.map((u, D) => q(u, e, D === 0)) }),
        /* @__PURE__ */ r("div", { className: "db-grid-footer", children: /* @__PURE__ */ r(Z, { id: "db-load-more", children: /* @__PURE__ */ r(
          U,
          {
            size: "lg",
            disabled: c,
            scroll: "center",
            aiLabel: "加载更多影片",
            onSelect: $,
            children: c ? "加载中…" : "加载更多"
          }
        ) }) })
      ] }) })
    ] }),
    e === "top250" && /* @__PURE__ */ p("div", { className: "db-catalog-wrap", children: [
      /* @__PURE__ */ r("div", { className: "db-filter-bar", children: /* @__PURE__ */ r(
        de,
        {
          id: "db-top250-ranges",
          variant: "glass",
          scroll: "center",
          className: "db-filter-tags",
          items: yi.map((u) => ({ id: u.id, label: u.label })),
          value: String(k),
          onChange: (u) => P(Number(u))
        }
      ) }),
      /* @__PURE__ */ r(me, { ref: d, className: "db-grid-scroll", children: M && h.length === 0 ? /* @__PURE__ */ p("div", { className: "db-inline-state", children: [
        /* @__PURE__ */ r("div", { className: "db-spinner" }),
        /* @__PURE__ */ r("div", { className: "t-callout t-secondary", children: "正在加载豆瓣电影 Top 250…" })
      ] }) : /* @__PURE__ */ r(ve, { id: "db-grid-top250", columns: 6, children: h.map((u, D) => q(u, `top-${k}`, D === 0, !0)) }) })
    ] }),
    e === "watchlist" && /* @__PURE__ */ p("div", { className: "db-catalog-wrap", children: [
      /* @__PURE__ */ r("div", { className: "db-filter-bar", children: /* @__PURE__ */ r(
        de,
        {
          id: "db-watchlist-tabs",
          variant: "glass",
          items: [
            {
              id: "wish",
              label: "想看",
              icon: /* @__PURE__ */ r(Ze, { size: "1em" }),
              badge: T.filter((u) => u.status === "wish").length
            },
            {
              id: "watched",
              label: "看过",
              icon: /* @__PURE__ */ r(ht, { size: "1em" }),
              badge: T.filter((u) => u.status === "watched").length
            }
          ],
          value: b,
          onChange: B
        }
      ) }),
      /* @__PURE__ */ r(me, { ref: d, className: "db-grid-scroll", children: H.length === 0 ? /* @__PURE__ */ p("div", { className: "db-inline-state", children: [
        /* @__PURE__ */ r("div", { className: "t-title3", children: b === "wish" ? "想看片单还是空的" : "还没有标记过看过的影片" }),
        /* @__PURE__ */ r("div", { className: "t-callout t-secondary", children: "在任意电影或剧集详情页按「想看」或「看过」即可加入当前家庭成员片单。" }),
        /* @__PURE__ */ r(Z, { id: "db-watchlist-empty", children: /* @__PURE__ */ r(
          U,
          {
            size: "lg",
            autoFocus: !0,
            icon: /* @__PURE__ */ r(ft, { size: "1em" }),
            aiLabel: "去逛逛豆瓣热榜",
            onSelect: () => C("featured"),
            children: "去逛逛豆瓣热榜"
          }
        ) })
      ] }) : /* @__PURE__ */ r(ve, { id: "db-grid-watchlist", columns: 6, children: H.map((u, D) => q(u, `wl-${b}`, D === 0)) }) })
    ] })
  ] });
}, Ii = ({ title: e, trailers: t, initialIndex: s, onClose: n }) => {
  const [a, i] = A(s), o = t[a] || t[0];
  return o ? /* @__PURE__ */ r("div", { className: "db-trailer-overlay", children: /* @__PURE__ */ r(
    xt,
    {
      scopeId: "douban-trailer-scope",
      src: o.videoUrl,
      mediaKey: o.id || o.videoUrl,
      title: e,
      subtitle: o.title,
      seekStepSec: 10,
      rates: [],
      extraControls: t.length > 1 ? t.map((c, h) => /* @__PURE__ */ p(
        U,
        {
          active: h === a,
          aiLabel: `切换预告片 ${c.title}`,
          onSelect: () => i(h),
          children: [
            "预告 ",
            h + 1
          ]
        },
        c.id
      )) : void 0,
      onEnded: () => {
        a + 1 < t.length ? i(a + 1) : n();
      },
      onExit: n
    }
  ) }) : null;
}, ki = ({
  imageUrl: e,
  title: t,
  onClose: s
}) => (at(() => {
  s();
}), /* @__PURE__ */ r(kt, { id: "douban-still-scope", children: /* @__PURE__ */ p("div", { className: "db-trailer-overlay", children: [
  /* @__PURE__ */ r("img", { src: e, alt: `${t} 高清剧照`, className: "db-still-viewer-img" }),
  /* @__PURE__ */ p("div", { className: "db-trailer-top", style: { position: "absolute", top: 0, left: 0, right: 0 }, children: [
    /* @__PURE__ */ p("div", { className: "t-headline", children: [
      t,
      " · 高清剧照"
    ] }),
    /* @__PURE__ */ r(Z, { id: "db-still-close", children: /* @__PURE__ */ r(U, { autoFocus: !0, icon: /* @__PURE__ */ r(Pe, { size: "1em" }), aiLabel: "关闭剧照预览", onSelect: s, children: "关闭" }) })
  ] })
] }) })), Ni = ({
  detail: e,
  loading: t,
  errorText: s,
  watchStatus: n,
  externalTrailer: a,
  onCloseExternalTrailer: i,
  onToggleWatchStatus: o,
  onOpenSubject: c,
  onBack: h
}) => {
  const { launch: k, setAiOpen: M, toast: T } = st(), [b, C] = A(null), [R, x] = A(!1), [L, $] = A(null), [P, B] = A(null), [O, V] = A(null);
  if (at(() => a ? (i(), !0) : P !== null ? (B(null), !0) : O ? (V(null), !0) : !1), Q(() => {
    if (C(null), x(!1), $(null), B(null), V(null), !e) return;
    let d = !0;
    return He(e.title, e.originalTitle, e.year).then((H) => {
      d && C(H);
    }), () => {
      d = !1;
    };
  }, [e]), t && !e)
    return /* @__PURE__ */ r("div", { className: "db-root", children: /* @__PURE__ */ p("div", { className: "db-center-state", children: [
      /* @__PURE__ */ r("div", { className: "db-spinner" }),
      /* @__PURE__ */ r("div", { className: "t-headline", children: "正在加载豆瓣电影档案…" })
    ] }) });
  if (!e)
    return /* @__PURE__ */ r("div", { className: "db-root", children: /* @__PURE__ */ p("div", { className: "db-center-state", children: [
      /* @__PURE__ */ r("div", { className: "t-title3", children: "暂时无法加载影片详情" }),
      /* @__PURE__ */ r("div", { className: "t-callout t-secondary", children: s || "请检查网络连接后重试" }),
      /* @__PURE__ */ r(Z, { id: "db-detail-err", children: /* @__PURE__ */ r(U, { size: "lg", autoFocus: !0, icon: /* @__PURE__ */ r(Pe, { size: "1em" }), aiLabel: "返回上一页", onSelect: h, children: "返回" }) })
    ] }) });
  const X = Ge(e.title, e.vendors), E = Math.round(e.rating / 2), I = [
    e.countries.join(" / "),
    e.genres.join(" / "),
    e.durations[0] || (e.episodesCount > 0 ? `共 ${e.episodesCount} 集` : ""),
    e.pubdates[0] || e.year
  ].filter(Boolean), F = e.trailers;
  return /* @__PURE__ */ p("div", { className: "db-root", children: [
    /* @__PURE__ */ p("div", { className: "db-backdrop-wrap", children: [
      (e.backdropUrl || e.posterUrl) && /* @__PURE__ */ r(
        Re.img,
        {
          src: e.backdropUrl || e.posterUrl,
          className: `db-backdrop ${e.backdropUrl === e.posterUrl ? "is-poster" : ""}`,
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.6, ease: Ce.out },
          alt: ""
        },
        e.backdropUrl || e.posterUrl
      ),
      /* @__PURE__ */ r("div", { className: "db-scrim" })
    ] }),
    /* @__PURE__ */ p(me, { className: "db-detail", children: [
      /* @__PURE__ */ r("div", { className: "db-detail-topbar", children: /* @__PURE__ */ r(Z, { id: "db-detail-top-nav", children: /* @__PURE__ */ r(U, { icon: /* @__PURE__ */ r(Pe, { size: "1em" }), scroll: "top", aiLabel: "返回上一页", onSelect: h, children: "返回" }) }) }),
      /* @__PURE__ */ p("section", { className: "db-detail-hero", children: [
        /* @__PURE__ */ r("div", { className: "db-detail-poster-wrap", children: e.posterUrl ? /* @__PURE__ */ r("img", { src: e.posterUrl, alt: e.title }) : /* @__PURE__ */ r("div", { className: "tv-poster-fallback t-headline", children: e.title }) }),
        /* @__PURE__ */ p("div", { className: "db-detail-info", children: [
          e.honorTitles.length > 0 && /* @__PURE__ */ r("div", { className: "db-detail-honors", children: e.honorTitles.slice(0, 3).map((d) => /* @__PURE__ */ r("span", { className: "db-honor-chip t-footnote", children: d }, d)) }),
          /* @__PURE__ */ p("div", { className: "db-detail-title-row", children: [
            /* @__PURE__ */ r("h1", { className: "db-detail-title t-title2", children: e.title }),
            e.year && /* @__PURE__ */ p("span", { className: "db-detail-orig t-title3", children: [
              "(",
              e.year,
              ")"
            ] })
          ] }),
          e.originalTitle && e.originalTitle !== e.title && /* @__PURE__ */ r("div", { className: "t-caption t-secondary", children: e.originalTitle }),
          /* @__PURE__ */ p("div", { className: "db-score-card", children: [
            /* @__PURE__ */ r("span", { className: "db-score-num", children: e.rating > 0 ? e.rating.toFixed(1) : "暂无" }),
            /* @__PURE__ */ p("div", { className: "db-score-meta", children: [
              /* @__PURE__ */ p("div", { className: "db-stars-row", children: [
                [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ r(
                  Ie,
                  {
                    size: "0.9em",
                    fill: d < E ? "currentColor" : "none",
                    opacity: d < E ? 1 : 0.3
                  },
                  d
                )),
                /* @__PURE__ */ r("span", { className: "t-footnote t-secondary", children: "豆瓣评分" })
              ] }),
              /* @__PURE__ */ r("span", { className: "t-footnote t-tertiary", children: e.ratingCount > 0 ? `${e.ratingCount >= 1e4 ? `${(e.ratingCount / 1e4).toFixed(1)}万` : e.ratingCount} 人评价` : "尚未开分" })
            ] })
          ] }),
          I.length > 0 && /* @__PURE__ */ r("div", { className: "t-caption t-secondary", children: I.join(" · ") }),
          e.intro && /* @__PURE__ */ r(
            It,
            {
              as: "button",
              className: "db-intro-btn",
              aiLabel: "展开完整剧情简介",
              onSelect: () => x(!0),
              children: /* @__PURE__ */ r("p", { className: "t-callout t-clamp2", style: { margin: 0 }, children: e.intro })
            }
          ),
          e.vendors.length > 0 && /* @__PURE__ */ p("div", { className: "db-vendor-strip t-footnote", children: [
            /* @__PURE__ */ r("span", { children: "在线正版片源：" }),
            e.vendors.slice(0, 4).map((d) => /* @__PURE__ */ p("span", { className: "db-vendor-tag", children: [
              d.title,
              d.paymentDesc ? ` · ${d.paymentDesc}` : ""
            ] }, d.id))
          ] }),
          /* @__PURE__ */ p(Z, { id: "db-detail-actions", className: "db-detail-actions", children: [
            b && /* @__PURE__ */ p(
              U,
              {
                size: "lg",
                autoFocus: !0,
                scroll: "top",
                className: "db-btn-nas",
                icon: /* @__PURE__ */ r(ui, { size: "1em" }),
                aiLabel: `在 NAS 影院播放 ${b.title}`,
                onSelect: () => {
                  T(`正在打开 NAS 影院：${b.title}`), k("nas-cinema", { route: "play", params: { itemId: b.id } });
                },
                children: [
                  "NAS 影院播放",
                  b.resolutionBadge ? ` · ${b.resolutionBadge}` : ""
                ]
              }
            ),
            F.length > 0 && /* @__PURE__ */ r(
              U,
              {
                size: "lg",
                autoFocus: !b,
                scroll: "top",
                icon: /* @__PURE__ */ r(it, { size: "1em", fill: "currentColor", strokeWidth: 0 }),
                aiLabel: "播放官方预告片",
                onSelect: () => B(0),
                children: "播放预告片"
              }
            ),
            /* @__PURE__ */ r(
              U,
              {
                size: "lg",
                autoFocus: !b && F.length === 0,
                scroll: "top",
                active: n === "wish",
                className: n === "wish" ? "db-btn-wish-active" : void 0,
                icon: n === "wish" ? /* @__PURE__ */ r(di, { size: "1em" }) : /* @__PURE__ */ r(Ze, { size: "1em" }),
                aiLabel: n === "wish" ? "取消想看" : "加入想看片单",
                onSelect: () => o("wish"),
                children: n === "wish" ? "已想看" : "想看"
              }
            ),
            /* @__PURE__ */ r(
              U,
              {
                size: "lg",
                scroll: "top",
                active: n === "watched",
                icon: /* @__PURE__ */ r(ht, { size: "1em" }),
                aiLabel: n === "watched" ? "取消看过" : "标记为看过",
                onSelect: () => o("watched"),
                children: n === "watched" ? "已看过" : "看过"
              }
            ),
            X.slice(0, 3).map((d) => /* @__PURE__ */ r(
              U,
              {
                scroll: "top",
                icon: /* @__PURE__ */ r(yt, { size: "1em" }),
                aiLabel: d.label,
                onSelect: () => {
                  T(`正在联动 ${d.label}…`), k(d.appId, { route: "search", params: { query: e.title, url: d.searchUrl } });
                },
                children: d.label
              },
              d.appId
            )),
            /* @__PURE__ */ r(
              U,
              {
                scroll: "top",
                icon: /* @__PURE__ */ r(pi, { size: "1em" }),
                aiLabel: "让 Cora 解读这部影片的口碑和看点",
                onSelect: () => {
                  M(!0), Be.ai.sendMessage(
                    `结合豆瓣评分（${e.rating > 0 ? e.rating.toFixed(1) : "暂无"}分）和热评，用两三句话帮我点评一下《${e.title}》值不值得看、最大看点是什么？`
                  );
                },
                children: "Cora 影评解读"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ p("div", { className: "db-detail-sections", children: [
        e.cast.length > 0 && /* @__PURE__ */ p("section", { className: "db-section-block", children: [
          /* @__PURE__ */ r("h2", { className: "db-section-heading", children: "导演与演职员" }),
          /* @__PURE__ */ r(Z, { id: "db-detail-cast", className: "db-h-scroll", children: e.cast.map((d) => /* @__PURE__ */ p(
            be,
            {
              variant: "surface",
              padding: "sm",
              scroll: "center",
              className: "db-cast-card",
              aiLabel: `${d.name} ${d.role}`,
              onSelect: () => T(`${d.name} · ${d.role || "演职员"}`),
              children: [
                /* @__PURE__ */ r("div", { className: "db-cast-avatar", children: d.avatarUrl ? /* @__PURE__ */ r("img", { src: d.avatarUrl, alt: d.name, loading: "lazy" }) : /* @__PURE__ */ r(gi, { size: "1.5em" }) }),
                /* @__PURE__ */ r("div", { className: "t-caption t-ellipsis", style: { width: "100%" }, children: d.name }),
                /* @__PURE__ */ r("div", { className: "db-cast-role t-footnote t-ellipsis", children: d.role || "演员" })
              ]
            },
            `${d.id}-${d.name}`
          )) })
        ] }),
        (F.length > 0 || e.stills.length > 0) && /* @__PURE__ */ p("section", { className: "db-section-block", children: [
          /* @__PURE__ */ r("h2", { className: "db-section-heading", children: "预告与剧照" }),
          /* @__PURE__ */ p(Z, { id: "db-detail-media", className: "db-h-scroll", children: [
            F.map((d, H) => /* @__PURE__ */ p(
              be,
              {
                variant: "media",
                padding: "none",
                scroll: "center",
                className: "db-media-card",
                aiLabel: `播放预告片 ${d.title}`,
                onSelect: () => B(H),
                children: [
                  d.coverUrl ? /* @__PURE__ */ r("img", { src: d.coverUrl, alt: d.title, loading: "lazy" }) : /* @__PURE__ */ r("div", { className: "tv-poster-fallback t-caption", children: d.title }),
                  /* @__PURE__ */ p("span", { className: "db-media-badge t-footnote", children: [
                    /* @__PURE__ */ r(it, { size: "0.9em", fill: "currentColor", strokeWidth: 0 }),
                    d.title,
                    " ",
                    d.runtime ? `· ${d.runtime}` : ""
                  ] })
                ]
              },
              `tr-${d.id}`
            )),
            e.stills.map((d, H) => /* @__PURE__ */ p(
              be,
              {
                variant: "media",
                padding: "none",
                scroll: "center",
                className: "db-media-card",
                aiLabel: `查看大图剧照 ${H + 1}`,
                onSelect: () => V(d),
                children: [
                  /* @__PURE__ */ r("img", { src: d, alt: `${e.title} 剧照 ${H + 1}`, loading: "lazy" }),
                  /* @__PURE__ */ p("span", { className: "db-media-badge t-footnote", children: [
                    /* @__PURE__ */ r(gt, { size: "0.9em" }),
                    "高清剧照"
                  ] })
                ]
              },
              `still-${H}`
            ))
          ] })
        ] }),
        e.comments.length > 0 && /* @__PURE__ */ p("section", { className: "db-section-block", children: [
          /* @__PURE__ */ r("h2", { className: "db-section-heading", children: "豆瓣精选短评" }),
          /* @__PURE__ */ r(Z, { id: "db-detail-comments", className: "db-h-scroll", children: e.comments.map((d) => /* @__PURE__ */ p(
            be,
            {
              variant: "surface",
              padding: "md",
              scroll: "center",
              className: "db-comment-card",
              aiLabel: `查看 ${d.author} 的豆瓣短评`,
              onSelect: () => $(d),
              children: [
                /* @__PURE__ */ p("div", { className: "db-comment-head", children: [
                  /* @__PURE__ */ p("div", { className: "db-comment-author", children: [
                    /* @__PURE__ */ r("div", { className: "db-comment-avatar", children: d.avatarUrl && /* @__PURE__ */ r("img", { src: d.avatarUrl, alt: d.author, loading: "lazy" }) }),
                    /* @__PURE__ */ r("span", { className: "t-caption t-ellipsis", children: d.author })
                  ] }),
                  d.rating > 0 && /* @__PURE__ */ p("span", { className: "db-rating-pill t-footnote", children: [
                    /* @__PURE__ */ r(Ie, { size: "0.85em", fill: "currentColor", strokeWidth: 0 }),
                    d.rating,
                    " 星"
                  ] })
                ] }),
                /* @__PURE__ */ r("p", { className: "db-comment-body t-body", children: d.content }),
                /* @__PURE__ */ p("div", { className: "db-comment-foot t-footnote", children: [
                  /* @__PURE__ */ p("span", { children: [
                    d.createTime,
                    d.location ? ` · ${d.location}` : ""
                  ] }),
                  /* @__PURE__ */ p("span", { style: { display: "inline-flex", alignItems: "center", gap: "0.35em" }, children: [
                    /* @__PURE__ */ r(hi, { size: "0.9em" }),
                    d.voteCount
                  ] })
                ] })
              ]
            },
            d.id
          )) })
        ] }),
        e.recommendations.length > 0 && /* @__PURE__ */ r(nt, { id: "db-detail-recs", title: "喜欢这部作品的人也喜欢", children: e.recommendations.map((d) => /* @__PURE__ */ r(
          Oe,
          {
            aspect: "poster",
            image: d.posterUrl,
            title: d.title,
            subtitle: d.year || d.subtitle,
            badge: d.rating > 0 ? `★ ${d.rating.toFixed(1)}` : void 0,
            onSelect: () => c({ id: d.id, kind: d.kind })
          },
          `rec-${d.id}`
        )) })
      ] })
    ] }),
    /* @__PURE__ */ r(
      Me,
      {
        id: "db-intro-sheet",
        open: R,
        onClose: () => x(!1),
        title: e.title,
        subtitle: [e.originalTitle, e.aka.slice(0, 3).join(" / ")].filter(Boolean).join(" · "),
        children: /* @__PURE__ */ p("div", { className: "db-sheet-copy", children: [
          /* @__PURE__ */ r("div", { className: "t-body", children: e.intro }),
          e.directors.length > 0 && /* @__PURE__ */ p("div", { className: "t-caption t-secondary", children: [
            "导演：",
            e.directors.join(" / ")
          ] }),
          e.actors.length > 0 && /* @__PURE__ */ p("div", { className: "t-caption t-secondary", children: [
            "主演：",
            e.actors.slice(0, 8).join(" / ")
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ r(
      Me,
      {
        id: "db-comment-sheet",
        open: !!L,
        onClose: () => $(null),
        title: L ? `${L.author} 的豆瓣短评` : "",
        subtitle: L ? `${L.createTime}${L.location ? ` · ${L.location}` : ""}` : "",
        children: L && /* @__PURE__ */ r("div", { className: "db-sheet-copy", children: /* @__PURE__ */ p("div", { className: "t-body", style: { display: "flex", gap: "0.6em", alignItems: "flex-start" }, children: [
          /* @__PURE__ */ r(mi, { size: "1.2em", style: { flexShrink: 0, marginTop: "0.2em" } }),
          /* @__PURE__ */ r("span", { children: L.content })
        ] }) })
      }
    ),
    (a || P !== null && F[P]) && /* @__PURE__ */ r(
      Ii,
      {
        title: e.title,
        trailers: a ? [a] : F,
        initialIndex: a ? 0 : P ?? 0,
        onClose: () => {
          B(null), i();
        }
      }
    ),
    O && /* @__PURE__ */ r(ki, { imageUrl: O, title: e.title, onClose: () => V(null) })
  ] });
}, wi = ({ open: e, initialQuery: t = "", onClose: s, onSelectSubject: n }) => {
  const [a, i] = A(t), [o, c] = A([]), [h, k] = A(!1), [M, T] = A(() => Ue());
  return Q(() => {
    e && (T(Ue()), t && i(t));
  }, [e, t]), Q(() => {
    if (!e) return;
    const b = a.trim();
    if (!b) {
      c([]), k(!1);
      return;
    }
    let C = !0;
    k(!0);
    const R = window.setTimeout(async () => {
      const x = await J(b);
      C && (c(x), k(!1), T(ti(b)));
    }, 320);
    return () => {
      C = !1, window.clearTimeout(R);
    };
  }, [e, a]), /* @__PURE__ */ r(
    Me,
    {
      id: "douban-search",
      open: e,
      size: "tall",
      onClose: s,
      title: "豆瓣搜片",
      subtitle: "支持电影、剧集、导演或演员关键词搜索",
      children: /* @__PURE__ */ p("div", { className: "db-search-sheet", children: [
        /* @__PURE__ */ p(Z, { id: "db-search-bar", className: "db-search-bar-row", children: [
          /* @__PURE__ */ r(
            Tt,
            {
              value: a,
              onChange: i,
              placeholder: "输入电影、剧集名称或英文片名…",
              icon: /* @__PURE__ */ r(bt, { size: "1.1em" }),
              autoFocus: !t,
              aiLabel: "输入片名搜索豆瓣电影",
              className: "db-search-input-flex"
            }
          ),
          a && /* @__PURE__ */ r(
            U,
            {
              icon: /* @__PURE__ */ r(fi, { size: "1em" }),
              aiLabel: "清空搜索词",
              onSelect: () => {
                i(""), c([]);
              },
              children: "清空"
            }
          )
        ] }),
        !a.trim() && /* @__PURE__ */ p(Ee, { children: [
          M.length > 0 && /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", gap: "var(--s-2)" }, children: [
            /* @__PURE__ */ r("div", { className: "t-caption t-secondary", children: "最近搜索" }),
            /* @__PURE__ */ r(Z, { id: "db-search-history", className: "db-chip-row", children: M.map((b) => /* @__PURE__ */ r(U, { aiLabel: `搜索 ${b}`, onSelect: () => i(b), children: b }, `hist-${b}`)) })
          ] }),
          /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", gap: "var(--s-2)" }, children: [
            /* @__PURE__ */ r("div", { className: "t-caption t-secondary", children: "热门搜索" }),
            /* @__PURE__ */ r(Z, { id: "db-search-hot", className: "db-chip-row", children: Xt.map((b) => /* @__PURE__ */ r(U, { aiLabel: `搜索热门影片 ${b}`, onSelect: () => i(b), children: b }, `hot-${b}`)) })
          ] })
        ] }),
        h && /* @__PURE__ */ p("div", { className: "db-inline-state", children: [
          /* @__PURE__ */ r("div", { className: "db-spinner" }),
          /* @__PURE__ */ p("div", { className: "t-callout t-secondary", children: [
            "正在豆瓣片库搜索「",
            a.trim(),
            "」…"
          ] })
        ] }),
        !h && a.trim() && o.length === 0 && /* @__PURE__ */ p("div", { className: "db-inline-state", children: [
          /* @__PURE__ */ r("div", { className: "t-title3", children: "没有找到相关影片" }),
          /* @__PURE__ */ r("div", { className: "t-callout t-secondary", children: "换个片名或英文原名试试看" })
        ] }),
        !h && o.length > 0 && /* @__PURE__ */ r(ve, { id: "db-search-results", columns: 6, className: "db-search-grid-pad", children: o.map((b, C) => /* @__PURE__ */ r(
          Oe,
          {
            autoFocus: C === 0 && !!t,
            aspect: "poster",
            image: b.posterUrl,
            title: b.title,
            subtitle: [b.year, b.genres.slice(0, 2).join(" / ")].filter(Boolean).join(" · ") || b.subtitle,
            badge: b.rating > 0 ? `★ ${b.rating.toFixed(1)}` : void 0,
            onSelect: () => {
              s(), n(b);
            }
          },
          `sr-${b.id}`
        )) })
      ] })
    }
  );
}, Ai = [], Ti = ({ launch: e }) => {
  var Ve;
  const { launch: t, toast: s } = st(), [n] = Nt(), a = ye(n), [i] = jt(pe, (m) => m.watchlists[a.id] || Ai), o = Mt({ key: "browse" }), [c, h] = A("featured"), [k, M] = A([]), [T, b] = A(!0), [C, R] = A(lt[0]), [x, L] = A(ct[0]), [$, P] = A("recommend"), [B, O] = A([]), [V, X] = A(!1), [E, I] = A(0), [F, d] = A([]), [H, ee] = A(!1), [ce, ae] = A("wish"), [q, u] = A(!1), [D, K] = A(""), [l, w] = A(null), [j, te] = A({}), [he, ne] = A(null), We = mt(!1), Ne = ue(async (m = !1) => {
    b(!0);
    try {
      const g = await Vt(m);
      M(g);
    } finally {
      b(!1);
    }
  }, []);
  Q(() => {
    Ne(!1);
  }, [Ne]);
  const oe = ue(
    async (m, g, N, S = 0, v = !1) => {
      X(!0);
      try {
        const f = await Kt(m, g, N, S, 24);
        O((_) => {
          if (!v) return f;
          const fe = new Set(_.map((re) => re.id));
          return [..._, ...f.filter((re) => !fe.has(re.id))];
        });
      } finally {
        X(!1);
      }
    },
    []
  );
  Q(() => {
    c === "movie" ? oe("movie", C, $, 0, !1) : c === "tv" && oe("tv", x, $, 0, !1);
  }, [c, C, x, $, oe]);
  const we = ue(async (m) => {
    ee(!0);
    try {
      const g = await ke("movie_top250", m, 50, "movie");
      d(g.items);
    } finally {
      ee(!1);
    }
  }, []);
  Q(() => {
    c === "top250" && we(E);
  }, [c, E, we]);
  const ie = ue(
    async (m, g = "movie", N = !1) => {
      const S = m.trim();
      if (!S) return null;
      ne(null), o.push({ key: `detail-${S}`, subjectId: S, kind: g }), te((f) => {
        var _;
        return {
          ...f,
          [S]: (_ = f[S]) != null && _.detail ? f[S] : { detail: null, loading: !0, error: null }
        };
      });
      const v = await Se(S, g);
      return te((f) => ({
        ...f,
        [S]: {
          detail: v,
          loading: !1,
          error: v ? null : "未能获取豆瓣影片详情"
        }
      })), N && (v != null && v.trailers[0]) && ne(v.trailers[0]), v;
    },
    [o]
  );
  Q(() => {
    if (We.current) return;
    We.current = !0;
    const m = e.params || {};
    if (e.route === "detail" && typeof m.subjectId == "string" && m.subjectId) {
      const g = m.mediaType === "tv" ? "tv" : "movie";
      ie(m.subjectId, g, !!m.autoplayTrailer);
    } else if (e.route === "search") {
      const g = typeof m.query == "string" ? m.query : "";
      K(g), u(!0);
    } else if (e.route === "browse") {
      const g = m.section;
      (g === "featured" || g === "movie" || g === "tv" || g === "top250" || g === "watchlist") && h(g), typeof m.tag == "string" && m.tag && (g === "tv" ? L(m.tag) : R(m.tag));
    }
  }, [e, ie]);
  const qe = o.current, ge = qe.key === "browse" ? null : qe.subjectId, y = ge && ((Ve = j[ge]) == null ? void 0 : Ve.detail) || null, Ae = ze(() => {
    var m;
    return y ? ((m = i.find((g) => g.id === y.id)) == null ? void 0 : m.status) ?? null : null;
  }, [y, i]), vt = ue(
    (m) => {
      if (!y) return;
      const g = Ae === m ? null : m;
      $e(a.id, y, g), s(g === "wish" ? `已将《${y.title}》加入想看` : g === "watched" ? `已标记《${y.title}》为看过` : `已从片单移除《${y.title}》`);
    },
    [y, Ae, a.id, s]
  );
  wt({
    scene: "app.installed",
    activeAppName: y ? `豆瓣 · ${y.title}` : "豆瓣电影"
  });
  const Ye = ze(() => {
    var m;
    return c === "featured" ? ((m = k[0]) == null ? void 0 : m.items.slice(0, 12)) || [] : c === "movie" || c === "tv" ? B.slice(0, 12) : c === "top250" ? F.slice(0, 12) : i.slice(0, 12);
  }, [c, k, B, F, i]);
  return At({
    screen: ge ? "detail" : q ? "search" : `browse.${c}`,
    profile: a.name,
    section: c,
    activeTag: c === "movie" ? C : c === "tv" ? x : null,
    focusedSubject: l ? { id: l.id, title: l.title, rating: l.rating, year: l.year } : null,
    detail: y ? {
      id: y.id,
      title: y.title,
      originalTitle: y.originalTitle,
      year: y.year,
      rating: y.rating,
      genres: y.genres,
      watchStatus: Ae,
      trailerCount: y.trailers.length,
      topComments: y.comments.slice(0, 3).map((m) => m.content)
    } : null,
    visibleItems: Ye.map((m) => ({
      id: m.id,
      title: m.title,
      rating: m.rating,
      year: m.year
    })),
    watchlistStats: {
      wish: i.filter((m) => m.status === "wish").length,
      watched: i.filter((m) => m.status === "watched").length
    }
  }), se("get_browse_state", () => ({
    ok: !0,
    screen: ge ? "detail" : q ? "search" : "browse",
    section: c,
    detail: y ? {
      id: y.id,
      title: y.title,
      rating: y.rating,
      year: y.year,
      genres: y.genres,
      intro: y.intro,
      comments: y.comments.slice(0, 4).map((m) => ({ author: m.author, content: m.content }))
    } : null,
    items: Ye.map((m) => ({ id: m.id, title: m.title, rating: m.rating, year: m.year }))
  })), se("switch_section", (m) => {
    const g = String(m.section || "featured");
    if (!["featured", "movie", "tv", "top250", "watchlist"].includes(g))
      return { ok: !1, error: `未知栏目：${g}` };
    if (o.reset({ key: "browse" }), u(!1), h(g), typeof m.tag == "string" && m.tag.trim()) {
      const N = m.tag.trim();
      g === "tv" ? L(N) : g === "movie" && R(N);
    }
    return { ok: !0, section: g, tag: m.tag || null };
  }), se("search_movies", async (m) => {
    const g = String(m.query || "").trim();
    if (!g) return { ok: !1, error: "请提供搜索关键词" };
    o.reset({ key: "browse" }), K(g), u(!0);
    const N = await J(g);
    return {
      ok: !0,
      query: g,
      count: N.length,
      results: N.slice(0, 10).map((S) => ({
        id: S.id,
        title: S.title,
        year: S.year,
        rating: S.rating,
        kind: S.kind
      }))
    };
  }), se("open_subject", async (m) => {
    var f;
    let g = String(m.subjectId || "").trim(), N = m.mediaType === "tv" ? "tv" : "movie";
    const S = String(m.title || "").trim();
    if (!g && S) {
      const _ = await J(S);
      if (_.length === 0) return { ok: !1, error: `豆瓣未找到「${S}」` };
      g = _[0].id, N = _[0].kind;
    }
    if (!g) return { ok: !1, error: "请提供 subjectId 或 title" };
    u(!1);
    const v = await ie(g, N);
    return {
      ok: !!v,
      subjectId: g,
      title: (v == null ? void 0 : v.title) || S,
      rating: v == null ? void 0 : v.rating,
      year: v == null ? void 0 : v.year,
      genres: v == null ? void 0 : v.genres,
      intro: (f = v == null ? void 0 : v.intro) == null ? void 0 : f.slice(0, 200),
      comments: (v == null ? void 0 : v.comments.slice(0, 3).map((_) => _.content)) || []
    };
  }), se("play_trailer", async (m) => {
    const g = String(m.subjectId || "").trim(), N = String(m.title || "").trim();
    if (!g && !N && y)
      return y.trailers[0] ? (ne(y.trailers[0]), { ok: !0, title: y.title, trailer: y.trailers[0].title }) : { ok: !1, error: `《${y.title}》暂无可用预告片` };
    let S = g, v = "movie";
    if (!S && N) {
      const _ = await J(N);
      _[0] && (S = _[0].id, v = _[0].kind);
    }
    if (!S) return { ok: !1, error: "请先打开一部影片或指定片名" };
    const f = await ie(S, v, !0);
    return f != null && f.trailers[0] ? { ok: !0, title: f.title, trailer: f.trailers[0].title } : { ok: !1, error: `《${(f == null ? void 0 : f.title) || N}》暂无预告片` };
  }), se("manage_watchlist", async (m) => {
    const g = String(m.status || ""), N = g === "wish" ? "wish" : g === "watched" ? "watched" : null, S = String(m.subjectId || "").trim(), v = String(m.title || "").trim();
    let f = y;
    if (!f && (S || v) || S && (f == null ? void 0 : f.id) !== S) {
      let _ = S, fe = "movie";
      if (!_ && v) {
        const re = await J(v);
        re[0] && (_ = re[0].id, fe = re[0].kind);
      }
      _ && (f = await Se(_, fe));
    }
    return f ? ($e(a.id, f, N), s(
      N === "wish" ? `已加入想看：${f.title}` : N === "watched" ? `已标记看过：${f.title}` : `已移出片单：${f.title}`
    ), { ok: !0, title: f.title, status: N ?? "removed" }) : { ok: !1, error: "请先指定或打开一部影片" };
  }), se("watch_on_platform", async (m) => {
    const g = String(m.platform || "auto"), N = String(m.title || (y == null ? void 0 : y.title) || "").trim();
    if (!N) return { ok: !1, error: "请先打开影片或指定片名" };
    if (g === "auto" || g === "nas-cinema") {
      const f = await He(N, y == null ? void 0 : y.originalTitle, y == null ? void 0 : y.year);
      if (f)
        return s(`正在打开 NAS 影院播放：${f.title}`), t("nas-cinema", { route: "play", params: { itemId: f.id } }), { ok: !0, platform: "nas-cinema", title: f.title, itemId: f.id };
      if (g === "nas-cinema")
        return { ok: !1, error: `NAS 影院片库中暂未找到《${N}》` };
    }
    const S = Ge(N, (y == null ? void 0 : y.vendors) || []), v = S.find((f) => f.appId === g) || S.find((f) => f.appId === "bilibili") || S[0];
    return s(`正在前往 ${v.label}`), t(v.appId, { route: "search", params: { url: v.searchUrl } }), { ok: !0, platform: v.appId, label: v.label };
  }), /* @__PURE__ */ p("div", { className: "db-root", children: [
    /* @__PURE__ */ r(
      Ct,
      {
        stack: o.stack,
        onPop: () => {
          ne(null), o.pop();
        },
        renderScreen: (m) => {
          var v;
          if (m.key === "browse")
            return /* @__PURE__ */ r(
              Si,
              {
                section: c,
                shelves: k,
                shelvesLoading: T,
                movieTag: C,
                tvTag: x,
                sortMode: $,
                catalogItems: B,
                catalogLoading: V,
                top250Items: F,
                top250RangeStart: E,
                top250Loading: H,
                watchlist: i,
                watchlistTab: ce,
                onChangeSection: h,
                onChangeMovieTag: R,
                onChangeTvTag: L,
                onChangeSort: P,
                onLoadMoreCatalog: () => {
                  oe(c === "tv" ? "tv" : "movie", c === "tv" ? x : C, $, B.length, !0);
                },
                onChangeTop250Range: I,
                onChangeWatchlistTab: ae,
                onRefresh: () => {
                  c === "featured" ? Ne(!0) : c === "movie" ? oe("movie", C, $, 0, !1) : c === "tv" ? oe("tv", x, $, 0, !1) : c === "top250" && we(E);
                },
                onOpenSearch: () => {
                  K(""), u(!0);
                },
                onSelectSubject: (f) => void ie(f.id, f.kind),
                onFocusSubjectChange: w
              }
            );
          const N = j[m.subjectId] || { detail: null, loading: !0, error: null }, S = N.detail ? ((v = i.find((f) => f.id === N.detail.id)) == null ? void 0 : v.status) ?? null : null;
          return /* @__PURE__ */ r(
            Ni,
            {
              detail: N.detail,
              loading: N.loading,
              errorText: N.error,
              watchStatus: S,
              externalTrailer: he,
              onCloseExternalTrailer: () => ne(null),
              onToggleWatchStatus: vt,
              onOpenSubject: (f) => void ie(f.id, f.kind),
              onBack: () => {
                ne(null), o.pop();
              }
            }
          );
        }
      }
    ),
    /* @__PURE__ */ r(
      wi,
      {
        open: q,
        initialQuery: D,
        onClose: () => u(!1),
        onSelectSubject: (m) => void ie(m.id, m.kind)
      }
    )
  ] });
}, Ci = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ti
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ar as manifest
};
