import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./components/Home";
import Levels from "./components/Levels";
import Characters from "./components/Characters";
import Secrets from "./components/Secrets";
import Feedback from "./components/Feedback";

function App() {

  let featuredLevel = {
    name: "Bloodbath",
    difficulty: "Extreme Demon",
    creator: "Multiple creators",
    rating: 9.8
  };

  return (
    <Router>
      <div className="app">

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/levels" element={<Levels featuredLevel={featuredLevel} />} />

          <Route
            path="/gamemodes"
            element={<Characters />}
          />

          <Route path="/secrets" element={<Secrets />} />

          <Route path="/feedback" element={<Feedback />} />
        </Routes>

        <Footer />

      </div>
    </Router>
  );
}

export default App;