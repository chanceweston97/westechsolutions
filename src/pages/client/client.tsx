import { Route, Routes } from "react-router-dom";
import Login from "./authStack/login";
import CreateAccount from "./authStack/create-account";
import ResetPassword from "./authStack/reset-password";
import EmailSent from "./authStack/email-sent";
import Layout from "./layout";
import Overview from "./overview";
import Projects from "./projects";
import Invoices from "./invoices";
import Payments from "./payments";
import Slack from "./slack";
import Settings from "./settings";

function Client() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/email-sent" element={<EmailSent />} />
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="projects" element={<Projects />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="payments" element={<Payments />} />
          <Route path="slack" element={<Slack />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  );
}

export default Client;
