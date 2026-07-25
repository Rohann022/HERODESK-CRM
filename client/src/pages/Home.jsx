import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import WhyUs from "../components/home/WhyUs";
import ContactForm from "../components/home/ContactForm";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <ContactForm />
      <Footer />
    </>
  );
};

export default Home;