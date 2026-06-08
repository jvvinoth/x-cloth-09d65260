import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductGrid from './components/ProductGrid';
import FeaturedDrop from './components/FeaturedDrop';
import WhyXCloth from './components/WhyXCloth';
import OrderMethods from './components/OrderMethods';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-text">
      <Header />
      <main>
        <HeroSection />
        <ProductGrid />
        <FeaturedDrop />
        <WhyXCloth />
        <OrderMethods />
      </main>
      <Footer />
    </div>
  );
}

export default App;
