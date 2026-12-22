import type { FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { branches } from '../data'
import { Container, H2, btn } from './ui'

const field = 'w-full rounded-xl border-[1.5px] border-[#E2C9BD] bg-white px-3.5 py-3 text-base text-[#2A1A22]'
const label = 'grid gap-1.5 text-[.95rem] font-semibold'

export default function Booking() {
  const navigate = useNavigate()

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // TODO: send the form data to your backend, email service or WhatsApp here.
    const data = Object.fromEntries(new FormData(e.currentTarget))
    console.log('Appointment request', data)
    navigate({ to: '/thanks' })
  }

  return (
    <section id="book" className="bg-plum py-[68px] text-cream md:py-[100px]">
      <Container className="grid gap-9 lg:grid-cols-2 lg:gap-16">
        <div>
          <H2>Book your first look</H2>
          <p className="max-w-[58ch] opacity-80">Tell us what you'd like help with. We'll call within one working day to confirm.</p>
          <ul className="mt-7 list-none p-0">
            {branches.map((b) => (
              <li key={b.name} className="border-b border-[#4A3340] py-4">
                <b className="block font-display text-2xl font-normal">{b.name}</b>
                <span className="text-[.95rem] opacity-75">{b.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="grid content-start gap-4 rounded-[26px] bg-cream p-[34px] text-[#2A1A22]">
          <label className={label}>Full name<input name="name" required autoComplete="name" className={field} /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>Phone<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
            <label className={label}>Branch
              <select name="branch" className={field}>
                {branches.slice(0, 3).map((b) => <option key={b.name}>{b.name}</option>)}
              </select>
            </label>
          </div>
          <label className={label}>I'd like help with
            <select name="area" className={field}>
              {['Skin', 'Hair', 'Laser', 'Slimming', 'Anti-ageing', 'Medical dermatology'].map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label className={label}>Anything else we should know?
            <textarea name="note" className={`${field} min-h-20 resize-y`} />
          </label>
          <button type="submit" className={btn}>Request appointment</button>
        </form>
      </Container>
    </section>
  )
}
