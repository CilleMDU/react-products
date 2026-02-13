import "./App.css";
import { Routes, Route } from "react-router";
import NavigationsBar from "./components/NavigationsBar";
import FooterBar from "./components/FooterBar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProductDetailPage from "./pages/ProductDetailPage";

function App() {
  return (
    <>
      <NavigationsBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage/>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h1>404 - Not Found</h1>} />
      </Routes>
      <FooterBar />
    </>
  );
}

export default App;
