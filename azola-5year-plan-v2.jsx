import { useState, useEffect } from "react";

const YEARS = [
  {
    year: 1, period: "2026", theme: "BUILD THE BASE",
    tagline: "Debt-free. First funded account. Content engine running.",
    color: "#B8860B", accent: "#FFF8E7",
    incomeTarget: "R15–20k/month", savingsTarget: "R20,000", tradingTarget: "$25k prop funded",
    milestones: [
      "Clear Mr Price account, close it",
      "Clear phone debt",
      "Buy laptop on credit",
      "Pass first prop firm challenge",
      "Lock in daily routine — 100% commitment",
      "Launch Kevin4Traders YouTube (4+ videos)",
      "Set up Payhip store with SMC Checklist",
    ],
    quarters: [
      {
        q: "Q1", months: "Apr – Jun 2026", focus: "FOUNDATIONS",
        tasks: [
          "Buy first prop firm challenge (~$50–150 for $10k account)",
          "Clear Mr Price account fully, close it",
          "Reduce phone debt significantly",
          "Implement daily trading routine every single day",
          "Launch YouTube: 4 videos (CHFJPY / AUDUSD trade reviews)",
          "Set up Payhip store, list SMC Checklist product",
        ],
      },
      {
        q: "Q2", months: "Jul – Sep 2026", focus: "FIRST WIN",
        tasks: [
          "Pass challenge, get $10k funded account",
          "Buy laptop on credit (trading + content creation)",
          "Document 100 trades in NEXUS Trading Journal",
          "First digital product revenue (R500–3k target)",
          "250 YouTube subscribers",
          "Start affiliate link content on TikTok + Instagram",
        ],
      },
      {
        q: "Q3", months: "Oct – Dec 2026", focus: "SCALE UP",
        tasks: [
          "Get second prop firm account, scale to $25k funded",
          "R3–5k/month from digital + affiliate income",
          "500 YouTube subscribers",
          "60 days with zero revenge trades documented",
          "Start backtesting log: 200+ trades reviewed",
          "R10k saved towards R80k goal",
        ],
      },
      {
        q: "Q4", months: "Jan – Mar 2027", focus: "LOCK IN",
        tasks: [
          "$25k+ total prop funding across accounts",
          "R10k/month consistent side income (trading + digital)",
          "R20k saved",
          "90 days clean — no emotional closes or revenge trades",
          "All debt cleared except laptop credit",
          "500+ YouTube subs, monetisation research started",
        ],
      },
    ],
  },
  {
    year: 2, period: "2027", theme: "QUIT THE JOB",
    tagline: "Replace R8k salary. Hit R30k. Save R80k. Move to Somerset West.",
    color: "#2E7D5E", accent: "#F0FAF5",
    incomeTarget: "R35k/month", savingsTarget: "R80,000", tradingTarget: "$100k prop funded",
    milestones: [
      "Quit shift work permanently",
      "Move to quiet suburb (Somerset West or similar)",
      "Hit R30k/month consistent for 3 months straight",
      "R80k sitting in bank before resignation",
      "$100k in prop funding across multiple firms",
      "Kevin4Traders: 2,000+ subscribers",
    ],
    quarters: [
      {
        q: "Q1", months: "Apr – Jun 2027", focus: "MOMENTUM",
        tasks: [
          "Scale to $50k prop funding",
          "R15–20k/month total income",
          "R30k saved",
          "Launch second digital product (psychology course / guide)",
          "1,000 YouTube subscribers",
          "Mom: start planning retirement timeline conversation",
        ],
      },
      {
        q: "Q2", months: "Jul – Sep 2027", focus: "THRESHOLD",
        tasks: [
          "R25k/month consistent",
          "R55k saved",
          "$75k prop funding",
          "2,000 YouTube subscribers",
          "Affiliate income: R3–5k/month passively",
          "Start looking at apartments in Somerset West",
        ],
      },
      {
        q: "Q3", months: "Oct – Dec 2027", focus: "RESIGNATION",
        tasks: [
          "R30k+/month for 3 consecutive months",
          "R80k in savings — hit the number",
          "HAND IN RESIGNATION",
          "$100k prop funding",
          "Secure new apartment in quiet suburb",
          "Mac Mini M4 + 27\" monitor purchased",
        ],
      },
      {
        q: "Q4", months: "Jan – Mar 2028", focus: "NEW LIFE",
        tasks: [
          "First full quarter as full-time trader + creator",
          "Move into new place, set up proper trading desk",
          "R35k/month target",
          "Lock in commercial gym membership",
          "Daily routine runs without the commute disruption",
          "24\" second monitor added to setup",
        ],
      },
    ],
  },
  {
    year: 3, period: "2028", theme: "SCALE & TRAVEL",
    tagline: "R50k/month. First African trip. Buy the car.",
    color: "#6B3FA0", accent: "#F8F3FF",
    incomeTarget: "R50k/month", savingsTarget: "R150,000", tradingTarget: "$200k prop funded",
    milestones: [
      "Buy first car (white/black Starlet, Celero, or Swift)",
      "First international trip: Mauritius, Mozambique, or Tanzania",
      "R50k/month consistent",
      "$200k in prop funding",
      "MacBook 15\" M3 purchased",
      "Standing desk setup complete",
    ],
    quarters: [
      {
        q: "Q1", months: "Apr – Jun 2028", focus: "COMPOUND",
        tasks: [
          "$150k prop funding, multiple firms",
          "R40k/month income",
          "MacBook 15\" M3 — complete setup",
          "Kevin4Traders: 5,000 subscribers",
          "Digital products generating R10k+/month passively",
        ],
      },
      {
        q: "Q2", months: "Jul – Sep 2028", focus: "FIRST TRIP",
        tasks: [
          "First African trip: Mauritius or Mozambique (trade remotely)",
          "R45k/month",
          "$200k prop funding",
          "Prove you can trade and earn from anywhere",
          "Create travel content for Kevin4Traders brand",
        ],
      },
      {
        q: "Q3", months: "Oct – Dec 2028", focus: "MOMENTUM",
        tasks: [
          "R50k/month milestone hit",
          "Buy the car (white or black — Starlet / Celero / Swift)",
          "Complete standing desk setup",
          "Start exploring $500k prop firm pathways",
          "10,000 YouTube subscribers",
        ],
      },
      {
        q: "Q4", months: "Jan – Mar 2029", focus: "NEXT LEVEL",
        tasks: [
          "R50–60k/month consistent",
          "Personal savings building towards $10k USD",
          "Plan East Africa trip: Kenya, Tanzania, Ghana",
          "Explore prop firm scaling programs (FTMO Scale-Up etc.)",
          "Launch premium Kevin4Traders product ($97–197 course)",
        ],
      },
    ],
  },
  {
    year: 4, period: "2029", theme: "ASIA & FREEDOM",
    tagline: "6 months in Asia. Retire mom. R80k/month.",
    color: "#C0392B", accent: "#FFF5F5",
    incomeTarget: "R80k/month", savingsTarget: "R300,000 + $20k USD", tradingTarget: "$500k prop funded",
    milestones: [
      "6-month trip: Thailand, Bali, Japan, Hong Kong",
      "Trade from anywhere in the world",
      "Mom stops working — covered by you",
      "$500k in prop firm funding",
      "R80k/month consistent",
      "East Asian countries visited: Thailand, Bali, Japan",
    ],
    quarters: [
      {
        q: "Q1", months: "Apr – Jun 2029", focus: "PREPARATION",
        tasks: [
          "$350k prop funding",
          "R65k/month",
          "Plan mom retirement — set up monthly contribution to her",
          "Book Asia trip flights and accommodation",
          "Test remote trading workflow with shorter trip first",
        ],
      },
      {
        q: "Q2", months: "Jul – Sep 2029", focus: "ASIA BEGINS",
        tasks: [
          "Land in Thailand or Bali — base yourself there",
          "Trade the London/NY session from Asia time zone",
          "Document everything for Kevin4Traders content",
          "Mom officially retired (or transition started)",
          "$500k prop funding milestone",
        ],
      },
      {
        q: "Q3", months: "Oct – Dec 2029", focus: "DEEP TRAVEL",
        tasks: [
          "Move between Japan and Hong Kong",
          "R80k/month target",
          "Kevin4Traders: 25,000 subscribers",
          "$20k personal trading capital building",
          "Mom fully covered financially",
        ],
      },
      {
        q: "Q4", months: "Jan – Mar 2030", focus: "HOME BASE",
        tasks: [
          "Return to Cape Town, Somerset West base",
          "R80k/month locked in consistently",
          "Review and plan final push to R100k",
          "Personal account: $30k USD",
          "Content library built from Asia travels",
        ],
      },
    ],
  },
  {
    year: 5, period: "2030–31", theme: "THE CEILING",
    tagline: "R100k/month after tax. $2–5M prop funding. $50–100k personal account.",
    color: "#1565C0", accent: "#F0F5FF",
    incomeTarget: "R100k/month", savingsTarget: "$50–100k USD personal", tradingTarget: "$2–5M prop funded",
    milestones: [
      "R100k/month after tax — the original goal, done",
      "$2M+ in prop firm funding",
      "$50–100k personal trading account",
      "Europe trip: most of the continent covered",
      "Kevin4Traders: 50,000+ subscribers, passive income machine",
      "Living the ideal daily routine, every single day",
    ],
    quarters: [
      {
        q: "Q1", months: "Apr – Jun 2030", focus: "FINAL PUSH",
        tasks: [
          "$1M+ prop funding",
          "R90k/month",
          "Personal account: $50k USD",
          "Europe trip planning: Portugal, UK, Spain, Germany",
          "Kevin4Traders membership or coaching product launched",
        ],
      },
      {
        q: "Q2", months: "Jul – Sep 2030", focus: "EUROPE",
        tasks: [
          "European trip: trade from Portugal or Spain",
          "R100k/month milestone hit",
          "$2M prop funding landmark",
          "Kevin4Traders brand fully profitable standalone",
        ],
      },
      {
        q: "Q3", months: "Oct – Dec 2030", focus: "CONSOLIDATE",
        tasks: [
          "R100k/month consistent — 3 months straight",
          "Personal account: $75k+ USD",
          "Africa route: Kenya, Ghana, Zimbabwe, Lesotho",
          "Kevin4Traders: 50,000 subscribers",
          "Evaluate next 5-year vision",
        ],
      },
      {
        q: "Q4", months: "Jan – Mar 2031", focus: "LEGACY",
        tasks: [
          "$2–5M in prop funding",
          "$50–100k personal account",
          "R100k+/month after tax",
          "Every item on this plan — done",
          "Write the next 5-year plan from total freedom",
        ],
      },
    ],
  },
];

