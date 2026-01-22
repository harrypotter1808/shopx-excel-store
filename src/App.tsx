import Header from "./components/Header";
import Home from "./pages/Home";
import { CartProvider } from "./context/CartContext";
import "./style.css";

const App = () => {
  return (
    <CartProvider>
      <div className="app">
        <Header />
        <Home />
      </div>
    </CartProvider>
  );
};

export default App;
