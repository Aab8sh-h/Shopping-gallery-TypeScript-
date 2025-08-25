import { Routes, Route } from "react-router-dom";
import ProductGallery from "./components/ProductGallery";
import ProductDetails from "./components/ProductDetails";
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/assets/style/style.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductGallery />} />
      <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  );
}

export default App;
