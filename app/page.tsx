import Nav from '../components/Nav';
import Hero from '../components/Hero';
import WhyChoose from '../components/WhyChoose';
import ProductsPreview from '../components/ProductsPreview';
import ApplicationsPreview from '../components/ApplicationsPreview';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <Hero />
      <WhyChoose />
      <ProductsPreview />
      <ApplicationsPreview />
      <CTA />
      <Footer />
    </>
  );
}
