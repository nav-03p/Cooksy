export default function Signup({ goBack, goToHome }) {
  return (
    <div style={{ width: "360px", margin: "0 auto", backgroundColor: "#f5f1ec", minHeight: "100vh" }}>

      {/* Top */}
      <div style={{ padding: "15px", display: "flex", alignItems: "center" }}>
        <span onClick={goBack} style={{ fontSize: "20px", cursor: "pointer" }}>
          ←
        </span>
        <h2 style={{ marginLeft: "10px" }}>Sign Up</h2>
      </div>

      {/* Image */}
      <div style={{ padding: "15px" }}>
        <img
          src="https://images.unsplash.com/photo-1551183053-bf91a1d81141"
          alt="food"
          style={{ width: "100%", borderRadius: "16px" }}
        />
      </div>

      {/* Form */}
      <div style={{ padding: "15px" }}>

        {/* Name */}
        <label>Name</label>
        <input
          placeholder="Enter your name"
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

        {/* Email */}
        <label>Email</label>
        <input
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

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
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

        {/* Confirm Password */}
        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Re-enter your password"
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

        {/* Button */}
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
          Create Account
        </button>

      </div>
    </div>
  );
}