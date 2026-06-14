import React from "react";
import "./style.css";

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
import { useState, useEffect } from "react";

// ── Full JEE Syllabus Data ──────────────────────────────────
const JEE_SYLLABUS = {
  Physics: {
    color: "#3b82f6",
    icon: "⚛️",
    chapters: [
      { name: "Units & Dimensions", weightage: "low" },
      { name: "Kinematics", weightage: "high" },
      { name: "Laws of Motion", weightage: "high" },
      { name: "Work, Energy & Power", weightage: "high" },
      { name: "Rotational Motion", weightage: "high" },
      { name: "Gravitation", weightage: "medium" },
      { name: "Properties of Solids & Fluids", weightage: "medium" },
      { name: "Thermodynamics", weightage: "high" },
      { name: "Kinetic Theory of Gases", weightage: "medium" },
      { name: "Simple Harmonic Motion", weightage: "high" },
      { name: "Waves & Sound", weightage: "medium" },
      { name: "Electrostatics", weightage: "high" },
      { name: "Current Electricity", weightage: "high" },
      { name: "Magnetic Effects of Current", weightage: "high" },
      { name: "Magnetism & Matter", weightage: "low" },
      { name: "Electromagnetic Induction", weightage: "high" },
      { name: "Alternating Current", weightage: "high" },
      { name: "Electromagnetic Waves", weightage: "low" },
      { name: "Ray Optics", weightage: "high" },
      { name: "Wave Optics", weightage: "high" },
      { name: "Dual Nature of Matter & Radiation", weightage: "medium" },
      { name: "Atoms & Nuclei", weightage: "medium" },
      { name: "Semiconductors & Electronic Devices", weightage: "medium" },
      { name: "Communication Systems", weightage: "low" },
    ],
  },
  Chemistry: {
    color: "#10b981",
    icon: "🧪",
    chapters: [
      // Physical
      { name: "Some Basic Concepts of Chemistry", weightage: "low", tag: "Physical" },
      { name: "States of Matter", weightage: "medium", tag: "Physical" },
      { name: "Atomic Structure", weightage: "high", tag: "Physical" },
      { name: "Chemical Bonding & Molecular Structure", weightage: "high", tag: "Physical" },
      { name: "Chemical Thermodynamics", weightage: "high", tag: "Physical" },
      { name: "Equilibrium", weightage: "high", tag: "Physical" },
      { name: "Redox Reactions & Electrochemistry", weightage: "high", tag: "Physical" },
      { name: "Chemical Kinetics", weightage: "high", tag: "Physical" },
      { name: "Solutions", weightage: "medium", tag: "Physical" },
      { name: "Surface Chemistry", weightage: "low", tag: "Physical" },
      // Inorganic
      { name: "Classification of Elements & Periodicity", weightage: "medium", tag: "Inorganic" },
      { name: "General Principles of Metallurgy", weightage: "low", tag: "Inorganic" },
      { name: "Hydrogen", weightage: "low", tag: "Inorganic" },
      { name: "s-Block Elements", weightage: "medium", tag: "Inorganic" },
      { name: "p-Block Elements", weightage: "high", tag: "Inorganic" },
      { name: "d & f Block Elements", weightage: "high", tag: "Inorganic" },
      { name: "Coordination Compounds", weightage: "high", tag: "Inorganic" },
      { name: "Environmental Chemistry", weightage: "low", tag: "Inorganic" },
      // Organic
      { name: "Purification & Characterisation of Organic Compounds", weightage: "low", tag: "Organic" },
      { name: "Basic Principles of Organic Chemistry", weightage: "high", tag: "Organic" },
      { name: "Hydrocarbons", weightage: "high", tag: "Organic" },
      { name: "Organic Compounds with Halogens", weightage: "high", tag: "Organic" },
      { name: "Organic Compounds with Oxygen", weightage: "high", tag: "Organic" },
      { name: "Organic Compounds with Nitrogen", weightage: "high", tag: "Organic" },
      { name: "Polymers", weightage: "medium", tag: "Organic" },
      { name: "Biomolecules", weightage: "medium", tag: "Organic" },
      { name: "Chemistry in Everyday Life", weightage: "low", tag: "Organic" },
      { name: "Practical Organic Chemistry", weightage: "low", tag: "Organic" },
    ],
  },
  Mathematics: {
    color: "#f59e0b",
    icon: "📐",
    chapters: [
      { name: "Sets, Relations & Functions", weightage: "medium" },
      { name: "Complex Numbers", weightage: "high" },
      { name: "Quadratic Equations", weightage: "high" },
      { name: "Matrices & Determinants", weightage: "high" },
      { name: "Permutations & Combinations", weightage: "medium" },
      { name: "Binomial Theorem", weightage: "medium" },
      { name: "Sequences & Series", weightage: "high" },
      { name: "Limit, Continuity & Differentiability", weightage: "high" },
      { name: "Integral Calculus", weightage: "high" },
      { name: "Differential Equations", weightage: "high" },
      { name: "Co-ordinate Geometry", weightage: "high" },
      { name: "3D Geometry", weightage: "high" },
      { name: "Vector Algebra", weightage: "high" },
      { name: "Statistics & Probability", weightage: "high" },
      { name: "Trigonometry", weightage: "high" },
      { name: "Mathematical Reasoning", weightage: "low" },
    ],
  },
};

