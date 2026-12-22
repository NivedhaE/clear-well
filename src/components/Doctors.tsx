import { doctors } from '../data'
import { Container, H2 } from './ui'

export default function Doctors() {
  return (
    <section id="doctors" className="pb-[68px] md:pb-[100px]">
      <Container>
        <H2>Meet the doctors</H2>
        <p className="max-w-[58ch] text-muted">Replace these cards with your team's photos and qualifications.</p>
        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3">
          {doctors.map((d, i) => (
            <div key={i} className="w-60 flex-none snap-start">
              <div className="mb-3 flex aspect-[3/4] items-end justify-center rounded-t-[120px] rounded-b-[18px] bg-gradient-to-b from-[#F2C9B5] to-[#D98F7C] p-4 text-[.88rem] text-[#2A1A22]">
                Photo
              </div>
              <h3 className="font-display text-[1.4rem] font-normal leading-tight">{d.name}</h3>
              <p className="mt-1 text-[.93rem] text-muted">{d.role}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
