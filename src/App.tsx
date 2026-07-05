import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import SignatureDishes from './components/SignatureDishes'
import BuffetSection from './components/BuffetSection'
import Gallery from './components/Gallery'
import EventsSection from './components/EventsSection'
import Reviews from './components/Reviews'
import Location from './components/Location'
import ReserveContact from './components/ReserveContact'
import Footer from './components/Footer'
import MobileStickyBar from './components/MobileStickyBar'

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal-900 text-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <SignatureDishes />
        <BuffetSection />
        <Gallery />
        <EventsSection />
        <Reviews />
        <Location />
        <ReserveContact />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  )
}
