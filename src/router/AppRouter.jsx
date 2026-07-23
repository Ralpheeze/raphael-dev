import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home.jsx";
import Experience from "../pages/Experience/Experience.jsx";
import CaseStudies from "../pages/CaseStudies/CaseStudies.jsx";
import Documentation from "../pages/Documentation/Documentation.jsx";
import ReportDetail from "../pages/Documentation/ReportDetail.jsx";
import Contact from "../pages/Contact/Contact.jsx";
import App from "../App.jsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="experience" element={<Experience />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="documentation" element={<Documentation />} />
          <Route path="documentation/:slug" element={<ReportDetail />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
