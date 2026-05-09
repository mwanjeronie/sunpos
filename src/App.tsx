import { BrowserRouter, Routes, Route } from "react-router-dom";
import PayPage from "./pages/PayPage";
import ReceivePage from "./pages/ReceivePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PayPage />} />
        <Route path="/receive" element={<ReceivePage />} />
      </Routes>
    </BrowserRouter>
  );
}
