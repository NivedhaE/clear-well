import { reasons } from '../data'
import { Container, H2 } from './ui'

export default function Why() {
  return (
    <section className="py-[68px] md:py-[100px]">
      <Container className="grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <H2 className="self-start lg:sticky lg:top-10">Why people stay with us</H2>
        <dl className="m-0">
          {reasons.map((r) => (
            <div key={r.title}>
              <dt className="border-t-[1.5px] border-ink pt-7 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.1]">{r.title}</dt>
              <dd className="mb-8 ml-0 mt-2.5 max-w-[50ch] text-muted">{r.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
