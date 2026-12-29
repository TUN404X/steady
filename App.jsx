// Steady — personal productivity & habit dashboard (React + Tailwind + lucide-react)
// All data lives in localStorage under STORE_KEY. Turkish and English.
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  Brain, Target, Droplets, Moon, Timer, Repeat, BookOpen, Activity, PenLine, Flag,
  Plus, Minus, Play, Pause, RotateCcw, Check, X, ArrowRight, ListTodo, Trash2,
  Copy, Upload, Sparkles, Flame, CalendarDays, Pencil, ChevronLeft, ChevronRight, Network, Radar, Grid3x3, Hourglass, Wallet, PiggyBank, Users,
} from "lucide-react";

const STORE_KEY = "steady-dashboard-v1";
const TABS = ["today", "week", "money", "2027", "maps", "notes", "me"];

const STR = {
  en: {
    today: "Today", money: "Budget", week: "Week", maps: "Maps", notes: "Notes", me: "Me",
    dump: "Clear your head", dumpPh: "one thought per line", sort: "Sort it", dumpHint: "Start a line with ! to put it first. Ctrl/⌘ + Enter also sorts.",
    tags: ["study", "code", "home", "call", "idea"],
    top3: "Top 3 priorities", slots: ["The one thing", "Then this", "And this"],
    tasks: "Task list", addTask: "Add a task", noTasks: "Nothing waiting. Sorted thoughts beyond the top 3 land here.", promote: "Move to Top 3", remove: "Remove",
    water: "Water", cups: "cups", sleep: "Sleep", avg: "7-day average", focus: "Focus", min: "min", start: "Start", pause: "Pause", log: "Log and reset", focused: "focused today",
    habits: "Daily habits", addHabit: "Add a habit", doneToday: "today", streak: "day streak",
    reading: "Reading", pages: "pages", bookName: "Book title",
    checkin: "Check-in", mood: "Mood", energy: "Energy",
    moods: ["Rough", "Low", "Okay", "Good", "Great"], energies: ["Empty", "Low", "Steady", "High", "Full"],
    journal: "One line a day", journalQ: "What is worth remembering about today?", save: "Save", noEntries: "Your past lines will collect here.",
    steady: "STEADY", yearSub: "Small days, repeated.", half: "Run a half marathon",
    score: "Day score", daysTo: "days until 2027", dayOf: "day {n} of 2027", after: "2027 is complete",
    weekTitle: "Last 7 days", metric: "Metric", total: "Total", top3Done: "Top 3 done",
    goals: "2027 goals", addGoal: "Add a goal", quarters: ["Jan–Mar", "Apr–Jun", "Jul–Sep", "Oct–Dec"], theme: "Focus for this quarter",
    mapNew: "New map (a goal you want to break down)", step: "Add a step", mapsEmpty: "A map is one goal with its steps branching from it. Create your first above.",
    notesNew: "New note", noteTitle: "Title", noteBody: "Write here…", notesEmpty: "No notes yet.", search: "Search notes",
    profile: "Profile", name: "Your name", targets: "Daily targets", waterGoal: "Water (cups)", readGoal: "Reading (pages)",
    data: "Your data", dataInfo: "Everything is saved in this browser only. Copy a backup to move it elsewhere.",
    copy: "Copy backup", copied: "Copied", restore: "Restore from text", paste: "Paste a backup here", bad: "That text is not a valid backup.", restored: "Backup restored.",
    example: "Fill with example week", reset: "Erase all data", sure: "Click again to confirm", hello: "Hello",
    noSave: "This browser is blocking storage, so changes will be lost on reload.",
    planner: "Week plan", what: "What", day: "Day", time: "Time", weekly: "Every week", addPlan: "Add to plan", update: "Update", cancel: "Cancel", edit: "Edit", thisWeek: "This week", prev: "Previous week", next: "Next week", planHint: "Tap a plan to mark it done. Drag it to another day, or use the pencil.", added: "Added to calendar:", calHint: "Lines with a day or time (dentist tue 4pm, gym every mon wed 7am) go to the calendar.", todayPlan: "Today's plan", noPlan: "Nothing scheduled today.",
    back: "All maps", balance: "Life balance", areas: ["Health", "Study", "Career", "Money", "People", "Rest"], lowest: "Lowest right now:", heat: "2027, day by day", heatHint: "Each square is one day. It fills from 1 January as you use the dashboard.",
    toCal: "Add to calendar app", calNone: "No upcoming plans to export.", calSaved: "Calendar file saved. Open it to add the plans.", calFail: "This view cannot save files. Open the page in a browser and try again.", calNote: "Exports upcoming and weekly plans as an .ics file. It is a one-time copy: later changes do not sync.",
    review: "Weekly summary", lastWeek: "Last week", avgScore: "Average score", bestDay: "Best day", skipped: "Most skipped habit", missed: "missed {n} of {d} days", noneSkipped: "None, all kept", daysUsed: "days logged",
    question: "What should change next week?", answerPh: "One sentence is enough", saved: "Saved to Notes.", keptNote: "You edited this week's note, so it was left as it is.", noWeek: "Nothing logged in this week yet.", weekNote: "Week of", reviewReady: "Your weekly summary is ready",
    since: "Days since", sincePh: "Something you are quitting", restart: "Restart", best: "best", noSince: "Add a habit you want to leave behind to start counting.",
  },
  tr: {
    today: "Bugün", money: "Bütçe", week: "Hafta", maps: "Haritalar", notes: "Notlar", me: "Ben",
    dump: "Zihnini boşalt", dumpPh: "her satıra bir düşünce", sort: "Sırala", dumpHint: "Satırı ! ile başlatırsan öne geçer. Ctrl/⌘ + Enter da sıralar.",
    tags: ["ders", "kod", "ev", "ara", "fikir"],
    top3: "İlk 3 öncelik", slots: ["Tek önemli iş", "Sonra bu", "Bir de bu"],
    tasks: "Görev listesi", addTask: "Görev ekle", noTasks: "Bekleyen iş yok. İlk 3'e sığmayan düşünceler buraya düşer.", promote: "İlk 3'e taşı", remove: "Sil",
    water: "Su", cups: "bardak", sleep: "Uyku", avg: "7 günlük ortalama", focus: "Odak", min: "dk", start: "Başlat", pause: "Duraklat", log: "Kaydet ve sıfırla", focused: "bugün odaklanıldı",
    habits: "Günlük alışkanlıklar", addHabit: "Alışkanlık ekle", doneToday: "bugün", streak: "günlük seri",
    reading: "Okuma", pages: "sayfa", bookName: "Kitap adı",
    checkin: "Durum yoklaması", mood: "Ruh hali", energy: "Enerji",
    moods: ["Zor", "Düşük", "İdare eder", "İyi", "Harika"], energies: ["Boş", "Düşük", "Dengeli", "Yüksek", "Dolu"],
    journal: "Günde bir satır", journalQ: "Bugünden hatırlamaya değer ne var?", save: "Kaydet", noEntries: "Geçmiş satırların burada birikecek.",
    steady: "İSTİKRAR", yearSub: "Küçük günler, tekrar tekrar.", half: "Yarı maraton koş",
    score: "Gün puanı", daysTo: "gün sonra 2027", dayOf: "2027'nin {n}. günü", after: "2027 tamamlandı",
    weekTitle: "Son 7 gün", metric: "Ölçüm", total: "Toplam", top3Done: "Biten öncelik",
    goals: "2027 hedefleri", addGoal: "Hedef ekle", quarters: ["Oca–Mar", "Nis–Haz", "Tem–Eyl", "Eki–Ara"], theme: "Bu çeyreğin odağı",
    mapNew: "Yeni harita (parçalara ayırmak istediğin hedef)", step: "Adım ekle", mapsEmpty: "Harita, bir hedef ve ondan dallanan adımlardır. İlkini yukarıdan oluştur.",
    notesNew: "Yeni not", noteTitle: "Başlık", noteBody: "Buraya yaz…", notesEmpty: "Henüz not yok.", search: "Notlarda ara",
    profile: "Profil", name: "Adın", targets: "Günlük hedefler", waterGoal: "Su (bardak)", readGoal: "Okuma (sayfa)",
    data: "Verilerin", dataInfo: "Her şey yalnızca bu tarayıcıda saklanır. Başka yere taşımak için yedeği kopyala.",
    copy: "Yedeği kopyala", copied: "Kopyalandı", restore: "Metinden geri yükle", paste: "Yedeği buraya yapıştır", bad: "Bu metin geçerli bir yedek değil.", restored: "Yedek geri yüklendi.",
    example: "Örnek haftayla doldur", reset: "Tüm verileri sil", sure: "Onaylamak için tekrar tıkla", hello: "Merhaba",
    noSave: "Bu tarayıcı depolamayı engelliyor; sayfa yenilenince değişiklikler kaybolur.",
    planner: "Haftalık plan", what: "Ne", day: "Gün", time: "Saat", weekly: "Her hafta", addPlan: "Plana ekle", update: "Güncelle", cancel: "Vazgeç", edit: "Düzenle", thisWeek: "Bu hafta", prev: "Önceki hafta", next: "Sonraki hafta", planHint: "Bitti işaretlemek için plana dokun. Başka güne sürükle ya da kalemi kullan.", added: "Takvime eklendi:", calHint: "Gün ya da saat içeren satırlar (dişçi salı 16:00, spor her pzt çar 7:00) takvime gider.", todayPlan: "Bugünün planı", noPlan: "Bugün için plan yok.",
    back: "Tüm haritalar", balance: "Yaşam dengesi", areas: ["Sağlık", "Ders", "Kariyer", "Para", "İnsanlar", "Dinlenme"], lowest: "Şu an en düşük:", heat: "Gün gün 2027", heatHint: "Her kare bir gün. Paneli kullandıkça 1 Ocak'tan itibaren dolar.",
    toCal: "Takvime aktar", calNone: "Aktarılacak yaklaşan plan yok.", calSaved: "Takvim dosyası kaydedildi. Planları eklemek için dosyayı aç.", calFail: "Bu görünümde dosya kaydedilemiyor. Sayfayı tarayıcıda açıp tekrar dene.", calNote: "Yaklaşan ve haftalık planları .ics dosyası olarak verir. Tek seferlik kopyadır, sonraki değişiklikler eşitlenmez.",
    review: "Haftalık özet", lastWeek: "Geçen hafta", avgScore: "Ortalama puan", bestDay: "En iyi gün", skipped: "En çok atlanan alışkanlık", missed: "{d} günün {n} tanesinde atlandı", noneSkipped: "Yok, hepsi tutuldu", daysUsed: "gün kayıtlı",
    question: "Gelecek hafta ne değişsin?", answerPh: "Tek cümle yeter", saved: "Notlar'a kaydedildi.", keptNote: "Bu haftanın notunu elle değiştirdiğin için ona dokunulmadı.", noWeek: "Bu haftada henüz kayıt yok.", weekNote: "Hafta:", reviewReady: "Haftalık özetin hazır",
    since: "Kaç gün oldu", sincePh: "Bırakmak istediğin şey", restart: "Sıfırla", best: "en iyi", noSince: "Saymaya başlamak için bırakmak istediğin bir alışkanlık ekle.",
  },
};

/* ---------- dates ---------- */
const pad = (n) => String(n).padStart(2, "0");
const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d, 12); };
const shift = (k, n) => { const d = fromKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const last7 = (today) => Array.from({ length: 7 }, (_, i) => shift(today, i - 6));
const uid = () => Math.random().toString(36).slice(2, 9);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const NUM_TR = (v, lang) => new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-US", { maximumFractionDigits: 1 }).format(v);

/* ---------- state ---------- */
const emptyTop = () => [0, 1, 2].map(() => ({ text: "", done: false }));
const initial = () => ({
  lang: "en", name: "", waterGoal: 8, readGoal: 20, book: "Atomic Habits",
  lastDay: keyOf(new Date()), dump: "", top: emptyTop(), tasks: [], topLog: {},
  days: {}, // { date: {water, sleep, focus, pages, mood, energy} }
  habits: [
    { id: "h1", en: "Morning planning", tr: "Sabah planı", done: {} },
    { id: "h2", en: "Code for 30 minutes", tr: "30 dakika kod yaz", done: {} },
    { id: "h3", en: "Review lecture notes", tr: "Ders notlarını tekrar et", done: {} },
    { id: "h4", en: "Screens off by midnight", tr: "Gece yarısı ekranı kapat", done: {} },
  ],
  timer: { left: 0, total: 0, endAt: null },
  money: { months: {}, cats: [], limits: {}, fixed: [], debts: [], goals: [] }, reflections: {}, events: [], balance: [5, 5, 5, 5, 5, 5], quits: [], journal: {}, halfDone: false, goals: [], quarters: ["", "", "", ""], maps: [], notes: [],
});

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
// Accept saved/imported data only where its shape matches the defaults.
function sanitize(raw) {
  const base = initial();
  if (!isObj(raw)) return base;
  for (const k of Object.keys(base)) {
    const v = raw[k], d = base[k];
    if (v === undefined) continue;
    if (Array.isArray(d) ? Array.isArray(v) : isObj(d) ? isObj(v) : typeof v === typeof d) base[k] = v;
  }
  if (base.top.length !== 3) base.top = emptyTop();
  if (base.balance.length !== 6) base.balance = initial().balance;
  if (!STR[base.lang]) base.lang = "en";
  const empty = initial().money;
  for (const k of Object.keys(empty)) {
    const v = base.money[k];
    if (!(Array.isArray(empty[k]) ? Array.isArray(v) : isObj(v))) base.money[k] = empty[k];
  }
  for (const m of Object.values(base.money.months)) { if (!Array.isArray(m.income)) m.income = []; if (!Array.isArray(m.items)) m.items = []; }
  return base;
}
function load() {
  try { return sanitize(JSON.parse(localStorage.getItem(STORE_KEY))); } catch { return initial(); }
}

/* ---------- quick-entry parser (EN + TR) ---------- */
// Index = Date.getDay(). Full names always count; short forms need a time, "every"/"her", or end position.
const DAY_FULL = [["sunday", "pazar"], ["monday", "pazartesi"], ["tuesday", "salı"], ["wednesday", "çarşamba"], ["thursday", "perşembe"], ["friday", "cuma"], ["saturday", "cumartesi"]];
const DAY_SHORT = [["sun", "paz"], ["mon", "pzt"], ["tue", "sal"], ["wed", "çar"], ["thu", "per"], ["fri", "cum"], ["sat", "cmt"]];

export function parseLine(line, today) {
  let time = "";
  let rest = line.replace(/(^|\s)(?:(?:at|saat)\s+)?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)(?=\s|$)|(^|\s)(?:(?:at|saat)\s+)?([01]?\d|2[0-3]):([0-5]\d)(?=\s|$)/i,
    (m, a, h, min, ap, b, h24, m24) => {
      if (ap) {
        if (+h < 1 || +h > 12 || +(min || 0) > 59) return m;
        time = `${pad((+h % 12) + (ap.toLowerCase() === "pm" ? 12 : 0))}:${min || "00"}`;
      } else time = `${pad(+h24)}:${m24}`;
      return " ";
    });
  const words = rest.split(/\s+/).filter(Boolean);
  const low = words.map((w) => w.toLowerCase().replace(/i\u0307/g, "i").replace(/[,.]+$/, ""));
  const every = low.some((w) => w === "every" || w === "her");
  const days = [], used = new Set();
  let date = "";
  low.forEach((w, i) => {
    const full = DAY_FULL.findIndex((n) => n.includes(w));
    const short = DAY_SHORT.findIndex((n) => n.includes(w));
    const n = full >= 0 ? full : short >= 0 && (time || every || i === low.length - 1) ? short : -1;
    if (n >= 0) { days.push(n); used.add(i); }
    else if (w === "today" || w === "bugün") { date = today; used.add(i); }
    else if (w === "tomorrow" || w === "yarın") { date = shift(today, 1); used.add(i); }
    else if (every && (w === "day" || w === "gün")) { days.push(0, 1, 2, 3, 4, 5, 6); used.add(i); }
  });
  if (!time && !date && !days.length) return null;
  const title = words.filter((_, i) => !used.has(i) && !["every", "her", "on"].includes(low[i])).join(" ").trim();
  if (!title) return null;
  const repeat = every && days.length ? [...new Set(days)] : null;
  if (!date) {
    date = today;
    if (!repeat && days.length) while (fromKey(date).getDay() !== days[0]) date = shift(date, 1);
  }
  return { title, date, time, days: repeat };
}

