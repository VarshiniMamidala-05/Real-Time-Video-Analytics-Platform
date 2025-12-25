import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Frames from "./pages/Frames";
import Metadata from "./pages/Metadata";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/frames" element={<Frames />} />
        <Route path="/metadata" element={<Metadata />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
