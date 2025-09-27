import BrandSwitch from "./components/BrandSwitch";
import Cards from "./components/Cards";
import Discover from "./components/Discover";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Recommendation from "./components/Recommendation";
import Service from "./components/Service";
import VideoRecom from "./components/VideoRecom";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero/>
      <BrandSwitch/>
      <Recommendation/>
      <Discover/>
      <Service/>
      <VideoRecom/>
      <Cards/>
      <Footer/>
    </>
  );
};

export default App;
