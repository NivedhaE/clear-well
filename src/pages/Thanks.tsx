import { Link } from '@tanstack/react-router'
import { btn } from '../components/ui'

export default function Thanks() {
  return (
    <main className="grid min-h-svh place-items-center bg-plum p-6 text-center text-cream">
      <div>
        <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] leading-none">Request sent.</h1>
        <p className="mx-auto mt-4 max-w-[40ch] opacity-80">We'll call you within one working day to confirm your appointment.</p>
        <Link to="/" className={`${btn} mt-8`}>Back to home</Link>
      </div>
    </main>
  )
}
