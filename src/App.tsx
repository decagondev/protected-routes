import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import ProtectedPage from "./components/ProtectedPage";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/protected"
        element={<ProtectedRoute />}
      >
        <Route path="/protected" element={<ProtectedPage />} />
      </Route>
    </Routes>
  );
}
