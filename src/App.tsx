import LandingPage from "./pages/landing/landingPage";
import { Route, Routes } from "react-router-dom";
import Client from "./pages/client/client";
import Admin from "./pages/admin/admin";
function App() {
  return (
    <div>
      <Routes>
        <Route path="/*" element={<LandingPage />} />
        <Route path="/client/*" element={<Client />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    </div>
  );
}

export default App;
