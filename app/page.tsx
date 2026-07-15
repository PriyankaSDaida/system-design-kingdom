"use client";

import { useMemo, useState } from "react";

type Landmark = {
  id: string;
  name: string;
  system: string;
  icon: string;
  x: number;
  y: number;
  color: string;
  description: string;
  stat: string;
  analogy: string;
};

const landmarks: Landmark[] = [
  {
    id: "clients",
    name: "Traveler's Harbor",
    system: "Clients & DNS",
    icon: "⛵",
    x: 11,
    y: 72,
    color: "blue",
    description:
      "Every journey begins with a name. DNS translates the kingdom's address into the route travelers can follow.",
    stat: "4.2K requests/s",
    analogy:
      "The harbor master reads a destination and points each ship toward the correct coast.",
  },
  {
    id: "cdn",
    name: "Edgewatch Towers",
    system: "CDN",
    icon: "♜",
    x: 24,
    y: 36,
    color: "purple",
    description:
      "Copies of popular assets live near the realm's borders, reducing distance and protecting the capital.",
    stat: "93% edge hit rate",
    analogy:
      "Border towers keep common supplies nearby, so travelers rarely cross the entire kingdom.",
  },
  {
    id: "gateway",
    name: "The Golden Gate",
    system: "API Gateway",
    icon: "♜",
    x: 38,
    y: 68,
    color: "gold",
    description:
      "The gate authenticates every traveler, applies rate limits, and routes each request to the right district.",
    stat: "18 ms p95",
    analogy:
      "One guarded entrance enforces the kingdom's laws before anyone reaches the inner roads.",
  },
  {
    id: "balancer",
    name: "Balancer's Keep",
    system: "Load Balancer",
    icon: "🏰",
    x: 51,
    y: 40,
    color: "red",
    description:
      "Traffic is distributed across healthy service instances so no single worker is overwhelmed.",
    stat: "6 healthy instances",
    analogy:
      "The steward sends each arriving caravan to the least crowded courtyard.",
  },
  {
    id: "cache",
    name: "The Ember Archive",
    system: "Redis Cache",
    icon: "♦",
    x: 68,
    y: 23,
    color: "orange",
    description:
      "Frequently requested answers are kept in memory for extremely fast retrieval, reducing database pressure.",
    stat: "87% cache hit rate",
    analogy:
      "The royal librarian keeps popular scrolls on the front desk instead of visiting the deep vaults.",
  },
  {
    id: "services",
    name: "Service Boroughs",
    system: "Application Services",
    icon: "♟",
    x: 69,
    y: 58,
    color: "green",
    description:
      "Stateless service instances execute business logic and scale horizontally as the realm grows.",
    stat: "42% average CPU",
    analogy:
      "Specialized guilds handle orders, identity, payments, and notifications independently.",
  },
  {
    id: "queue",
    name: "Raven Relay",
    system: "Message Queue",
    icon: "◆",
    x: 85,
    y: 43,
    color: "purple",
    description:
      "Slow or retryable work moves asynchronously through durable queues, isolating services from spikes.",
    stat: "12 ms queue lag",
    analogy:
      "Ravens carry sealed messages so senders can continue without waiting for a distant reply.",
  },
  {
    id: "database",
    name: "The Crystal Vault",
    system: "Primary Database",
    icon: "⬢",
    x: 84,
    y: 76,
    color: "blue",
    description:
      "The source of truth stores durable state with indexes, replicas, backups, and carefully managed consistency.",
    stat: "8 ms query p95",
    analogy:
      "The guarded vault owns the canonical royal record; replicas provide safe reading rooms.",
  },
];

const chapters: Array<[string, string, string, boolean]> = [
  ["01", "The First Request", "Foundations", true],
  ["02", "Scaling the Gates", "Load balancing", false],
  ["03", "The Memory Keepers", "Caching", false],
  ["04", "Messages by Raven", "Async systems", false],
  ["05", "The Crystal Vault", "Databases", false],
];

