import { FiArrowLeft } from "react-icons/fi";

export default function Profile({ goBack }) {
  return (
    <div style={container}>

      {/* TOP STRIP */}
      <div style={topStrip}></div>

      {/* PROFILE CARD */}
      <div style={card}>

        {/* AVATAR + NAME */}
        <div style={{ display: "flex", alignItems: "center" }}>
          
          <div style={avatar}>JD</div>

          <div style={{ marginLeft: "12px" }}>
            <h3 style={{ margin: 0 }}>John Doe</h3>
            <p style={{ margin: 0, fontSize: "12px", color: "#777" }}>
              @johndoe
            </p>
          </div>
        </div>

        {/* FORM */}
        <div style={{ marginTop: "20px" }}>

          <label>Name</label>
          <div style={inputBox}>John Doe</div>

          <label>Email</label>
          <div style={inputBox}>john.doe@email.com</div>

          <label>Username</label>
          <div style={inputBox}>@johndoe</div>

          <label>Date of Birth</label>
          <div style={inputBox}>January 15, 1990</div>

        </div>

        {/* BUTTON */}
        <button style={btn}>
          Edit Profile
        </button>

      </div>

      {/* STATS */}
      <div style={statsRow}>
        {[
          { num: 24, label: "Recipes" },
          { num: 156, label: "Followers" },
          { num: 89, label: "Following" }
        ].map((item, i) => (
          <div key={i} style={statCard}>
            <h3 style={{ margin: 0, color: "#B12A2A" }}>{item.num}</h3>
            <p style={{ margin: 0, fontSize: "12px", color: "#777" }}>
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* MY RECIPES */}
      <div style={recipeCard}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>My Recipes</h3>
          <span style={{ color: "#B12A2A", fontSize: "12px" }}>
            View All →
          </span>
        </div>

        {[
          {
            title: "Pasta Carbonara",
            time: "25 min",
            img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
          },
          {
            title: "Margherita Pizza",
            time: "30 min",
            img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800"
          },
          {
            title: "Grilled Chicken",
            time: "35 min",
            img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          }
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", marginTop: "10px" }}>
            <img src={item.img} style={recipeImg} />
            <div style={{ marginLeft: "10px" }}>
              <h4 style={{ margin: 0 }}>{item.title}</h4>
              <p style={{ margin: 0, fontSize: "12px", color: "#777" }}>
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

/* 💅 STYLES */

const container = {
  width: "360px",
  margin: "0 auto",
  background: "#f5f1ec",
  minHeight: "100vh",
  paddingBottom: "70px"
};

const topStrip = {
  height: "80px",
  background: "#c0392b"
};

const card = {
  margin: "-40px 15px 15px",
  background: "white",
  borderRadius: "20px",
  padding: "20px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.1)"
};

const avatar = {
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  background: "#B12A2A",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: "600",
  fontSize: "18px"
};

const inputBox = {
  width: "100%",
  padding: "12px",
  marginTop: "6px",
  marginBottom: "12px",
  borderRadius: "12px",
  background: "#eee7e1",
  color: "#333"
};

const btn = {
  width: "100%",
  marginTop: "10px",
  background: "#B12A2A",
  color: "white",
  padding: "14px",
  borderRadius: "999px",
  border: "none",
  fontWeight: "600"
};

const statsRow = {
  display: "flex",
  justifyContent: "space-between",
  padding: "0 15px",
  marginBottom: "15px"
};

const statCard = {
  flex: 1,
  background: "white",
  margin: "0 5px",
  borderRadius: "12px",
  padding: "15px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const recipeCard = {
  margin: "15px",
  background: "white",
  borderRadius: "16px",
  padding: "15px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const recipeImg = {
  width: "50px",
  height: "50px",
  borderRadius: "10px",
  objectFit: "cover"
};