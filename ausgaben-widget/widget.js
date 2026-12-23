// Ausgaben-Starter: ein Tipp öffnet die Web-App „Meine Ausgaben“. Zeigt, wie weit der Monat ist.
const APP = "https://luki-vilu.github.io/Test-repository-Vilu/";
const LANG = "de-DE";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, design: "rounded", ...FULL } }; };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);
const daysInMonth = (year, month) => partsOf(dayAt(year, month + 1, 0)).n;
const monthGrid = (year, month, firstWeekday = 0) => { const first = weekOf(dayAt(year, month, 1), firstWeekday)[0], weeks = Math.ceil((dayAt(year, month + 1, 1) - first) / 7); return Array.from({ length: weeks }, (_, w) => daysFrom(first + w * 7, 7).map(day => ({ day, n: partsOf(day).n, inMonth: partsOf(day).month === (month + 11) % 12 + 1 }))); };
const weekdayLabels = (locale, firstWeekday = 0, width = "narrow") => daysFrom(3 + firstWeekday, 7).map(day => sayDay(day, locale, { weekday: width }));

const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const S = system({ ground: P("#7C4DDB", "#5B34B0"), well: P("#6A3CC9", "#4A2794"), ink: P("#FFFFFF", "#FFFFFF"), gray: P("#FFFFFFD9", "#FFFFFFC7"), accent: P("#FFE08A", "#FFE08A"), muted: P("#FFFFFFCC", "#FFFFFFB3") });
const { t, second, hero } = S;
const TRACK = { color: "#FFFFFF", opacity: 0.2 };

function month(ctx) {
  const today = dayOf(ctx.now, ctx.timeZone), p = partsOf(today), dim = daysInMonth(p.year, p.month);
  const name = formatOf(LANG, { month: "long", timeZone: "UTC" }).format(new Date(today * DAY));
  return { today, p, dim, name, left: dim - p.n };
}
const leftWords = m => m.left === 0 ? "Letzter Tag" : m.left === 1 ? "Noch 1 Tag" : "Noch " + m.left + " Tage";

// Der Balken: wie viel vom Monat schon vorbei ist.
const bar = (m, w, h = 8) => ZStack({ align: "leading", width: w, height: h, clip: "capsule" },
  Capsule({ fill: TRACK, width: w, height: h }),
  Capsule({ fill: S.accent, width: Math.max(h, w * m.p.n / m.dim), height: h }));

// Wiederkehrende Aufgabe: jeden Montag und Freitag Wäsche abhängen.
const TASK = "Wäsche abhängen", TASK_DAYS = [1, 5], TASK_START = dayAt(2026, 12, 23);   // vor diesem Tag gilt nichts als verpasst
const isTaskDay = d => TASK_DAYS.includes(partsOf(d).weekday);
const lastDue = today => { for (let d = today; d > today - 7; d--) if (isTaskDay(d)) return d; };
const nextDue = today => { for (let d = today + 1; d <= today + 7; d++) if (isTaskDay(d)) return d; };
function wash(ctx, today) {
  const done = ctx.state.washDone ?? [], last = lastDue(today), next = nextDue(today);
  if (last >= TASK_START && !done.includes(last)) return { state: "open", day: last, next };
  if (last === today) return { state: "done", day: last, next };
  return { state: "next", day: next, next };
}
const short = (d, o = { weekday: "short", day: "numeric", month: "short" }) => sayDay(d, LANG, o);
function taskRow(ctx, m, wide) {
  const w = wash(ctx, m.today), on = w.state === "done";
  const line = w.state === "open" ? (w.day === m.today ? "Heute fällig" : "Seit " + short(w.day))
    : on ? "Erledigt · wieder " + short(w.next, { weekday: "short" })
    : w.day === m.today + 1 ? "Morgen" : "Am " + short(w.day);
  const words = VStack({ align: "leading", spacing: 2, ...LEFT }, t(TASK, 15, "semibold", on ? { color: S.gray } : {}),
    second(line + (wide ? " · jeden Mo. und Fr." : ""), 13, { color: w.state === "open" && w.day < m.today ? S.accent : S.gray }));
  if (w.state === "next") return HStack({ spacing: 10, height: 40, ...LEFT }, Icon("calendar", { font: 20, color: S.gray, width: 24, label: "Nächstes Mal" }), words);
  return Button({ action: "toggleWash", args: { day: w.day } }, HStack({ spacing: 10, height: 40, ...LEFT },
    Icon(on ? "check-circle" : "circle", { font: 20, style: on ? "fill" : "regular", color: on ? S.accent : S.ink, width: 24, label: on ? "Erledigt, " + TASK : "Nicht erledigt, " + TASK }), words));
}

// Der Knopf: öffnet die App.
const open = (label, h = 40, o = {}) => Link(APP, HStack({ spacing: 6, height: h, maxWidth: "infinity", background: S.ink, cornerRadius: "concentric", margin: { horizontal: -4, bottom: -4 }, ...o },
  t(label, 15, "semibold", { color: S.ground }), Icon("arrow-square-out", { font: 17, weight: "semibold", color: S.ground })));

