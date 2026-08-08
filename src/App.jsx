import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/work/:slug"
        element={<ProjectDetail />}
      />

      {/* Optional: kalau masih ada link lama /project/... */}
      <Route
        path="/project/:id"
        element={<ProjectDetail />}
      />
    </Routes>
  );
}