const occurs = (e, k) => (e.days ? k >= e.date && e.days.includes(fromKey(k).getDay()) : e.date === k);
const eventsOn = (list, k) => list.filter((e) => occurs(e, k)).sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));

/* ---------- calendar export (.ics) ---------- */
const icsText = (v) => v.replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
const icsDate = (k) => k.replace(/-/g, "");
// The format limits lines to 75 bytes; Turkish letters take two.
function fold(line) {
  const enc = new TextEncoder();
  let out = "", size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 75) { out += "\r\n "; size = 1; }
    out += ch; size += n;
  }
  return out;
}
export function toICS(events, today, stamp = new Date()) {
  const list = events.filter((e) => (e.days ? e.days.length : e.date >= today));
  if (!list.length) return null;
  const BY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Steady//Dashboard//EN", "CALSCALE:GREGORIAN"];
  for (const e of list) {
    let start = e.date;
    if (e.days) while (!e.days.includes(fromKey(start).getDay())) start = shift(start, 1);
    lines.push("BEGIN:VEVENT", `UID:${e.id}@steady`, `DTSTAMP:${stamp.toISOString().replace(/[-:]|\.\d{3}/g, "")}`);
    if (e.time) {
      const [h, m] = e.time.split(":").map(Number);
      const end = h === 23 ? `${icsDate(shift(start, 1))}T00${pad(m)}00` : `${icsDate(start)}T${pad(h + 1)}${pad(m)}00`;
      lines.push(`DTSTART:${icsDate(start)}T${pad(h)}${pad(m)}00`, `DTEND:${end}`);
    } else lines.push(`DTSTART;VALUE=DATE:${icsDate(start)}`, `DTEND;VALUE=DATE:${icsDate(shift(start, 1))}`);
    if (e.days) lines.push(`RRULE:FREQ=WEEKLY;BYDAY=${e.days.map((n) => BY[n]).join(",")}`);
    lines.push(`SUMMARY:${icsText(e.title)}`, "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

// Inside claude.ai the viewer saves the file; elsewhere the browser downloads it.
async function saveFile(filename, data, type = "text/calendar;charset=utf-8") {
  if (window.claude?.use) {
    const downloads = await window.claude.use("downloads");
    if (!downloads) return "fail";
    try { await downloads.save({ filename, data }); return "ok"; }
    catch (e) { return e?.code === "declined" ? "" : "fail"; }
  }
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "ok";
}

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

/* ---------- primitives ---------- */
const focusRing = "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c5e0cd]";
const inputCls = `w-full min-w-0 rounded-lg bg-[#111c16] border border-[#2a4034] px-3 py-2 text-sm text-[#e8f2ec] placeholder-[#6f8a7b] ${focusRing}`;

function Card({ icon: Icon, title, right, className = "", children }) {
  return (
    <section className={`min-w-0 rounded-2xl bg-[#1a2b22] border border-[#2a4034] p-5 shadow-lg shadow-black/25 flex flex-col gap-4 ${className}`}>
      <header className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[#c5e0cd]">
          <Icon size={16} className="text-[#88b097]" aria-hidden /> {title}
        </h2>
        {right}
      </header>
      {children}
    </section>
  );
}
function Btn({ children, className = "", primary, ...p }) {
  const look = primary
    ? "bg-[#c5e0cd] text-[#111c16] hover:bg-white font-semibold"
    : "border border-[#2a4034] text-[#c5e0cd] hover:border-[#88b097] hover:bg-[#223a2d]";
  return (
    <button type="button" className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm transition disabled:opacity-40 disabled:pointer-events-none ${look} ${focusRing} ${className}`} {...p}>
      {children}
    </button>
  );
}
function Box({ on, onClick, label, round }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} aria-label={label} onClick={onClick}
      className={`shrink-0 grid place-items-center w-6 h-6 border-2 transition ${round ? "rounded-full" : "rounded-md"} ${on ? "bg-[#88b097] border-[#88b097] text-[#111c16]" : "border-[#4d6b5a] hover:border-[#c5e0cd]"} ${focusRing}`}>
      {on && <Check size={14} strokeWidth={3} />}
    </button>
  );
}
function Adder({ placeholder, onAdd }) {
  const [v, setV] = useState("");
  return (
    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (v.trim()) { onAdd(v.trim()); setV(""); } }}>
      <input className={inputCls} value={v} onChange={(e) => setV(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      <Btn type="submit" aria-label={placeholder}><Plus size={16} /></Btn>
    </form>
  );
}
const IconX = ({ onClick, label }) => (
  <button type="button" onClick={onClick} aria-label={label} title={label} className={`shrink-0 p-1 rounded text-[#6f8a7b] hover:text-[#f0b4a8] ${focusRing}`}><X size={14} /></button>
);

/* ---------- widgets ---------- */
function BrainDump({ className }) {
  const { s, up, t, today } = useApp();
  const [added, setAdded] = useState("");
  const sort = () => {
    const found = s.dump.split("\n").map((l) => parseLine(l.replace(/^!+\s*/, "").trim(), today)).filter(Boolean);
    setAdded(found.map((e) => e.title).join(", "));
    up((d) => {
    const lines = d.dump.split("\n").map((l) => l.trim()).filter(Boolean);
    lines.sort((a, b) => b.startsWith("!") - a.startsWith("!"));
    for (const line of lines) {
      const text = line.replace(/^!+\s*/, "");
      if (!text) continue;
      const plan = parseLine(text, today);
      if (plan) { d.events.push({ id: uid(), done: {}, ...plan }); continue; }
      const slot = d.top.find((x) => !x.text);
      if (slot) Object.assign(slot, { text, done: false });
      else d.tasks.push({ id: uid(), text, done: false });
    }
    d.dump = "";
    });
  };
  const addTag = (tag) => up((d) => { d.dump += (d.dump && !d.dump.endsWith("\n") ? "\n" : "") + `#${tag} `; });
  return (
    <Card icon={Brain} title={t.dump} className={className}>
      <textarea id="dump" rows={5} className={`${inputCls} resize-y flex-1`} placeholder={t.dumpPh} aria-label={t.dump}
        value={s.dump} onChange={(e) => up((d) => { d.dump = e.target.value; })}
        onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) sort(); }} />
      <p className="text-xs text-[#8aa596]">{t.dumpHint} {t.calHint}</p>
      {added && <p role="status" className="text-xs text-[#c5e0cd]">{t.added} {added}</p>}
      <div className="flex flex-wrap items-center gap-2">
        {t.tags.map((tag) => (
          <button key={tag} type="button" onClick={() => addTag(tag)} className={`rounded-full border border-[#2a4034] px-2.5 py-1 text-xs text-[#88b097] hover:border-[#88b097] ${focusRing}`}>#{tag}</button>
        ))}
        <Btn primary className="ml-auto" onClick={sort} disabled={!s.dump.trim()}>{t.sort} <ArrowRight size={15} /></Btn>
      </div>
    </Card>
  );
}

function TopThree({ className }) {
  const { s, up, t, today } = useApp();
  const toggle = (i) => up((d) => {
    d.top[i].done = !d.top[i].done;
    d.topLog[today] = d.top.filter((x) => x.done).length;
  });
  return (
    <Card icon={Target} title={t.top3} className={className}
      right={<span className="font-mono text-sm text-[#88b097]">{s.top.filter((x) => x.done).length}/3</span>}>
      <ol className="flex flex-col gap-3">
        {s.top.map((item, i) => (
          <li key={i} className={`flex items-center gap-3 rounded-xl border p-3 ${i === 0 ? "border-[#88b097] bg-[#203529]" : "border-[#2a4034]"}`}>
            <Box round on={item.done} label={t.slots[i]} onClick={() => item.text && toggle(i)} />
            <input className={`flex-1 min-w-0 bg-transparent text-sm placeholder-[#6f8a7b] ${focusRing} ${item.done ? "line-through text-[#6f8a7b]" : "text-[#e8f2ec]"}`}
              placeholder={t.slots[i]} aria-label={t.slots[i]} value={item.text}
              onChange={(e) => up((d) => { d.top[i].text = e.target.value; if (!e.target.value) d.top[i].done = false; d.topLog[today] = d.top.filter((x) => x.done).length; })} />
            {item.text && <IconX label={t.remove} onClick={() => up((d) => { d.top[i] = { text: "", done: false }; d.topLog[today] = d.top.filter((x) => x.done).length; })} />}
          </li>
        ))}
      </ol>
    </Card>
  );
}

function Tasks({ className }) {
  const { s, up, t } = useApp();
  const free = s.top.some((x) => !x.text);
  return (
    <Card icon={ListTodo} title={t.tasks} className={className} right={<span className="font-mono text-sm text-[#88b097]">{s.tasks.filter((x) => !x.done).length}</span>}>
      <Adder placeholder={t.addTask} onAdd={(text) => up((d) => { d.tasks.push({ id: uid(), text, done: false }); })} />
      {s.tasks.length === 0 ? <p className="text-sm text-[#8aa596]">{t.noTasks}</p> : (
        <ul className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
          {s.tasks.map((x) => (
            <li key={x.id} className="flex items-center gap-2.5">
              <Box on={x.done} label={x.text} onClick={() => up((d) => { const y = d.tasks.find((a) => a.id === x.id); y.done = !y.done; })} />
              <span className={`flex-1 min-w-0 break-words text-sm ${x.done ? "line-through text-[#6f8a7b]" : ""}`}>{x.text}</span>
              {free && !x.done && (
                <button type="button" title={t.promote} aria-label={t.promote} className={`p-1 text-[#88b097] hover:text-white ${focusRing}`}
                  onClick={() => up((d) => { const slot = d.top.find((a) => !a.text); slot.text = x.text; slot.done = false; d.tasks = d.tasks.filter((a) => a.id !== x.id); })}>
                  <Target size={14} />
                </button>
              )}
              <IconX label={t.remove} onClick={() => up((d) => { d.tasks = d.tasks.filter((a) => a.id !== x.id); })} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function Water({ className }) {
  const { s, day, setDay, t } = useApp();
  const n = day.water || 0, goal = s.waterGoal;
  const set = (v) => setDay({ water: clamp(v, 0, 30) });
  return (
    <Card icon={Droplets} title={t.water} className={className}>
      <p className="font-mono text-4xl text-[#c5e0cd]"><span data-testid="water">{n}</span><span className="text-xl text-[#6f8a7b]">/{goal}</span> <span className="font-sans text-sm text-[#8aa596]">{t.cups}</span></p>
      <div className="flex gap-1.5">
        {Array.from({ length: goal }, (_, i) => (
          <button key={i} type="button" aria-label={`${i + 1} ${t.cups}`} aria-pressed={i < n} onClick={() => set(n === i + 1 ? i : i + 1)}
            className={`h-10 flex-1 min-w-0 rounded-full border transition ${i < n ? "bg-[#88b097] border-[#88b097]" : "border-[#2a4034] bg-[#111c16] hover:border-[#88b097]"} ${focusRing}`} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 mt-auto">
        <Btn onClick={() => set(n - 1)} aria-label="-1"><Minus size={16} /></Btn>
        <Btn onClick={() => set(n + 1)} aria-label="+1"><Plus size={16} /></Btn>
      </div>
    </Card>
  );
}

function Sleep({ className }) {
  const { s, day, setDay, t, today, locale, lang } = useApp();
  const h = day.sleep || 0;
  const keys = last7(today);
  const logged = keys.map((k) => s.days[k]?.sleep || 0).filter(Boolean);
  const avg = logged.length ? logged.reduce((a, b) => a + b, 0) / logged.length : 0;
  const max = Math.max(10, ...keys.map((k) => s.days[k]?.sleep || 0));
  return (
    <Card icon={Moon} title={t.sleep} className={className}
      right={<span className="text-xs text-[#8aa596]">{t.avg} <b className="font-mono text-[#c5e0cd]">{NUM_TR(avg, lang)}h</b></span>}>
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-4xl text-[#c5e0cd]">{NUM_TR(h, lang)}<span className="text-xl text-[#6f8a7b]">h</span></p>
        <div className="flex gap-2">
          <Btn onClick={() => setDay({ sleep: clamp(h - 0.5, 0, 24) })} aria-label="-0.5h"><Minus size={16} /></Btn>
          <Btn onClick={() => setDay({ sleep: clamp(h + 0.5, 0, 24) })} aria-label="+0.5h"><Plus size={16} /></Btn>
        </div>
      </div>
      <div className="flex items-end gap-2 h-28 mt-auto">
        {keys.map((k) => {
          const v = s.days[k]?.sleep || 0;
          return (
            <div key={k} className="flex-1 h-full flex flex-col items-center gap-1" title={`${fromKey(k).toLocaleDateString(locale)}: ${NUM_TR(v, lang)}h`}>
              <div className="flex-1 w-full flex items-end rounded-md bg-[#111c16]">
                <div className={`w-full rounded-md transition-all ${k === today ? "bg-[#c5e0cd]" : "bg-[#88b097]/70"}`} style={{ height: `${(v / max) * 100}%` }} />
              </div>
              <span className="text-[10px] font-mono text-[#8aa596]">{fromKey(k).toLocaleDateString(locale, { weekday: lang === "tr" ? "short" : "narrow" })}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// Browsers only allow sound after a tap, so the audio context is opened on Start.
let audio;
const unlockSound = () => { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { audio = null; } };
function chime() {
  navigator.vibrate?.([200, 100, 200]);
  if (!audio) return;
  [0, 0.3, 0.6].forEach((at) => {
    const osc = audio.createOscillator(), gain = audio.createGain(), t0 = audio.currentTime + at;
    osc.frequency.value = 880; gain.gain.setValueAtTime(0.2, t0); gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25);
    osc.connect(gain).connect(audio.destination); osc.start(t0); osc.stop(t0 + 0.25);
  });
}

function Focus({ className }) {
  const { s, up, day, t, now } = useApp();
  const { left, total, endAt } = s.timer;
  const secs = endAt ? Math.max(0, Math.ceil((endAt - now.getTime()) / 1000)) : left;
  const R = 52, C = 2 * Math.PI * R;
  const frac = total ? secs / total : 0;
  const adjust = (m) => up((d) => {
    const cur = d.timer.endAt ? Math.max(0, Math.ceil((d.timer.endAt - Date.now()) / 1000)) : d.timer.left;
    const next = clamp(cur + m * 60, 0, 180 * 60);
    const spent = d.timer.total - cur;
    d.timer = { left: next, total: next ? spent + next : 0, endAt: d.timer.endAt && next ? Date.now() + next * 1000 : null };
  });
  const toggle = () => { if (!endAt) unlockSound(); up((d) => {
    if (d.timer.endAt) { d.timer.left = Math.max(0, Math.ceil((d.timer.endAt - Date.now()) / 1000)); d.timer.endAt = null; }
    else if (d.timer.left > 0) d.timer.endAt = Date.now() + d.timer.left * 1000;
  }); };
  const logReset = () => up((d) => {
    const cur = d.timer.endAt ? Math.max(0, Math.ceil((d.timer.endAt - Date.now()) / 1000)) : d.timer.left;
    const k = keyOf(new Date());
    d.days[k] = { ...d.days[k], focus: (d.days[k]?.focus || 0) + Math.floor((d.timer.total - cur) / 60) };
    d.timer = { left: 0, total: 0, endAt: null };
  });
  return (
    <Card icon={Timer} title={t.focus} className={className}>
      <div className="relative mx-auto w-36 h-36">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r={R} fill="none" stroke="#111c16" strokeWidth="8" />
          <circle cx="60" cy="60" r={R} fill="none" stroke="#88b097" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} opacity={frac ? 1 : 0} />
        </svg>
        <div className="absolute inset-0 grid place-items-center font-mono text-[#c5e0cd]">
          {endAt || secs % 60 ? <span className="text-3xl">{pad(Math.floor(secs / 60))}:{pad(secs % 60)}</span>
            : <span className="text-3xl">{secs / 60} <small className="text-base text-[#8aa596]">{t.min}</small></span>}
        </div>
      </div>
      <div className="flex justify-center gap-2">
        <Btn onClick={() => adjust(-10)} className="font-mono">-10</Btn>
        <Btn primary onClick={toggle} disabled={!secs}>{endAt ? <><Pause size={15} />{t.pause}</> : <><Play size={15} />{t.start}</>}</Btn>
        <Btn onClick={() => adjust(10)} className="font-mono">+10</Btn>
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-[#8aa596]">
        <span><b className="font-mono text-[#c5e0cd]">{day.focus || 0} {t.min}</b> {t.focused}</span>
        {total > 0 && <button type="button" onClick={logReset} className={`inline-flex items-center gap-1 text-[#88b097] hover:text-white ${focusRing}`}><RotateCcw size={12} />{t.log}</button>}
      </div>
    </Card>
  );
}

function streakOf(done, today) {
  let k = done[today] ? today : shift(today, -1), n = 0;
  while (done[k]) { n++; k = shift(k, -1); }
  return n;
}

function Habits({ className }) {
  const { s, up, t, today, lang, locale } = useApp();
  const keys = last7(today);
  return (
    <Card icon={Repeat} title={t.habits} className={className}
      right={<span className="font-mono text-sm text-[#88b097]">{s.habits.filter((h) => h.done[today]).length}/{s.habits.length} <span className="font-sans text-xs">{t.doneToday}</span></span>}>
      <ul className="flex flex-col divide-y divide-[#2a4034]">
        {s.habits.map((h) => {
          const name = h.name || h[lang];
          const streak = streakOf(h.done, today);
          return (
            <li key={h.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5">
              <span className="flex-1 min-w-[9rem] text-sm">{name}
                {streak > 1 && <span className="ml-2 inline-flex items-center gap-0.5 font-mono text-xs text-[#88b097]" title={`${streak} ${t.streak}`}><Flame size={11} />{streak}</span>}
              </span>
              <span className="flex gap-1.5">
                {keys.map((k) => {
                  const on = !!h.done[k];
                  const label = fromKey(k).toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "short" });
                  return (
                    <button key={k} type="button" title={label} aria-label={`${name}, ${label}`} aria-pressed={on}
                      onClick={() => up((d) => { const x = d.habits.find((a) => a.id === h.id); if (on) delete x.done[k]; else x.done[k] = true; })}
                      className={`w-5 h-5 rounded-full border-2 transition ${on ? "bg-[#88b097] border-[#88b097]" : "border-[#3d5a49] hover:border-[#c5e0cd]"} ${k === today ? "ring-1 ring-offset-2 ring-offset-[#1a2b22] ring-[#c5e0cd]" : ""} ${focusRing}`} />
                  );
                })}
              </span>
              <IconX label={t.remove} onClick={() => up((d) => { d.habits = d.habits.filter((a) => a.id !== h.id); })} />
            </li>
          );
        })}
      </ul>
      <Adder placeholder={t.addHabit} onAdd={(name) => up((d) => { d.habits.push({ id: uid(), name, done: {} }); })} />
    </Card>
  );
}

function Reading({ className }) {
  const { s, up, day, setDay, t } = useApp();
  const p = day.pages || 0, goal = s.readGoal;
  return (
    <Card icon={BookOpen} title={t.reading} className={className}>
      <input className={`bg-transparent text-lg font-semibold w-full ${focusRing}`} value={s.book} aria-label={t.bookName} placeholder={t.bookName} onChange={(e) => up((d) => { d.book = e.target.value; })} />
      <p className="font-mono text-5xl text-[#c5e0cd]"><span data-testid="pages">{p}</span><span className="text-xl text-[#6f8a7b]"> / {goal}</span> <span className="font-sans text-sm text-[#8aa596]">{t.pages}</span></p>
      <div className="h-2.5 rounded-full bg-[#111c16] overflow-hidden" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={goal}>
        <div className="h-full bg-[#88b097] transition-all" style={{ width: `${Math.min(100, (p / goal) * 100)}%` }} />
      </div>
      <div className="grid grid-cols-4 gap-2 mt-auto">
        {[-5, -1, 1, 5].map((n) => <Btn key={n} className="font-mono" onClick={() => setDay({ pages: clamp(p + n, 0, 999) })}>{n > 0 ? `+${n}` : n}</Btn>)}
      </div>
    </Card>
  );
}

function CheckIn({ className }) {
  const { day, setDay, t } = useApp();
  return (
    <Card icon={Activity} title={t.checkin} className={className}>
      {[["mood", t.mood, t.moods], ["energy", t.energy, t.energies]].map(([key, label, names]) => (
        <div key={key} className="flex flex-col gap-2">
          <div className="flex justify-between text-sm"><span className="text-[#8aa596]">{label}</span><span className="text-[#c5e0cd] font-medium">{day[key] ? names[day[key] - 1] : "—"}</span></div>
          <div className="flex items-end gap-1.5 h-12">
            {names.map((n, i) => (
              <button key={n} type="button" title={n} aria-label={`${label}: ${n}`} aria-pressed={day[key] === i + 1}
                onClick={() => setDay({ [key]: day[key] === i + 1 ? 0 : i + 1 })} className={`group flex-1 h-full flex items-end rounded ${focusRing}`}>
                <span className={`w-full rounded transition ${i < (day[key] || 0) ? "bg-[#88b097]" : "bg-[#2a4034] group-hover:bg-[#3d5a49]"}`} style={{ height: `${36 + i * 16}%` }} />
              </button>
            ))}
          </div>
        </div>
      ))}
    </Card>
  );
}

function Journal({ className }) {
  const { s, up, t, today, locale } = useApp();
  const [v, setV] = useState(s.journal[today] || "");
  useEffect(() => { setV(s.journal[today] || ""); }, [today, s.journal[today]]);
  const entries = Object.entries(s.journal).sort((a, b) => b[0].localeCompare(a[0]));
  return (
    <Card icon={PenLine} title={t.journal} className={className}>
      <label htmlFor="journal" className="text-sm text-[#8aa596]">{t.journalQ}</label>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); up((d) => { if (v.trim()) d.journal[today] = v.trim(); else delete d.journal[today]; }); }}>
        <input id="journal" className={inputCls} value={v} onChange={(e) => setV(e.target.value)} />
        <Btn type="submit" primary>{t.save}</Btn>
      </form>
      {entries.length === 0 ? <p className="text-sm text-[#8aa596]">{t.noEntries}</p> : (
        <ul className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
          {entries.map(([k, text]) => (
            <li key={k} className="flex items-start gap-3 text-sm border-t border-[#2a4034] pt-2">
              <time className="shrink-0 font-mono text-xs text-[#88b097] pt-0.5">{fromKey(k).toLocaleDateString(locale, { day: "2-digit", month: "short" })}</time>
              <span className="flex-1 min-w-0 break-words">{text}</span>
              <IconX label={t.remove} onClick={() => up((d) => { delete d.journal[k]; })} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function YearCard({ className }) {
  const { s, up, t, today } = useApp();
  const start = fromKey("2027-01-01"), diff = Math.round((fromKey(today) - start) / 864e5);
  const line = diff < 0 ? `${-diff} ${t.daysTo}` : diff < 365 ? t.dayOf.replace("{n}", diff + 1) : t.after;
  return (
    <section className={`rounded-2xl p-6 bg-gradient-to-br from-[#c5e0cd] to-[#88b097] text-[#111c16] flex flex-col justify-between gap-6 ${className}`}>
      <div className="flex justify-between items-center text-xs font-semibold"><Flag size={18} aria-hidden /><span className="font-mono">{line}</span></div>
      <div>
        <p className="text-4xl font-bold tracking-tight leading-none"><span className="font-mono">2027</span> {t.steady}</p>
        <p className="mt-2 text-sm">{t.yearSub}</p>
      </div>
      <label className="flex items-center gap-3 rounded-xl bg-[#111c16]/10 p-3 cursor-pointer text-sm font-semibold">
        <input type="checkbox" className="w-5 h-5 accent-[#111c16] [color-scheme:light]" checked={s.halfDone} onChange={() => up((d) => { d.halfDone = !d.halfDone; })} />
        <span className={s.halfDone ? "line-through" : ""}>{t.half}</span>
      </label>
    </section>
  );
}

/* ---------- planner, streaks, map, balance, heatmap ---------- */
const toggleEvent = (up, id, k) => up((d) => { const e = d.events.find((x) => x.id === id); if (e.done[k]) delete e.done[k]; else e.done[k] = true; });

function TodayPlan({ className }) {
  const { s, up, t, today } = useApp();
  const list = eventsOn(s.events, today);
  return (
    <Card icon={CalendarDays} title={t.todayPlan} className={className} right={<a href="#week" className={`text-xs text-[#88b097] hover:text-white ${focusRing}`}>{t.planner} →</a>}>
      {list.length === 0 ? <p className="text-sm text-[#8aa596]">{t.noPlan}</p> : (
        <ul className="flex flex-col gap-2 max-h-56 overflow-y-auto">
          {list.map((e) => (
            <li key={e.id} className="flex items-center gap-2.5 text-sm">
              <Box on={!!e.done[today]} label={e.title} onClick={() => toggleEvent(up, e.id, today)} />
              <span className="font-mono text-xs text-[#88b097] w-11">{e.time || "—"}</span>
              <span className={`flex-1 min-w-0 break-words ${e.done[today] ? "line-through text-[#6f8a7b]" : ""}`}>{e.title}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function Planner() {
  const { s, up, t, today, locale } = useApp();
  const [offset, setOffset] = useState(0);
  const monday = shift(today, -((fromKey(today).getDay() + 6) % 7) + offset * 7);
  const keys = Array.from({ length: 7 }, (_, i) => shift(monday, i));
  const blank = { id: "", title: "", date: today, time: "", weekly: false };
  const [f, setF] = useState(blank);
  const [calMsg, setCalMsg] = useState("");
  const exportCal = async () => {
    const ics = toICS(s.events, today);
    if (!ics) return setCalMsg("calNone");
    const result = await saveFile("steady-plan.ics", ics);
    setCalMsg(result === "ok" ? "calSaved" : result === "fail" ? "calFail" : "");
  };
  const submit = (ev) => {
    ev.preventDefault();
    if (!f.title.trim() || !f.date) return;
    up((d) => {
      const old = d.events.find((x) => x.id === f.id);
      const dow = fromKey(f.date).getDay();
      const days = !f.weekly ? null : old?.days && old.date === f.date ? old.days : [dow];
      const next = { id: f.id || uid(), title: f.title.trim(), date: f.date, time: f.time, days, done: old?.done || {} };
      if (old) Object.assign(old, next); else d.events.push(next);
    });
    setF({ ...blank, date: f.date });
  };
  const drop = (ev, to) => {
    ev.preventDefault();
    const [id, from] = ev.dataTransfer.getData("text/plain").split("|");
    if (!from || from === to) return;
    up((d) => {
      const e = d.events.find((x) => x.id === id);
      if (!e) return;
      if (e.days) {
        const a = fromKey(from).getDay(), b = fromKey(to).getDay();
        e.days = [...new Set(e.days.map((n) => (n === a ? b : n)))];
        if (to < e.date) e.date = to;
      } else e.date = to;
    });
  };
  return (
    <Card icon={CalendarDays} title={t.planner} right={
      <div className="flex gap-1">
        <Btn onClick={() => setOffset(offset - 1)} aria-label={t.prev}><ChevronLeft size={14} /></Btn>
        <Btn onClick={() => setOffset(0)}>{t.thisWeek}</Btn>
        <Btn onClick={() => setOffset(offset + 1)} aria-label={t.next}><ChevronRight size={14} /></Btn>
      </div>}>
      <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
        <input className={`${inputCls} !w-auto flex-1 basis-48`} placeholder={t.what} aria-label={t.what} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        <input type="date" className={`${inputCls} !w-auto`} aria-label={t.day} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
        <input type="time" className={`${inputCls} !w-auto`} aria-label={t.time} value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} />
        <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" className="accent-[#88b097]" checked={f.weekly} onChange={(e) => setF({ ...f, weekly: e.target.checked })} />{t.weekly}</label>
        <Btn type="submit" primary>{f.id ? t.update : t.addPlan}</Btn>
        {f.id && <Btn onClick={() => setF(blank)}>{t.cancel}</Btn>}
      </form>
      <div className="grid gap-2 grid-cols-1 md:grid-cols-7">
        {keys.map((k) => (
          <div key={k} data-day={k} onDragOver={(e) => e.preventDefault()} onDrop={(e) => drop(e, k)}
            className={`min-w-0 rounded-xl border p-2 flex flex-col gap-1.5 md:min-h-[14rem] ${k === today ? "border-[#88b097] bg-[#203529]" : "border-[#2a4034]"}`}>
            <p className="text-xs font-semibold text-[#8aa596]">{fromKey(k).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" })}</p>
            {eventsOn(s.events, k).map((e) => (
              <div key={e.id} draggable onDragStart={(ev) => ev.dataTransfer.setData("text/plain", `${e.id}|${k}`)} className="rounded-lg bg-[#111c16] border border-[#2a4034] p-2">
                <button type="button" aria-pressed={!!e.done[k]} onClick={() => toggleEvent(up, e.id, k)} className={`block w-full text-left text-xs ${focusRing}`}>
                  <span className="font-mono text-[#88b097]">{e.time}{e.days ? " ↻" : ""}</span>
                  <span className={`block break-words ${e.done[k] ? "line-through text-[#6f8a7b]" : ""}`}>{e.title}</span>
                </button>
                <div className="flex justify-end">
                  <button type="button" aria-label={t.edit} className={`p-1 text-[#6f8a7b] hover:text-white ${focusRing}`} onClick={() => setF({ id: e.id, title: e.title, date: e.days ? e.date : k, time: e.time, weekly: !!e.days })}><Pencil size={12} /></button>
                  <IconX label={t.remove} onClick={() => { if (f.id === e.id) setF(blank); up((d) => { d.events = d.events.filter((x) => x.id !== e.id); }); }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="text-xs text-[#8aa596]">{t.planHint}</p>
      <div className="flex flex-wrap items-center gap-3 border-t border-[#2a4034] pt-4">
        <Btn primary onClick={exportCal}><CalendarDays size={15} />{t.toCal}</Btn>
        <p className="flex-1 basis-60 min-w-0 text-xs text-[#8aa596]">{t.calNote}</p>
        {calMsg && <p role="status" className="w-full text-sm text-[#c5e0cd]">{t[calMsg]}</p>}
      </div>
    </Card>
  );
}

const daysBetween = (a, b) => Math.round((fromKey(b) - fromKey(a)) / 864e5);

function Since({ className }) {
  const { s, up, t, today } = useApp();
  return (
    <Card icon={Hourglass} title={t.since} className={className}>
      {s.quits.length === 0 && <p className="text-sm text-[#8aa596]">{t.noSince}</p>}
      <ul className="flex flex-col gap-2">
        {s.quits.map((q) => {
          const n = Math.max(0, daysBetween(q.since, today));
          return (
            <li key={q.id} className="flex items-center gap-3">
              <span className="font-mono text-3xl text-[#c5e0cd] w-14">{n}</span>
              <span className="flex-1 min-w-0 text-sm break-words">{q.name}<span className="block text-xs text-[#8aa596]">{t.best} {Math.max(q.best, n)}</span></span>
              <Btn onClick={() => up((d) => { const x = d.quits.find((a) => a.id === q.id); x.best = Math.max(x.best, n); x.since = today; })}>{t.restart}</Btn>
              <IconX label={t.remove} onClick={() => up((d) => { d.quits = d.quits.filter((a) => a.id !== q.id); })} />
            </li>
          );
        })}
      </ul>
      <Adder placeholder={t.sincePh} onAdd={(name) => up((d) => { d.quits.push({ id: uid(), name, since: today, best: 0 }); })} />
    </Card>
  );
}

const around = (i, n, r, c = 50) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };

function Orbit({ center, nodes }) {
  return (
    <div className="relative w-full max-w-xl mx-auto aspect-square">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden>
        {nodes.map((n, i) => { const [x, y] = around(i, nodes.length, 37); return <line key={n.id} x1="50" y1="50" x2={x} y2={y} stroke="#3d5a49" strokeWidth="0.5" />; })}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] rounded-full bg-[#c5e0cd] text-[#111c16] grid place-items-center text-center p-2 text-xs sm:text-base font-bold overflow-hidden break-words">{center}</div>
      {nodes.map((n, i) => {
        const [x, y] = around(i, nodes.length, 37);
        return (
          <button key={n.id} type="button" onClick={n.onClick} title={n.label} style={{ left: `${x}%`, top: `${y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-[21%] h-[21%] rounded-full border-2 p-1 text-[10px] sm:text-xs overflow-hidden break-words transition hover:border-[#c5e0cd] ${n.done ? "bg-[#88b097] border-[#88b097] text-[#111c16]" : "bg-[#1a2b22] border-[#3d5a49]"} ${focusRing}`}>
            <span className="line-clamp-3">{n.label}</span>{n.sub && <span className="block font-mono opacity-70">{n.sub}</span>}
          </button>
        );
      })}
    </div>
  );
}

function Balance() {
  const { s, up, t } = useApp();
  const pts = (r) => r.map((v, i) => around(i, 6, v * 3.4).join(",")).join(" ");
  const low = s.balance.indexOf(Math.min(...s.balance));
  return (
    <Card icon={Radar} title={t.balance} className="lg:col-span-2">
      <div className="grid gap-6 md:grid-cols-2 items-center">
        <svg viewBox="-12 0 124 100" className="w-full max-w-sm mx-auto" role="img" aria-label={t.balance}>
          {[2.5, 5, 7.5, 10].map((v) => <polygon key={v} points={pts(Array(6).fill(v))} fill="none" stroke="#2a4034" strokeWidth="0.5" />)}
          <polygon points={pts(s.balance)} fill="rgba(136,176,151,0.35)" stroke="#c5e0cd" strokeWidth="1" />
          {t.areas.map((a, i) => { const [x, y] = around(i, 6, 42); return <text key={a} x={x} y={y} fontSize="4.5" fill="#8aa596" textAnchor="middle" dominantBaseline="middle">{a}</text>; })}
        </svg>
        <div className="flex flex-col gap-3">
          {t.areas.map((a, i) => (
            <label key={a} className="flex items-center gap-3 text-sm"><span className="w-24">{a}</span>
              <input type="range" min={1} max={10} className="flex-1 min-w-0 accent-[#88b097]" value={s.balance[i]} onChange={(e) => up((d) => { d.balance[i] = +e.target.value; })} />
              <span className="font-mono w-6 text-right text-[#c5e0cd]">{s.balance[i]}</span>
            </label>
          ))}
          {new Set(s.balance).size > 1 && <p className="text-sm text-[#8aa596]">{t.lowest} <b className="text-[#c5e0cd]">{t.areas[low]}</b></p>}
        </div>
      </div>
    </Card>
  );
}

function Heatmap() {
  const { s, t, today, locale } = useApp();
  const first = "2027-01-01";
  const lead = (fromKey(first).getDay() + 6) % 7;
  return (
    <Card icon={Grid3x3} title={t.heat} className="lg:col-span-2">
      <div className="overflow-x-auto">
        <div className="grid grid-rows-[repeat(7,12px)] grid-flow-col auto-cols-[12px] gap-[3px] w-max">
          {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
          {Array.from({ length: 365 }, (_, i) => {
            const k = shift(first, i), v = k <= today ? scoreOf(s, k) : 0;
            return <span key={k} title={`${fromKey(k).toLocaleDateString(locale)}: ${v}%`} className="rounded-[3px]" style={{ background: v ? `rgba(197,224,205,${0.25 + v * 0.0075})` : "#24382d" }} />;
          })}
        </div>
      </div>
      <p className="text-xs text-[#8aa596]">{t.heatHint}</p>
    </Card>
  );
}

/* ---------- weekly summary ---------- */
const mondayOf = (k) => shift(k, -((fromKey(k).getDay() + 6) % 7));

function weekSummary(s, monday, today) {
  const keys = Array.from({ length: 7 }, (_, i) => shift(monday, i)).filter((k) => k <= today);
  const used = keys.filter((k) => scoreOf(s, k) > 0 || Object.values(s.days[k] || {}).some(Boolean));
  if (!used.length) return null;
  const scores = used.map((k) => scoreOf(s, k));
  const best = used[scores.indexOf(Math.max(...scores))];
  // Today is still in progress, so it does not count as a miss when there are other days.
  const past = used.filter((k) => k !== today);
  const base = past.length ? past : used;
  let skipped = null;
  for (const h of s.habits) {
    const n = base.filter((k) => !h.done[k]).length;
    if (n && (!skipped || n > skipped.n)) skipped = { h, n };
  }
  return { avg: Math.round(scores.reduce((a, b) => a + b, 0) / used.length), best, bestScore: Math.max(...scores), skipped, days: used.length, of: base.length };
}

function summaryLines(s, monday, today, t, locale) {
  const w = weekSummary(s, monday, today);
  if (!w) return null;
  const skipped = w.skipped ? `${w.skipped.h.name || w.skipped.h[s.lang]} (${t.missed.replace("{n}", w.skipped.n).replace("{d}", w.of)})` : s.habits.length ? t.noneSkipped : "—";
  return [
    [t.avgScore, `${w.avg}% · ${w.days} ${t.daysUsed}`],
    [t.bestDay, `${fromKey(w.best).toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "short" })} (${w.bestScore}%)`],
    [t.skipped, skipped],
  ];
}

// Creates or refreshes the week's note. A note the user has edited by hand is never overwritten.
function saveWeekNote(d, monday, today, t, locale) {
  const lines = summaryLines(d, monday, today, t, locale);
  const answer = (d.reflections[monday] || "").trim();
  if (!lines && !answer) return;
  const body = [...(lines || []).map(([a, b]) => `${a}: ${b}`), ...(answer ? [`${t.question} ${answer}`] : [])].join("\n");
  const title = `${t.weekNote} ${fromKey(monday).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}`;
  const id = `week-${monday}`;
  const note = d.notes.find((n) => n.id === id);
  if (!note) d.notes.unshift({ id, title, body, auto: body });
  else if (note.body === note.auto) Object.assign(note, { title, body, auto: body });
}

function WeeklyReview() {
  const { s, up, t, today, locale } = useApp();
  const current = mondayOf(today), previous = shift(current, -7);
  const [last, setLast] = useState(() => fromKey(today).getDay() !== 0 && !!weekSummary(s, previous, today));
  const monday = last ? previous : current;
  const lines = summaryLines(s, monday, today, t, locale);
  const note = s.notes.find((n) => n.id === `week-${monday}`);
  const answer = s.reflections[monday] || "";
  return (
    <Card icon={Sparkles} title={t.review} right={
      <div className="flex gap-1" role="group">
        {[[true, t.lastWeek], [false, t.thisWeek]].map(([v, label]) => (
          <Btn key={label} aria-pressed={last === v} className={last === v ? "!bg-[#2a4034]" : ""} onClick={() => setLast(v)}>{label}</Btn>
        ))}
      </div>}>
      {!lines ? <p className="text-sm text-[#8aa596]">{t.noWeek}</p> : (
        <>
          <dl className="grid gap-3 sm:grid-cols-3">
            {lines.map(([label, value]) => (
              <div key={label} className="min-w-0 rounded-xl border border-[#2a4034] p-3">
                <dt className="text-xs text-[#8aa596]">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#c5e0cd] break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <label className="flex flex-col gap-2 text-sm">{t.question}
            <textarea rows={2} className={`${inputCls} resize-y`} placeholder={t.answerPh} value={answer}
              onChange={(e) => up((d) => { d.reflections[monday] = e.target.value; saveWeekNote(d, monday, today, t, locale); })} />
          </label>
          {note && <p role="status" className="text-xs text-[#8aa596]">{note.body === note.auto ? t.saved : t.keptNote}</p>}
        </>
      )}
    </Card>
  );
}

/* ---------- budget ---------- */
const BSTR = {
  en: {
    remaining: "Left", income: "Income", spent: "Spent", perDay: "Can spend per day", gift: "Gift money (not counted)",
    addIncome: "Add income", incomeName: "Allowance, scholarship, salary…", amount: "Amount", desc: "What did you buy?", date: "Date", category: "Category",
    pay: "Payment", card: "Card", cash: "Cash", giftPay: "Gift", add: "Add", save: "Update", cancel: "Cancel", quick: "Quick entry: kunefe 80 cash", quickBad: "Write what and how much, for example: kunefe 80",
    list: "Spending", sort: "Sort", sorts: ["Newest first", "Oldest first", "By category", "Highest first", "Lowest first"], all: "All", search: "Search", empty: "No spending here yet.", undo: "Undo", removed: "Removed",
    byCat: "Categories", limit: "Limit", over: "over the limit", byPay: "Payment types", daily: "Day by day", vsPrev: "Last month",
    fixed: "Fixed expenses", fixedHint: "Phone bill, dorm, Spotify… Save once, add to any month with one tap.", addMonth: "Add to month", added: "Added", dayOfMonth: "Day", saveFixed: "Save",
    debts: "Debts", who: "Who", iOwe: "I owe", owesMe: "Owes me", settle: "Settled", goals: "Savings goals", goalName: "Saving for", target: "Target", deposit: "Add money",
    newMonth: "New month", newCat: "New category", tools: "Import and export", importHint: "Copy the rows from your sheet (Date, Category, What, Amount, Payment) and paste here, or pick a CSV file. Rows already added are skipped.",
    importBtn: "Import rows", file: "Pick CSV file", imported: "{n} rows added, {s} skipped. Check the month total against your sheet.", exportBtn: "Export month (CSV)", exported: "File saved.", exportFail: "This view cannot save files.",
    delMonth: "Delete this month", delSure: "{n} entries will go. Tap again to delete", monthGone: "{m} deleted", noIncome: "Add income to see it", top: "Highest days", dayAvg: "Average per spending day", aboveAvg: "Above average", tapDay: "Tap a bar or a day to see what you bought.", noSpend: "No spending on this day.", withdraw: "Take out", delCat: "Delete category (entries move to Shopping (fun))",
    budget: "Budget", today: "Spent today", open: "Open budget", quickAdd: "Add spending",
  },
  tr: {
    remaining: "Kalan", income: "Gelir", spent: "Harcanan", perDay: "Günlük harcayabileceğin", gift: "Jest para (toplama girmez)",
    addIncome: "Gelir ekle", incomeName: "Harçlık, burs, maaş…", amount: "Tutar", desc: "Ne aldın?", date: "Tarih", category: "Kategori",
    pay: "Ödeme", card: "Kart", cash: "Nakit", giftPay: "Jest", add: "Ekle", save: "Güncelle", cancel: "Vazgeç", quick: "Hızlı giriş: künefe 80 nakit", quickBad: "Ne aldığını ve tutarı yaz, örneğin: künefe 80",
    list: "Harcamalar", sort: "Sırala", sorts: ["Yeniden eskiye", "Eskiden yeniye", "Kategoriye göre", "Tutar: çoktan aza", "Tutar: azdan çoğa"], all: "Hepsi", search: "Ara", empty: "Bu ayda henüz harcama yok.", undo: "Geri al", removed: "Silindi",
    byCat: "Kategoriler", limit: "Limit", over: "limit aşıldı", byPay: "Ödeme türleri", daily: "Gün gün", vsPrev: "Geçen ay",
    fixed: "Sabit giderler", fixedHint: "Telefon, yurt, Spotify… Bir kez kaydet, istediğin aya tek dokunuşla ekle.", addMonth: "Aya ekle", added: "Eklendi", dayOfMonth: "Gün", saveFixed: "Kaydet",
    debts: "Borç / alacak", who: "Kim", iOwe: "Borcum", owesMe: "Alacağım", settle: "Ödendi", goals: "Birikim hedefleri", goalName: "Ne için", target: "Hedef", deposit: "Para ekle",
    newMonth: "Yeni ay", newCat: "Yeni kategori", tools: "İçe ve dışa aktar", importHint: "Tablondaki satırları (Tarih, Kategori, Ne aldın, Tutar, Ödeme) kopyalayıp buraya yapıştır ya da CSV dosyası seç. Daha önce eklenen satırlar atlanır.",
    importBtn: "Satırları aktar", file: "CSV dosyası seç", imported: "{n} satır eklendi, {s} atlandı. Ayın toplamını tablonla karşılaştır.", exportBtn: "Ayı dışa aktar (CSV)", exported: "Dosya kaydedildi.", exportFail: "Bu görünümde dosya kaydedilemiyor.",
    delMonth: "Bu ayı sil", delSure: "{n} kayıt silinecek. Silmek için tekrar dokun", monthGone: "{m} silindi", noIncome: "Görmek için gelir ekle", top: "En çok harcadığın günler", dayAvg: "Harcama yapılan günlerin ortalaması", aboveAvg: "Ortalamanın üstü", tapDay: "Ne aldığını görmek için bir çubuğa ya da güne dokun.", noSpend: "Bu günde harcama yok.", withdraw: "Çek", delCat: "Kategoriyi sil (kayıtlar Alışveriş (Keyfi) olur)",
    budget: "Bütçe", today: "Bugün harcanan", open: "Bütçeyi aç", quickAdd: "Harcama ekle",
  },
};
const CATS = [
  { id: "need", en: "Shopping (need)", tr: "Alışveriş (İhtiyaç)", color: "#c9b458" },
  { id: "want", en: "Shopping (fun)", tr: "Alışveriş (Keyfi)", color: "#e07a6c" },
  { id: "food", en: "Food + coffee", tr: "Yemek + Kahve", color: "#6fa8e8" },
  { id: "school", en: "School + transport", tr: "Kırtasiye - Okul vb.", color: "#e8a15c" },
  { id: "bill", en: "Bills", tr: "Fatura", color: "#b197e0" },
  { id: "invest", en: "Investment", tr: "Yatırım", color: "#6fd3c4" },
];
const EXTRA_COLORS = ["#e58fc0", "#9ccf6a", "#d9d9d9", "#f2d0a4"];
const low = (v) => v.toLocaleLowerCase("tr").trim();

export function parseAmount(v) {
  let x = String(v).replace(/[^\d.,-]/g, "").replace(/[.,]+$/, "");
  if (x.includes(",") && x.lastIndexOf(",") > x.lastIndexOf(".")) x = x.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(x)) x = x.replace(/\./g, "");
  else x = x.replace(/,/g, "");
  const n = Math.round(parseFloat(x) * 100) / 100;
  return Number.isFinite(n) && n > 0 ? n : 0;
}
const total = (list) => Math.round(list.reduce((a, x) => a + x.amount, 0) * 100) / 100;
const paid = (list) => list.filter((x) => x.pay !== "gift");
const monthShift = (m, n) => keyOf(new Date(+m.slice(0, 4), +m.slice(5) - 1 + n, 1, 12)).slice(0, 7);
const monthName = (m, locale) => fromKey(`${m}-01`).toLocaleDateString(locale, { month: "long", year: "numeric" });
const daysIn = (m) => new Date(+m.slice(0, 4), +m.slice(5), 0).getDate();
const getMonth = (money, m) => money.months[m] || { income: [], items: [] };
const ensureMonth = (d, m) => (d.money.months[m] ||= { income: [], items: [] });
const allCats = (money) => [...CATS, ...money.cats];

// Splits text copied from a spreadsheet, or a CSV file, into rows of cells.
export function parseTable(text) {
  // Judge the separator by a data row: the sheet may start with a title line.
  const first = text.split("\n").find((l) => /\d{1,2}[./]\d{1,2}[./]\d{4}/.test(l)) || "";
  const sep = first.includes("\t") ? "\t" : first.split(";").length > first.split(",").length ? ";" : ",";
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"' && !cell) quoted = true;
    else if (c === sep) { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  row.push(cell); rows.push(row);
  return rows;
}

// Rows without a dd.mm.yyyy date (titles, headers, totals) are ignored; columns to the right are not read.
export function readRows(rows) {
  const out = [];
  for (const r of rows) {
    const at = r.findIndex((c) => /^\s*\d{1,2}[./]\d{1,2}[./]\d{4}\s*$/.test(c));
    if (at < 0) continue;
    const [day, mon, year] = r[at].trim().split(/[./]/).map(Number);
    if (mon < 1 || mon > 12 || day < 1 || day > 31) continue;
    const [cat = "", desc = "", amt = "", pay = ""] = r.slice(at + 1).map((c) => c.trim());
    let amount = parseAmount(amt), method = low(pay).startsWith("nakit") || low(pay) === "cash" ? "cash" : "card";
    // "[13]" in the description with an empty amount marks a purchase paid with gift money.
    const bracket = desc.match(/\[(\d+(?:[.,]\d+)?)\]/);
    if (!amount && bracket) { amount = parseAmount(bracket[1]); method = "gift"; }
    if (amount) out.push({ date: `${year}-${pad(mon)}-${pad(day)}`, cat, desc: desc.replace(/\[\d+(?:[.,]\d+)?\]/, "").trim(), amount, pay: method });
  }
  return out;
}

function importInto(d, rows) {
  let n = 0, skipped = 0;
  const seen = {};
  const sig = (x) => [x.date, low(x.desc), x.amount, x.pay].join("|");
  Object.values(d.money.months).forEach((m) => m.items.forEach((x) => { seen[sig(x)] = (seen[sig(x)] || 0) + 1; }));
  for (const row of rows) {
    if (seen[sig(row)] > 0) { seen[sig(row)]--; skipped++; continue; }
    let cat = allCats(d.money).find((c) => low(c.tr) === low(row.cat) || low(c.en) === low(row.cat));
    if (!cat && row.cat) { cat = { id: uid(), en: row.cat, tr: row.cat, color: EXTRA_COLORS[d.money.cats.length % EXTRA_COLORS.length] }; d.money.cats.push(cat); }
    ensureMonth(d, row.date.slice(0, 7)).items.push({ ...row, id: uid(), cat: cat?.id || "want" });
    n++;
  }
  return { n, skipped };
}

// "kunefe 80 cash": the last number is the price; the category follows earlier purchases with the same name.
export function parseSpend(line, money) {
  let pay = "card";
  const words = line.trim().split(/\s+/).filter((w) => {
    const l = low(w);
    if (["nakit", "cash"].includes(l)) { pay = "cash"; return false; }
    if (["jest", "gift"].includes(l)) { pay = "gift"; return false; }
    return !["kart", "card", "tl", "₺"].includes(l);
  });
  let i = words.length - 1;
  while (i >= 0 && !/^\d[\d.,]*(tl|₺)?$/i.test(words[i])) i--;
  if (i < 0) return null;
  const amount = parseAmount(words[i]), desc = words.filter((_, j) => j !== i).join(" ");
  if (!amount || !desc) return null;
  const earlier = Object.keys(money.months).sort().flatMap((m) => money.months[m].items).reverse().find((x) => low(x.desc) === low(desc));
  return { desc, amount, pay, cat: earlier?.cat || "want" };
}

function useMoney() {
  const app = useApp();
  const b = BSTR[app.lang];
  const fmt = (n) => new Intl.NumberFormat(app.lang === "tr" ? "tr-TR" : "en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n) + " ₺";
  const cats = allCats(app.s.money);
  const catOf = (id) => cats.find((c) => c.id === id) || cats[1];
  return { ...app, b, fmt, cats, catOf, money: app.s.money };
}
const selectCls = `${inputCls} !w-auto`;
const Bar = ({ value, color }) => (
  <div className="h-2 rounded-full bg-[#111c16] overflow-hidden"><div className="h-full rounded-full" style={{ width: `${Math.min(100, value)}%`, background: color }} /></div>
);
const PayChip = ({ pay, b }) => (
  <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold ${pay === "cash" ? "bg-[#d8c14f] text-[#111c16]" : pay === "gift" ? "bg-[#b197e0] text-[#111c16]" : "bg-[#2a4a38] text-[#c5e0cd]"}`}>
    {pay === "cash" ? b.cash : pay === "gift" ? b.giftPay : b.card}
  </span>
);

function BudgetCard({ className }) {
  const { b, fmt, money, today } = useMoney();
  const m = getMonth(money, today.slice(0, 7));
  const left = total(m.income) - total(paid(m.items));
  return (
    <Card icon={Wallet} title={b.budget} className={className} right={<a href="#money" className={`text-xs text-[#88b097] hover:text-white ${focusRing}`}>{b.open} →</a>}>
      <div className="flex flex-wrap justify-between gap-4">
        <p className="text-xs text-[#8aa596]">{b.remaining}<span className={`block font-mono text-3xl ${m.income.length && left < 0 ? "text-[#f0b4a8]" : "text-[#c5e0cd]"}`}>{m.income.length ? fmt(left) : "—"}</span></p>
        <p className="text-xs text-[#8aa596] text-right">{b.today}<span className="block font-mono text-xl text-[#c5e0cd]">{fmt(total(paid(m.items.filter((x) => x.date === today))))}</span></p>
      </div>
    </Card>
  );
}

function SpendForm({ month, editing, onDone }) {
  const { b, up, cats, money, today, lang } = useMoney();
  const fresh = () => ({ date: today.startsWith(month) ? today : `${month}-01`, cat: "want", desc: "", amount: "", pay: "card" });
  const [f, setF] = useState(fresh);
  const [quick, setQuick] = useState("");
  const [bad, setBad] = useState(false);
  useEffect(() => { setF(editing ? { ...editing, amount: String(editing.amount).replace(".", lang === "tr" ? "," : ".") } : fresh()); }, [editing, month]);
  const put = (item) => up((d) => {
    if (editing) for (const m of Object.values(d.money.months)) m.items = m.items.filter((x) => x.id !== editing.id);
    ensureMonth(d, item.date.slice(0, 7)).items.push(item);
  });
  const submit = (e) => {
    e.preventDefault();
    const amount = parseAmount(f.amount);
    if (!amount || !f.date) return;
    put({ ...f, id: editing?.id || uid(), amount, desc: f.desc.trim() });
    setF({ ...fresh(), date: f.date, cat: f.cat, pay: f.pay }); onDone();
  };
  const addQuick = (e) => {
    e.preventDefault();
    const x = parseSpend(quick, money);
    setBad(!x);
    if (!x) return;
    up((d) => { ensureMonth(d, month).items.push({ ...x, id: uid(), date: today.startsWith(month) ? today : `${month}-01` }); });
    setQuick("");
  };
  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={addQuick} className="flex gap-2">
        <input id="quick-spend" className={inputCls} placeholder={b.quick} aria-label={b.quick} value={quick} onChange={(e) => setQuick(e.target.value)} />
        <Btn primary type="submit" aria-label={b.quickAdd}><Plus size={16} /></Btn>
      </form>
      {bad && <p role="alert" className="text-xs text-[#f0b4a8]">{b.quickBad}</p>}
      <form onSubmit={submit} className="flex flex-wrap gap-2">
        <input type="date" className={selectCls} aria-label={b.date} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
        <select className={selectCls} aria-label={b.category} value={f.cat} onChange={(e) => setF({ ...f, cat: e.target.value })}>{cats.map((c) => <option key={c.id} value={c.id}>{c[lang]}</option>)}</select>
        <input className={`${inputCls} !w-auto flex-1 basis-40`} placeholder={b.desc} aria-label={b.desc} value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} />
        <input inputMode="decimal" className={`${inputCls} !w-28 font-mono`} placeholder={b.amount} aria-label={b.amount} value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} />
        <select className={selectCls} aria-label={b.pay} value={f.pay} onChange={(e) => setF({ ...f, pay: e.target.value })}>
          <option value="card">{b.card}</option><option value="cash">{b.cash}</option><option value="gift">{b.giftPay}</option>
        </select>
        <Btn type="submit">{editing ? b.save : b.add}</Btn>
        {editing && <Btn onClick={onDone}>{b.cancel}</Btn>}
      </form>
    </div>
  );
}

function SpendList({ month, onEdit }) {
  const { b, fmt, up, money, cats, catOf, lang, locale } = useMoney();
  const [sort, setSort] = useState(0);
  const [cat, setCat] = useState("");
  const [q, setQ] = useState("");
  const [gone, setGone] = useState(null);
  const items = getMonth(money, month).items;
  const order = (id) => cats.findIndex((c) => c.id === id);
  const sorters = [
    (x, y) => y.date.localeCompare(x.date), (x, y) => x.date.localeCompare(y.date),
    (x, y) => order(x.cat) - order(y.cat) || y.date.localeCompare(x.date), (x, y) => y.amount - x.amount, (x, y) => x.amount - y.amount,
  ];
  const list = items.filter((x) => (!cat || x.cat === cat) && low(x.desc).includes(low(q))).sort(sorters[sort]);
  const remove = (item) => { setGone(item); up((d) => { const m = d.money.months[month]; m.items = m.items.filter((x) => x.id !== item.id); }); };
  return (
    <Card icon={ListTodo} title={b.list} right={<span className="font-mono text-sm text-[#c5e0cd]">{fmt(total(paid(list)))}</span>}>
      <div className="flex flex-wrap gap-2">
        <select className={selectCls} aria-label={b.sort} value={sort} onChange={(e) => setSort(+e.target.value)}>{b.sorts.map((x, i) => <option key={x} value={i}>{x}</option>)}</select>
        <select className={selectCls} aria-label={b.category} value={cat} onChange={(e) => setCat(e.target.value)}><option value="">{b.all}</option>{cats.map((c) => <option key={c.id} value={c.id}>{c[lang]}</option>)}</select>
        <input className={`${inputCls} !w-auto flex-1 basis-32`} placeholder={b.search} aria-label={b.search} value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {gone && <p role="status" className="flex items-center gap-3 text-sm text-[#8aa596]">{b.removed}: {gone.desc}
        <button type="button" className={`underline text-[#c5e0cd] ${focusRing}`} onClick={() => { up((d) => { ensureMonth(d, month).items.push(gone); }); setGone(null); }}>{b.undo}</button></p>}
      {list.length === 0 ? <p className="text-sm text-[#8aa596]">{b.empty}</p> : (
        <ul className="flex flex-col max-h-[32rem] overflow-y-auto pr-1">
          {list.map((x, i) => {
            const c = catOf(x.cat);
            return (
              <React.Fragment key={x.id}>
                {sort === 2 && list[i - 1]?.cat !== x.cat && (
                  <li className="flex justify-between pt-3 pb-1 text-xs font-semibold" style={{ color: c.color }}><span>{c[lang]}</span><span className="font-mono">{fmt(total(paid(list.filter((y) => y.cat === x.cat))))}</span></li>
                )}
                <li className="flex items-center gap-2 border-t border-[#2a4034] py-2">
                  <span className="w-1.5 self-stretch rounded-full" style={{ background: c.color }} aria-hidden />
                  <button type="button" onClick={() => onEdit(x)} className={`flex-1 min-w-0 text-left ${focusRing}`}>
                    <span className="block text-sm break-words">{x.desc || "—"}</span>
                    <span className="block text-[11px] text-[#8aa596]">{fromKey(x.date).toLocaleDateString(locale, { day: "2-digit", month: "short" })} · {c[lang]}</span>
                  </button>
                  <span className="font-mono text-sm text-[#c5e0cd] whitespace-nowrap">{fmt(x.amount)}</span>
                  <PayChip pay={x.pay} b={b} />
                  <IconX label={t_remove(lang)} onClick={() => remove(x)} />
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
const t_remove = (lang) => STR[lang].remove;

function Extras({ month }) {
  const { b, fmt, up, money, cats, lang, today } = useMoney();
  const [fx, setFx] = useState({ desc: "", amount: "", cat: "bill", day: "1" });
  const [debt, setDebt] = useState({ who: "", amount: "", dir: "owe" });
  const [goal, setGoal] = useState({ name: "", target: "" });
  const [dep, setDep] = useState({});
  const items = getMonth(money, month).items;
  const addFixed = (f) => up((d) => {
    const day = clamp(f.day, 1, daysIn(month));
    ensureMonth(d, month).items.push({ id: uid(), fixedId: f.id, date: `${month}-${pad(day)}`, cat: f.cat, desc: f.desc, amount: f.amount, pay: "card" });
  });
  return (
    <>
      <Card icon={Repeat} title={b.fixed}>
        <p className="text-xs text-[#8aa596]">{b.fixedHint}</p>
        <ul className="flex flex-col gap-2">
          {money.fixed.map((f) => {
            const has = items.some((x) => x.fixedId === f.id);
            return (
              <li key={f.id} className="flex items-center gap-2 text-sm">
                <span className="flex-1 min-w-0 break-words">{f.desc}</span><span className="font-mono text-[#c5e0cd]">{fmt(f.amount)}</span>
                <Btn disabled={has} onClick={() => addFixed(f)}>{has ? b.added : b.addMonth}</Btn>
                <IconX label={t_remove(lang)} onClick={() => up((d) => { d.money.fixed = d.money.fixed.filter((x) => x.id !== f.id); })} />
              </li>
            );
          })}
        </ul>
        <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); const amount = parseAmount(fx.amount); if (!amount || !fx.desc.trim()) return; up((d) => { d.money.fixed.push({ id: uid(), desc: fx.desc.trim(), amount, cat: fx.cat, day: clamp(+fx.day || 1, 1, 31) }); }); setFx({ ...fx, desc: "", amount: "" }); }}>
          <input className={`${inputCls} !w-auto flex-1 basis-32`} placeholder={b.desc} aria-label={`${b.fixed}: ${b.desc}`} value={fx.desc} onChange={(e) => setFx({ ...fx, desc: e.target.value })} />
          <input inputMode="decimal" className={`${inputCls} !w-24 font-mono`} placeholder={b.amount} aria-label={`${b.fixed}: ${b.amount}`} value={fx.amount} onChange={(e) => setFx({ ...fx, amount: e.target.value })} />
          <input inputMode="numeric" className={`${inputCls} !w-16 font-mono`} aria-label={b.dayOfMonth} title={b.dayOfMonth} value={fx.day} onChange={(e) => setFx({ ...fx, day: e.target.value })} />
          <select className={selectCls} aria-label={`${b.fixed}: ${b.category}`} value={fx.cat} onChange={(e) => setFx({ ...fx, cat: e.target.value })}>{cats.map((c) => <option key={c.id} value={c.id}>{c[lang]}</option>)}</select>
          <Btn type="submit">{b.saveFixed}</Btn>
        </form>
      </Card>
      <Card icon={Users} title={b.debts} right={<span className="font-mono text-xs text-[#8aa596]">{b.iOwe} {fmt(total(money.debts.filter((x) => x.dir === "owe")))} · {b.owesMe} {fmt(total(money.debts.filter((x) => x.dir === "owed")))}</span>}>
        <ul className="flex flex-col gap-2">
          {money.debts.map((x) => (
            <li key={x.id} className="flex items-center gap-2 text-sm">
              <span className="flex-1 min-w-0 break-words">{x.who}<span className={`ml-2 text-xs ${x.dir === "owe" ? "text-[#f0b4a8]" : "text-[#88b097]"}`}>{x.dir === "owe" ? b.iOwe : b.owesMe}</span></span>
              <span className="font-mono">{fmt(x.amount)}</span>
              <Btn onClick={() => up((d) => { d.money.debts = d.money.debts.filter((y) => y.id !== x.id); })}>{b.settle}</Btn>
            </li>
          ))}
        </ul>
        <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); const amount = parseAmount(debt.amount); if (!amount || !debt.who.trim()) return; up((d) => { d.money.debts.push({ id: uid(), who: debt.who.trim(), amount, dir: debt.dir }); }); setDebt({ ...debt, who: "", amount: "" }); }}>
          <input className={`${inputCls} !w-auto flex-1 basis-32`} placeholder={b.who} aria-label={b.who} value={debt.who} onChange={(e) => setDebt({ ...debt, who: e.target.value })} />
          <input inputMode="decimal" className={`${inputCls} !w-24 font-mono`} placeholder={b.amount} aria-label={`${b.debts}: ${b.amount}`} value={debt.amount} onChange={(e) => setDebt({ ...debt, amount: e.target.value })} />
          <select className={selectCls} aria-label={b.debts} value={debt.dir} onChange={(e) => setDebt({ ...debt, dir: e.target.value })}><option value="owe">{b.iOwe}</option><option value="owed">{b.owesMe}</option></select>
          <Btn type="submit">{b.add}</Btn>
        </form>
      </Card>
      <Card icon={PiggyBank} title={b.goals}>
        <ul className="flex flex-col gap-3">
          {money.goals.map((g) => (
            <li key={g.id} className="flex flex-col gap-1.5 text-sm">
              <div className="flex items-center gap-2"><span className="flex-1 min-w-0 break-words">{g.name}</span><span className="font-mono text-xs text-[#c5e0cd]">{fmt(g.saved)} / {fmt(g.target)}</span>
                <IconX label={t_remove(lang)} onClick={() => up((d) => { d.money.goals = d.money.goals.filter((y) => y.id !== g.id); })} /></div>
              <Bar value={(g.saved / g.target) * 100} color="#88b097" />
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const n = parseAmount(dep[g.id] || ""); if (!n) return; up((d) => { const y = d.money.goals.find((z) => z.id === g.id); y.saved = Math.round((y.saved + n) * 100) / 100; }); setDep({ ...dep, [g.id]: "" }); }}>
                <input inputMode="decimal" className={`${inputCls} font-mono`} placeholder={b.amount} aria-label={`${g.name}: ${b.deposit}`} value={dep[g.id] || ""} onChange={(e) => setDep({ ...dep, [g.id]: e.target.value })} />
                <Btn type="submit" className="shrink-0">{b.deposit}</Btn>
                <Btn className="shrink-0" disabled={!g.saved} onClick={() => { const n = parseAmount(dep[g.id] || ""); if (!n) return; up((d) => { const y = d.money.goals.find((z) => z.id === g.id); y.saved = Math.max(0, Math.round((y.saved - n) * 100) / 100); }); setDep({ ...dep, [g.id]: "" }); }}>{b.withdraw}</Btn>
              </form>
            </li>
          ))}
        </ul>
        <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); const target = parseAmount(goal.target); if (!target || !goal.name.trim()) return; up((d) => { d.money.goals.push({ id: uid(), name: goal.name.trim(), target, saved: 0 }); }); setGoal({ name: "", target: "" }); }}>
          <input className={`${inputCls} !w-auto flex-1 basis-32`} placeholder={b.goalName} aria-label={b.goalName} value={goal.name} onChange={(e) => setGoal({ ...goal, name: e.target.value })} />
          <input inputMode="decimal" className={`${inputCls} !w-28 font-mono`} placeholder={b.target} aria-label={b.target} value={goal.target} onChange={(e) => setGoal({ ...goal, target: e.target.value })} />
          <Btn type="submit">{b.add}</Btn>
        </form>
      </Card>
    </>
  );
}

function DailyChart({ month, items, prev }) {
  const { b, fmt, locale } = useMoney();
  const list = paid(items);
  const days = Array.from({ length: daysIn(month) }, (_, i) => {
    const rows = list.filter((x) => +x.date.slice(8) === i + 1).sort((x, y) => y.amount - x.amount);
    return { n: i + 1, rows, sum: total(rows) };
  });
  const spentDays = days.filter((d) => d.sum > 0);
  const top = [...spentDays].sort((x, y) => y.sum - x.sum).slice(0, 3);
  const avg = spentDays.length ? total(list) / spentDays.length : 0;
  const max = Math.max(1, ...days.map((d) => d.sum));
  const [picked, setPicked] = useState(0);
  const day = days[picked - 1] || (top[0] && days[top[0].n - 1]);
  const label = (n, opts = { day: "numeric", month: "long", weekday: "long" }) => fromKey(`${month}-${pad(n)}`).toLocaleDateString(locale, opts);
  return (
    <Card icon={Activity} title={b.daily} right={prev > 0 && <span className="text-xs text-[#8aa596]">{b.vsPrev} <b className="font-mono text-[#c5e0cd]">{fmt(prev)}</b></span>}>
      {!spentDays.length ? <p className="text-sm text-[#8aa596]">{b.empty}</p> : (
        <>
          <div>
            <div className="relative h-32 flex items-end gap-px">
              {days.map((d) => (
                <button key={d.n} type="button" title={`${label(d.n)}: ${fmt(d.sum)}`} aria-label={`${label(d.n)}: ${fmt(d.sum)}`} aria-pressed={day?.n === d.n} onClick={() => setPicked(d.n)}
                  className={`flex-1 min-w-0 h-full flex items-end rounded-t ${day?.n === d.n ? "bg-[#2a4034]" : "hover:bg-[#223a2d]"} ${focusRing}`}>
                  <span className={`block w-full rounded-t ${!d.sum ? "bg-[#2a4034]" : d.sum > avg ? "bg-[#e07a6c]" : "bg-[#88b097]"}`} style={{ height: d.sum ? `${Math.max(5, (d.sum / max) * 100)}%` : "2px" }} />
                </button>
              ))}
              <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[#c5e0cd]/60" style={{ bottom: `${(avg / max) * 100}%` }} />
            </div>
            <div className="flex gap-px mt-1 text-[9px] font-mono text-[#8aa596]">
              {days.map((d) => <span key={d.n} className={`flex-1 min-w-0 flex justify-center ${day?.n === d.n ? "text-white font-bold" : ""}`}>{d.n === 1 || d.n % 5 === 0 ? d.n : ""}</span>)}
            </div>
          </div>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#8aa596]">
            <span><span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#e07a6c] mr-1" />{b.aboveAvg}</span>
            <span>- - {b.dayAvg}: <b className="font-mono text-[#c5e0cd]">{fmt(Math.round(avg))}</b></span>
          </p>
          <div>
            <h3 className="text-xs font-semibold text-[#8aa596] mb-2">{b.top}</h3>
            <ol className="grid gap-2 grid-cols-3">
              {top.map((d) => (
                <li key={d.n} className="min-w-0"><button type="button" onClick={() => setPicked(d.n)} className={`w-full rounded-xl border p-2 text-left ${day?.n === d.n ? "border-[#c5e0cd]" : "border-[#2a4034]"} ${focusRing}`}>
                  <span className="block text-xs text-[#8aa596]">{label(d.n, { day: "numeric", month: "short", weekday: "short" })}</span>
                  <span className="block font-mono text-sm text-[#c5e0cd] break-words">{fmt(d.sum)}</span>
                </button></li>
              ))}
            </ol>
          </div>
          {day && (
            <div className="rounded-xl bg-[#111c16] p-3 text-sm" aria-live="polite">
              <p className="flex justify-between gap-3 font-semibold text-[#c5e0cd]"><span>{label(day.n)}</span><span className="font-mono">{fmt(day.sum)}</span></p>
              {day.rows.length === 0 ? <p className="text-[#8aa596]">{b.noSpend}</p> : day.rows.map((x) => (
                <p key={x.id} className="flex justify-between gap-3 pt-1"><span className="min-w-0 break-words">{x.desc || "—"}</span><span className="font-mono whitespace-nowrap">{fmt(x.amount)}</span></p>
              ))}
            </div>
          )}
          <p className="text-xs text-[#8aa596]">{b.tapDay}</p>
        </>
      )}
    </Card>
  );
}

function Money() {
  const { b, fmt, up, money, cats, lang, locale, today } = useMoney();
  const current = today.slice(0, 7);
  const [month, setMonth] = useState(current);
  const [editing, setEditing] = useState(null);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [inc, setInc] = useState({ name: "", amount: "" });
  const months = [...new Set([...Object.keys(money.months), current, month])].sort();
  const m = getMonth(money, month);
  const spentList = paid(m.items);
  const income = total(m.income), spent = total(spentList), left = Math.round((income - spent) * 100) / 100;
  const daysLeft = month === current ? daysIn(month) - +today.slice(8) + 1 : month > current ? daysIn(month) : 0;
  const prev = total(paid(getMonth(money, monthShift(month, -1)).items));
  const [armed, setArmed] = useState("");
  const [gone, setGone] = useState(null);
  const deleteMonth = () => {
    if (m.items.length && armed !== month) return setArmed(month);
    setGone({ key: month, data: money.months[month] });
    up((d) => { delete d.money.months[month]; });
    setArmed(""); pick(current);
  };
  const pick = (k) => { setMonth(k); setEditing(null); setMsg(""); setArmed(""); };
  const runImport = (source) => {
    const rows = readRows(parseTable(source));
    const trial = structuredClone({ money });
    const res = importInto(trial, rows);
    up((d) => { importInto(d, rows); });
    setMsg(b.imported.replace("{n}", res.n).replace("{s}", res.skipped));
    if (rows.length) { setMonth(rows[rows.length - 1].date.slice(0, 7)); setText(""); }
  };
  const exportCsv = async () => {
    const safe = (v) => `"${String(v).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
    const head = [b.date, b.category, b.desc, b.amount, b.pay];
    const rows = [...m.items].sort((x, y) => x.date.localeCompare(y.date)).map((x) => [
      x.date.split("-").reverse().join("."), (cats.find((c) => c.id === x.cat) || cats[1])[lang], x.desc + (x.pay === "gift" ? ` [${x.amount}]` : ""),
      x.pay === "gift" ? "" : String(x.amount).replace(".", ","), x.pay === "cash" ? b.cash : x.pay === "gift" ? "" : b.card,
    ]);
    const result = await saveFile(`steady-${month}.csv`, "\ufeff" + [head, ...rows].map((r) => r.map(safe).join(";")).join("\r\n"), "text/csv;charset=utf-8");
    setMsg(result === "ok" ? b.exported : result === "fail" ? b.exportFail : "");
  };
  const stat = (label, value, cls = "text-[#c5e0cd]") => (
    <div className="min-w-0 rounded-2xl bg-[#1a2b22] border border-[#2a4034] p-4"><p className="text-xs text-[#8aa596]">{label}</p><p className={`font-mono text-2xl break-words ${cls}`}>{value}</p></div>
  );
  return (
    <div className="flex flex-col gap-4">
      <nav className="flex gap-2 overflow-x-auto pb-1" aria-label={b.budget}>
        {months.map((k) => (
          <button key={k} type="button" aria-pressed={k === month} onClick={() => pick(k)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm capitalize ${k === month ? "bg-[#c5e0cd] text-[#111c16] font-semibold" : "border border-[#2a4034] text-[#8aa596]"} ${focusRing}`}>{monthName(k, locale)}</button>
        ))}
        <Btn className="!rounded-full whitespace-nowrap" onClick={() => {
          const last = months[months.length - 1], next = monthShift(last, 1);
          up((d) => { const fresh = ensureMonth(d, next); if (!fresh.income.length) fresh.income = getMonth(d.money, last).income.map((x) => ({ ...x, id: uid() })); });
          pick(next);
        }}><Plus size={14} />{b.newMonth}</Btn>
      </nav>
      {(money.months[month] || gone) && (
        <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
          {gone && (
            <p role="status" className="mr-auto text-[#8aa596]">{b.monthGone.replace("{m}", monthName(gone.key, locale))}{" "}
              <button type="button" className={`underline text-[#c5e0cd] ${focusRing}`} onClick={() => { up((d) => { const now = d.money.months[gone.key]; d.money.months[gone.key] = now ? { income: [...gone.data.income, ...now.income], items: [...gone.data.items, ...now.items] } : gone.data; }); pick(gone.key); setGone(null); }}>{b.undo}</button></p>
          )}
          {money.months[month] && <Btn className="!text-[#f0b4a8]" onClick={deleteMonth}><Trash2 size={14} />{armed === month ? b.delSure.replace("{n}", m.items.length) : b.delMonth}</Btn>}
        </div>
      )}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {stat(b.remaining, income ? fmt(left) : "—", income && left < 0 ? "text-[#f0b4a8]" : "text-[#c5e0cd]")}
        {stat(b.income, fmt(income))}
        {stat(b.spent, fmt(spent))}
        {stat(b.perDay, income && daysLeft ? fmt(Math.max(0, Math.floor(left / daysLeft))) : "—")}
      </div>
      <div className="grid gap-4 lg:grid-cols-12 items-start">
        <div className="min-w-0 flex flex-col gap-4 lg:col-span-7">
          <Card icon={Plus} title={b.quickAdd}><SpendForm month={month} editing={editing} onDone={() => setEditing(null)} /></Card>
          <SpendList key={month} month={month} onEdit={(x) => { setEditing(x); document.getElementById("quick-spend")?.scrollIntoView({ block: "center" }); }} />
          <DailyChart key={`chart-${month}`} month={month} items={m.items} prev={prev} />
        </div>
        <div className="min-w-0 flex flex-col gap-4 lg:col-span-5">
          <Card icon={Wallet} title={b.income}>
            {!income && <p className="text-xs text-[#8aa596]">{b.noIncome}</p>}
            <ul className="flex flex-col gap-1.5">
              {m.income.map((x) => (
                <li key={x.id} className="flex items-center gap-2 text-sm"><span className="flex-1 min-w-0 break-words">{x.name}</span><span className="font-mono text-[#c5e0cd]">{fmt(x.amount)}</span>
                  <IconX label={t_remove(lang)} onClick={() => up((d) => { const y = d.money.months[month]; y.income = y.income.filter((z) => z.id !== x.id); })} /></li>
              ))}
            </ul>
            <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); const amount = parseAmount(inc.amount); if (!amount) return; up((d) => { ensureMonth(d, month).income.push({ id: uid(), name: inc.name.trim() || b.income, amount }); }); setInc({ name: "", amount: "" }); }}>
              <input className={`${inputCls} !w-auto flex-1 basis-32`} placeholder={b.incomeName} aria-label={b.incomeName} value={inc.name} onChange={(e) => setInc({ ...inc, name: e.target.value })} />
              <input inputMode="decimal" className={`${inputCls} !w-28 font-mono`} placeholder={b.amount} aria-label={`${b.income}: ${b.amount}`} value={inc.amount} onChange={(e) => setInc({ ...inc, amount: e.target.value })} />
              <Btn type="submit">{b.addIncome}</Btn>
            </form>
          </Card>
          <Card icon={Grid3x3} title={b.byCat}>
            <ul className="flex flex-col gap-3">
              {cats.map((c) => {
                const sum = total(spentList.filter((x) => x.cat === c.id)), limit = money.limits[c.id] || 0;
                const over = limit > 0 && sum > limit;
                return (
                  <li key={c.id} className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-sm"><span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: c.color }} /><span className="flex-1 min-w-0">{c[lang]}</span>
                      <span className="font-mono text-[#c5e0cd]">{fmt(sum)}</span><span className="font-mono text-xs text-[#8aa596] w-10 text-right">{spent ? Math.round((sum / spent) * 100) : 0}%</span>
                      {money.cats.some((x) => x.id === c.id) && <IconX label={b.delCat} onClick={() => up((d) => {
                        d.money.cats = d.money.cats.filter((x) => x.id !== c.id); delete d.money.limits[c.id];
                        [...Object.values(d.money.months).flatMap((x) => x.items), ...d.money.fixed].forEach((x) => { if (x.cat === c.id) x.cat = "want"; });
                      })} />}</div>
                    <Bar value={limit ? (sum / limit) * 100 : spent ? (sum / spent) * 100 : 0} color={over ? "#f0b4a8" : c.color} />
                    <label className="flex items-center gap-2 text-[11px] text-[#8aa596]">{b.limit}
                      <input inputMode="numeric" className={`w-20 rounded bg-[#111c16] border border-[#2a4034] px-1.5 py-0.5 font-mono ${focusRing}`} value={money.limits[c.id] || ""} placeholder="—" onChange={(e) => up((d) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); if (n) d.money.limits[c.id] = n; else delete d.money.limits[c.id]; })} />
                      {over && <span className="text-[#f0b4a8]">{fmt(sum - limit)} {b.over}</span>}
                    </label>
                  </li>
                );
              })}
            </ul>
            <Adder placeholder={b.newCat} onAdd={(name) => up((d) => { d.money.cats.push({ id: uid(), en: name, tr: name, color: EXTRA_COLORS[d.money.cats.length % EXTRA_COLORS.length] }); })} />
          </Card>
          <Card icon={Wallet} title={b.byPay}>
            {[["cash", b.cash], ["card", b.card], ["gift", b.gift]].map(([k, label]) => (
              <div key={k} className="flex items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2"><PayChip pay={k} b={b} />{k === "gift" && <span className="text-xs text-[#8aa596]">{label}</span>}</span>
                <span className="font-mono text-[#c5e0cd]">{fmt(total(m.items.filter((x) => x.pay === k)))}</span></div>
            ))}
          </Card>
          <Extras month={month} />
          <Card icon={Upload} title={b.tools}>
            <p className="text-xs text-[#8aa596]">{b.importHint}</p>
            <textarea rows={3} className={`${inputCls} font-mono text-xs`} aria-label={b.importBtn} value={text} onChange={(e) => setText(e.target.value)} />
            <div className="flex flex-wrap gap-2">
              <Btn onClick={() => runImport(text)} disabled={!text.trim()}><Upload size={14} />{b.importBtn}</Btn>
              <label className="inline-flex items-center rounded-lg border border-[#2a4034] px-3 py-2 text-sm text-[#c5e0cd] cursor-pointer focus-within:ring-2 focus-within:ring-[#c5e0cd]">{b.file}
                <input type="file" accept=".csv,.tsv,.txt,text/csv" className="sr-only" onChange={async (e) => { const f = e.target.files[0]; e.target.value = ""; if (f) runImport(await f.text()); }} />
              </label>
              <Btn onClick={exportCsv} disabled={!m.items.length}><Copy size={14} />{b.exportBtn}</Btn>
            </div>
            {msg && <p role="status" className="text-sm text-[#c5e0cd]">{msg}</p>}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------- pages ---------- */
function scoreOf(s, k) {
  const d = s.days[k] || {};
  const parts = [
    Math.min(1, (d.water || 0) / s.waterGoal),
    Math.min(1, (d.pages || 0) / s.readGoal),
    s.habits.length ? s.habits.filter((h) => h.done[k]).length / s.habits.length : 0,
    (s.topLog[k] || 0) / 3,
  ];
  return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
}

function Today() {
  const { s, t, today } = useApp();
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <h1 className="text-2xl font-bold">{t.hello}{s.name ? `, ${s.name}` : ""}</h1>
        <p className="flex items-center gap-2 text-sm text-[#8aa596]">{t.score} <span className="font-mono text-2xl text-[#c5e0cd]">{scoreOf(s, today)}%</span></p>
      </div>
      {fromKey(today).getDay() === 0 && (
        <a href="#week" className={`mb-4 flex items-center gap-2 rounded-xl border border-[#88b097] p-3 text-sm text-[#c5e0cd] ${focusRing}`}><Sparkles size={15} />{t.reviewReady} →</a>
      )}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-12">
        <BrainDump className="xl:col-span-5" />
        <TopThree className="xl:col-span-4" />
        <YearCard className="xl:col-span-3" />
        <Water className="xl:col-span-4" />
        <Sleep className="xl:col-span-4" />
        <Focus className="xl:col-span-4" />
        <BudgetCard className="md:col-span-2 xl:col-span-12" />
        <TodayPlan className="md:col-span-1 xl:col-span-6" />
        <Since className="md:col-span-1 xl:col-span-6" />
        <Habits className="md:col-span-2 xl:col-span-7" />
        <Tasks className="md:col-span-2 xl:col-span-5" />
        <Reading className="xl:col-span-4" />
        <CheckIn className="xl:col-span-3" />
        <Journal className="md:col-span-2 xl:col-span-5" />
      </div>
    </>
  );
}

function Week() {
  const { s, t, today, locale, lang } = useApp();
  const keys = last7(today);
  const rows = [
    [t.score, (k) => scoreOf(s, k), "avg", "%"],
    [t.top3Done, (k) => s.topLog[k] || 0],
    [t.habits, (k) => s.habits.filter((h) => h.done[k]).length],
    [`${t.water} (${t.cups})`, (k) => s.days[k]?.water || 0],
    [`${t.sleep} (h)`, (k) => s.days[k]?.sleep || 0],
    [`${t.focus} (${t.min})`, (k) => s.days[k]?.focus || 0],
    [`${t.reading} (${t.pages})`, (k) => s.days[k]?.pages || 0],
    [t.mood, (k) => s.days[k]?.mood || 0, "avg"],
    [t.energy, (k) => s.days[k]?.energy || 0, "avg"],
  ];
  return (
    <div className="flex flex-col gap-4">
    <Planner />
    <WeeklyReview />
    <Card icon={Activity} title={t.weekTitle}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-sm">
          <thead>
            <tr className="text-[#8aa596]">
              <th className="text-left font-medium py-2">{t.metric}</th>
              {keys.map((k) => <th key={k} className={`font-medium px-2 ${k === today ? "text-[#c5e0cd]" : ""}`}>{fromKey(k).toLocaleDateString(locale, { weekday: "short", day: "numeric" })}</th>)}
              <th className="font-medium text-right">{t.total} / ⌀</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, get, mode, unit = ""]) => {
              const vals = keys.map(get), max = Math.max(1, ...vals), set = vals.filter(Boolean);
              const sum = set.reduce((a, b) => a + b, 0);
              return (
                <tr key={label} className="border-t border-[#2a4034]">
                  <th scope="row" className="text-left font-normal py-2.5 pr-3">{label}</th>
                  {vals.map((v, i) => (
                    <td key={i} className="text-center px-1">
                      <span className="inline-block w-full rounded-md py-1 font-mono" style={{ background: `rgba(136,176,151,${v ? 0.12 + (v / max) * 0.33 : 0})` }}>{v ? NUM_TR(v, lang) : "·"}</span>
                    </td>
                  ))}
                  <td className="text-right font-mono text-[#c5e0cd]">{NUM_TR(mode === "avg" ? (set.length ? sum / set.length : 0) : sum, lang)}{unit}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
    </div>
  );
}

function Year() {
  const { s, up, t } = useApp();
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <YearCard />
      <Card icon={Target} title={t.goals} right={<span className="font-mono text-sm text-[#88b097]">{s.goals.filter((g) => g.done).length + +s.halfDone}/{s.goals.length + 1}</span>}>
        <Adder placeholder={t.addGoal} onAdd={(text) => up((d) => { d.goals.push({ id: uid(), text, done: false }); })} />
        <ul className="flex flex-col gap-2">
          {s.goals.map((g) => (
            <li key={g.id} className="flex items-center gap-3 text-sm">
              <Box on={g.done} label={g.text} onClick={() => up((d) => { const x = d.goals.find((a) => a.id === g.id); x.done = !x.done; })} />
              <span className={`flex-1 min-w-0 break-words ${g.done ? "line-through text-[#6f8a7b]" : ""}`}>{g.text}</span>
              <IconX label={t.remove} onClick={() => up((d) => { d.goals = d.goals.filter((a) => a.id !== g.id); })} />
            </li>
          ))}
        </ul>
      </Card>
      <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {t.quarters.map((q, i) => (
          <Card key={q} icon={Flag} title={`Q${i + 1} · ${q}`}>
            <textarea rows={4} className={`${inputCls} resize-y`} placeholder={t.theme} aria-label={`Q${i + 1} ${t.theme}`} value={s.quarters[i] || ""} onChange={(e) => up((d) => { d.quarters[i] = e.target.value; })} />
          </Card>
        ))}
      </div>
      <Balance />
      <Heatmap />
    </div>
  );
}

function Maps() {
  const { s, up, t } = useApp();
  const [openId, setOpen] = useState("");
  const m = s.maps.find((x) => x.id === openId);
  const edit = (fn) => up((d) => fn(d.maps.find((x) => x.id === openId)));
  const toggle = (id) => edit((x) => { const y = x.steps.find((a) => a.id === id); y.done = !y.done; });
  const nodes = m
    ? m.steps.slice(0, 10).map((st) => ({ id: st.id, label: st.text, done: st.done, onClick: () => toggle(st.id) }))
    : s.maps.slice(0, 10).map((x) => ({ id: x.id, label: x.title, sub: `${x.steps.filter((a) => a.done).length}/${x.steps.length}`, onClick: () => setOpen(x.id) }));
  const rows = m ? m.steps : s.maps;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card icon={Network} title={m ? m.title : t.maps} className="lg:col-span-2" right={m && <Btn onClick={() => setOpen("")}><ChevronLeft size={14} />{t.back}</Btn>}>
        <Orbit center={m ? m.title : `${s.name ? `${s.name} · ` : ""}2027`} nodes={nodes} />
      </Card>
      <Card icon={ListTodo} title={m ? `${m.steps.filter((x) => x.done).length}/${m.steps.length}` : String(s.maps.length)}>
        <Adder key={openId} placeholder={m ? t.step : t.mapNew} onAdd={(v) => m
          ? edit((x) => { x.steps.push({ id: uid(), text: v, done: false }); })
          : up((d) => { d.maps.push({ id: uid(), title: v, steps: [] }); })} />
        {!m && s.maps.length === 0 && <p className="text-sm text-[#8aa596]">{t.mapsEmpty}</p>}
        <ul className="flex flex-col gap-2">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center gap-2 text-sm">
              {m && <Box on={r.done} label={r.text} onClick={() => toggle(r.id)} />}
              {m ? <span className={`flex-1 min-w-0 break-words ${r.done ? "line-through text-[#6f8a7b]" : ""}`}>{r.text}</span>
                : <button type="button" className={`flex-1 min-w-0 text-left break-words hover:text-[#c5e0cd] ${focusRing}`} onClick={() => setOpen(r.id)}>{r.title}</button>}
              <IconX label={t.remove} onClick={() => m ? edit((x) => { x.steps = x.steps.filter((a) => a.id !== r.id); }) : up((d) => { d.maps = d.maps.filter((a) => a.id !== r.id); })} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Notes() {
  const { s, up, t } = useApp();
  const [q, setQ] = useState("");
  const [armed, setArmed] = useState("");
  const list = s.notes.filter((n) => `${n.title} ${n.body}`.toLocaleLowerCase(s.lang).includes(q.toLocaleLowerCase(s.lang)));
  const set = (id, k, v) => up((d) => { d.notes.find((n) => n.id === id)[k] = v; });
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <input className={inputCls} placeholder={t.search} aria-label={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
        <Btn primary className="shrink-0" onClick={() => { setQ(""); up((d) => { d.notes.unshift({ id: uid(), title: "", body: "" }); }); }}><Plus size={15} />{t.notesNew}</Btn>
      </div>
      {list.length === 0 && <p className="text-sm text-[#8aa596]">{t.notesEmpty}</p>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((n) => (
          <article key={n.id} className="min-w-0 rounded-2xl bg-[#1a2b22] border border-[#2a4034] p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <input className={`flex-1 min-w-0 bg-transparent font-semibold ${focusRing}`} placeholder={t.noteTitle} aria-label={t.noteTitle} value={n.title} onChange={(e) => set(n.id, "title", e.target.value)} />
              <button type="button" aria-label={t.remove} className={`p-1 text-[#6f8a7b] hover:text-[#f0b4a8] ${focusRing}`} onClick={() => { if (armed === n.id || !(n.title || n.body)) up((d) => { d.notes = d.notes.filter((a) => a.id !== n.id); }); else setArmed(n.id); }}
                onBlur={() => setArmed("")}>{armed === n.id ? <span className="text-xs text-[#f0b4a8]">{t.sure}</span> : <Trash2 size={15} />}</button>
            </div>
            <textarea rows={6} className={`${inputCls} resize-y`} placeholder={t.noteBody} aria-label={t.noteBody} value={n.body} onChange={(e) => set(n.id, "body", e.target.value)} />
          </article>
        ))}
      </div>
    </div>
  );
}

function exampleWeek(d, today) {
  const w = [5, 7, 6, 8, 4, 6, 3], sl = [6.5, 7, 8, 7.5, 6, 7, 6.5], pg = [12, 20, 8, 25, 0, 18, 6];
  last7(today).forEach((k, i) => {
    d.days[k] = { water: w[i], sleep: sl[i], pages: pg[i], focus: 20 + i * 10, mood: 2 + (i % 4), energy: 2 + ((i + 1) % 3) };
    d.habits.forEach((h, j) => { if ((i + j) % 3) h.done[k] = true; });
    if (k !== today) d.topLog[k] = 1 + (i % 3);
  });
}

function Me() {
  const { s, up, replace, t, today } = useApp();
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [armed, setArmed] = useState("");
  const backup = useRef(null);
  const copy = async () => {
    const json = JSON.stringify(s);
    try { await navigator.clipboard.writeText(json); setMsg(t.copied); }
    catch { setText(json); setTimeout(() => backup.current?.select(), 0); }
  };
  const restore = () => {
    try {
      const raw = JSON.parse(text);
      if (!isObj(raw) || !isObj(raw.days) || !Array.isArray(raw.habits) || !raw.habits.every((h) => h && isObj(h.done))) throw new Error();
      replace(sanitize(raw)); setText(""); setMsg(t.restored);
    } catch { setMsg(t.bad); }
  };
  const confirmThen = (id, fn) => { if (armed === id) { fn(); setArmed(""); } else setArmed(id); };
  const num = (label, key, max) => (
    <label className="flex items-center justify-between gap-3 text-sm">{label}
      <input type="number" min={1} max={max} className={`${inputCls} !w-24 font-mono`} value={s[key]} onChange={(e) => up((d) => { d[key] = clamp(Math.round(+e.target.value) || 1, 1, max); })} />
    </label>
  );
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card icon={Target} title={t.profile}>
        <input className={inputCls} placeholder={t.name} aria-label={t.name} value={s.name} onChange={(e) => up((d) => { d.name = e.target.value; })} />
        <p className="text-xs text-[#8aa596]">{t.targets}</p>
        {num(t.waterGoal, "waterGoal", 12)}
        {num(t.readGoal, "readGoal", 500)}
      </Card>
      <Card icon={Upload} title={t.data}>
        <p className="text-sm text-[#8aa596]">{t.dataInfo}</p>
        <div className="flex flex-wrap gap-2">
          <Btn onClick={copy}><Copy size={14} />{t.copy}</Btn>
          <Btn onClick={() => confirmThen("ex", () => up((d) => exampleWeek(d, today)))}><Sparkles size={14} />{armed === "ex" ? t.sure : t.example}</Btn>
        </div>
        <textarea ref={backup} rows={3} className={`${inputCls} font-mono text-xs`} placeholder={t.paste} aria-label={t.paste} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          <Btn onClick={restore} disabled={!text.trim()}><Upload size={14} />{t.restore}</Btn>
          <Btn className="!text-[#f0b4a8]" onClick={() => confirmThen("rm", () => replace({ ...initial(), lang: s.lang }))}><Trash2 size={14} />{armed === "rm" ? t.sure : t.reset}</Btn>
        </div>
        <p role="status" className="text-sm text-[#c5e0cd]">{msg}</p>
      </Card>
    </div>
  );
}

/* ---------- app ---------- */
const tabFromHash = () => { const h = window.location.hash.slice(1); return TABS.includes(h) ? h : "today"; };

export default function App() {
  const [s, setS] = useState(load);
  const [tab, setTab] = useState(tabFromHash);
  const [now, setNow] = useState(() => new Date());
  const [storageOk, setStorageOk] = useState(true);
  const today = keyOf(now), lang = s.lang, t = STR[lang], locale = lang === "tr" ? "tr-TR" : "en-US";

  const up = (fn) => setS((prev) => { const d = structuredClone(prev); fn(d); return d; });
  const setDay = (patch) => up((d) => { d.days[today] = { ...d.days[today], ...patch }; });

  useEffect(() => { const id = setInterval(() => setNow(new Date()), 500); return () => clearInterval(id); }, []);
  useEffect(() => { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); setStorageOk(true); } catch { setStorageOk(false); } }, [s]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const f = () => setTab(tabFromHash());
    const sync = (e) => { if (e.key === STORE_KEY) setS(load()); }; // keep two open tabs in step
    window.addEventListener("hashchange", f); window.addEventListener("storage", sync);
    return () => { window.removeEventListener("hashchange", f); window.removeEventListener("storage", sync); };
  }, []);
  // New day: clear finished tasks and priorities, carry the unfinished ones.
  useEffect(() => {
    if (s.lastDay < today) up((d) => {
      d.top = d.top.map((x) => (x.done ? { text: "", done: false } : x));
      d.tasks = d.tasks.filter((x) => !x.done);
      // A new week began since the last visit: file the finished week in Notes.
      if (mondayOf(today) > mondayOf(d.lastDay)) saveWeekNote(d, mondayOf(d.lastDay), today, t, locale);
      d.lastDay = today;
    });
  }, [today, s.lastDay]);
  // Timer reached zero (also if it ran out while the page was closed).
  useEffect(() => {
    const { endAt } = s.timer;
    if (endAt && now.getTime() >= endAt) { if (now.getTime() - endAt < 5000) chime(); up((d) => {
      if (!d.timer.endAt) return;
      const k = keyOf(new Date(d.timer.endAt));
      d.days[k] = { ...d.days[k], focus: (d.days[k]?.focus || 0) + Math.floor(d.timer.total / 60) };
      d.timer = { left: 0, total: 0, endAt: null };
    }); }
  }, [now, s.timer.endAt]);

  const ctx = { s, up, replace: setS, t, lang, locale, now, today, day: s.days[today] || {}, setDay };
  const Page = { today: Today, money: Money, week: Week, 2027: Year, maps: Maps, notes: Notes, me: Me }[tab];

  return (
    <Ctx.Provider value={ctx}>
      <div className="min-h-screen bg-[#111c16] text-[#e8f2ec] font-sans antialiased">
        <style>{`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap");
          .font-sans{font-family:Inter,ui-sans-serif,system-ui,sans-serif}.font-mono{font-family:"JetBrains Mono",ui-monospace,monospace}`}</style>
        <header className="sticky top-0 z-10 bg-[#111c16]/95 backdrop-blur border-b border-[#2a4034]">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <nav className="flex flex-wrap gap-1 max-w-full">
              {TABS.map((id) => (
                <a key={id} href={`#${id}`} onClick={() => setTab(id)} aria-current={tab === id ? "page" : undefined}
                  className={`whitespace-nowrap rounded-lg px-2 sm:px-3 py-1.5 text-sm font-medium ${tab === id ? "bg-[#c5e0cd] text-[#111c16]" : "text-[#8aa596] hover:text-white"} ${focusRing}`}>
                  {t[id] || id}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3 ml-auto">
              <div className="flex rounded-lg border border-[#2a4034] p-0.5" role="group" aria-label="Language / Dil">
                {["en", "tr"].map((l) => (
                  <button key={l} type="button" aria-pressed={lang === l} onClick={() => up((d) => { d.lang = l; })}
                    className={`rounded-md px-2 py-0.5 text-xs font-mono ${lang === l ? "bg-[#2a4034] text-[#c5e0cd]" : "text-[#6f8a7b]"} ${focusRing}`}>{l.toUpperCase()}</button>
                ))}
              </div>
              <div className="text-right leading-tight">
                <div className="font-mono text-lg text-[#c5e0cd] tabular-nums">{now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })}</div>
                <div className="text-xs text-[#8aa596]">{now.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</div>
              </div>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 pt-5 pb-24">
          {!storageOk && <p role="alert" className="mb-4 rounded-lg border border-[#f0b4a8] text-[#f0b4a8] p-3 text-sm">{t.noSave}</p>}
          <Page />
        </main>
        <button type="button" aria-label={BSTR[lang].quickAdd} title={BSTR[lang].quickAdd}
          onClick={() => { window.location.hash = "money"; setTab("money"); setTimeout(() => { const el = document.getElementById("quick-spend"); el?.scrollIntoView({ block: "center" }); el?.focus({ preventScroll: true }); }, 60); }}
          style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
          className={`fixed right-4 z-20 grid place-items-center w-14 h-14 rounded-full bg-[#c5e0cd] text-[#111c16] shadow-xl shadow-black/40 ${focusRing}`}><Plus size={26} /></button>
      </div>
    </Ctx.Provider>
  );
}
