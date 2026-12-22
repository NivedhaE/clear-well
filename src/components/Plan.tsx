import { steps } from '../data'
import { Container, H2 } from './ui'

export default function Plan() {
  return (
    <section id="plan" className="bg-plum py-[68px] text-cream md:py-[100px]">
      <Container>
        <H2>A plan you can track</H2>
        <p className="max-w-[58ch] opacity-80">
          We photograph your skin under the same light at every visit, so progress is something you can see.
        </p>
        <ol className="relative mt-16 grid list-none grid-cols-1 gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute inset-x-0 top-[11px] hidden h-0.5 bg-gradient-to-r from-[#E3B49A] to-coral lg:block" />
          {steps.map((s, i) => (
            <li key={s.week} className="relative pt-11">
              <span
                className={`absolute left-0 top-0 h-6 w-6 rounded-full border-[3px] border-coral ${
                  i === steps.length - 1 ? 'bg-coral' : 'bg-plum'
                }`}
              />
              <b className="mb-1 block font-display text-[1.9rem] font-normal">{s.week}</b>
              <p className="m-0 text-[.98rem] opacity-80">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