const STORAGE_KEY = "azola_5yr_plan_v2";

function loadChecked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveChecked(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function CheckItem({ id, label, color, small }) {
  const [checked, setChecked] = useState(() => {
    const stored = loadChecked();
    return !!stored[id];
  });

  function toggle() {
    const next = !checked;
    setChecked(next);
    const stored = loadChecked();
    stored[id] = next;
    saveChecked(stored);
  }

  return (
    <div
      onClick={toggle}
      style={{
        display: "flex", gap: 10, alignItems: "flex-start",
        cursor: "pointer", marginBottom: small ? 6 : 8,
        opacity: checked ? 0.45 : 1,
        transition: "opacity 0.2s",
      }}
    >
      <div style={{
        width: small ? 14 : 16, height: small ? 14 : 16,
        border: `2px solid ${checked ? color : "#CBD5E0"}`,
        borderRadius: 3, flexShrink: 0, marginTop: 2,
        background: checked ? color : "white",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s",
      }}>
        {checked && <span style={{ color: "white", fontSize: 9, fontWeight: 700 }}>✓</span>}
      </div>
      <span style={{
        fontSize: small ? 12 : 13,
        color: checked ? "#A0AEC0" : "#2D3748",
        textDecoration: checked ? "line-through" : "none",
        lineHeight: 1.5,
        fontFamily: "'Georgia', serif",
      }}>{label}</span>
    </div>
  );
}

export default function FiveYearPlan() {
  const [activeYear, setActiveYear] = useState(0);
  const [openQs, setOpenQs] = useState({});

  const year = YEARS[activeYear];

  function toggleQ(i) {
    setOpenQs(prev => ({ ...prev, [i]: !prev[i] }));
  }

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#FAFAF8",
      minHeight: "100vh",
      color: "#1A202C",
    }}>
      {/* Header */}
      <div style={{
        background: "#1A202C",
        padding: "40px 32px 32px",
        color: "white",
      }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <p style={{ color: "#718096", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", margin: "0 0 10px" }}>
            KEVIN4TRADERS · MASTER PLAN · CONFIDENTIAL
          </p>
          <h1 style={{ fontSize: "clamp(26px, 5vw, 46px)", fontWeight: 400, margin: "0 0 6px", letterSpacing: "-1px", lineHeight: 1.1 }}>
            AZOLA'S 5-YEAR <span style={{ color: "#F6AD55" }}>FREEDOM PLAN</span>
          </h1>
          <p style={{ color: "#718096", fontSize: 13, margin: "12px 0 0", fontStyle: "italic" }}>
            2026 – 2031 · Cape Town to the World · R8k to R100k/month
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "0 24px 64px" }}>

        {/* Mission Numbers */}
        <div style={{ padding: "32px 0", borderBottom: "1px solid #E2E8F0" }}>
          <p style={{ color: "#A0AEC0", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 16px" }}>THE MISSION</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 }}>
            {[
              { label: "Current Income", value: "R8,000/mo", sub: "Shift work" },
              { label: "Quit Trigger", value: "R30,000/mo", sub: "+ R80k saved" },
              { label: "Freedom Number", value: "R100,000/mo", sub: "After tax" },
              { label: "Prop Target", value: "$2–5M", sub: "Funded capital" },
              { label: "Personal Account", value: "$50–100k", sub: "USD" },
              { label: "Return Target", value: "5%/month", sub: "Consistent" },
            ].map((item, i) => (
              <div key={i} style={{
                background: "white",
                border: "1px solid #E2E8F0",
                padding: "14px 16px",
                borderRadius: 6,
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}>
                <p style={{ color: "#A0AEC0", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 4px" }}>{item.label}</p>
                <p style={{ color: "#2D3748", fontSize: 18, fontWeight: 700, margin: "0 0 2px", fontFamily: "monospace" }}>{item.value}</p>
                <p style={{ color: "#CBD5E0", fontSize: 11, margin: 0 }}>{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Year Tabs */}
        <div style={{ padding: "28px 0 20px" }}>
          <p style={{ color: "#A0AEC0", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 12px" }}>SELECT YEAR</p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {YEARS.map((y, i) => (
              <button
                key={i}
                onClick={() => { setActiveYear(i); setOpenQs({}); }}
                style={{
                  background: activeYear === i ? y.color : "white",
                  color: activeYear === i ? "white" : "#4A5568",
                  border: `1px solid ${activeYear === i ? y.color : "#E2E8F0"}`,
                  padding: "8px 14px",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "'Georgia', serif",
                  letterSpacing: 1,
                  borderRadius: 4,
                  fontWeight: activeYear === i ? 700 : 400,
                  transition: "all 0.15s",
                }}
              >
                YEAR {y.year} · {y.period}
              </button>
            ))}
          </div>
        </div>

        {/* Year Card */}
        <div style={{
          background: "white",
          border: "1px solid #E2E8F0",
          borderLeft: `4px solid ${year.color}`,
          padding: "24px 24px 20px",
          marginBottom: 20,
          borderRadius: "0 6px 6px 0",
          boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <p style={{ color: year.color, fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 4px" }}>
                YEAR {year.year} · {year.period}
              </p>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 4px", color: "#1A202C", letterSpacing: "-0.5px" }}>{year.theme}</h2>
              <p style={{ color: "#718096", fontSize: 13, margin: 0, fontStyle: "italic" }}>{year.tagline}</p>
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {[
                { label: "Income", value: year.incomeTarget },
                { label: "Savings", value: year.savingsTarget },
                { label: "Prop Funding", value: year.tradingTarget },
              ].map((t, i) => (
                <div key={i} style={{ textAlign: "right" }}>
                  <p style={{ color: "#A0AEC0", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 2px" }}>{t.label}</p>
                  <p style={{ color: year.color, fontSize: 13, margin: 0, fontFamily: "monospace", fontWeight: 700 }}>{t.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #F7FAFC" }}>
            <p style={{ color: "#A0AEC0", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 12px" }}>
              YEAR MILESTONES — tick as you complete
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 4 }}>
              {year.milestones.map((m, i) => (
                <CheckItem key={`y${activeYear}-m${i}`} id={`y${activeYear}-m${i}`} label={m} color={year.color} />
              ))}
            </div>
          </div>
        </div>

        {/* Quarters */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(370px, 1fr))", gap: 12, marginBottom: 40 }}>
          {year.quarters.map((q, i) => (
            <div key={i} style={{
              background: "white",
              border: `1px solid ${openQs[i] ? year.color + "66" : "#E2E8F0"}`,
              borderRadius: 6,
              overflow: "hidden",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              <div
                onClick={() => toggleQ(i)}
                style={{
                  padding: "16px 18px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: openQs[i] ? year.accent : "white",
                  transition: "background 0.15s",
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{
                    background: year.color, color: "white",
                    fontSize: 10, fontWeight: 700,
                    padding: "2px 8px", borderRadius: 3, letterSpacing: 1,
                  }}>{q.q}</span>
                  <span style={{ color: "#718096", fontSize: 11 }}>{q.months}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "#2D3748", fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>{q.focus}</span>
                  <span style={{ color: "#A0AEC0", fontSize: 16, lineHeight: 1 }}>{openQs[i] ? "−" : "+"}</span>
                </div>
              </div>
              {openQs[i] && (
                <div style={{ padding: "14px 18px 16px", borderTop: `1px solid ${year.color}22` }}>
                  {q.tasks.map((task, j) => (
                    <CheckItem
                      key={`y${activeYear}-q${i}-t${j}`}
                      id={`y${activeYear}-q${i}-t${j}`}
                      label={task}
                      color={year.color}
                      small
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Life Targets */}
        <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: 32, marginBottom: 32 }}>
          <p style={{ color: "#A0AEC0", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 20px" }}>
            LIFE TARGETS
          </p>
          <div style={{ background: "white", border: "1px solid #E2E8F0", borderRadius: 6, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
            {[
              { icon: "🏠", label: "Home", value: "Somerset West, quiet suburb, away from CBD" },
              { icon: "🚗", label: "Car", value: "White or Black — Toyota Starlet, Suzuki Celero/Swift, or VW Up" },
              { icon: "🖥️", label: "Trading Setup", value: "Mac Mini M4 · MacBook 15\" M3 · 27\" + 24\" monitors · Standing desk" },
              { icon: "💪", label: "Gym", value: "Commercial gym — wherever you are in the world" },
              { icon: "📈", label: "Prop Funding", value: "$2–5M across multiple firms" },
              { icon: "💰", label: "Personal Account", value: "$50,000–$100,000 USD" },
              { icon: "🎯", label: "Monthly Target", value: "R100,000 after tax" },
              { icon: "🚪", label: "Quit Job Trigger", value: "R30k/month + R80k saved (3 months consistent)" },
              { icon: "❤️", label: "Mom Retirement", value: "Year 4 — 2029" },
              { icon: "🌍", label: "Africa Travel", value: "Mozambique · Mauritius · Tanzania · Kenya · Ghana · Zimbabwe · Lesotho · Botswana" },
              { icon: "🌏", label: "Asia (6 months)", value: "Thailand · Bali · Japan · Hong Kong" },
              { icon: "🇪🇺", label: "Europe", value: "Most of Europe — Year 5" },
            ].map((item, i, arr) => (
              <div key={i} style={{
                display: "flex", gap: 16, alignItems: "flex-start",
                padding: "14px 20px",
                borderBottom: i < arr.length - 1 ? "1px solid #F7FAFC" : "none",
                background: i % 2 === 0 ? "white" : "#FAFAFA",
              }}>
                <span style={{ fontSize: 18, flexShrink: 0, width: 24 }}>{item.icon}</span>
                <span style={{ color: "#718096", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, width: 130, flexShrink: 0, paddingTop: 2 }}>{item.label}</span>
                <span style={{ color: "#2D3748", fontSize: 13, lineHeight: 1.5 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Routine */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ color: "#A0AEC0", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 16px" }}>
            IDEAL DAILY ROUTINE
          </p>
          <div style={{
            background: "white", border: "1px solid #E2E8F0", borderRadius: 6,
            display: "flex", flexWrap: "wrap",
            overflow: "hidden",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          }}>
            {[
              { time: "08:00", action: "Wake up & morning run" },
              { time: "09:30", action: "Charts: 1hr analysis session" },
              { time: "10:30", action: "Backtest / trade review: 1hr" },
              { time: "12:00", action: "Kevin4Traders: content, stores, social media, YouTube" },
              { time: "21:00", action: "Wind down: YouTube or a show" },
              { time: "22:00", action: "Write tomorrow's goals" },
              { time: "23:30", action: "Sleep" },
            ].map((r, i) => (
              <div key={i} style={{
                flex: "1 1 180px",
                padding: "14px 16px",
                borderRight: "1px solid #F0F0F0",
                borderBottom: "1px solid #F0F0F0",
              }}>
                <p style={{ color: "#2D3748", fontFamily: "monospace", fontSize: 15, fontWeight: 700, margin: "0 0 3px" }}>{r.time}</p>
                <p style={{ color: "#718096", fontSize: 12, margin: 0, lineHeight: 1.5 }}>{r.action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment */}
        <div style={{
          background: "#1A202C",
          padding: "28px 32px",
          borderRadius: 6,
          textAlign: "center",
        }}>
          <p style={{ color: "#718096", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 14px" }}>THE COMMITMENT</p>
          <p style={{
            color: "#F7FAFC", fontSize: 17, fontStyle: "italic",
            fontWeight: 400, margin: "0 0 10px", lineHeight: 1.7,
          }}>
            "In 5 years, mom is retired. The job is gone.<br />
            The account is funded. The world has been seen.<br />
            The number is R100k."
          </p>
          <p style={{ color: "#4A5568", fontSize: 11, margin: 0 }}>
            Azola · Kevin4Traders · Cape Town, South Africa
          </p>
        </div>

      </div>
    </div>
  );
}
