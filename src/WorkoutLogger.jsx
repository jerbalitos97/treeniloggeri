import { useState, useEffect, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const WORKOUTS = {
  treeni1: {
    name: "Treeni 1 — PUSH (ohjattu, ti)",
    sections: [
      {
        title: "Freestyle",
        note: "Kuvaa vetoja, tauoilla liikkeiden analysointia.",
        exercises: [
          { id: "t1f1", name: "Geinger", defaultValue: "5-8x", rest: "1-1,5 min" },
          { id: "t1f2", name: "Swing 360 (plain/mixed grip)", defaultValue: "3-5x", rest: "1-1,5 min" },
          { id: "t1f3", name: "Swing 540", defaultValue: "5-8x", rest: "1-1,5 min" },
        ],
      },
      {
        title: "Voimat",
        exercises: [
          { id: "t1v1", name: "Adv tuck/straddle planche attempts", defaultValue: "4x3-6 sek", rest: "3-4 min" },
          { id: "t1v2", name: "Tuck planche pito", defaultValue: "4x10-12 sek", rest: "2-3 min" },
          { id: "t1v3", name: "Planche Lean", defaultValue: "4x12-15 sek", rest: "2-3 min" },
          { id: "t1v4", name: "HSPU seinää vasten", defaultValue: "4x6-10", rest: "2-3 min" },
        ],
      },
    ],
  },
  treeni2: {
    name: "Treeni 2 — PULL (ohjattu, to)",
    sections: [
      {
        title: "Freestyle",
        note: "Kuvaa vetoja, tauoilla liikkeiden analysointia.",
        exercises: [
          { id: "t2f1", name: "Swing 540", defaultValue: "5-8x", rest: "1-1,5 min" },
          { id: "t2f2", name: "Shrimp flip", defaultValue: "5-8x", rest: "1-1,5 min" },
        ],
      },
      {
        title: "Voimat",
        exercises: [
          { id: "t2v1", name: "Full Front Lever attempts", defaultValue: "4x3-6 sek", rest: "3-4 min" },
          { id: "t2v2", name: "Front Lever negatives", defaultValue: "4x1-3", rest: "2-3 min" },
          { id: "t2v3", name: "Front Lever nostot", defaultValue: "4x3-5", rest: "2-3 min" },
          { id: "t2v4", name: "Leuanveto lisäpainoilla", defaultValue: "4x6-10", rest: "2-3 min" },
        ],
      },
    ],
  },
  treeni3: {
    name: "Treeni 3 — PUSH (omatoiminen, la)",
    sections: [
      {
        title: "Freestyle",
        note: "Kuvaa vetoja, tauoilla liikkeiden analysointia.",
        exercises: [
          { id: "t3f1", name: "Lyhyitä komboja / kokonaisia", defaultValue: "3-5x / 1-3x", rest: "" },
        ],
      },
      {
        title: "Treeni",
        exercises: [
          { id: "t3v1", name: "Tuck planche push up", defaultValue: "4x3-5", rest: "2-3 min" },
          { id: "t3v2", name: "Tuck planche pito", defaultValue: "4x12-15 sek", rest: "2-3 min" },
          { id: "t3v3", name: "Dipit lisäpainoilla", defaultValue: "4x8-10", rest: "2-3 min" },
          { id: "t3v4", name: "Selinmakuu nostot suorin käsin (kahvakuulilla)", defaultValue: "3x8", rest: "1,5-2 min" },
        ],
      },
      {
        title: "Jalat",
        exercises: [
          { id: "t3j1", name: "Syväkyykky", defaultValue: "4x6-8", rest: "2-3 min" },
          { id: "t3j2", name: "Kontrasti boksihyppy", defaultValue: "4x5", rest: "2-3 min" },
          { id: "t3j3", name: "Wall sit / Spanish squat", defaultValue: "3x30-45 sek", rest: "1,5-2 min" },
          { id: "t3j4", name: "ATG split squat", defaultValue: "3x8-10/puoli", rest: "1,5-2 min" },
        ],
      },
    ],
  },
  treeni4: {
    name: "Treeni 4 — PULL (omatoiminen, su)",
    sections: [
      {
        title: "Freestyle",
        note: "Kuvaa vetoja, tauoilla liikkeiden analysointia.",
        exercises: [
          { id: "t4f1", name: "Lyhyitä komboja / kokonaisia", defaultValue: "3-5x / 1-3x", rest: "" },
        ],
      },
      {
        title: "Treeni",
        exercises: [
          { id: "t4v1", name: "Front lever (straddle – jos mahdollinen)", defaultValue: "4x6-10 sek", rest: "3-4 min" },
          { id: "t4v2", name: "Front Lever tuck pull ups", defaultValue: "4x3-5", rest: "2-3 min" },
          { id: "t4v3", name: "1-leg Front Lever pito", defaultValue: "4x10-12 sek", rest: "2-3 min" },
          { id: "t4v4", name: "Tuck Front Lever max hold", defaultValue: "3x", rest: "2-3 min" },
        ],
      },
      {
        title: "Jalat",
        exercises: [
          { id: "t4j1", name: "Rinnalleveto-työntö", defaultValue: "4x3-5", rest: "2-3 min" },
          { id: "t4j2", name: "Bulgarialainen askelkyykky", defaultValue: "4x8-10/puoli", rest: "2-3 min" },
          { id: "t4j3", name: "Wall sit / Spanish squat", defaultValue: "3x30-45 sek", rest: "1,5-2 min" },
          { id: "t4j4", name: "ATG split squat", defaultValue: "3x8-10/puoli", rest: "1,5-2 min" },
        ],
      },
    ],
  },
};

const PHASES = { SELECT: 0, LOG: 1, REVIEW: 2, EXPORT: 3 };

const STORAGE = { DRAFT: "tl_draft", HISTORY: "tl_history", LAST: "tl_last_values" };

// ─── COLORS ─────────────────────────────────────────────────────────────────

const C = {
  bg: "#0a0a0b",
  surface: "#141416",
  surfaceHover: "#1c1c20",
  border: "#2a2a2e",
  borderFocus: "#3b82f6",
  text: "#e4e4e7",
  textMuted: "#71717a",
  accent: "#3b82f6",
  accentSoft: "rgba(59,130,246,0.12)",
  accentGlow: "rgba(59,130,246,0.3)",
  green: "#22c55e",
  greenSoft: "rgba(34,197,94,0.12)",
  orange: "#f59e0b",
  orangeSoft: "rgba(245,158,11,0.13)",
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function fmtTime(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  return (
    d.toLocaleDateString("fi-FI") +
    " " +
    d.toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" })
  );
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = Object.assign(document.createElement("textarea"), {
      value: text,
    });
    Object.assign(ta.style, { position: "fixed", opacity: "0" });
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function WorkoutLogger() {
  // Core session state
  const [phase, setPhase] = useState(PHASES.SELECT);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [currentExIdx, setCurrentExIdx] = useState(0);
  const [logs, setLogs] = useState({});
  const [customExercises, setCustomExercises] = useState([]);
  const [exportText, setExportText] = useState("");

  // Persistence state
  const [history, setHistory] = useState([]);
  const [savedDraft, setSavedDraft] = useState(null);
  const [saveFlash, setSaveFlash] = useState(false);

  // Custom exercise modal
  const [addingCustom, setAddingCustom] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customDefault, setCustomDefault] = useState("");
  const [customRest, setCustomRest] = useState("2-3 min");

  // Last logged values (persisted across sessions)
  const [lastValues, setLastValues] = useState({});

  // Copy feedback
  const [exportCopied, setExportCopied] = useState(false);
  const [historyCopied, setHistoryCopied] = useState(null);

  // Refs
  const sessionIdRef = useRef(null);
  const sessionStartRef = useRef(null);
  const isRestoringRef = useRef(false);
  const saveFlashTimerRef = useRef(null);

  // ─── BOOT: load history + draft ─────────────────────────────────────────

  useEffect(() => {
    const h = JSON.parse(localStorage.getItem(STORAGE.HISTORY) || "[]");
    setHistory(h);
    const d = JSON.parse(localStorage.getItem(STORAGE.DRAFT) || "null");
    if (d) setSavedDraft(d);
    const lv = JSON.parse(localStorage.getItem(STORAGE.LAST) || "{}");
    setLastValues(lv);
  }, []);

  // ─── PERSIST DRAFT on every relevant state change ───────────────────────

  useEffect(() => {
    if (phase !== PHASES.LOG && phase !== PHASES.REVIEW) return;
    if (!selectedWorkout) return;
    if (isRestoringRef.current) return;

    const draft = {
      sessionId: sessionIdRef.current,
      workoutKey: selectedWorkout,
      phase,
      currentExIdx,
      logs,
      customExercises,
      startedAt: sessionStartRef.current || new Date().toISOString(),
    };
    localStorage.setItem(STORAGE.DRAFT, JSON.stringify(draft));

    // flash the save indicator
    setSaveFlash(true);
    if (saveFlashTimerRef.current) clearTimeout(saveFlashTimerRef.current);
    saveFlashTimerRef.current = setTimeout(() => setSaveFlash(false), 1600);
  }, [phase, selectedWorkout, currentExIdx, logs, customExercises]); // eslint-disable-line

  // ─── DERIVED ────────────────────────────────────────────────────────────

  function getAllExercises(workoutKey, custom) {
    if (!workoutKey) return [];
    const base = WORKOUTS[workoutKey].sections.flatMap((s) =>
      s.exercises.map((e) => ({ ...e, section: s.title }))
    );
    return [...base, ...(custom || []).map((e) => ({ ...e, section: "Lisätyt" }))];
  }

  const exercises = getAllExercises(selectedWorkout, customExercises);
  const totalEx = exercises.length;
  const modifiedCount = exercises.filter(
    (e) => logs[e.id] !== undefined && logs[e.id] !== e.defaultValue
  ).length;

  function getSectionForEx(ex) {
    if (!selectedWorkout || !ex) return null;
    return WORKOUTS[selectedWorkout].sections.find((s) =>
      s.exercises.some((e) => e.id === ex.id)
    ) || null;
  }

  // ─── ACTIONS ────────────────────────────────────────────────────────────

  function startWorkout(key) {
    const id = `${key}_${Date.now()}`;
    sessionIdRef.current = id;
    sessionStartRef.current = new Date().toISOString();

    // Pre-fill with last logged value, fall back to program default
    const lv = JSON.parse(localStorage.getItem(STORAGE.LAST) || "{}");
    const initial = {};
    WORKOUTS[key].sections.flatMap((s) => s.exercises).forEach((e) => {
      initial[e.id] = lv[e.id] || e.defaultValue;
    });

    setSelectedWorkout(key);
    setLogs(initial);
    setCustomExercises([]);
    setCurrentExIdx(0);
    setPhase(PHASES.LOG);
  }

  function resumeDraft() {
    if (!savedDraft) return;
    isRestoringRef.current = true;
    sessionIdRef.current = savedDraft.sessionId;
    sessionStartRef.current = savedDraft.startedAt;
    setSelectedWorkout(savedDraft.workoutKey);
    setLogs(savedDraft.logs || {});
    setCustomExercises(savedDraft.customExercises || []);
    setCurrentExIdx(savedDraft.currentExIdx || 0);
    setPhase(savedDraft.phase || PHASES.LOG);
    setSavedDraft(null);
    setTimeout(() => {
      isRestoringRef.current = false;
    }, 100);
  }

  function discardDraft() {
    localStorage.removeItem(STORAGE.DRAFT);
    setSavedDraft(null);
  }

  function buildText(workoutKey, logsSnap, customSnap) {
    const w = WORKOUTS[workoutKey];
    const date = sessionStartRef.current
      ? new Date(sessionStartRef.current).toLocaleDateString("fi-FI")
      : new Date().toLocaleDateString("fi-FI");
    let text = `${w.name}\n${date}\n${"─".repeat(30)}\n\n`;

    w.sections.forEach((section) => {
      text += `${section.title}\n`;
      if (section.note) text += `  ${section.note}\n`;
      section.exercises.forEach((e) => {
        text += `  ${e.name}: ${logsSnap[e.id] || "—"}\n`;
      });
      text += "\n";
    });

    if (customSnap && customSnap.length > 0) {
      text += `Lisätyt liikkeet\n`;
      customSnap.forEach((e) => {
        text += `  ${e.name}: ${logsSnap[e.id] || "—"}\n`;
      });
      text += "\n";
    }

    return text.trim();
  }

  function saveAndGoToExport() {
    const text = buildText(selectedWorkout, logs, customExercises);
    const date = sessionStartRef.current
      ? new Date(sessionStartRef.current).toLocaleDateString("fi-FI")
      : new Date().toLocaleDateString("fi-FI");

    const entry = {
      sessionId: sessionIdRef.current,
      date,
      workoutName: WORKOUTS[selectedWorkout].name,
      text,
      savedAt: Date.now(),
    };

    const idx = history.findIndex((h) => h.sessionId === entry.sessionId);
    const newHistory =
      idx >= 0
        ? history.map((h, i) => (i === idx ? entry : h))
        : [entry, ...history].slice(0, 50);

    setHistory(newHistory);
    localStorage.setItem(STORAGE.HISTORY, JSON.stringify(newHistory));
    localStorage.removeItem(STORAGE.DRAFT);

    // Persist last logged values for all built-in exercises
    const lv = JSON.parse(localStorage.getItem(STORAGE.LAST) || "{}");
    getAllExercises(selectedWorkout, customExercises)
      .filter((ex) => !ex.id.startsWith("custom_"))
      .forEach((ex) => {
        if (logs[ex.id] && logs[ex.id].trim() !== "") lv[ex.id] = logs[ex.id];
      });
    localStorage.setItem(STORAGE.LAST, JSON.stringify(lv));
    setLastValues(lv);

    setExportText(text);
    setPhase(PHASES.EXPORT);
  }

  function resetToSelect() {
    setPhase(PHASES.SELECT);
    setSelectedWorkout(null);
    setLogs({});
    setCustomExercises([]);
    setCurrentExIdx(0);
    setExportText("");
    setExportCopied(false);
    sessionIdRef.current = null;
    sessionStartRef.current = null;
    // check if there's an unrelated draft in storage
    const d = JSON.parse(localStorage.getItem(STORAGE.DRAFT) || "null");
    setSavedDraft(d);
  }

  function updateLog(id, value) {
    setLogs((prev) => ({ ...prev, [id]: value }));
  }

  function addCustomExercise() {
    if (!customName.trim()) return;
    const id = `custom_${Date.now()}`;
    const newEx = {
      id,
      name: customName.trim(),
      defaultValue: customDefault || "—",
      rest: customRest,
    };
    setCustomExercises((prev) => [...prev, newEx]);
    setLogs((prev) => ({ ...prev, [id]: customDefault || "—" }));
    setCustomName("");
    setCustomDefault("");
    setCustomRest("2-3 min");
    setAddingCustom(false);
  }

  // ─── STYLES ──────────────────────────────────────────────────────────────

  const safeTop = "env(safe-area-inset-top, 0px)";
  const safeBot = "env(safe-area-inset-bottom, 0px)";

  const base = {
    container: {
      fontFamily: "'DM Sans', sans-serif",
      background: C.bg,
      color: C.text,
      minHeight: "100vh",
      maxWidth: 480,
      margin: "0 auto",
      padding: `0 16px max(32px, calc(${safeBot} + 20px))`,
    },
    header: {
      padding: `max(16px, calc(${safeTop} + 12px)) 0 12px`,
      position: "sticky",
      top: 0,
      background: C.bg,
      zIndex: 10,
    },
    logo: {
      fontSize: 10,
      fontFamily: "'JetBrains Mono', monospace",
      color: C.accent,
      letterSpacing: 3,
      textTransform: "uppercase",
      marginBottom: 4,
    },
    h1: { fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: -0.5 },
    subtitle: { fontSize: 13, color: C.textMuted, marginTop: 4 },
    card: {
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: 14,
      padding: "18px 20px",
      marginBottom: 10,
      cursor: "pointer",
      transition: "border-color 0.15s, background 0.15s",
    },
    cardName: { fontSize: 15, fontWeight: 600, marginBottom: 4 },
    pill: (active) => ({
      display: "inline-block",
      padding: "3px 9px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 600,
      fontFamily: "'JetBrains Mono', monospace",
      background: active ? C.accentSoft : "rgba(255,255,255,0.05)",
      color: active ? C.accent : C.textMuted,
      marginRight: 5,
      marginTop: 4,
    }),
    progressBar: {
      height: 3,
      background: C.border,
      borderRadius: 2,
      marginTop: 10,
      overflow: "hidden",
    },
    progressFill: (pct) => ({
      height: "100%",
      width: `${pct}%`,
      background: `linear-gradient(90deg, ${C.accent}, ${C.green})`,
      borderRadius: 2,
      transition: "width 0.3s ease",
    }),
    dotNav: {
      display: "flex",
      gap: 5,
      justifyContent: "center",
      margin: "12px 0 4px",
      flexWrap: "wrap",
    },
    dot: (state) => ({
      width: state === "current" ? 20 : 8,
      height: 8,
      borderRadius: 4,
      background:
        state === "current"
          ? C.accent
          : state === "modified"
          ? C.green
          : C.border,
      transition: "all 0.2s ease",
      cursor: "pointer",
      flexShrink: 0,
    }),
    sectionTag: {
      fontSize: 10,
      fontFamily: "'JetBrains Mono', monospace",
      color: C.accent,
      letterSpacing: 2,
      textTransform: "uppercase",
      marginBottom: 4,
    },
    exerciseName: {
      fontSize: 21,
      fontWeight: 700,
      marginBottom: 2,
      letterSpacing: -0.3,
      lineHeight: 1.25,
    },
    restTag: { fontSize: 12, color: C.textMuted, marginBottom: 18 },
    input: {
      width: "100%",
      background: C.surface,
      border: `1.5px solid ${C.border}`,
      borderRadius: 12,
      padding: "14px 16px",
      color: C.text,
      fontSize: 18,
      fontFamily: "'JetBrains Mono', monospace",
      outline: "none",
      transition: "border-color 0.15s",
    },
    navRow: { display: "flex", gap: 10, marginTop: 14 },
    btn: (variant = "primary") => ({
      flex: 1,
      padding: "14px 0",
      borderRadius: 12,
      border: variant === "primary" ? "none" : `1.5px solid ${C.border}`,
      background:
        variant === "primary"
          ? C.accent
          : variant === "green"
          ? C.green
          : variant === "orange"
          ? C.orange
          : "transparent",
      color:
        variant === "primary" || variant === "green" || variant === "orange"
          ? "#fff"
          : C.textMuted,
      fontSize: 14,
      fontWeight: 600,
      cursor: "pointer",
      transition: "opacity 0.15s",
    }),
    reviewRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8,
      padding: "11px 0",
      borderBottom: `1px solid ${C.border}`,
    },
    fab: {
      position: "fixed",
      bottom: `max(24px, calc(${safeBot} + 16px))`,
      right: 20,
      width: 52,
      height: 52,
      borderRadius: 26,
      background: C.accent,
      color: "#fff",
      border: "none",
      fontSize: 26,
      fontWeight: 300,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: `0 4px 20px ${C.accentGlow}`,
      zIndex: 20,
    },
  };

  // ─── SAVE INDICATOR ─────────────────────────────────────────────────────

  const SaveIndicator = () => (
    <div
      style={{
        position: "fixed",
        top: `max(14px, calc(${safeTop} + 10px))`,
        right: 16,
        fontSize: 11,
        fontFamily: "'JetBrains Mono', monospace",
        color: C.green,
        opacity: saveFlash ? 1 : 0,
        transition: "opacity 0.4s ease",
        zIndex: 50,
        pointerEvents: "none",
        letterSpacing: 0.5,
      }}
    >
      tallennettu ✓
    </div>
  );

  // ─── SELECT PHASE ────────────────────────────────────────────────────────

  if (phase === PHASES.SELECT) {
    return (
      <div style={base.container}>
        <div style={base.header}>
          <div style={base.logo}>Workout Log</div>
          <h1 style={base.h1}>Valitse treeni</h1>
          <p style={base.subtitle}>Jere — mikä treeni tänään?</p>
        </div>

        {/* Draft resume card */}
        {savedDraft && (
          <div
            style={{
              ...base.card,
              cursor: "default",
              borderColor: C.orange,
              background: C.orangeSoft,
              marginBottom: 20,
              marginTop: 6,
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontFamily: "'JetBrains Mono', monospace",
                color: C.orange,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              Kesken oleva treeni
            </div>
            <div style={{ ...base.cardName, fontSize: 14 }}>
              {WORKOUTS[savedDraft.workoutKey]?.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: C.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
                marginTop: 4,
              }}
            >
              {fmtTime(savedDraft.startedAt)}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button
                style={{
                  flex: 1,
                  padding: "12px 0",
                  borderRadius: 10,
                  border: "none",
                  background: C.orange,
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                }}
                onClick={resumeDraft}
              >
                Jatka treenin →
              </button>
              <button
                style={{
                  padding: "12px 16px",
                  borderRadius: 10,
                  border: `1px solid ${C.border}`,
                  background: "transparent",
                  color: C.textMuted,
                  fontSize: 13,
                  cursor: "pointer",
                }}
                onClick={discardDraft}
              >
                Hylkää
              </button>
            </div>
          </div>
        )}

        {/* Workout selector cards */}
        <div style={{ marginTop: savedDraft ? 0 : 10 }}>
          {Object.entries(WORKOUTS).map(([key, w]) => {
            const exCount = w.sections.reduce((a, s) => a + s.exercises.length, 0);
            const isOhjattu = w.name.includes("ohjattu");
            return (
              <div
                key={key}
                style={base.card}
                onClick={() => startWorkout(key)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.accent;
                  e.currentTarget.style.background = C.surfaceHover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = C.border;
                  e.currentTarget.style.background = C.surface;
                }}
              >
                <div style={base.cardName}>{w.name}</div>
                <div style={{ marginTop: 6 }}>
                  <span style={base.pill(isOhjattu)}>
                    {isOhjattu ? "ohjattu" : "omatoiminen"}
                  </span>
                  <span style={base.pill(false)}>{exCount} liikettä</span>
                  <span style={base.pill(false)}>
                    {w.sections.map((s) => s.title).join(" · ")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* History */}
        {history.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div
              style={{
                fontSize: 10,
                fontFamily: "'JetBrains Mono', monospace",
                color: C.textMuted,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Viime treenot
            </div>
            {history.slice(0, 5).map((entry) => (
              <div
                key={entry.savedAt}
                style={{
                  ...base.card,
                  cursor: "default",
                  padding: "12px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>
                    {entry.workoutName.split("—")[1]?.trim() || entry.workoutName}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: C.textMuted,
                      fontFamily: "'JetBrains Mono', monospace",
                      marginTop: 2,
                    }}
                  >
                    {entry.date}
                  </div>
                </div>
                <button
                  style={{
                    padding: "6px 14px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    background:
                      historyCopied === entry.savedAt ? C.greenSoft : "transparent",
                    color:
                      historyCopied === entry.savedAt ? C.green : C.textMuted,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    flexShrink: 0,
                    marginLeft: 12,
                    transition: "all 0.2s",
                  }}
                  onClick={async () => {
                    await copyText(entry.text);
                    setHistoryCopied(entry.savedAt);
                    setTimeout(() => setHistoryCopied(null), 2000);
                  }}
                >
                  {historyCopied === entry.savedAt ? "✓" : "Kopioi"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ─── LOG PHASE ───────────────────────────────────────────────────────────

  if (phase === PHASES.LOG) {
    const ex = exercises[currentExIdx];
    if (!ex) {
      setPhase(PHASES.REVIEW);
      return null;
    }
    const pct = ((currentExIdx + 1) / totalEx) * 100;
    const section = getSectionForEx(ex);

    return (
      <div style={base.container}>
        <SaveIndicator />

        <div style={base.header}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={base.logo}>
              {WORKOUTS[selectedWorkout].name.split("—")[0].trim()}
            </div>
            <div
              style={{
                fontSize: 12,
                color: C.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {currentExIdx + 1}/{totalEx}
            </div>
          </div>
          <div style={base.progressBar}>
            <div style={base.progressFill(pct)} />
          </div>
          {/* Dot nav */}
          <div style={base.dotNav}>
            {exercises.map((e, i) => {
              const state =
                i === currentExIdx
                  ? "current"
                  : logs[e.id] !== undefined && logs[e.id] !== e.defaultValue
                  ? "modified"
                  : "default";
              return (
                <div
                  key={e.id}
                  style={base.dot(state)}
                  onClick={() => setCurrentExIdx(i)}
                  title={e.name}
                />
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <div style={base.sectionTag}>{ex.section}</div>
          {section?.note && (
            <div
              style={{
                fontSize: 12,
                color: C.textMuted,
                fontStyle: "italic",
                marginBottom: 6,
              }}
            >
              {section.note}
            </div>
          )}
          <div style={base.exerciseName}>{ex.name}</div>
          {ex.rest && (
            <div style={base.restTag}>lepo: {ex.rest}</div>
          )}

          <input
            style={base.input}
            value={logs[ex.id] ?? ""}
            onChange={(e) => updateLog(ex.id, e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = C.borderFocus)}
            onBlur={(e) => (e.target.style.borderColor = C.border)}
            placeholder={ex.defaultValue}
            inputMode="text"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {/* Show program default as hint when pre-filled from last session */}
          {lastValues[ex.id] && lastValues[ex.id] !== ex.defaultValue && (
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 8,
            }}>
              <span style={{
                fontSize: 11,
                color: C.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                ohjelma: {ex.defaultValue}
              </span>
              <button
                style={{
                  fontSize: 11,
                  color: C.textMuted,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'JetBrains Mono', monospace",
                  padding: "2px 6px",
                }}
                onClick={() => updateLog(ex.id, ex.defaultValue)}
              >
                palauta
              </button>
            </div>
          )}

          <div style={base.navRow}>
            <button
              style={{
                ...base.btn("ghost"),
                opacity: currentExIdx === 0 ? 0.35 : 1,
              }}
              onClick={() =>
                currentExIdx > 0 && setCurrentExIdx(currentExIdx - 1)
              }
              disabled={currentExIdx === 0}
            >
              ← Edellinen
            </button>
            {currentExIdx < totalEx - 1 ? (
              <button
                style={base.btn("primary")}
                onClick={() => setCurrentExIdx(currentExIdx + 1)}
              >
                Seuraava →
              </button>
            ) : (
              <button
                style={base.btn("primary")}
                onClick={() => setPhase(PHASES.REVIEW)}
              >
                Katsaus ✓
              </button>
            )}
          </div>

          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button
              style={{
                padding: "10px 20px",
                borderRadius: 10,
                border: `1px solid ${C.border}`,
                background: "transparent",
                color: C.textMuted,
                fontSize: 13,
                cursor: "pointer",
              }}
              onClick={() => setPhase(PHASES.REVIEW)}
            >
              Siirry katsaukseen ({modifiedCount}/{totalEx} muokattu)
            </button>
          </div>
        </div>

        {/* FAB: add custom exercise */}
        <button style={base.fab} onClick={() => setAddingCustom(true)}>
          +
        </button>

        {/* Custom exercise bottom sheet */}
        {addingCustom && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.75)",
              zIndex: 100,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
            onClick={() => setAddingCustom(false)}
          >
            <div
              style={{
                background: C.surface,
                borderRadius: "20px 20px 0 0",
                padding: `24px 20px max(32px, calc(${safeBot} + 20px))`,
                width: "100%",
                maxWidth: 480,
                border: `1px solid ${C.border}`,
                borderBottom: "none",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
                Lisää liike
              </div>
              <input
                style={{ ...base.input, marginBottom: 10, fontSize: 16 }}
                placeholder="Liikkeen nimi"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                autoFocus
              />
              <input
                style={{ ...base.input, marginBottom: 10, fontSize: 16 }}
                placeholder="Oletus (esim. 4x8-10)"
                value={customDefault}
                onChange={(e) => setCustomDefault(e.target.value)}
              />
              <input
                style={{ ...base.input, marginBottom: 16, fontSize: 16 }}
                placeholder="Lepo (esim. 2-3 min)"
                value={customRest}
                onChange={(e) => setCustomRest(e.target.value)}
              />
              <button
                style={{ ...base.btn("primary"), width: "100%" }}
                onClick={addCustomExercise}
              >
                Lisää treeniin
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ─── REVIEW PHASE ────────────────────────────────────────────────────────

  if (phase === PHASES.REVIEW) {
    const workout = WORKOUTS[selectedWorkout];
    const sections = [
      ...workout.sections,
      ...(customExercises.length > 0
        ? [{ title: "Lisätyt liikkeet", exercises: customExercises }]
        : []),
    ];

    return (
      <div style={base.container}>
        <SaveIndicator />

        <div style={base.header}>
          <div style={base.logo}>Katsaus</div>
          <h1 style={{ ...base.h1, fontSize: 18 }}>{workout.name}</h1>
          <p style={base.subtitle}>
            {sessionStartRef.current
              ? new Date(sessionStartRef.current).toLocaleDateString("fi-FI")
              : new Date().toLocaleDateString("fi-FI")}
          </p>
        </div>

        <div style={{ marginTop: 8 }}>
          {sections.map((section, si) => (
            <div key={si} style={{ marginBottom: 20 }}>
              <div style={{ ...base.sectionTag, marginBottom: 8 }}>
                {section.title}
              </div>
              {section.exercises.map((ex) => (
                <div key={ex.id} style={base.reviewRow}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      flex: "1 1 0",
                      minWidth: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {ex.name}
                  </div>
                  <input
                    style={{
                      background: "transparent",
                      border: "1px solid transparent",
                      borderRadius: 8,
                      padding: "6px 8px",
                      color: C.green,
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: "'JetBrains Mono', monospace",
                      textAlign: "right",
                      width: 130,
                      flexShrink: 0,
                      outline: "none",
                      transition: "border-color 0.15s",
                    }}
                    value={logs[ex.id] ?? ""}
                    onChange={(e) => updateLog(ex.id, e.target.value)}
                    onFocus={(e) =>
                      (e.target.style.borderColor = C.border)
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "transparent")
                    }
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={base.navRow}>
          <button
            style={base.btn("ghost")}
            onClick={() => {
              setPhase(PHASES.LOG);
              setCurrentExIdx(0);
            }}
          >
            ← Takaisin
          </button>
          <button style={base.btn("primary")} onClick={saveAndGoToExport}>
            Tallenna & vie →
          </button>
        </div>
      </div>
    );
  }

  // ─── EXPORT PHASE ────────────────────────────────────────────────────────

  if (phase === PHASES.EXPORT) {
    return (
      <div style={base.container}>
        <div style={base.header}>
          <div style={base.logo}>Valmis</div>
          <h1 style={base.h1}>Treeni kirjattu</h1>
        </div>

        <pre
          style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 14,
            padding: 18,
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            color: C.text,
            whiteSpace: "pre-wrap",
            lineHeight: 1.65,
            marginTop: 14,
            overflowX: "auto",
          }}
        >
          {exportText}
        </pre>

        <div style={{ marginTop: 14 }}>
          <button
            style={{
              ...base.btn(exportCopied ? "green" : "primary"),
              width: "100%",
              padding: "16px 0",
              fontSize: 15,
            }}
            onClick={async () => {
              await copyText(exportText);
              setExportCopied(true);
              setTimeout(() => setExportCopied(false), 2200);
            }}
          >
            {exportCopied ? "Kopioitu! ✓" : "Kopioi leikepöydälle"}
          </button>
        </div>

        <div style={{ ...base.navRow, marginTop: 10 }}>
          <button
            style={base.btn("ghost")}
            onClick={() => setPhase(PHASES.REVIEW)}
          >
            ← Muokkaa
          </button>
          <button style={base.btn("ghost")} onClick={resetToSelect}>
            Uusi treeni
          </button>
        </div>
      </div>
    );
  }

  return null;
}
