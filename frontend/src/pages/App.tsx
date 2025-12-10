import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import Home from "./Home";
import Admin from "./Admin";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-shell__content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
