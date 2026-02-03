import { Route, Routes } from "react-router-dom";
import Layout from "./layout";
import Overview from "./overview";
import Projects from "./projects";
import Invoices from "./invoices";
import UserManagement from "./user-management";

function Admin() {
  return (
    <div>
      <Routes>
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="projects" element={<Projects />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="user-management" element={<UserManagement />} />
        </Route>
      </Routes>
    </div>
  );
}

export default Admin;
