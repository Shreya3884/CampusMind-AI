
import { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function AI() {

  // State management
  const [tab, setTab] = useState("plan");
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  // Handle AI requests
  const run = async (e) => {
    e.preventDefault();

    setBusy(true);
    setResult(null);

    try {
      let r;

      if (tab === "plan") {
        r = await api.post("/ai/study-plan", {
          goals: input,
          availableHoursPerDay: 2
        });
      } else {
        r = await api.post("/ai/chat", {
          message: input
        });
      }

      setResult(
        tab === "plan" ? r.data : r.data.answer
      );

    } catch (e) {
      toast.error(
        e.response?.data?.message ||
        "AI request failed. Check your Anthropic configuration."
      );
    } finally {
      setBusy(false);
    }
  };

  // Component UI
  return (
    <>
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">POWERED BY CLAUDE</p>

          <h1>AI study companion ✦</h1>

          <p className="muted">
            Plan smarter and get help with difficult topics.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs module-tabs">

        <button
          className={tab === "plan" ? "selected" : ""}
          onClick={() => {
            setTab("plan");
            setResult(null);
          }}
        >
          Study planner
        </button>

        <button
          className={tab === "chat" ? "selected" : ""}
          onClick={() => {
            setTab("chat");
            setResult(null);
          }}
        >
          Ask AI
        </button>

      </div>

      {/* AI Input Form */}
      <form className="panel ai-form" onSubmit={run}>

        <label>
          {tab === "plan"
            ? "Tell Claude about your goals, subjects, exams and available time"
            : "What would you like help understanding?"
          }

          <textarea
            rows="6"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              tab === "plan"
                ? "Example: I have exams in 3 weeks. Subjects: DBMS, Java, DSA. I can study 3 hours daily. DSA is difficult for me."
                : "Example: Explain JavaScript closures with a simple example."
            }
            required
          />
        </label>

        <button className="btn" disabled={busy}>
          {busy
            ? "Claude is thinking…"
            : tab === "plan"
              ? "✦ Generate study plan"
              : "Ask CampusMind AI"
          }
        </button>

      </form>

      {/* AI Result */}
      {result && (
        <div className="panel result">

          <h3>
            {tab === "plan"
              ? (result.title || "Your study plan")
              : "AI response"
            }
          </h3>

          {typeof result === "string" ? (
            <p className="prewrap">{result}</p>
          ) : (
            <div className="sessions">

              {(result.sessions || []).map((s, i) => (
                <div className="session" key={i}>

                  <b>
                    {s.date} · {s.time}
                  </b>

                  <span>
                    {s.subject} — {s.topic}
                  </span>

                  <small>
                    {s.durationMinutes} min · {s.priority}
                  </small>

                  <p>{s.description}</p>

                </div>
              ))}

            </div>
          )}

        </div>
      )}

    </>
  );
}
