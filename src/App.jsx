import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AgentPage from "./pages/AgentPage";

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/agent/:agentId" element={<AgentPage />} />
      </Routes>
    </div>
  );
}
