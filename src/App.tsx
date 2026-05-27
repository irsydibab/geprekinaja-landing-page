import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import MenuSection from "./components/MenuSection";
import Promo from "./components/Promo";
import OrderForm from "./components/OrderForm";
import Location from "./components/Location";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Features/>
        <MenuSection/>
        <Promo/>
        <OrderForm/>
        <Location/>
        <Footer/>
      </main>
    </>
  );
}

export default App;
