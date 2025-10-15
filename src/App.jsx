import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import AI from "./pages/AI";
import CurrencyExchange from "./pages/CurrencyExchange";
import TaxCalculator from "./pages/TaxCalculator";
import FDCalculator from "./pages/FDCalculator";
import EventCalendar from "./pages/EventCalculator";
import RetirementPlanner from "./pages/RetirementPlanner";

function App() {
  return (
    <>
    {/* // <Router> */}
      <Navbar />
      {/* // <div> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/currency-exchange" element={<CurrencyExchange />} />
          <Route path="/tax-calculator" element={<TaxCalculator />} />
          <Route path="/fd-calculator" element={<FDCalculator />} />
          <Route path="/event-calendar" element={<EventCalendar />} />
          <Route path="/retirement-planner" element={<RetirementPlanner />} />
        </Routes>
      {/* // </div> */}
    {/* // </Router> */}
    </>
  );
}

export default App;