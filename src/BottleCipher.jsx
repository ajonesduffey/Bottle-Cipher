import { useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const COLORS = [
  { id: "crimson", label: "Crimson", hex: "#8B1A1A", mid: "#B22222", glow: "rgba(178,34,34,0.55)" },
  { id: "cobalt",  label: "Cobalt",  hex: "#14366B", mid: "#1A5DAD", glow: "rgba(26,93,173,0.55)"  },
  { id: "emerald", label: "Emerald", hex: "#0A5230", mid: "#0F7A48", glow: "rgba(15,122,72,0.55)"  },
  { id: "amber",   label: "Amber",   hex: "#9A5200", mid: "#D4780A", glow: "rgba(212,120,10,0.55)" },
  { id: "violet",  label: "Violet",  hex: "#4A1070", mid: "#7A1FAD", glow: "rgba(122,31,173,0.55)" },
  { id: "teal",    label: "Teal",    hex: "#0A5060", mid: "#0A8090", glow: "rgba(10,128,144,0.55)" },
];

const MAP = Object.fromEntries(COLORS.map(c => [c.id, c]));

const MODES = {
  easy: {
    label: "Easy",
    glyph: "◎",
    accent: "#58D88A",
    desc: "Reveals which vials are correctly placed after each submission",
  },
  normal: {
    label: "Normal",
    glyph: "◈",
    accent: "#E8C84A",
    desc: "Shows only the count of correctly placed vials",
  },
  hard: {
    label: "Hard",
    glyph: "◆",
    accent: "#C0392B",
    desc: "No record of past attempts is kept",
  },
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Shared ───────────────────────────────────────────────────────────────────

const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Cinzel:wght@400;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
`;

const BG = "radial-gradient(ellipse at 40% 0%, #0E1F30 0%, #070E18 55%, #040810 100%)";

function GhostButton({ children, onClick, style = {} }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "rgba(138,112,64,0.12)" : "transparent",
        border: `1px solid ${hov ? "rgba(196,160,80,0.8)" : "rgba(138,112,64,0.55)"}`,
        color: hov ? "#D4B060" : "#C4A050",
        padding: "11px 40px",
        fontSize: 11, letterSpacing: 5,
        fontFamily: "'Cinzel', serif",
        textTransform: "uppercase",
        cursor: "pointer", borderRadius: 4,
        transition: "all 0.2s ease",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

// ─── Bottle ───────────────────────────────────────────────────────────────────

function Bottle({ colorId, selected, onClick, size = "lg" }) {
  const c = MAP[colorId];
  const w = size === "lg" ? 62 : 30;
  const h = size === "lg" ? 130 : 63;

  return (
    <div
      onClick={onClick}
      title={c.label}
      style={{
        width: w, height: h, flexShrink: 0,
        cursor: onClick ? "pointer" : "default",
        filter: selected
          ? `drop-shadow(0 0 14px ${c.glow}) drop-shadow(0 0 6px ${c.glow})`
          : "drop-shadow(0 3px 6px rgba(0,0,0,0.6))",
        transform: selected ? "translateY(-10px) scale(1.07)" : "none",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      <svg viewBox="0 0 60 122" width={w} height={h} overflow="visible">
        <rect x="23" y="1"  width="14" height="5"  rx="2.5" fill="#C4A050" />
        <rect x="21" y="5"  width="18" height="8"  rx="2.5" fill="#A07830" />
        <path d="M 22 13 L 20 26 L 40 26 L 38 13 Z"
          fill="rgba(180,220,255,0.07)" stroke="rgba(200,230,255,0.2)" strokeWidth="1.2" />
        <path d="M 20 26 Q 13 34 11 44 L 49 44 Q 47 34 40 26 Z"
          fill="rgba(180,220,255,0.06)" stroke="rgba(200,230,255,0.18)" strokeWidth="1.2" />
        <path d="M 11 44 Q 6 60 6 74 Q 6 107 30 110 Q 54 107 54 74 Q 54 60 49 44 Z"
          fill="rgba(180,220,255,0.06)" stroke="rgba(200,230,255,0.2)" strokeWidth="1.5" />
        <path d="M 12 56 Q 7 65 7 75 Q 7 107 30 110 Q 53 107 53 75 Q 53 65 48 56 Z"
          fill={c.hex} opacity="0.93" />
        <ellipse cx="30" cy="56" rx="18" ry="3" fill="rgba(255,255,255,0.13)" />
        <path d="M 12 56 Q 9 63 9 72 L 13 72 Q 13 63 15 56 Z" fill={c.mid} opacity="0.4" />
        <path d="M 16 30 Q 13 46 13 62" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5"
          fill="none" strokeLinecap="round" />
        <path d="M 18 26 L 16 30" stroke="rgba(255,255,255,0.2)" strokeWidth="2"
          fill="none" strokeLinecap="round" />
        <path d="M 48 48 Q 51 62 51 74" stroke="rgba(255,255,255,0.07)" strokeWidth="2"
          fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// ─── Attempt row ──────────────────────────────────────────────────────────────

function AttemptRow({ attempt, rowNum }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "8px 14px",
      background: "rgba(255,255,255,0.025)",
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.07)",
    }}>
      <span style={{
        color: "rgba(220,200,160,0.3)", fontSize: 11,
        fontFamily: "monospace", width: 14, flexShrink: 0,
      }}>{rowNum}</span>
      <div style={{ display: "flex", gap: 5 }}>
        {attempt.arrangement.map((cid, i) => (
          <Bottle key={i} colorId={cid} size="sm" />
        ))}
      </div>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", gap: 3 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{
              width: 7, height: 7, borderRadius: "50%",
              background: i < attempt.matches ? "#E8C84A" : "rgba(255,255,255,0.1)",
              boxShadow: i < attempt.matches ? "0 0 5px #E8C84A88" : "none",
              transition: "all 0.3s ease",
            }} />
          ))}
        </div>
        <span style={{
          color: "#E8C84A", fontSize: 13, fontWeight: 600,
          fontFamily: "Georgia, serif", minWidth: 14, textAlign: "right",
        }}>{attempt.matches}</span>
      </div>
    </div>
  );
}

// ─── Welcome Screen ───────────────────────────────────────────────────────────

function WelcomeScreen({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      minHeight: "100vh", background: BG,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      color: "#E8DFC8",
    }}>
      <style>{GLOBAL_STYLE}</style>

      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{
          fontSize: 10, letterSpacing: 7, color: "#8A7040",
          textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 10,
        }}>
          The Alchemist's Trial
        </div>
        <h1 style={{ fontSize: 42, fontWeight: 300, letterSpacing: 3, color: "#E8DFC8", lineHeight: 1.1 }}>
          Cipher of Vials
        </h1>
        <p style={{ marginTop: 10, fontSize: 14, fontStyle: "italic", color: "rgba(232,223,200,0.4)", fontWeight: 300 }}>
          Arrange six mysterious vials to match the hidden formula
        </p>
      </div>

      {/* Decorative bottles */}
      <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
        {COLORS.map(c => <Bottle key={c.id} colorId={c.id} size="sm" />)}
      </div>

      {/* Divider */}
      <div style={{
        width: 240, height: 1, marginBottom: 28,
        background: "linear-gradient(90deg, transparent, rgba(138,112,64,0.4), transparent)",
      }} />

      <div style={{
        fontSize: 10, letterSpacing: 5, color: "rgba(232,223,200,0.28)",
        textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 18,
      }}>
        Choose your difficulty
      </div>

      {/* Mode cards */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        {Object.entries(MODES).map(([key, mode]) => {
          const isHov = hovered === key;
          return (
            <div
              key={key}
              onClick={() => onSelect(key)}
              onMouseEnter={() => setHovered(key)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: 158, padding: "26px 18px 22px",
                border: `1px solid ${isHov ? "rgba(196,160,80,0.55)" : "rgba(138,112,64,0.25)"}`,
                borderRadius: 14,
                background: isHov ? "rgba(138,112,64,0.08)" : "rgba(255,255,255,0.018)",
                cursor: "pointer", textAlign: "center",
                transition: "all 0.22s ease",
                transform: isHov ? "translateY(-4px)" : "none",
              }}
            >
              <div style={{
                fontSize: 22, marginBottom: 12,
                color: isHov ? mode.accent : "rgba(196,160,80,0.45)",
                transition: "color 0.2s ease",
                filter: isHov ? `drop-shadow(0 0 6px ${mode.accent}99)` : "none",
              }}>
                {mode.glyph}
              </div>
              <div style={{
                fontSize: 13, letterSpacing: 4,
                fontFamily: "'Cinzel', serif",
                color: isHov ? "#E8DFC8" : "rgba(232,223,200,0.65)",
                marginBottom: 10, transition: "color 0.2s ease",
              }}>
                {mode.label}
              </div>
              <div style={{
                fontSize: 11.5, fontStyle: "italic",
                color: "rgba(232,223,200,0.36)", lineHeight: 1.6,
              }}>
                {mode.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Game ─────────────────────────────────────────────────────────────────────

function Game({ difficulty, onRestart, onChangeMode }) {
  const mode   = MODES[difficulty];
  const isEasy = difficulty === "easy";
  const isHard = difficulty === "hard";

  const [solution]    = useState(() => shuffle(COLORS.map(c => c.id)));
  const [arrangement, setArrangement] = useState(() => shuffle(COLORS.map(c => c.id)));
  const [selected,    setSelected]    = useState(null);
  const [attempts,    setAttempts]    = useState([]);
  const [gameOver,    setGameOver]    = useState(false);
  const [won,         setWon]         = useState(false);
  const [correctPos,  setCorrectPos]  = useState(Array(6).fill(false)); // Easy mode
  const [lastMatches, setLastMatches] = useState(null);                 // Hard mode

  const MAX       = isEasy ? 7 : isHard ? Infinity : 10;
  const remaining = MAX === Infinity ? null : MAX - attempts.length;

  const handleClick = (i) => {
    if (gameOver) return;
    if (selected === null) { setSelected(i); return; }
    if (selected === i)    { setSelected(null); return; }
    const next = [...arrangement];
    [next[selected], next[i]] = [next[i], next[selected]];
    setArrangement(next);
    setSelected(null);
  };

  const handleSubmit = () => {
    if (gameOver || attempts.length >= MAX) return;
    const correct = arrangement.map((c, i) => c === solution[i]);
    const matches = correct.filter(Boolean).length;
    if (isEasy) setCorrectPos(correct);
    setLastMatches(matches);
    const next = [...attempts, { arrangement: [...arrangement], matches }];
    setAttempts(next);
    if (matches === 6)                        { setWon(true); setGameOver(true); }
    else if (!isHard && next.length >= MAX)   {               setGameOver(true); }
  };

  return (
    <div style={{
      minHeight: "100vh", background: BG,
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "32px 20px 52px",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      color: "#E8DFC8",
    }}>
      <style>{GLOBAL_STYLE}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 6 }}>
        <div style={{
          fontSize: 10, letterSpacing: 7, color: "#8A7040",
          textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 8,
        }}>
          The Alchemist's Trial
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 300, letterSpacing: 3, color: "#E8DFC8", lineHeight: 1.1 }}>
          Cipher of Vials
        </h1>

        {/* Difficulty badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          marginTop: 10, padding: "4px 14px",
          border: `1px solid ${mode.accent}44`,
          borderRadius: 20,
          background: `${mode.accent}11`,
        }}>
          <span style={{ fontSize: 11, color: mode.accent }}>{mode.glyph}</span>
          <span style={{
            fontSize: 10, letterSpacing: 3, fontFamily: "'Cinzel', serif",
            color: mode.accent, textTransform: "uppercase",
          }}>
            {mode.label}
          </span>
        </div>
      </div>

      {/* Change mode */}
      <button
        onClick={onChangeMode}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: "rgba(232,223,200,0.22)", fontSize: 10,
          fontFamily: "'Cinzel', serif", letterSpacing: 2,
          textTransform: "uppercase", margin: "10px 0 18px",
          textDecoration: "underline", textUnderlineOffset: 3,
          transition: "color 0.2s", padding: 0,
        }}
        onMouseEnter={e => e.currentTarget.style.color = "rgba(232,223,200,0.48)"}
        onMouseLeave={e => e.currentTarget.style.color = "rgba(232,223,200,0.22)"}
      >
        Change Mode
      </button>

      {/* Attempt tracker */}
      {isHard ? (
        <div style={{ marginBottom: 22, minHeight: 26, display: "flex", alignItems: "center" }}>
          {attempts.length > 0 && (
            <span style={{
              fontSize: 11, letterSpacing: 2,
              color: "rgba(232,223,200,0.32)", fontFamily: "'Cinzel', serif",
              textTransform: "uppercase",
            }}>
              Attempt {attempts.length}
            </span>
          )}
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 22 }}>
          {Array.from({ length: MAX }).map((_, i) => {
            const used     = i < attempts.length;
            const isWinDot = won && i === attempts.length - 1;
            return (
              <div key={i} style={{
                width: 9, height: 9, borderRadius: "50%",
                background: isWinDot ? "#58D88A"
                  : used              ? "rgba(255,255,255,0.13)"
                  :                     "rgba(138,112,64,0.7)",
                boxShadow: !used ? "0 0 5px rgba(138,112,64,0.3)" : "none",
                transition: "all 0.4s ease",
              }} />
            );
          })}
          <span style={{
            marginLeft: 10, fontSize: 11, letterSpacing: 2,
            color: "rgba(232,223,200,0.32)", fontFamily: "'Cinzel', serif",
            textTransform: "uppercase",
          }}>
            {remaining} left
          </span>
        </div>
      )}

      {/* Bottle rack */}
      <div style={{
        display: "flex", gap: 14, justifyContent: "center",
        padding: "22px 28px 18px",
        background: "rgba(255,255,255,0.02)",
        borderRadius: 18,
        border: "1px solid rgba(255,255,255,0.07)",
        position: "relative",
      }}>
        {arrangement.map((cid, i) => (
          <Bottle
            key={i}
            colorId={cid}
            selected={selected === i}
            onClick={() => handleClick(i)}
            size="lg"
          />
        ))}
        {selected !== null && (
          <div style={{
            position: "absolute", bottom: 7, left: "50%",
            transform: "translateX(-50%)",
            fontSize: 9, letterSpacing: 3,
            color: "rgba(232,223,200,0.26)", textTransform: "uppercase",
            whiteSpace: "nowrap", fontFamily: "'Cinzel', serif",
          }}>
            select another vial to swap
          </div>
        )}
      </div>

      {/* Below-rack indicators: Easy checkmarks OR Hard match dots */}
      <div style={{
        display: "flex", gap: 14, justifyContent: "center",
        padding: "8px 28px",
        minHeight: 34, alignItems: "center",
      }}>
        {isEasy && attempts.length > 0 && correctPos.map((isCorrect, i) => (
          <div key={i} style={{
            width: 62, height: 22,
            display: "flex", justifyContent: "center", alignItems: "center",
          }}>
            {isCorrect ? (
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 22, height: 22, borderRadius: "50%",
                background: "rgba(88,216,138,0.13)",
                border: "1px solid rgba(88,216,138,0.4)",
                color: "#58D88A", fontSize: 12, fontWeight: 700,
                boxShadow: "0 0 8px rgba(88,216,138,0.22)",
              }}>
                ✓
              </div>
            ) : (
              <div style={{
                width: 4, height: 4, borderRadius: "50%",
                background: "rgba(255,255,255,0.08)",
              }} />
            )}
          </div>
        ))}

        {isHard && lastMatches !== null && (
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{
                width: 10, height: 10, borderRadius: "50%",
                background: i < lastMatches ? "#E8C84A" : "rgba(255,255,255,0.1)",
                boxShadow: i < lastMatches ? "0 0 6px #E8C84A99" : "none",
                transition: "all 0.35s ease",
              }} />
            ))}
            <span style={{
              color: "#E8C84A", fontSize: 13, fontWeight: 600,
              fontFamily: "Georgia, serif", marginLeft: 4,
            }}>
              {lastMatches}
            </span>
          </div>
        )}
      </div>

      {/* Submit / Game Over */}
      {!gameOver ? (
        <GhostButton onClick={handleSubmit} style={{ marginBottom: 28 }}>
          Submit Formula
        </GhostButton>
      ) : (
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          {won ? (
            <>
              <div style={{
                fontSize: 22, letterSpacing: 3, color: "#58D88A",
                fontFamily: "'Cinzel', serif", marginBottom: 4,
              }}>
                Formula Solved
              </div>
              <div style={{
                fontSize: 14, fontStyle: "italic",
                color: "rgba(232,223,200,0.45)", marginBottom: 20,
              }}>
                Mastered in {attempts.length} attempt{attempts.length !== 1 ? "s" : ""}
              </div>
            </>
          ) : (
            <>
              <div style={{
                fontSize: 22, letterSpacing: 3, color: "#C0392B",
                fontFamily: "'Cinzel', serif", marginBottom: 6,
              }}>
                Formula Lost
              </div>
              <div style={{
                fontSize: 13, color: "rgba(232,223,200,0.4)",
                marginBottom: 10, fontStyle: "italic",
              }}>
                The hidden order was:
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
                {solution.map((cid, i) => <Bottle key={i} colorId={cid} size="sm" />)}
              </div>
            </>
          )}
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <GhostButton onClick={onRestart}>New Trial</GhostButton>
            <GhostButton onClick={onChangeMode} style={{ padding: "11px 24px" }}>
              Change Mode
            </GhostButton>
          </div>
        </div>
      )}

      {/* History — hidden in Hard mode */}
      {!isHard && attempts.length > 0 && (
        <div style={{ width: "100%", maxWidth: 500 }}>
          <div style={{
            fontSize: 9, letterSpacing: 5,
            color: "rgba(232,223,200,0.22)",
            textTransform: "uppercase", fontFamily: "'Cinzel', serif",
            textAlign: "center", marginBottom: 10,
          }}>
            Attempt History
          </div>
          <div style={{
            height: 1, marginBottom: 12,
            background: "linear-gradient(90deg, transparent, rgba(138,112,64,0.3), transparent)",
          }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {[...attempts].reverse().map((a, i) => (
              <AttemptRow key={i} attempt={a} rowNum={attempts.length - i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [difficulty, setDifficulty] = useState(null);
  const [gameKey,    setGameKey]    = useState(0);

  if (!difficulty) {
    return <WelcomeScreen onSelect={setDifficulty} />;
  }

  return (
    <Game
      key={gameKey}
      difficulty={difficulty}
      onRestart={() => setGameKey(k => k + 1)}
      onChangeMode={() => { setDifficulty(null); setGameKey(k => k + 1); }}
    />
  );
}
