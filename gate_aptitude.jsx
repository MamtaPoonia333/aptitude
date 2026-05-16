import { useState } from "react";

const sections = [
  {
    id: "quant",
    name: "Quantitative Aptitude",
    icon: "🔢",
    color: "#f97316",
    weight: "7–8 marks",
    desc: "Number-based calculation and reasoning. Most GATE GA marks come from here.",
    topics: [
      {
        name: "Number System",
        subtopics: ["Divisibility rules", "HCF & LCM", "Factors & multiples", "Unit digit tricks", "Remainders", "Cyclicity"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — Quantitative Aptitude (Chapter 1)", type: "book", note: "The single best book for number system. Clear methods, shortcut patterns, graded exercises." },
          { name: "Wifistudy GATE — Number System Hindi", type: "youtube", url: "https://youtube.com/@wifistudy", note: "Free Hindi playlist. Fast-paced, GATE-level problems." },
          { name: "IndiaBIX — Number System Practice", type: "website", url: "https://indiabix.com/aptitude/numbers/", note: "500+ free practice problems with solutions. Use daily." },
        ],
      },
      {
        name: "Percentages",
        subtopics: ["Percent change", "Successive % change", "Reverse percentage", "% of quantities"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — Percentages Chapter", type: "book", note: "Best shortcut methods for fast calculation under exam pressure." },
          { name: "IndiaBIX — Percentage Practice", type: "website", url: "https://indiabix.com/aptitude/percentage/", note: "Graded practice problems — start from Easy, go to Hard." },
        ],
      },
      {
        name: "Profit, Loss & Discount",
        subtopics: ["CP, SP, Profit%", "Marked price & discount", "Successive discounts", "Dishonest dealer"],
        freq: "Medium",
        resources: [
          { name: "RS Aggarwal — Profit & Loss", type: "book", note: "Classic treatment. Every formula and trick with 100+ solved examples." },
          { name: "IndiaBIX — Profit Loss", type: "website", url: "https://indiabix.com/aptitude/profit-and-loss/", note: "Free practice, answer explanations included." },
        ],
      },
      {
        name: "Ratio, Proportion & Averages",
        subtopics: ["Compound ratio", "Proportion types", "Average formula tricks", "Weighted average"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — Ratio & Averages", type: "book", note: "Most efficient shortcut methods. Good for mixed ratio-average problems that GATE loves." },
          { name: "IndiaBIX — Ratio & Average", type: "website", url: "https://indiabix.com/aptitude/ratio-and-proportion/", note: "Practice both topics together — they often appear combined." },
        ],
      },
      {
        name: "Time & Work",
        subtopics: ["LCM method", "Pipes & cisterns", "Work efficiency", "Men-days-hours"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — Time & Work", type: "book", note: "LCM shortcut method explained cleanly. Fastest approach for GATE NAT problems." },
          { name: "IndiaBIX — Time & Work", type: "website", url: "https://indiabix.com/aptitude/time-and-work/", note: "100+ practice problems. Essential daily practice topic." },
        ],
      },
      {
        name: "Time, Speed & Distance",
        subtopics: ["Relative speed", "Trains & platforms", "Boats & streams", "Average speed"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — TSD Chapter", type: "book", note: "Best structured approach: relative speed → trains → boats. Covers every sub-type GATE asks." },
          { name: "IndiaBIX — Speed Distance", type: "website", url: "https://indiabix.com/aptitude/time-and-distance/", note: "Daily practice especially boats and trains variants." },
        ],
      },
      {
        name: "Simple & Compound Interest",
        subtopics: ["SI formula", "CI formula & shortcuts", "Difference SI vs CI", "Half-yearly/quarterly"],
        freq: "Medium",
        resources: [
          { name: "RS Aggarwal — SI & CI", type: "book", note: "Formula derivation + 100 practice problems. Covers all GATE question types." },
          { name: "IndiaBIX — SI & CI Practice", type: "website", url: "https://indiabix.com/aptitude/simple-interest/", note: "Free graded practice with clear solutions." },
        ],
      },
      {
        name: "Mixtures & Alligation",
        subtopics: ["Alligation rule", "Mixing two solutions", "Replacement method"],
        freq: "Medium",
        resources: [
          { name: "Arun Sharma — Mixtures", type: "book", note: "Alligation cross method explained clearly. Most important shortcut here." },
          { name: "IndiaBIX — Alligation Practice", type: "website", url: "https://indiabix.com/aptitude/alligation-or-mixture/", note: "Practice the cross method under time pressure." },
        ],
      },
      {
        name: "Permutations, Combinations & Probability",
        subtopics: ["nPr, nCr formulas", "Arrangements with restrictions", "Basic probability", "Cards, coins, dice"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — P&C + Probability", type: "book", note: "Best book for P&C with difficulty-graded problems. Critical for GATE GA." },
          { name: "IndiaBIX — Permutation Practice", type: "website", url: "https://indiabix.com/aptitude/permutation-and-combination/", note: "Covers all standard patterns GATE recycles." },
        ],
      },
      {
        name: "Geometry & Mensuration",
        subtopics: ["Area & perimeter (2D)", "Volume & surface area (3D)", "Circles, triangles, quadrilaterals", "Coordinate geometry basics"],
        freq: "Medium",
        resources: [
          { name: "RS Aggarwal — Geometry & Mensuration", type: "book", note: "All formulas with visual diagrams. Covers every shape GATE has ever asked about." },
          { name: "IndiaBIX — Mensuration", type: "website", url: "https://indiabix.com/aptitude/area/", note: "Area + Volume both available. Use for formula revision drills." },
        ],
      },
      {
        name: "Sequences & Series",
        subtopics: ["AP, GP, HP", "Sum formulas", "Nth term", "Missing number in series"],
        freq: "Medium",
        resources: [
          { name: "Arun Sharma — Sequences", type: "book", note: "Clear classification of series types with pattern recognition techniques." },
          { name: "IndiaBIX — Series Practice", type: "website", url: "https://indiabix.com/non-verbal-reasoning/series/", note: "Number series + letter series — both GATE-relevant types." },
        ],
      },
      {
        name: "Data Interpretation",
        subtopics: ["Bar graphs", "Pie charts", "Line graphs", "Tables", "Mixed DI"],
        freq: "High",
        resources: [
          { name: "Arun Sharma — Data Interpretation Book (separate)", type: "book", note: "Dedicated DI book — the best. Calculation speed + accuracy training. This is where marks are easiest to grab." },
          { name: "IndiaBIX — DI Practice", type: "website", url: "https://indiabix.com/data-interpretation/bar-charts/", note: "All chart types covered with free practice sets." },
        ],
      },
    ],
  },
  {
    id: "verbal",
    name: "Verbal Ability",
    icon: "📝",
    color: "#8b5cf6",
    weight: "5–6 marks",
    desc: "English language, vocabulary, grammar and reading. Often neglected — but consistent marks here are easy with the right approach.",
    topics: [
      {
        name: "English Grammar",
        subtopics: ["Tenses (all 12)", "Articles (a, an, the)", "Prepositions", "Subject-Verb agreement", "Modals", "Voice (active/passive)", "Narration"],
        freq: "High",
        resources: [
          { name: "Wren & Martin — High School English Grammar", type: "book", note: "The definitive English grammar book. Free PDF widely available. Read the relevant chapters, solve every exercise." },
          { name: "English Jagran — Grammar Hindi Explanations", type: "youtube", url: "https://youtube.com/@EnglishJagran", note: "Grammar rules explained in Hindi with examples. Very accessible for Hindi-medium students." },
          { name: "IndiaBIX — Grammar Practice", type: "website", url: "https://indiabix.com/verbal-ability/grammar/", note: "Topic-wise grammar MCQs with explanations — use after studying each rule." },
        ],
      },
      {
        name: "Sentence Completion & Fillers",
        subtopics: ["Single blank", "Double blank", "Contextual meaning", "Collocations"],
        freq: "High",
        resources: [
          { name: "Norman Lewis — Word Power Made Easy", type: "book", note: "Best vocabulary-building book. Free PDF available. Learning roots, prefixes, and suffixes makes sentence completion fast and accurate." },
          { name: "IndiaBIX — Sentence Completion", type: "website", url: "https://indiabix.com/verbal-ability/sentence-completion/", note: "300+ practice questions covering every fill-in-the-blank type GATE uses." },
        ],
      },
      {
        name: "Vocabulary — Synonyms & Antonyms",
        subtopics: ["Common GRE-level words", "Roots & prefixes", "Context clues", "One-word substitution"],
        freq: "Medium",
        resources: [
          { name: "Norman Lewis — Word Power Made Easy", type: "book", note: "Build 1000+ words through the root-word method. 30 min/day for 2 months = permanent vocabulary. Nothing competes.", },
          { name: "IndiaBIX — Synonyms & Antonyms", type: "website", url: "https://indiabix.com/verbal-ability/synonyms/", note: "Practice with real GATE-level word difficulty. Check roots after every unfamiliar word." },
        ],
      },
      {
        name: "Reading Comprehension",
        subtopics: ["Main idea questions", "Inference questions", "Tone & purpose", "Vocabulary in context", "Speed reading"],
        freq: "High",
        resources: [
          { name: "GATE Official Previous Year GA Papers", type: "website", url: "https://gate.iitg.ac.in/", note: "Read every RC passage from past GATE papers. The style and difficulty is consistent. This is your primary practice material.", },
          { name: "Wren & Martin — RC Exercises", type: "book", note: "Comprehension passages with questions. Train the habit of reading first, then answering — never scan for keywords first." },
          { name: "The Hindu / The Indian Express (10 min daily)", type: "website", url: "https://thehindu.com/", note: "Read one editorial daily. Improves both reading speed and vocabulary simultaneously. Free online." },
        ],
      },
      {
        name: "Verbal Analogies",
        subtopics: ["Word relationships (cause-effect, part-whole, etc.)", "Degree relationships", "Functional analogies"],
        freq: "Medium",
        resources: [
          { name: "RS Aggarwal — Verbal Reasoning (Analogies chapter)", type: "book", note: "Systematic classification of all analogy types. Best for pattern recognition." },
          { name: "IndiaBIX — Verbal Analogies", type: "website", url: "https://indiabix.com/verbal-reasoning/analogy/", note: "Practice all analogy sub-types with explanations." },
        ],
      },
      {
        name: "Sentence Arrangement (Para-jumbles)",
        subtopics: ["Identifying opening sentence", "Logical connectors", "Pronoun references", "Chronological clues"],
        freq: "Medium",
        resources: [
          { name: "IndiaBIX — Para Jumbles", type: "website", url: "https://indiabix.com/verbal-ability/ordering-of-sentences/", note: "The best free practice source. Learn to spot opening sentences and connector words first." },
          { name: "Wren & Martin — Paragraph Practice", type: "book", note: "Teaches logical flow of ideas — builds the instinct needed for jumbled sentences." },
        ],
      },
      {
        name: "Critical Reasoning & Verbal Deduction",
        subtopics: ["Assumptions", "Conclusions", "Strengthen / Weaken", "Logical gaps", "Inferences"],
        freq: "Medium",
        resources: [
          { name: "MK Pandey — Analytical Reasoning", type: "book", note: "Best book for critical reasoning in India. Covers assumption, conclusion, and argument types that GATE directly uses." },
          { name: "IndiaBIX — Verbal Reasoning", type: "website", url: "https://indiabix.com/verbal-reasoning/statement-and-conclusion/", note: "Statement-conclusion, assumption, and argument practice — all free." },
        ],
      },
    ],
  },
  {
    id: "logical",
    name: "Logical Reasoning",
    icon: "🧩",
    color: "#06b6d4",
    weight: "2–4 marks",
    desc: "Puzzle-based and pattern-based questions. Appears every year — quick wins for well-practiced students.",
    topics: [
      {
        name: "Blood Relations",
        subtopics: ["Family tree construction", "Coded blood relations", "Mixed relation puzzles"],
        freq: "Medium",
        resources: [
          { name: "RS Aggarwal — Verbal Reasoning (Blood Relations)", type: "book", note: "Best systematic approach — draw the family tree every time. RS Aggarwal covers every GATE-type pattern." },
          { name: "IndiaBIX — Blood Relations", type: "website", url: "https://indiabix.com/logical-reasoning/blood-relation-test/", note: "Practice 50+ problems until family tree drawing becomes automatic." },
        ],
      },
      {
        name: "Direction Sense",
        subtopics: ["Left/right turns", "Compass directions", "Shadow problems", "Net displacement"],
        freq: "Low-Medium",
        resources: [
          { name: "RS Aggarwal — Direction Sense", type: "book", note: "Clean method: always start with a fixed point, draw every move. Covers shadow-based direction trick problems." },
          { name: "IndiaBIX — Direction Sense", type: "website", url: "https://indiabix.com/logical-reasoning/direction-sense-test/", note: "Fast practice with instant explanations." },
        ],
      },
      {
        name: "Coding-Decoding",
        subtopics: ["Letter coding", "Number coding", "Symbol substitution", "Mixed codes"],
        freq: "Medium",
        resources: [
          { name: "RS Aggarwal — Coding Decoding", type: "book", note: "Most thorough coverage of all coding types. Teaches a consistent decoding approach rather than guessing." },
          { name: "IndiaBIX — Coding Decoding", type: "website", url: "https://indiabix.com/logical-reasoning/coding-decoding/", note: "Graded practice — solve 30 problems minimum per sitting." },
        ],
      },
      {
        name: "Syllogisms",
        subtopics: ["All, Some, No statements", "Venn diagram method", "Possibility cases", "Definite conclusions"],
        freq: "High",
        resources: [
          { name: "MK Pandey — Analytical Reasoning (Syllogisms)", type: "book", note: "Best treatment of Venn diagram method for syllogisms — covers 'possibility' type questions that GATE frequently uses.", },
          { name: "IndiaBIX — Syllogism Practice", type: "website", url: "https://indiabix.com/logical-reasoning/syllogism/", note: "300+ practice problems. Critical — do all of these." },
        ],
      },
      {
        name: "Number Series & Letter Series",
        subtopics: ["Difference series", "Ratio series", "Prime/square patterns", "Mixed series", "Letter position patterns"],
        freq: "High",
        resources: [
          { name: "RS Aggarwal — Series Completion", type: "book", note: "Every series type classified systematically. Best for learning to identify the pattern quickly." },
          { name: "IndiaBIX — Number & Letter Series", type: "website", url: "https://indiabix.com/non-verbal-reasoning/series/", note: "Hundreds of practice problems — speed matters here, so timed practice is key." },
        ],
      },
      {
        name: "Puzzles & Seating Arrangement",
        subtopics: ["Linear arrangement", "Circular arrangement", "Floor-based puzzles", "Matrix puzzles"],
        freq: "Medium",
        resources: [
          { name: "MK Pandey — Analytical Reasoning (Puzzles)", type: "book", note: "The gold standard for seating and arrangement puzzles. Systematic grid approach for every type.", },
          { name: "IndiaBIX — Seating Arrangement", type: "website", url: "https://indiabix.com/logical-reasoning/seating-arrangement/", note: "Practice with timed sessions — GATE puzzle questions reward speed, not just accuracy." },
        ],
      },
      {
        name: "Clocks & Calendars",
        subtopics: ["Angle between hands", "Time gained/lost", "Odd days method", "Day of the week"],
        freq: "Low",
        resources: [
          { name: "RS Aggarwal — Clocks & Calendars", type: "book", note: "Formula-based approach. Learn the odd days table for calendar — it makes day-finding problems trivial." },
          { name: "IndiaBIX — Clocks & Calendars", type: "website", url: "https://indiabix.com/aptitude/clock/", note: "Practice for accuracy — these are usually 1-mark guaranteed if formula is memorized." },
        ],
      },
    ],
  },
];

