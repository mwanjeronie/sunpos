import { BrowserRouter, Routes, Route } from "react-router-dom";
import PayPage from "./pages/PayPage";
import ReceivePage from "./pages/ReceivePage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PayPage />} />
        <Route path="/receive" element={<ReceivePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
