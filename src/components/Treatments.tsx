import { useState } from 'react'
import { treatments } from '../data'
import { Container, H2 } from './ui'

export default function Treatments() {
  const [open, setOpen] = useState(0)

  return (
    <section id="treatments" className="py-[68px] md:py-[100px]">
      <Container>
        <H2>Six ways we help</H2>
        <p className="max-w-[58ch] text-muted">Tap a panel to open it.</p>
        <div className="mt-10 flex flex-col gap-2.5 md:h-[540px] md:flex-row">
          {treatments.map((t, i) => {
            const on = open === i
            return (
              <div
                key={t.name}
                style={{ background: t.color }}
                className={`relative overflow-hidden rounded-[26px] text-[#2A1A22] transition-[flex,height] duration-500 ease-out md:h-auto ${
                  on ? 'h-[330px] md:flex-[6]' : 'h-[78px] md:flex-1'
                }`}
              >
                <button
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="absolute inset-0 flex cursor-pointer items-start p-[22px] text-left md:items-end md:px-[18px] md:py-6"
                >
                  <span
                    className={`font-display whitespace-nowrap ${
                      on
                        ? 'text-[1.9rem] md:self-start md:text-[clamp(2.4rem,4.5vw,3.6rem)]'
                        : 'text-[1.9rem] md:rotate-180 md:text-[2rem] md:[writing-mode:vertical-rl]'
                    }`}
                  >
                    {t.name}
                  </span>
                </button>
                <div
                  className={`pointer-events-none absolute bottom-0 left-0 w-full max-w-[520px] px-[22px] pb-[22px] transition-opacity md:px-7 md:pb-7 ${
                    on ? 'opacity-100 delay-200 duration-300' : 'opacity-0 duration-200'
                  }`}
                >
                  <p className="mb-3 text-[1.02rem]">{t.text}</p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {t.tags.map((tag) => (
                      <li key={tag} className="rounded-full border-[1.5px] border-[#2A1A22] px-3.5 py-1 text-[.9rem] font-medium">{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
