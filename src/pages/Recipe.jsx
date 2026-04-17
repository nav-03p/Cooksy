import { FiClock, FiStar, FiBookmark, FiShare2 } from "react-icons/fi";

export default function Recipe({ goBack }) {
  return (
    <div style={{
      width: "360px",
      margin: "0 auto",
      background: "#f5f1ec",
      minHeight: "100vh",
      paddingBottom: "20px"
    }}>

      {/* TOP BAR */}
      <div style={{ padding: "15px", display: "flex", alignItems: "center" }}>
        <span onClick={goBack} style={{ fontSize: "20px", cursor: "pointer" }}>
          ←
        </span>
      </div>

      {/* IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1551183053-bf91a1d81141"
        alt="recipe"
        style={{ width: "100%", height: "220px", objectFit: "cover" }}
      />

      {/* CONTENT */}
      <div style={{ padding: "15px" }}>

        {/* TITLE */}
        <h2 style={{ marginBottom: "10px" }}>
          Creamy Pasta Carbonara
        </h2>

        {/* META */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          color: "#B12A2A",
          fontSize: "14px"
        }}>
          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <FiClock /> 25 min
          </span>

          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <FiStar /> Medium
          </span>
        </div>

        {/* BUTTONS */}
        <div style={{
          display: "flex",
          gap: "10px",
          marginTop: "15px"
        }}>
          <button style={{
            flex: 1,
            background: "#B12A2A",
            color: "white",
            padding: "12px",
            borderRadius: "999px",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            fontWeight: "600"
          }}>
            <FiBookmark /> Save Recipe
          </button>

          <button style={{
            width: "50px",
            borderRadius: "50%",
            border: "1px solid #ccc",
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <FiShare2 />
          </button>
        </div>

        {/* INGREDIENTS */}
        <h3 style={{ marginTop: "20px" }}>Ingredients</h3>

        <div style={{
          background: "white",
          borderRadius: "12px",
          padding: "15px",
          marginTop: "10px"
        }}>
          <ul style={{ paddingLeft: "18px", lineHeight: "1.8" }}>
            <li>2 cups pasta</li>
            <li>4 slices bacon</li>
            <li>2 eggs</li>
            <li>1 cup parmesan cheese</li>
            <li>Salt and pepper</li>
            <li>2 cloves garlic</li>
            <li>Fresh parsley</li>
          </ul>
        </div>

        {/* INSTRUCTIONS */}
        <h3 style={{ marginTop: "20px" }}>Instructions</h3>

        <div style={{
          background: "white",
          borderRadius: "12px",
          padding: "15px",
          marginTop: "10px"
        }}>
          {[
            "Boil salted water and cook pasta.",
            "Fry bacon until crispy.",
            "Whisk eggs and cheese.",
            "Drain pasta (save some water).",
            "Mix pasta with bacon.",
            "Add egg mixture and stir quickly.",
            "Season and serve."
          ].map((step, i) => (
            <div key={i} style={{
              display: "flex",
              gap: "10px",
              marginBottom: "10px"
            }}>
              <div style={{
                minWidth: "25px",
                height: "25px",
                borderRadius: "50%",
                background: "#B12A2A",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px"
              }}>
                {i + 1}
              </div>
              <p style={{ margin: 0 }}>{step}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}