import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Vsl from './components/Vsl'
import Features from './components/Features'
import Philosophy from './components/Philosophy'
import Protocol from './components/Protocol'
import DiscoveryCall from './components/DiscoveryCall'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-background min-h-screen text-text selection:bg-primary/40 selection:text-white pb-0 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Vsl />
        <Features />
        <Protocol />
        <Philosophy />
        <DiscoveryCall />
      </main>
      <Footer />
    </div>
  )
}

export default App
