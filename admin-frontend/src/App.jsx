import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Page from "./pages/Page";
import EditPage from "./pages/EditPage";
import CreatePage from "./pages/CreatePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-page" element={<CreatePage />} />
        <Route path="/edit/:id" element={<EditPage />} />
        <Route path="/:slug" element={<Page />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
