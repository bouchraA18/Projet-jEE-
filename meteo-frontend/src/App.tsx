import { BrowserRouter, Routes, Route } from "react-router-dom";
import MeteoList from "./pages/MeteoList";
import SearchMeteo from "./pages/SearchMeteo";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MeteoList />} />
        <Route path="/search" element={<SearchMeteo />} />
      </Routes>
    </BrowserRouter>
  );
}