// Der Monat als Kalender aus Punkten: vergangene Tage gefüllt, heute mit Ring.
function calendar(m, w, h) {
  const grid = monthGrid(m.p.year, m.p.month, 1), labels = weekdayLabels(LANG, 1);
  const cell = Math.floor(Math.min(w / 7, (h - 20) / grid.length));
  const cells = grid.flat(), data = cells.map(c => !c.inMonth ? null : c.day <= m.today ? 1 : 0);
  return VStack({ spacing: 4, width: cell * 7 },
    HStack({ spacing: 0 }, labels.map(l => second(l, 13, { width: cell, textAlign: "center", color: S.muted }))),
    Dots({ data, columns: 7, gap: 0.3, color: S.accent, empty: TRACK, today: cells.findIndex(c => c.day === m.today), width: cell * 7, height: cell * grid.length, label: "Tag " + m.p.n + " von " + m.dim }));
}

function head(m, font = 34) {
  return HStack({ align: "top", spacing: 8 }, hero("Ausgaben", m.name + " " + m.p.year, font, { minScale: 0.8 }), Spacer({ minLength: 0 }),
    Icon("wallet", { font: 20, style: "duotone", color: S.ink, fill: S.accent, width: 36, height: 36, background: S.well, cornerRadius: 12, label: "Geldbörse" }));
}

widget = {
  layout: 2,
  initialState: { washDone: [] },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    toggleWash(ctx, a) { const d = ctx.state.washDone ?? []; ctx.state.washDone = (d.includes(a.day) ? d.filter(x => x !== a.day) : [...d, a.day]).slice(-20); },
  },
  leftOut: { small: ["toggleWash"] },
  render(ctx) {
    const f = ctx.family, m = month(ctx), w = ctx.width - 40;
    const root = { ...S.root, align: "leading", spacing: 0 };
    const status = HStack({ spacing: 8, ...LEFT }, second("Tag " + m.p.n + " von " + m.dim, 13), Spacer({ minLength: 0 }), second(leftWords(m), 13));
    if (f === "small") { const due = wash(ctx, m.today).state === "open";
      return VStack(root,
      second("Ausgaben", 15), t(m.name, 20, "bold", { minScale: 0.8, accentable: true }),
      Spacer({ minLength: 6 }), bar(m, w, 6), Spacer({ minLength: 4, maxHeight: 4 }),
      due ? t(TASK, 13, "semibold", { color: S.accent }) : second(leftWords(m), 13),
      Spacer({ minLength: 8 }), open("Öffnen", 36)); }
    if (f === "medium") return VStack(root,
      HStack({ align: "bottom", spacing: 8, ...LEFT }, hero("Ausgaben", m.name + " " + m.p.year, 20), Spacer({ minLength: 0 }), second(leftWords(m), 15)),
      Spacer({ minLength: 8 }), bar(m, w), Spacer({ minLength: 12 }),
      HStack({ spacing: 8, ...LEFT }, taskRow(ctx, m, false), open("Öffnen", 40, { maxWidth: 104, width: 104, margin: { trailing: -4, bottom: -4 } })));
    if (f === "extraWide") {
      const col = (ctx.width - 40 - 32) / 2;
      return HStack({ ...root, align: "top", spacing: 32 },
        VStack({ align: "leading", spacing: 0, width: col, maxHeight: "infinity" }, head(m), Spacer({ minLength: 16 }), VStack({ spacing: 4 }, status, bar(m, col)), Spacer({ minLength: 16 }), taskRow(ctx, m, true), Spacer({ minLength: 12 }), open("Monatsausgaben öffnen")),
        VStack({ width: col, maxHeight: "infinity" }, calendar(m, col, ctx.height - 40)));
    }
    const xl = f === "extraLarge";
    const calH = xl ? 180 : ctx.height - 40 - 54 - 16 - 30 - 16 - 40 - 16 - 52;
    const top = [head(m), Spacer({ minLength: 16, maxHeight: 16 }), VStack({ spacing: 4 }, status, bar(m, w)), Spacer({ minLength: 16 }),
      HStack({ ...LEFT, frameAlign: "center" }, calendar(m, w, calH)), Spacer({ minLength: 12 }), taskRow(ctx, m, true), Spacer({ minLength: 12 })];
    if (!xl) return VStack(root, top, open("Monatsausgaben öffnen"));
    // Extra groß: dazu das Jahr in 12 Monaten.
    const months = daysFrom(0, 12).map(i => i + 1 < m.p.month ? 1 : i + 1 === m.p.month ? m.p.n / m.dim : 0);
    const year = VStack({ align: "leading", spacing: 6, ...LEFT },
      HStack({ spacing: 8, ...LEFT }, t("Jahr " + m.p.year, 15, "semibold"), Spacer({ minLength: 0 }), second("Monat " + m.p.month + " von 12", 13)),
      Dots({ data: months, columns: 12, gap: 0.3, shape: "rounded", color: S.accent, empty: TRACK, today: m.p.month - 1, maxWidth: "infinity", height: 22, label: "Monat " + m.p.month + " von 12" }));
    return VStack(root, top, year, Spacer({ minLength: 16 }), open("Monatsausgaben öffnen"));
  },
  extraWide: ctx => widget.render(ctx),
};