export default function Home() {
  const [selectedId, setSelectedId] = useState("balancer");
  const [flow, setFlow] = useState(true);
  const [broken, setBroken] = useState(false);
  const [lessonTab, setLessonTab] = useState<"learn" | "challenge">("learn");
  const [quiz, setQuiz] = useState(false);
  const [answered, setAnswered] = useState<string | null>(null);
  const [mapMode, setMapMode] = useState<"realm" | "blueprint">("realm");
  const selected = useMemo(
    () => landmarks.find((l) => l.id === selectedId)!,
    [selectedId],
  );

  return (
    <main className="kingdom-shell">
      <header className="topbar">
        <div className="brand">
          <span>♜</span>
          <div>
            <b>System Design</b>
            <em>KINGDOM</em>
          </div>
        </div>
        <nav>
          <button className="active">Realm Map</button>
          <button>Learning Paths</button>
          <button>Field Guide</button>
        </nav>
        <div className="top-actions">
          <div className="streak">
            <span>🔥</span>
            <div>
              <b>7 day streak</b>
              <small>Keep exploring</small>
            </div>
          </div>
          <div className="xp">
            <span>LVL 4</span>
            <i>
              <b style={{ width: "68%" }} />
            </i>
            <em>680 / 1,000 XP</em>
          </div>
          <button className="avatar">PS</button>
        </div>
      </header>

      <div className="app-grid">
        <aside className="journey-panel">
          <header>
            <span>YOUR JOURNEY</span>
            <b>18% complete</b>
            <i>
              <em style={{ width: "18%" }} />
            </i>
          </header>
          <div className="path-title">
            <span>Ⅰ</span>
            <div>
              <small>PATH ONE</small>
              <h2>Road to Scale</h2>
            </div>
            <em>5 realms</em>
          </div>
          <div className="chapters">
            {chapters.map((c, i) => (
              <button
                key={c[0]}
                className={c[3] ? "active" : i === 1 ? "next" : "locked"}
              >
                <span>{c[3] ? "✓" : c[0]}</span>
                <div>
                  <b>{c[1]}</b>
                  <small>{c[2]}</small>
                </div>
                <em>{c[3] ? "MASTERED" : i === 1 ? "NEXT" : "♙"}</em>
              </button>
            ))}
          </div>
          <div className="daily-quest">
            <span>✦</span>
            <div>
              <small>DAILY QUEST</small>
              <b>Survive a traffic spike</b>
              <p>Keep latency under 200 ms at 10× load.</p>
              <i>
                <em style={{ width: "60%" }} />
              </i>
              <footer>
                <span>3 / 5 steps</span>
                <b>+120 XP</b>
              </footer>
            </div>
          </div>
          <button className="continue">
            <span>▶</span>
            <div>
              <small>CONTINUE LEARNING</small>
              <b>Scaling the Gates</b>
            </div>
            <em>→</em>
          </button>
        </aside>

        <section className={`realm ${mapMode} ${broken ? "is-broken" : ""}`}>
          <header className="realm-head">
            <div>
              <span>REALM 1 · FOUNDATIONS</span>
              <h1>The First Request</h1>
              <p>Follow a request from the harbor to the vault.</p>
            </div>
            <div className="map-controls">
              <button
                className={mapMode === "realm" ? "active" : ""}
                onClick={() => setMapMode("realm")}
              >
                ♜ Realm
              </button>
              <button
                className={mapMode === "blueprint" ? "active" : ""}
                onClick={() => setMapMode("blueprint")}
              >
                ⌘ Blueprint
              </button>
            </div>
          </header>

          <div className="map-stage">
            <div className="terrain">
              <i className="river one" />
              <i className="river two" />
              <i className="mountains">▲ ▲ ▲</i>
              <i className="forest a">♠ ♠ ♠</i>
              <i className="forest b">♠ ♠</i>
              <i className="cloud c1">☁</i>
              <i className="cloud c2">☁</i>
            </div>
            <div className={`route route-a ${flow ? "flowing" : ""}`} />
            <div className={`route route-b ${flow ? "flowing" : ""}`} />
            <div className={`route route-c ${flow ? "flowing" : ""}`} />
            {landmarks.map((l) => (
              <button
                key={l.id}
                className={`landmark ${l.color} ${selectedId === l.id ? "selected" : ""} ${broken && l.id === "database" ? "failed" : ""}`}
                style={{ left: `${l.x}%`, top: `${l.y}%` }}
                onClick={() => setSelectedId(l.id)}
              >
                <span className="building">{l.icon}</span>
                <b>{l.name}</b>
                <small>{l.system}</small>
                {selectedId === l.id && <em>SELECTED</em>}
              </button>
            ))}
            {flow && (
              <>
                <span className="packet p1">◆</span>
                <span className="packet p2">◆</span>
                <span className="packet p3">◆</span>
              </>
            )}
            {broken && (
              <div className="failure-banner">
                <span>⚡</span>
                <div>
                  <b>The Crystal Vault is unreachable</b>
                  <small>
                    Read traffic is failing over to a replica. Writes are
                    queued.
                  </small>
                </div>
                <button onClick={() => setBroken(false)}>Restore</button>
              </div>
            )}
            <div className="map-legend">
              <span>
                <i className="healthy" />
                Healthy
              </span>
              <span>
                <i className="selected-key" />
                Selected
              </span>
              <span>
                <i className="request" />
                Request path
              </span>
            </div>
          </div>

          <footer className="simulation-bar">
            <div className="traffic">
              <span>LIVE TRAFFIC</span>
              <b>{broken ? "3,180" : "4,240"}</b>
              <small>req / sec</small>
              <i>
                <em style={{ height: "35%" }} />
                <em style={{ height: "52%" }} />
                <em style={{ height: "43%" }} />
                <em style={{ height: "75%" }} />
                <em style={{ height: "62%" }} />
                <em style={{ height: "88%" }} />
              </i>
            </div>
            <div className="metric">
              <span>P95 LATENCY</span>
              <b className={broken ? "danger" : ""}>
                {broken ? "418" : "142"}
                <small>ms</small>
              </b>
              <em>{broken ? "↑ 194%" : "↓ 8%"}</em>
            </div>
            <div className="metric">
              <span>ERROR RATE</span>
              <b className={broken ? "danger" : ""}>
                {broken ? "6.8" : "0.02"}
                <small>%</small>
              </b>
              <em>{broken ? "degraded" : "healthy"}</em>
            </div>
            <button
              className={flow ? "flow-toggle active" : "flow-toggle"}
              onClick={() => setFlow(!flow)}
            >
              <i />
              <span>
                <b>Request flow</b>
                <small>{flow ? "Live animation on" : "Paused"}</small>
              </span>
            </button>
            <button className="break-button" onClick={() => setBroken(!broken)}>
              ⚡ {broken ? "Repair system" : "Break the system"}
            </button>
          </footer>
        </section>

        <aside className="lesson-panel">
          <div className="lesson-tabs">
            <button
              className={lessonTab === "learn" ? "active" : ""}
              onClick={() => setLessonTab("learn")}
            >
              Learn
            </button>
            <button
              className={lessonTab === "challenge" ? "active" : ""}
              onClick={() => setLessonTab("challenge")}
            >
              Challenge <span>+80 XP</span>
            </button>
          </div>
          {lessonTab === "learn" ? (
            <>
              <div className="lesson-hero">
                <div className={`crest ${selected.color}`}>{selected.icon}</div>
                <small>{selected.system.toUpperCase()}</small>
                <h2>{selected.name}</h2>
                <p>{selected.description}</p>
              </div>
              <div className="concept-card">
                <header>
                  <span>IN THE KINGDOM</span>
                  <em>ANALOGY</em>
                </header>
                <p>{selected.analogy}</p>
              </div>
              <section className="how-it-works">
                <header>
                  <b>How it works</b>
                  <button>⌃</button>
                </header>
                {[
                  ["1", "Receive", "Accept an incoming request"],
                  ["2", "Evaluate", "Check health and routing rules"],
                  ["3", "Forward", "Send work to the best destination"],
                ].map((x) => (
                  <div key={x[0]}>
                    <span>{x[0]}</span>
                    <div>
                      <b>{x[1]}</b>
                      <small>{x[2]}</small>
                    </div>
                  </div>
                ))}
              </section>
              <section className="field-notes">
                <header>
                  <b>Architect&apos;s field notes</b>
                  <span>✦</span>
                </header>
                <p>
                  Design for failure. Health checks, timeouts, and graceful
                  degradation matter more than the happy path.
                </p>
                <div>
                  <span>Current signal</span>
                  <b>{selected.stat}</b>
                </div>
              </section>
              <button className="quiz-button" onClick={() => setQuiz(true)}>
                Test your knowledge <span>→</span>
              </button>
            </>
          ) : (
            <Challenge broken={broken} onBreak={() => setBroken(true)} />
          )}
        </aside>
      </div>

      {quiz && (
        <div className="modal-backdrop">
          <section className="quiz-modal">
            <button
              className="close"
              onClick={() => {
                setQuiz(false);
                setAnswered(null);
              }}
            >
              ×
            </button>
            <span className="quiz-icon">⚔</span>
            <small>KNOWLEDGE CHECK · +40 XP</small>
            <h2>Why place a cache before the database?</h2>
            <p>Choose the strongest architectural reason.</p>
            {[
              ["a", "To make all data permanently consistent"],
              ["b", "To reduce repeated reads and database load"],
              ["c", "To replace the database entirely"],
            ].map((a) => (
              <button
                key={a[0]}
                className={
                  answered === a[0]
                    ? a[0] === "b"
                      ? "answer correct"
                      : "answer wrong"
                    : "answer"
                }
                onClick={() => setAnswered(a[0])}
              >
                <span>{a[0].toUpperCase()}</span>
                {a[1]}
                {answered === a[0] && <em>{a[0] === "b" ? "✓" : "×"}</em>}
              </button>
            ))}
            {answered && (
              <div className={answered === "b" ? "feedback good" : "feedback"}>
                <b>
                  {answered === "b"
                    ? "Well reasoned, architect!"
                    : "Not quite—try again."}
                </b>
                <p>
                  A cache serves repeated reads from memory, lowering latency
                  and protecting the source of truth.
                </p>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

function Challenge({
  broken,
  onBreak,
}: {
  broken: boolean;
  onBreak: () => void;
}) {
  return (
    <div className="challenge-panel">
      <span className="challenge-icon">⚡</span>
      <small>RESILIENCE TRIAL</small>
      <h2>The Vault Goes Dark</h2>
      <p>
        Your primary database has failed during peak traffic. Keep the kingdom
        available while protecting its records.
      </p>
      <div className="objectives">
        <b>Objectives</b>
        <p>
          <span>1</span>Detect the unhealthy primary
        </p>
        <p>
          <span>2</span>Fail reads over to a replica
        </p>
        <p>
          <span>3</span>Queue writes for safe replay
        </p>
      </div>
      <div className="constraints">
        <span>
          LATENCY TARGET<b>&lt; 300 ms</b>
        </span>
        <span>
          DATA LOSS<b>0 records</b>
        </span>
      </div>
      <button onClick={onBreak} disabled={broken}>
        {broken ? "Simulation running…" : "Begin failure simulation"}
      </button>
      {broken && (
        <div className="incident">
          <span>● INCIDENT ACTIVE</span>
          <b>Choose your next move on the realm map.</b>
        </div>
      )}
    </div>
  );
}