const WEIGHTAGE_META = {
  high:   { label: "High", color: "#ef4444", bg: "#3b0f0f" },
  medium: { label: "Med",  color: "#f59e0b", bg: "#2d1f00" },
  low:    { label: "Low",  color: "#6b7491", bg: "#1a1f2e" },
};

const STATUS_META = {
  not_started: { label: "Not Started", color: "#4a5268", icon: "○" },
  in_progress: { label: "In Progress", color: "#f59e0b", icon: "◑" },
  done:        { label: "Revised",     color: "#10b981", icon: "●" },
  needs_revision: { label: "Revise",  color: "#ef4444", icon: "!" },
};

function initProgress() {
  const p = {};
  Object.entries(JEE_SYLLABUS).forEach(([subj, data]) => {
    p[subj] = {};
    data.chapters.forEach((ch, i) => { p[subj][i] = "not_started"; });
  });
  return p;
}

export default function JEESyllabus() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("jee_progress_v2"));
      return saved || initProgress();
    } catch { return initProgress(); }
  });
  const [subject, setSubject] = useState("Physics");
  const [filter, setFilter] = useState("all"); // all | high | not_started | in_progress | done | needs_revision
  const [search, setSearch] = useState("");
  const [view, setView] = useState("subject"); // subject | overview

  useEffect(() => {
    localStorage.setItem("jee_progress_v2", JSON.stringify(progress));
  }, [progress]);

  const setStatus = (subj, idx, status) => {
    setProgress(p => ({ ...p, [subj]: { ...p[subj], [idx]: status } }));
  };

  const cycleStatus = (subj, idx) => {
    const order = ["not_started", "in_progress", "done", "needs_revision"];
    const cur = progress[subj]?.[idx] || "not_started";
    const next = order[(order.indexOf(cur) + 1) % order.length];
    setStatus(subj, idx, next);
  };

  const getStats = (subj) => {
    const p = progress[subj] || {};
    const total = JEE_SYLLABUS[subj].chapters.length;
    const done = Object.values(p).filter(s => s === "done").length;
    const inprog = Object.values(p).filter(s => s === "in_progress").length;
    const needs = Object.values(p).filter(s => s === "needs_revision").length;
    return { total, done, inprog, needs, pct: total ? Math.round((done / total) * 100) : 0 };
  };

  const totalStats = () => {
    let total = 0, done = 0;
    Object.keys(JEE_SYLLABUS).forEach(s => {
      const st = getStats(s);
      total += st.total; done += st.done;
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  };

  const subj = JEE_SYLLABUS[subject];
  const chapters = subj.chapters
    .map((ch, i) => ({ ...ch, idx: i, status: progress[subject]?.[i] || "not_started" }))
    .filter(ch => {
      if (filter === "high") return ch.weightage === "high";
      if (["not_started","in_progress","done","needs_revision"].includes(filter)) return ch.status === filter;
      return true;
    })
    .filter(ch => !search || ch.name.toLowerCase().includes(search.toLowerCase()));

  const ts = totalStats();

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #080b12; color: #dde3f0; font-family: 'Space Grotesk', sans-serif; }
    .app { min-height: 100vh; display: flex; flex-direction: column; }

    /* TOP NAV */
    .topnav { background: #0c1120; border-bottom: 1px solid #1a2240; padding: 0 28px; display: flex; align-items: center; gap: 0; height: 56px; }
    .brand { font-size: 16px; font-weight: 700; letter-spacing: -0.3px; color: #fff; margin-right: 32px; white-space: nowrap; }
    .brand span { color: #f59e0b; }
    .nav-tabs { display: flex; gap: 2px; }
    .nav-tab { padding: 6px 16px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; color: #6b7491; border: none; background: none; font-family: 'Space Grotesk', sans-serif; transition: all 0.15s; }
    .nav-tab.active { background: #1a2240; color: #dde3f0; }
    .nav-tab:hover { color: #dde3f0; }
    .spacer { flex: 1; }
    .total-badge { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #f59e0b; background: #2d1f00; padding: 5px 12px; border-radius: 20px; }

    /* SUBJECT TABS */
    .subject-bar { background: #0c1120; border-bottom: 1px solid #1a2240; padding: 0 28px; display: flex; gap: 0; }
    .subj-tab { padding: 14px 20px; font-size: 14px; font-weight: 600; cursor: pointer; color: #6b7491; border: none; background: none; font-family: 'Space Grotesk', sans-serif; transition: all 0.15s; border-bottom: 2px solid transparent; display: flex; align-items: center; gap: 8px; white-space: nowrap; }
    .subj-tab.active { color: #dde3f0; }
    .subj-tab:hover { color: #dde3f0; }

    /* OVERVIEW */
    .overview { padding: 32px 28px; }
    .ov-title { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
    .ov-sub { font-size: 13px; color: #6b7491; margin-bottom: 28px; }
    .ov-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
    .ov-card { background: #0c1120; border: 1px solid #1a2240; border-radius: 14px; padding: 24px; position: relative; overflow: hidden; }
    .ov-card-top { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .ov-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
    .ov-name { font-size: 17px; font-weight: 700; }
    .ov-pct { font-family: 'JetBrains Mono', monospace; font-size: 36px; font-weight: 700; line-height: 1; }
    .ov-pct-label { font-size: 12px; color: #6b7491; margin-top: 4px; }
    .ov-bar { height: 6px; background: #1a2240; border-radius: 3px; margin: 16px 0 12px; overflow: hidden; }
    .ov-fill { height: 100%; border-radius: 3px; transition: width 0.6s ease; }
    .ov-stats-row { display: flex; gap: 16px; }
    .ov-stat { font-size: 12px; color: #6b7491; }
    .ov-stat strong { font-family: 'JetBrains Mono', monospace; color: #dde3f0; font-size: 14px; }
    .ov-go { position: absolute; top: 20px; right: 20px; background: #1a2240; border: none; color: #6b7491; padding: 6px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; font-family: 'Space Grotesk', sans-serif; transition: all 0.15s; }
    .ov-go:hover { background: #222d4a; color: #dde3f0; }

    /* CHAPTER VIEW */
    .content { padding: 24px 28px; }
    .toolbar { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
    .search-wrap { position: relative; flex: 1; min-width: 180px; max-width: 300px; }
    .search-wrap input { width: 100%; background: #0c1120; border: 1px solid #1a2240; border-radius: 8px; padding: 8px 12px 8px 34px; color: #dde3f0; font-size: 13.5px; font-family: 'Space Grotesk', sans-serif; outline: none; transition: border-color 0.15s; }
    .search-wrap input:focus { border-color: #3b5bdb; }
    .search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: #4a5268; font-size: 14px; pointer-events: none; }
    .filter-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .fchip { padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid #1a2240; background: #0c1120; color: #6b7491; transition: all 0.15s; font-family: 'Space Grotesk', sans-serif; }
    .fchip.active, .fchip:hover { background: #1a2240; color: #dde3f0; border-color: #2a3860; }
    .fchip.f-high.active { background: #3b0f0f; color: #ef4444; border-color: #ef444440; }
    .fchip.f-done.active { background: #052e1c; color: #10b981; border-color: #10b98140; }
    .fchip.f-inprog.active { background: #2d1f00; color: #f59e0b; border-color: #f59e0b40; }
    .fchip.f-needs.active { background: #3b0f0f; color: #ef4444; border-color: #ef444440; }

    .stats-row { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
    .stat-pill { background: #0c1120; border: 1px solid #1a2240; border-radius: 8px; padding: 10px 16px; display: flex; align-items: center; gap: 10px; }
    .stat-pill-num { font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 700; line-height: 1; }
    .stat-pill-label { font-size: 11px; color: #6b7491; font-weight: 500; }
    .prog-bar { height: 4px; background: #1a2240; border-radius: 2px; margin-top: 28px; margin-bottom: 20px; overflow: hidden; }
    .prog-fill { height: 100%; border-radius: 2px; transition: width 0.5s; }

    /* CHAPTERS */
    .chapters { display: flex; flex-direction: column; gap: 1px; }
    .ch-group-label { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #3b4568; padding: 16px 0 8px; }
    .chapter-row { background: #0c1120; border: 1px solid #1a2240; border-radius: 10px; padding: 14px 16px; display: flex; align-items: center; gap: 14px; transition: border-color 0.15s; margin-bottom: 6px; }
    .chapter-row:hover { border-color: #2a3860; }
    .ch-status-btn { width: 32px; height: 32px; border-radius: 8px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; transition: all 0.15s; flex-shrink: 0; font-family: 'JetBrains Mono', monospace; }
    .ch-num { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #3b4568; width: 24px; flex-shrink: 0; }
    .ch-name { flex: 1; font-size: 14px; font-weight: 500; }
    .ch-tag { font-size: 10px; font-weight: 700; color: #4a5268; background: #1a2240; padding: 2px 7px; border-radius: 4px; font-family: 'JetBrains Mono', monospace; }
    .ch-weightage { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 5px; font-family: 'JetBrains Mono', monospace; }
    .status-select { background: #1a2240; border: 1px solid #2a3860; color: #dde3f0; border-radius: 6px; padding: 5px 8px; font-size: 12px; font-family: 'Space Grotesk', sans-serif; cursor: pointer; outline: none; }
    .empty { text-align: center; padding: 60px 20px; color: #3b4568; }
    .empty-icon { font-size: 40px; margin-bottom: 12px; }
    .legend { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
    .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #6b7491; }
    .legend-dot { width: 10px; height: 10px; border-radius: 3px; }

    @media (max-width: 600px) {
      .topnav { padding: 0 16px; }
      .subject-bar { padding: 0 16px; overflow-x: auto; }
      .content { padding: 16px; }
      .overview { padding: 20px 16px; }
    }
  `;

  const renderOverview = () => (
    <div className="overview">
      <div className="ov-title">JEE Preparation Overview</div>
      <div className="ov-sub">Track your progress across all three subjects.</div>
      <div className="ov-grid">
        {Object.entries(JEE_SYLLABUS).map(([s, data]) => {
          const st = getStats(s);
          return (
            <div key={s} className="ov-card">
              <div className="ov-card-top">
                <div className="ov-icon" style={{ background: data.color + "22" }}>{data.icon}</div>
                <div>
                  <div className="ov-name">{s}</div>
                  <div style={{ fontSize: 12, color: "#6b7491" }}>{st.total} chapters</div>
                </div>
              </div>
              <div className="ov-pct" style={{ color: data.color }}>{st.pct}<span style={{ fontSize: 18, color: "#4a5268" }}>%</span></div>
              <div className="ov-pct-label">completed</div>
              <div className="ov-bar"><div className="ov-fill" style={{ width: st.pct + "%", background: data.color }} /></div>
              <div className="ov-stats-row">
                <div className="ov-stat"><strong style={{ color: "#10b981" }}>{st.done}</strong> done</div>
                <div className="ov-stat"><strong style={{ color: "#f59e0b" }}>{st.inprog}</strong> in progress</div>
                <div className="ov-stat"><strong style={{ color: "#ef4444" }}>{st.needs}</strong> needs revision</div>
              </div>
              <button className="ov-go" onClick={() => { setSubject(s); setView("subject"); }}>Study →</button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSubject = () => {
    const st = getStats(subject);
    // group by tag if chemistry
    const hasTags = subj.chapters.some(ch => ch.tag);
    const groups = hasTags
      ? [...new Set(subj.chapters.map(ch => ch.tag))]
      : [null];

    return (
      <div className="content">
        <div className="stats-row">
          <div className="stat-pill">
            <div className="stat-pill-num" style={{ color: subj.color }}>{st.pct}%</div>
            <div className="stat-pill-label">Completed</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-num" style={{ color: "#10b981" }}>{st.done}</div>
            <div className="stat-pill-label">Done</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-num" style={{ color: "#f59e0b" }}>{st.inprog}</div>
            <div className="stat-pill-label">In Progress</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-num" style={{ color: "#ef4444" }}>{st.needs}</div>
            <div className="stat-pill-label">Needs Revision</div>
          </div>
        </div>

        <div className="prog-bar">
          <div className="prog-fill" style={{ width: st.pct + "%", background: subj.color }} />
        </div>

        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input placeholder="Search chapters…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="filter-row">
            {[
              { key: "all", label: "All", cls: "" },
              { key: "high", label: "🔥 High Priority", cls: "f-high" },
              { key: "not_started", label: "○ Not Started", cls: "" },
              { key: "in_progress", label: "◑ In Progress", cls: "f-inprog" },
              { key: "done", label: "● Done", cls: "f-done" },
              { key: "needs_revision", label: "! Revise", cls: "f-needs" },
            ].map(f => (
              <button key={f.key} className={`fchip ${f.cls} ${filter === f.key ? "active" : ""}`} onClick={() => setFilter(f.key)}>{f.label}</button>
            ))}
          </div>
        </div>

        <div className="legend">
          {Object.entries(STATUS_META).map(([k, v]) => (
            <div key={k} className="legend-item">
              <div className="legend-dot" style={{ background: v.color }} />
              {v.label}
            </div>
          ))}
          <div className="legend-item" style={{ marginLeft: "auto", fontSize: 11, color: "#3b4568" }}>Click the status button to cycle through states</div>
        </div>

        {chapters.length === 0
          ? <div className="empty"><div className="empty-icon">🔍</div><div>No chapters match this filter.</div></div>
          : hasTags
            ? groups.map(tag => {
                const grouped = chapters.filter(ch => ch.tag === tag);
                if (!grouped.length) return null;
                return (
                  <div key={tag}>
                    <div className="ch-group-label">{tag} Chemistry</div>
                    <div className="chapters">
                      {grouped.map(ch => <ChapterRow key={ch.idx} ch={ch} subj={subject} subjColor={subj.color} cycleStatus={cycleStatus} setStatus={setStatus} />)}
                    </div>
                  </div>
                );
              })
            : <div className="chapters">
                {chapters.map(ch => <ChapterRow key={ch.idx} ch={ch} subj={subject} subjColor={subj.color} cycleStatus={cycleStatus} setStatus={setStatus} />)}
              </div>
        }
      </div>
    );
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <nav className="topnav">
          <div className="brand">JEE<span>Prep</span></div>
          <div className="nav-tabs">
            <button className={`nav-tab ${view === "overview" ? "active" : ""}`} onClick={() => setView("overview")}>Overview</button>
            <button className={`nav-tab ${view === "subject" ? "active" : ""}`} onClick={() => setView("subject")}>Chapters</button>
          </div>
          <div className="spacer" />
          <div className="total-badge">{ts.done}/{ts.total} chapters done</div>
        </nav>

        {view === "subject" && (
          <div className="subject-bar">
            {Object.entries(JEE_SYLLABUS).map(([s, data]) => {
              const st = getStats(s);
              return (
                <button key={s} className={`subj-tab ${subject === s ? "active" : ""}`}
                  style={subject === s ? { color: data.color, borderBottomColor: data.color } : {}}
                  onClick={() => { setSubject(s); setSearch(""); setFilter("all"); }}>
                  {data.icon} {s}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: subject === s ? data.color : "#4a5268", marginLeft: 4 }}>
                    {st.pct}%
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {view === "overview" ? renderOverview() : renderSubject()}
      </div>
    </>
  );
}

function ChapterRow({ ch, subj, subjColor, cycleStatus, setStatus }) {
  const sm = STATUS_META[ch.status];
  const wm = WEIGHTAGE_META[ch.weightage];
  const statusColors = {
    not_started: { bg: "#1a2240", color: "#4a5268" },
    in_progress: { bg: "#2d1f00", color: "#f59e0b" },
    done:        { bg: "#052e1c", color: "#10b981" },
    needs_revision: { bg: "#3b0f0f", color: "#ef4444" },
  };
  const sc = statusColors[ch.status];

  return (
    <div className="chapter-row">
      <span className="ch-num">{String(ch.idx + 1).padStart(2, "0")}</span>
      <button
        className="ch-status-btn"
        style={{ background: sc.bg, color: sc.color }}
        onClick={() => cycleStatus(subj, ch.idx)}
        title="Click to change status"
      >
        {sm.icon}
      </button>
      <div className="ch-name" style={{ textDecoration: ch.status === "done" ? "line-through" : "none", color: ch.status === "done" ? "#4a5268" : "#dde3f0" }}>
        {ch.name}
      </div>
      {ch.tag && <span className="ch-tag">{ch.tag.toUpperCase().slice(0,3)}</span>}
      <span className="ch-weightage" style={{ background: wm.bg, color: wm.color }}>{wm.label}</span>
      <select
        className="status-select"
        value={ch.status}
        onChange={e => setStatus(subj, ch.idx, e.target.value)}
      >
        {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
      </select>
    </div>
  );
}

