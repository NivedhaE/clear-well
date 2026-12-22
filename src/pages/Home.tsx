import Hero from '../components/Hero'
import Treatments from '../components/Treatments'
import Plan from '../components/Plan'
import Why from '../components/Why'
import Doctors from '../components/Doctors'
import Booking from '../components/Booking'
import { Container } from '../components/ui'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Treatments />
        <Plan />
        <Why />
        <Doctors />
        <Booking />
      </main>

      <footer className="bg-plum pb-11 text-[.92rem] text-cream/90">
        <Container className="flex flex-wrap justify-between gap-5 border-t border-[#4A3340] pt-7">
          <span>© 2026 Clearwell Skin, Hair and Laser Clinic</span>
          <span>Results vary by person. Every treatment follows a doctor's assessment.</span>
        </Container>
      </footer>

      <div className="fixed bottom-[calc(16px+env(safe-area-inset-bottom,0px))] right-4 z-30 grid gap-2.5">
        <a href="https://wa.me/910000000000" aria-label="Chat on WhatsApp" className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#25D366] text-[.8rem] font-bold text-[#073B1A] no-underline shadow-lg">WA</a>
        <a href="tel:+910000000000" aria-label="Call the clinic" className="grid h-[52px] w-[52px] place-items-center rounded-full bg-coral text-[.8rem] font-bold text-white no-underline shadow-lg">Call</a>
      </div>
    </>
  )
}
