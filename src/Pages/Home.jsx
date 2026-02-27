// import Promo from "../Components/Promo";
import Navbar from "../Components/Nav";
import Hero from "../Components/Hero";
import Categories from "../Components/Categories";
import Products from "../Components/Products";
import Footer from "../Components/Footer";
import Testimonials from "../Components/Testimonials";

export default function Home() {
  return (
    <>
          {/* <Promo /> */}
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <Footer />
      <Testimonials />
    </>
  );
}