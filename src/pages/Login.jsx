export default function Login({ goBack, goToHome }) {
  return (
    <div style={{ width: "360px", margin: "0 auto", backgroundColor: "#f5f1ec", minHeight: "100vh" }}>
      
      {/* TOP BAR */}
      <div style={{ padding: "15px", display: "flex", alignItems: "center" }}>
        <span onClick={goBack} style={{ fontSize: "20px", cursor: "pointer" }}>
          ←
        </span>
        <h2 style={{ marginLeft: "10px" }}>Login</h2>
      </div>

      {/* IMAGE */}
      <div style={{ padding: "15px" }}>
        <img 
          src="https://images.unsplash.com/photo-1525351484163-7529414344d8"
          alt="food"
          style={{ width: "100%", borderRadius: "16px" }}
        />
      </div>

      {/* FORM */}
      <div style={{ padding: "15px" }}>
        
        {/* EMAIL */}
        <label>Email</label>
        <input
          type="text"
          placeholder="Enter your email"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "6px",
            marginBottom: "15px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            backgroundColor: "#eee",
            boxSizing: "border-box"
          }}
        />

        {/* PASSWORD */}
        <label>Password</label>
        <input 
          type="password"
          placeholder="Enter your password"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "6px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            backgroundColor: "#eee",
            boxSizing: "border-box"
          }}
        />

        {/* LOGIN BUTTON */}
        <button 
          onClick={goToHome}
          style={{
            width: "100%",
            marginTop: "20px",
            backgroundColor: "#B12A2A",
            color: "white",
            padding: "14px",
            borderRadius: "999px",
            border: "none",
            fontWeight: "600"
          }}
        >
          Login
        </button>

      </div>

    </div>
  );
}