const FREQ_STYLE = {
  High:       { bg: "#fee2e2", color: "#dc2626", border: "#fecaca" },
  Medium:     { bg: "#fef3c7", color: "#d97706", border: "#fde68a" },
  "Low-Medium": { bg: "#f0fdf4", color: "#16a34a", border: "#bbf7d0" },
  Low:        { bg: "#f1f5f9", color: "#64748b", border: "#e2e8f0" },
};
const TYPE_STYLE = {
  youtube: { icon: "▶", color: "#ef4444" },
  book:    { icon: "📖", color: "#f59e0b" },
  website: { icon: "🌐", color: "#6366f1" },
  course:  { icon: "🎓", color: "#10b981" },
};

export default function AptitudeGuide() {
  const [activeSection, setActiveSection] = useState("quant");
  const [expanded, setExpanded] = useState({});
  const [view, setView] = useState("topics"); // "topics" | "strategy"

  const sec = sections.find(s => s.id === activeSection);
  const toggle = (name) => setExpanded(p => ({ ...p, [name]: !p[name] }));

  return (
    <div style={{ minHeight: "100vh", background: "#0c0c14", fontFamily: "system-ui, sans-serif", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .heading { font-family: 'Bebas Neue', sans-serif; letter-spacing: 1px; }
        .body { font-family: 'Space Grotesk', sans-serif; }
        .mono { font-family: 'IBM Plex Mono', monospace; }

        .sec-btn {
          padding: 10px 20px;
          border-radius: 8px;
          border: 1.5px solid #1e2030;
          background: transparent;
          cursor: pointer;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #64748b;
          transition: all 0.18s;
          display: flex; align-items: center; gap: 8px;
          white-space: nowrap;
        }
        .sec-btn:hover { color: #e2e8f0; border-color: #334155; }
        .sec-btn.on { color: #fff; }

        .topic-card {
          border: 1.5px solid #1e2030;
          border-radius: 12px;
          background: #13131f;
          margin-bottom: 10px;
          overflow: hidden;
          transition: border-color 0.18s;
        }
        .topic-card:hover { border-color: #2d2d45; }

        .topic-head {
          padding: 14px 18px;
          cursor: pointer;
          display: flex; align-items: center; gap: 12px;
        }

        .res-row {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          background: #0e0e1a;
          border: 1px solid #1e2030;
          margin: 0 14px 10px;
          transition: border-color 0.18s;
        }
        .res-row:hover { border-color: #334155; }

        .sub-chip {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-family: 'IBM Plex Mono', monospace;
          background: #1e2030;
          color: #94a3b8;
          margin: 2px;
        }

        .view-btn {
          padding: 7px 18px;
          border-radius: 6px;
          border: 1.5px solid #1e2030;
          background: transparent;
          cursor: pointer;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          transition: all 0.15s;
        }
        .view-btn.on { background: #1e2030; color: #e2e8f0; }
      `}</style>

      {/* HERO HEADER */}
      <div style={{ background: "linear-gradient(135deg, #0f0f1e 0%, #161628 100%)", borderBottom: "1px solid #1e2030", padding: "28px 28px 24px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <div style={{ background: "#fbbf2420", border: "1px solid #fbbf2440", borderRadius: 8, padding: "6px 12px" }}>
              <span className="mono" style={{ fontSize: 11, color: "#fbbf24", letterSpacing: 2 }}>GATE DA · GENERAL APTITUDE</span>
            </div>
            <div style={{ background: "#10b98120", border: "1px solid #10b98140", borderRadius: 8, padding: "6px 12px" }}>
              <span className="mono" style={{ fontSize: 11, color: "#10b981" }}>15 MARKS · 10 QUESTIONS · FREE MARKS</span>
            </div>
          </div>

          <h1 className="heading" style={{ fontSize: 52, color: "#f1f5f9", lineHeight: 1 }}>
            COMPLETE <span style={{ color: "#fbbf24" }}>APTITUDE</span> GUIDE
          </h1>
          <p className="body" style={{ color: "#64748b", marginTop: 10, fontSize: 14 }}>
            Every topic · Best free resources · Exam frequency · Subtopics breakdown
          </p>

          <div style={{ display: "flex", gap: 20, marginTop: 18, flexWrap: "wrap" }}>
            {[
              ["15", "Marks in GATE", "#fbbf24"],
              ["10", "Questions", "#f97316"],
              ["3", "Major Sections", "#8b5cf6"],
              ["100%", "Free Resources", "#10b981"],
            ].map(([n, l, c]) => (
              <div key={l} style={{ textAlign: "center", background: "#13131f", border: "1px solid #1e2030", borderRadius: 10, padding: "10px 18px" }}>
                <div className="heading" style={{ fontSize: 28, color: c }}>{n}</div>
                <div className="mono" style={{ fontSize: 9, color: "#475569", marginTop: 1 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION TABS */}
      <div style={{ borderBottom: "1px solid #1e2030", padding: "14px 28px", display: "flex", gap: 8, overflowX: "auto", background: "#0e0e1a" }}>
        {sections.map(s => (
          <button key={s.id} className={`sec-btn ${activeSection === s.id ? "on" : ""}`}
            onClick={() => setActiveSection(s.id)}
            style={activeSection === s.id ? { borderColor: s.color + "50", background: s.color + "12", color: "#fff" } : {}}>
            <span>{s.icon}</span>
            <span>{s.name}</span>
            <span className="mono" style={{ fontSize: 9, padding: "1px 6px", borderRadius: 4, background: activeSection === s.id ? s.color + "30" : "#1e2030", color: activeSection === s.id ? s.color : "#475569" }}>
              {s.topics.length} topics
            </span>
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <button className={`view-btn ${view === "topics" ? "on" : ""}`} onClick={() => setView("topics")}>Topics</button>
          <button className={`view-btn ${view === "strategy" ? "on" : ""}`} onClick={() => setView("strategy")}>Strategy</button>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "24px 20px" }}>

        {/* Section banner */}
        <div style={{ border: `1.5px solid ${sec.color}30`, borderRadius: 12, background: sec.color + "0c", padding: "16px 20px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="heading" style={{ fontSize: 28, color: sec.color }}>{sec.icon} {sec.name}</h2>
            <p className="body" style={{ color: "#94a3b8", fontSize: 13, marginTop: 4 }}>{sec.desc}</p>
          </div>
          <div style={{ background: sec.color + "20", border: `1px solid ${sec.color}40`, borderRadius: 8, padding: "6px 14px", textAlign: "center" }}>
            <div className="heading" style={{ fontSize: 22, color: sec.color }}>{sec.weight}</div>
            <div className="mono" style={{ fontSize: 9, color: "#64748b" }}>EXPECTED</div>
          </div>
        </div>

        {view === "strategy" ? (
          <StrategyView />
        ) : (
          <>
            {/* Frequency legend */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
              <span className="mono" style={{ fontSize: 10, color: "#475569" }}>FREQUENCY:</span>
              {Object.entries(FREQ_STYLE).map(([k, v]) => (
                <span key={k} style={{ ...v, background: v.bg, border: `1px solid ${v.border}`, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontFamily: "monospace" }}>
                  {k}
                </span>
              ))}
            </div>

            {sec.topics.map((topic, i) => {
              const isOpen = expanded[topic.name];
              const fs = FREQ_STYLE[topic.freq];
              return (
                <div key={topic.name} className="topic-card" style={isOpen ? { borderColor: sec.color + "40" } : {}}>
                  <div className="topic-head" onClick={() => toggle(topic.name)}>
                    <span className="mono" style={{ fontSize: 10, color: "#334155", minWidth: 22 }}>{String(i + 1).padStart(2, "0")}</span>
                    <div style={{ flex: 1 }}>
                      <div className="body" style={{ fontWeight: 600, fontSize: 14, color: "#e2e8f0" }}>{topic.name}</div>
                      <div style={{ marginTop: 5, display: "flex", flexWrap: "wrap" }}>
                        {topic.subtopics.slice(0, isOpen ? 99 : 3).map(st => (
                          <span key={st} className="sub-chip">{st}</span>
                        ))}
                        {!isOpen && topic.subtopics.length > 3 && (
                          <span className="sub-chip" style={{ color: sec.color }}>+{topic.subtopics.length - 3} more</span>
                        )}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                      <span style={{ ...fs, background: fs.bg, border: `1px solid ${fs.border}`, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontFamily: "monospace" }}>
                        {topic.freq}
                      </span>
                      <span className="mono" style={{ fontSize: 10, color: "#334155", background: "#13131f", border: "1px solid #1e2030", padding: "2px 6px", borderRadius: 4 }}>
                        {topic.resources.length}📚
                      </span>
                      <span style={{ color: "#475569", transition: "transform 0.2s", display: "inline-block", transform: isOpen ? "rotate(180deg)" : "none" }}>▾</span>
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{ paddingBottom: 4 }}>
                      <div style={{ height: 1, background: "#1e2030", margin: "0 0 12px" }} />
                      {topic.resources.map((res, j) => {
                        const ts = TYPE_STYLE[res.type];
                        return (
                          <div key={j} className="res-row">
                            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#1e2030", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
                              {ts.icon}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                {res.url ? (
                                  <a href={res.url} target="_blank" rel="noopener noreferrer"
                                    style={{ fontWeight: 600, fontSize: 13, color: "#e2e8f0", textDecoration: "none", fontFamily: "'Space Grotesk', sans-serif" }}
                                    onMouseEnter={e => e.target.style.color = sec.color}
                                    onMouseLeave={e => e.target.style.color = "#e2e8f0"}>
                                    {res.name} ↗
                                  </a>
                                ) : (
                                  <span style={{ fontWeight: 600, fontSize: 13, color: "#e2e8f0", fontFamily: "'Space Grotesk', sans-serif" }}>{res.name}</span>
                                )}
                                <span className="mono" style={{ fontSize: 9, padding: "1px 6px", borderRadius: 3, color: ts.color, background: ts.color + "15", border: `1px solid ${ts.color}30` }}>
                                  {res.type}
                                </span>
                              </div>
                              <p className="body" style={{ color: "#64748b", fontSize: 12.5, marginTop: 5, lineHeight: 1.6 }}>{res.note}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

function StrategyView() {
  const points = [
    {
      icon: "⏱️", color: "#fbbf24", title: "Time Investment",
      body: "Spend exactly 30 minutes per day on GA — not more, not less. After 3–4 months this becomes 15 high-confidence marks. GA is the most time-efficient part of GATE."
    },
    {
      icon: "📊", color: "#f97316", title: "Priority Order",
      body: "DI > Quant (TSD, T&W, %) > Verbal RC > Syllogisms > Vocabulary > Rest. DI questions are the most predictable and highest-ROI. Master them first."
    },
    {
      icon: "📚", color: "#8b5cf6", title: "Books: Just Two",
      body: "Arun Sharma — Quantitative Aptitude (for all quant topics). Norman Lewis — Word Power Made Easy (for vocabulary). These two books + IndiaBIX practice = complete GA preparation."
    },
    {
      icon: "🌐", color: "#06b6d4", title: "Daily Practice Website",
      body: "IndiaBIX.com — completely free, no login required. 30 problems per day minimum. Topic-wise, graded by difficulty, with clear explanations. This is your practice engine."
    },
    {
      icon: "📰", color: "#10b981", title: "Verbal Shortcut",
      body: "Read one editorial from The Hindu every morning. 10 minutes. Improves RC speed, vocabulary, and grammar feel simultaneously. After 60 days the verbal section becomes trivial."
    },
    {
      icon: "🎯", color: "#ec4899", title: "Negative Marking Rule",
      body: "GA has MCQs with -1/3 negative marking. Never guess blindly. If you can eliminate 2 options confidently → attempt it. If you cannot eliminate even one → skip it. This rule alone saves 2–3 marks."
    },
    {
      icon: "📄", color: "#f59e0b", title: "Previous Year Papers",
      body: "Solve all GATE DA + GATE CS GA sections from 2016 onwards (100+ GA questions). The pattern is very consistent — the same topic types recur. This is your best mock test."
    },
    {
      icon: "⚡", color: "#6366f1", title: "The Hidden Truth",
      body: "Most GATE aspirants ignore GA until the last month. If you start now and do 30 min/day, you will outscore them by 6–8 marks in GA alone — which can shift your rank by thousands."
    },
  ];

  return (
    <div>
      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: "#fbbf24", marginBottom: 20 }}>
        GA STRATEGY — HOW TO GET FULL 15 MARKS
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 12 }}>
        {points.map((p, i) => (
          <div key={i} style={{ background: "#13131f", border: `1.5px solid ${p.color}25`, borderRadius: 12, padding: "18px 20px", borderLeft: `3px solid ${p.color}` }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: 22 }}>{p.icon}</span>
              <div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, color: p.color, marginBottom: 6 }}>{p.title}</div>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: "#94a3b8", lineHeight: 1.65 }}>{p.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
