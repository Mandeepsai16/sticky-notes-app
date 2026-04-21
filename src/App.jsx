import { useState } from "react";
import bg1 from "./assets/bg1.jpg";
import bg2 from "./assets/bg2.jpg";
import bg3 from "./assets/bg3.jpg";
import bg4 from "./assets/bg4.jpg";
import bg5 from "./assets/bg5.jpg";
import bg6 from "./assets/bg6.jpg";
import bg7 from "./assets/bg7.jpg";

export default function App() {
  const [mode, setMode] = useState("send");
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);
  const [flying, setFlying] = useState(null);
  const [selectedBg, setSelectedBg] = useState("gradient");

  // 🎨 Sticky colors
  const colors = [
    "#fff9a6",
    "#ffadad",
    "#caffbf",
    "#9bf6ff",
    "#ffd6a5",
    "#fdffb6"
  ];

  const randomColor = () =>
    colors[Math.floor(Math.random() * colors.length)];

  // 🌌 Backgrounds
  const backgrounds = {
    gradient: `
      radial-gradient(circle at 20% 20%, rgba(168,85,247,0.4), transparent),
      radial-gradient(circle at 80% 80%, rgba(59,130,246,0.4), transparent),
      #0f172a
    `,
    bg1: `url(${bg1})`,
    bg2: `url(${bg2})`,
    bg3: `url(${bg3})`,
    bg4: `url(${bg4})`,
    bg5: `url(${bg5})`,
    bg6: `url(${bg6})`,
    bg7: `url(${bg7})`
  };

  const sendNote = () => {
    if (!text.trim()) return;

    const noteObj = {
      id: Date.now(),
      text,
      color: randomColor()
    };

    setFlying(noteObj);
    setNotes([...notes, noteObj]);
    setText("");

    setTimeout(() => {
      setFlying(null);
    }, 2000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: backgrounds[selectedBg],
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        position: "relative",
        overflow: "hidden",
        fontFamily: "sans-serif",
        transition: "0.5s"
      }}
    >
      {/* DARK OVERLAY */}
      <div
        style={{
          background: "rgba(0,0,0,0.5)",
          minHeight: "100vh"
        }}
      >
        {/* HEADER */}
        <div style={{ textAlign: "center", paddingTop: "30px" }}>
          <h1 style={{ fontSize: "32px" }}>
            Let Out Your Thoughts ✨
          </h1>

          {/* MODE */}
          <div style={{ marginTop: "10px" }}>
            <button style={btnStyle} onClick={() => setMode("send")}>
              Send Mode
            </button>
            <button style={btnStyle} onClick={() => setMode("wall")}>
              Confession Wall
            </button>
          </div>

          {/* BACKGROUND SELECTOR */}
          <div style={{ marginTop: "10px" }}>
            {Object.keys(backgrounds).map((key) => (
              <button
                key={key}
                style={btnStyle}
                onClick={() => setSelectedBg(key)}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        {/* SEND MODE */}
        {mode === "send" && (
          <div
            style={noteStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform =
                "rotate(-2deg) scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform =
                "rotate(-2deg) scale(1)")
            }
          >
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your thoughts..."
              style={{
                width: "100%",
                height: "80px",
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: "16px"
              }}
            />

            <button
              onClick={sendNote}
              style={sendBtn}
              onMouseOver={(e) =>
                (e.target.style.transform = "scale(1.1)")
              }
              onMouseOut={(e) =>
                (e.target.style.transform = "scale(1)")
              }
            >
              Send 🚀
            </button>
          </div>
        )}

        {/* FLYING NOTE */}
        {flying && (
          <div
            style={{
              position: "absolute",
              bottom: "80px",
              left: "50%",
              transform: "translateX(-50%) rotate(-5deg)",
              background: flying.color,
              color: "#333",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
              animation: "fly 2s ease-out forwards"
            }}
          >
            {flying.text}
          </div>
        )}

        {/* WALL MODE */}
        {mode === "wall" && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              padding: "40px",
              gap: "20px",
              justifyContent: "center"
            }}
          >
            {notes.map((n) => (
              <div
                key={n.id}
                style={{
                  background: n.color,
                  color: "#333",
                  padding: "15px",
                  width: "150px",
                  borderRadius: "10px",
                  transform: `rotate(${Math.random() * 10 - 5}deg)`,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
                }}
              >
                {n.text}
              </div>
            ))}
          </div>
        )}

        {/* ANIMATION */}
        <style>
          {`
            @keyframes fly {
              0% {
                opacity: 1;
                transform: translate(-50%, 0) scale(1) rotate(-5deg);
              }
              100% {
                opacity: 0;
                transform: translate(-50%, -300px) scale(1.2) rotate(10deg);
              }
            }
          `}
        </style>
      </div>
    </div>
  );
}

/* STYLES */

const btnStyle = {
  margin: "6px",
  padding: "8px 16px",
  borderRadius: "20px",
  border: "none",
  background: "rgba(255,255,255,0.1)",
  color: "white",
  backdropFilter: "blur(10px)",
  cursor: "pointer",
  transition: "0.3s"
};

const noteStyle = {
  margin: "60px auto",
  width: "320px",
  background: "linear-gradient(145deg, #fff9a6, #fff176)",
  color: "#333",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
  textAlign: "center",
  transform: "rotate(-2deg)",
  transition: "0.3s"
};

const sendBtn = {
  marginTop: "15px",
  padding: "10px 18px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #a855f7, #ec4899)",
  color: "white",
  cursor: "pointer",
  boxShadow: "0 5px 15px rgba(168,85,247,0.4)",
  transition: "0.3s"
};