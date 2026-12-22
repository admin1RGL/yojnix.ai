import ArtGrid from './components/ArtGrid'
import Footer from './components/Footer'
import FounderLetter from './components/FounderLetter'
import Header from './components/Header'
import Hero from './components/Hero'
import InviteForm from './components/InviteForm'
import Stripe from './components/Stripe'

export default function App() {
  return (
    <>
      <Stripe />
      <Header />
      <main>
        <Hero />
        <ArtGrid />
        <FounderLetter />
        <InviteForm />
      </main>
      <Stripe />
      <Footer />
    </>
  )
}
