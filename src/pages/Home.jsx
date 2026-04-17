import { FiHome, FiSearch, FiPlusCircle, FiUser } from "react-icons/fi";

export default function Home({ setPage }) {
  return (
    <div
      style={{
        width: "360px",
        margin: "0 auto",
        background: "#f5f1ec",
        minHeight: "100vh",
        paddingBottom: "60px"
      }}
    >

      {/* HEADER */}
      <div style={{ padding: "15px", fontSize: "22px", fontWeight: "600" }}>
        Cooksy
      </div>

      {/* TRENDING */}
      <div style={{ padding: "15px" }}>
        <h3 style={{ marginBottom: "10px" }}>Trending Recipes</h3>

        {/* CARD 1 */}
        <div
          onClick={() => setPage("recipe")}
          style={{
            cursor: "pointer",
            background: "white",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1603133872878-684f208fb84b"
            alt="pasta"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
          <div style={{ padding: "12px" }}>
            <h4 style={{ margin: 0 }}>Creamy Pasta Carbonara</h4>
            <p style={{ fontSize: "13px", color: "#555" }}>
              Classic Italian pasta with creamy sauce
            </p>
            <span style={{ color: "#B12A2A" }}>⏱ 25 min</span>
          </div>
        </div>

        {/* CARD 2 */}
        <div
          onClick={() => setPage("recipe")}
          style={{
            cursor: "pointer",
            background: "white",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800"
            alt="pizza"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
          <div style={{ padding: "12px" }}>
            <h4 style={{ margin: 0 }}>Margherita Pizza</h4>
            <p style={{ fontSize: "13px", color: "#555" }}>
              Fresh mozzarella and tomato sauce
            </p>
            <span style={{ color: "#B12A2A" }}>⏱ 30 min</span>
          </div>
        </div>
      </div>

      {/* BOTTOM NAV */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          width: "360px",
          background: "white",
          display: "flex",
          justifyContent: "space-around",
          padding: "10px 0",
          borderTop: "1px solid #ddd"
        }}
      >

        {/* HOME */}
        <div style={{ textAlign: "center", color: "#B12A2A" }}>
          <FiHome size={20} />
          <div style={{ fontSize: "12px" }}>Home</div>
        </div>

        {/* FIND */}
        <div
          onClick={() => setPage("find")}
          style={{ textAlign: "center", color: "#555", cursor: "pointer" }}
        >
          <FiSearch size={20} />
          <div style={{ fontSize: "12px" }}>Find</div>
        </div>

        {/* SHARE */}
        <div
          onClick={() => setPage("share")}
          style={{ textAlign: "center", color: "#555", cursor: "pointer" }}
        >
          <FiPlusCircle size={20} />
          <div style={{ fontSize: "12px" }}>Share</div>
        </div>

        {/* PROFILE 🔥 FIXED */}
        <div
          onClick={() => setPage("profile")}
          style={{ textAlign: "center", color: "#555", cursor: "pointer" }}
        >
          <FiUser size={20} />
          <div style={{ fontSize: "12px" }}>Profile</div>
        </div>

      </div>
    </div>
  );
}