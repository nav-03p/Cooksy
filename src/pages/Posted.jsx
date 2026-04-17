import { FiCheck } from "react-icons/fi";

export default function Posted({ goHome, setPage }) {
  return (
    <div
      style={{
        width: "360px",
        margin: "0 auto",
        background: "#f5f1ec",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      {/* CARD */}
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "30px 20px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        {/* ICON */}
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: "4px solid #B12A2A",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto"
          }}
        >
          <FiCheck size={40} color="#B12A2A" />
        </div>

        {/* TEXT */}
        <h2 style={{ marginTop: "20px" }}>
          Recipe Posted Successfully!
        </h2>

        <p style={{ color: "#555", fontSize: "14px", marginTop: "10px" }}>
          Your delicious recipe has been shared with the Cooksy community
        </p>

        {/* BUTTONS */}
        <button
          onClick={goHome}
          style={{
            width: "100%",
            marginTop: "20px",
            background: "#B12A2A",
            color: "white",
            padding: "14px",
            borderRadius: "999px",
            border: "none",
            fontWeight: "600"
          }}
        >
          Go to Home
        </button>

        <button
          onClick={() => setPage("recipe")}
          style={{
            width: "100%",
            marginTop: "12px",
            background: "white",
            color: "#B12A2A",
            padding: "14px",
            borderRadius: "999px",
            border: "2px solid #B12A2A",
            fontWeight: "600"
          }}
        >
          View Recipe
        </button>

      </div>
    </div>
  );
}