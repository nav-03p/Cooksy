import { useState } from "react";
import Opening from "./pages/Opening";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Recipe from "./pages/Recipe";
import Find from "./pages/Find";
import Share from "./pages/Share";
import Posted from "./pages/Posted";
import Profile from "./pages/Profile";

export default function App() {
  const [page, setPage] = useState("opening");

  if (page === "opening") {
    return (
      <Opening
        goToLogin={() => setPage("login")}
        goToSignup={() => setPage("signup")}
      />
    );
  }

  if (page === "login") {
    return <Login goBack={() => setPage("opening")} goToHome={() => setPage("home")} />;
  }

  if (page === "signup") {
    return <Signup goBack={() => setPage("opening")} goToHome={() => setPage("home")} />;
  }

  if (page === "home") {
  return <Home setPage={setPage} />;
  }

  if (page === "recipe") {
  return <Recipe goBack={() => setPage("home")} />;
  }

  if (page === "find") {
  return <Find goBack={() => setPage("home")} setPage={setPage} />;
  }

  if (page === "posted") {
  return <Posted goHome={() => setPage("home")} setPage={setPage} />;
  }

  if (page === "share") {
  return <Share goBack={() => setPage("home")} setPage={setPage} />;
  }

  if (page === "profile") {
  return <Profile goBack={() => setPage("home")} />;
  }
}