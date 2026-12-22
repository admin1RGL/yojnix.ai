import ArtGrid from './components/ArtGrid'
import BuyingAlone from './components/BuyingAlone'
import Faq from './components/Faq'
import Footer from './components/Footer'
import FounderLetter from './components/FounderLetter'
import Header from './components/Header'
import Hero from './components/Hero'
import InviteForm from './components/InviteForm'
import Kolam from './components/Kolam'
import SavingsCalculator from './components/SavingsCalculator'
import Stripe from './components/Stripe'

export default function App() {
  return (
    <>
      <Stripe />
      <Header />
      <main>
        <Hero />
        <SavingsCalculator />
        <BuyingAlone />
        <ArtGrid />
        <Kolam />
        <FounderLetter />
        <Faq />
        <InviteForm />
      </main>
      <Stripe />
      <Footer />
    </>
  )
}
