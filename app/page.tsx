import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { getProducts, getAllCollections, shopifyProductToLocal } from "@/lib/shopify";

export const revalidate = 60;

export default async function Home() {
  const [shopifyProducts, collections] = await Promise.all([
    getProducts(undefined, 50),
    getAllCollections(20),
  ]);

  const products = shopifyProducts.map(shopifyProductToLocal);

  return (
    <main>
      <Navbar />
      <HeroSection />
      <ProductGrid products={products} collections={collections} />
      <Footer />
    </main>
  );
}
