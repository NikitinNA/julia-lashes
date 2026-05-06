import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import PriceList from './components/PriceList.jsx';
import Portfolio from './components/Portfolio.jsx';
import AboutMaster from './components/AboutMaster.jsx';
import Benefits from './components/Benefits.jsx';
import Reviews from './components/Reviews.jsx';
import FAQ from './components/FAQ.jsx';
import BookingForm from './components/BookingForm.jsx';
import Contacts from './components/Contacts.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-milk text-graphite">
      <Header />
      <main>
        <Hero />
        <Services />
        <PriceList />
        <Portfolio />
        <AboutMaster />
        <Benefits />
        <Reviews />
        <FAQ />
        <BookingForm />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
