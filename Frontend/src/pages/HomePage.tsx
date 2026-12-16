import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroBanner from "../components/home/HeroBanner";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
function HomePage() {
  return (
    <>
      <Header />

      <main>
        <HeroBanner />
        <Categories />
        <FeaturedProducts />
      </main>

      <Footer />
    </>
  );
}

export default HomePage;
