import React, { useState } from "react";
import ReactSpeedometer from "react-d3-speedometer";

function App() {
  const [pan, setPan] = useState("");
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");

  const validatePan = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan.toUpperCase());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validatePan(pan)) {
      setError("Invalid PAN format. Example: ABCDE1234F");
      setScore(null);
      return;
    }
    setError("");
    const randomScore = Math.floor(Math.random() * (850 - 300 + 1)) + 300;
    setScore(randomScore);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "40px 20px",
        background: "linear-gradient(to right, #f0f4f8, #d9e2ec)",
      }}
    >
      <h1 style={{ marginBottom: "30px", color: "#1e3a8a" }}>
        CHECK CIBIL SCORE 
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <input
          type="text"
          placeholder="Enter PAN"
          value={pan}
          onChange={(e) => setPan(e.target.value.toUpperCase())}
          style={{
            padding: "12px 15px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "100%",
            textTransform: "uppercase",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            transition: "border 0.3s",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#1e3a8a",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "background-color 0.3s",
            width: "100%",
          }}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "#3b82f6")
          }
          onMouseLeave={(e) =>
            (e.target.style.backgroundColor = "#1e3a8a")
          }
        >
          Check Score
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}

      {score && (
        <div
          style={{
            marginTop: "50px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          <h2 style={{ marginBottom: "20px", color: "#0f172a" }}>
            Your Score: {score}
          </h2>

          <ReactSpeedometer
            maxValue={850}
            minValue={300}
            value={score}
            segments={5}
            segmentColors={["#ff4d4d", "#ff9933", "#ffff66", "#00cccc", "#3399ff"]}
            customSegmentStops={[300, 580, 670, 740, 800, 850]}
            needleColor="black"
            startColor="red"
            endColor="blue"
            height={250}
            width={400}
            ringWidth={50}
            needleTransition="easeElastic"
            needleTransitionDuration={3000}
          />

          <div
            style={{
              marginTop: "25px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "15px",
            }}
          >
            <span style={{ background: "#ff4d4d", color: "#fff", padding: "8px 12px", borderRadius: "6px" }}>
              300–579: Poor
            </span>
            <span style={{ background: "#ff9933", color: "#fff", padding: "8px 12px", borderRadius: "6px" }}>
              580–669: Fair
            </span>
            <span style={{ background: "#ffff66", color: "#000", padding: "8px 12px", borderRadius: "6px" }}>
              670–739: Good
            </span>
            <span style={{ background: "#00cccc", color: "#fff", padding: "8px 12px", borderRadius: "6px" }}>
              740–799: Very Good
            </span>
            <span style={{ background: "#3399ff", color: "#fff", padding: "8px 12px", borderRadius: "6px" }}>
              800–850: Exceptional
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
