import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import PricingComparison from './components/PricingComparison'
import AIShowcase from './components/AIShowcase'
import Comparison from './components/Comparison'
import TargetAudience from './components/TargetAudience'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <PricingComparison />
        <AIShowcase />
        <Comparison />
        <TargetAudience />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
