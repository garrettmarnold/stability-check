import { useState } from "react";

export default function App() {
  const [step, setStep] = useState("form");
  const [reviews, setReviews] = useState("0-1");
  const [negatives, setNegatives] = useState("no");
  const [responses, setResponses] = useState("none");

  const evaluate = () => {
    const lowVelocity = reviews === "0-1" || reviews === "2-4";
    const hasNegatives = negatives === "yes";
    const lowResponsiveness = responses === "none";
    if (lowVelocity || hasNegatives || lowResponsiveness) setStep("risk");
    else setStep("stable");
  };

  const reset = () => {
    setStep("form");
    setReviews("0-1");
    setNegatives("no");
    setResponses("none");
  };

  const card = {
    maxWidth: "420px",
    margin: "64px auto",
    padding: "32px 28px",
    borderRadius: "12px",
    background: "#ffffff",
    fontFamily: "Inter, system-ui, sans-serif",
    boxShadow:
      "0 3px 6px rgba(0,0,0,0.05), 0 12px 24px rgba(0,0,0,0.08), 0 24px 48px rgba(0,0,0,0.08)"
  };

  const title = {
    fontSize: "22px",
    fontWeight: 600,
    marginBottom: "8px",
    letterSpacing: "-0.3px",
    color: "#0f172a"
  };

  const subtitle = {
    fontSize: "15px",
    color: "#475569",
    marginBottom: "24px",
    lineHeight: 1.5
  };

  const label = {
    display: "block",
    marginBottom: "6px",
    marginTop: "18px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#334155"
  };

  const select = {
    width: "100%",
    padding: "10px 12px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    color: "#0f172a",
    transition: "all 0.15s ease"
  };

  const primaryButton = {
    marginTop: "28px",
    width: "100%",
    padding: "12px 16px",
    background: "#2563eb",
    color: "white",
    borderRadius: "8px",
    border: "none",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    letterSpacing: "-0.2px",
    transition: "background 0.15s ease"
  };

  const resultTitle = {
    fontSize: "20px",
    fontWeight: 700,
    marginTop: "8px",
    letterSpacing: "-0.2px",
    color: "#0f172a"
  };

  const resultText = {
    fontSize: "15px",
    color: "#475569",
    margin: "10px 0 20px",
    lineHeight: 1.5
  };

  return (
    <div style={card}>
      <h1 style={title}>Reputation Stability Check</h1>
      <p style={subtitle}>A fast signal read on your firm’s public reputation posture.</p>

      {step === "form" && (
        <>
          <label style={label}>How many reviews in the last 90 days?</label>
          <select style={select} value={reviews} onChange={e => setReviews(e.target.value)}>
            <option value="0-1">0–1</option>
            <option value="2-4">2–4</option>
            <option value="5+">5+</option>
          </select>

          <label style={label}>Any negative reviews?</label>
          <select style={select} value={negatives} onChange={e => setNegatives(e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>

          <label style={label}>How many reviews get responses?</label>
          <select style={select} value={responses} onChange={e => setResponses(e.target.value)}>
            <option value="none">None</option>
            <option value="some">Some</option>
            <option value="all">All</option>
          </select>

          <button style={primaryButton} onClick={evaluate}>Run Check</button>
        </>
      )}

      {step === "risk" && (
        <>
          <h2 style={resultTitle}>Sensitive</h2>
          <p style={resultText}>
            You're moving below market tempo. Velocity, responsiveness, or negative surface signals
            are creating exposure.
          </p>
          <button style={primaryButton} onClick={reset}>Start Over</button>
        </>
      )}

      {step === "stable" && (
        <>
          <h2 style={resultTitle}>Stable</h2>
          <p style={resultText}>
            You’re tracking well. Public signals and internal pace appear aligned with expected
            client behavior.
          </p>
          <button style={primaryButton} onClick={reset}>Start Over</button>
        </>
      )}
    </div>
  );
}
