import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/Index";
import Home from "./pages/Home";
import SurahDetail from "./pages/SurahDetail";
import JuzDetail from "./pages/JuzDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/list-surah" element={<Home />} />
      <Route path="/surah/:id" element={<SurahDetail />} />
      <Route path="/juz/:id" element={<JuzDetail />} />
    </Routes>
  );
}

export default App;