export default function Opening({ goToLogin, goToSignup }) {
  return (
    <div style={{ width: "360px", height: "100vh", margin: "0 auto", background: "#f5f1ec" }}>

      {/* IMAGE SECTION */}
      <div style={{ position: "relative", height: "75%" }}>
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349"
          alt="food"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.4)"
        }} />

        {/* text */}
        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          padding: "0 20px"
        }}>
          <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>COOKSY</h1>
          <p style={{ marginTop: "10px", fontSize: "14px", maxWidth: "250px" }}>
            Cook something delicious with what you already have
          </p>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div style={{
        height: "25%",
        background: "#f5f1ec",
        borderTopLeftRadius: "24px",
        borderTopRightRadius: "24px",
        padding: "20px"
      }}>

        {/* LOGIN BUTTON */}
        <button
          onClick={goToLogin}
          style={{
            width: "100%",
            background: "#B12A2A",
            color: "white",
            padding: "14px",
            borderRadius: "999px",
            border: "none",
            fontWeight: "600"
          }}
        >
          Login
        </button>

        {/* SIGN UP BUTTON */}
        <button
          onClick={goToSignup}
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
          Sign Up
        </button>

      </div>
    </div>
  );
}