import LeadForm from "./components/lead-form";
import {
  coaches,
  images,
  pricingTiers,
  programs,
  siteConfig,
  whatsappLink,
} from "@/site.config";

const stats = [
  { value: "07+", label: "YEARS COACHING" },
  { value: "500+", label: "ATHLETES TRAINED" },
  { value: "92%", label: "MEMBER RETENTION" },
  { value: "05-23", label: "DAILY ACCESS" },
];

const navItems = ["PROGRAMS", "PRICING", "PHILOSOPHY", "COACHES", "RESULTS"];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <main className="overflow-x-hidden bg-[#101110] text-[#e8e7df]">
      <header className="site-nav fixed inset-x-0 top-0 z-50">
        <nav className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="brand-mark leading-none" aria-label="IRON DISTRICT home">
            <span className="block text-[20px] font-black tracking-[-0.08em]">IRON</span>
            <span className="mt-1 block text-[8px] font-semibold tracking-[0.48em] text-white/50">
              DISTRICT
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-[9px] font-bold tracking-[0.22em] text-white/55"
              >
                {item}
              </a>
            ))}
          </div>

          <a href="#contact" className="button-outline px-4 py-3 text-[9px] font-bold tracking-[0.2em] sm:px-6">
            BOOK A SESSION
          </a>
        </nav>
        <div className="mobile-nav border-t border-white/10 px-5 py-3 md:hidden">
          <div className="flex gap-6 overflow-x-auto whitespace-nowrap">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-[8px] font-bold tracking-[0.2em] text-white/55"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </header>

      <section id="top" className="hero-section relative flex min-h-[720px] items-end overflow-hidden lg:min-h-screen">
        <div
          className="hero-image absolute inset-0"
          role="img"
          aria-label="Athlete training with battle ropes in a dark gym"
          style={{ backgroundImage: `url('${images.hero}')` }}
        />
        <div className="hero-shade absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 pt-36 sm:px-8 sm:pb-14 lg:px-12 lg:pb-20">
          <div className="mb-8 flex items-center gap-3 reveal-up">
            <span className="h-px w-10 bg-[#d4a96b]" />
            <span className="text-[9px] font-bold tracking-[0.32em] text-white/65">{siteConfig.city.toUpperCase()}</span>
          </div>

          <h1 className="max-w-[980px] text-[14vw] font-black leading-[0.8] tracking-[-0.085em] sm:text-[12vw] lg:text-[9.25rem]">
            <span className="reveal-up block">BUILT</span>
            <span className="reveal-up reveal-delay-1 ml-[8vw] block text-white/80">TO SHOW</span>
            <span className="reveal-up reveal-delay-2 ml-[17vw] block text-[#d4a96b]">UP.</span>
          </h1>

          <div className="mt-12 grid gap-8 border-t border-white/25 pt-6 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-md text-sm leading-7 text-white/65">
              A private strength and performance facility for people who take training seriously.
            </p>
            <a href="#programs" className="group flex items-center gap-4 text-[9px] font-bold tracking-[0.25em]">
              EXPLORE THE DISTRICT
              <span className="arrow-circle flex h-11 w-11 items-center justify-center rounded-full border border-white/35 text-lg">
                &darr;
              </span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 hidden items-center gap-3 text-[8px] font-bold tracking-[0.3em] text-white/45 md:flex lg:right-12">
          <span>SCROLL TO EXPLORE</span>
          <span className="h-9 w-px bg-white/35" />
        </div>
      </section>

      <section className="stat-strip border-y border-white/10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`px-5 py-7 sm:px-8 lg:px-12 lg:py-9 ${index < 3 ? "border-r border-white/10" : ""}`}>
              <div className="text-3xl font-black tracking-[-0.07em] sm:text-4xl">{stat.value}</div>
              <div className="mt-2 text-[8px] font-bold tracking-[0.23em] text-white/38">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="border-t border-white/10 py-3 text-center text-[8px] font-bold tracking-[0.2em] text-white/30">
          SAMPLE FIGURES — REPLACE WITH YOUR GYM'S NUMBERS
        </p>
      </section>

      <section id="philosophy" className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-36">
        <div>
          <span className="eyebrow">01 / THE DISTRICT</span>
          <div className="mt-16 hidden h-px w-28 bg-[#d4a96b]/60 lg:block" />
        </div>
        <div>
          <h2 className="max-w-4xl text-5xl font-semibold leading-[0.9] tracking-[-0.065em] sm:text-6xl lg:text-[6.5rem]">
            TRAIN WITH
            <br />
            <span className="text-white/28">PURPOSE.</span>
          </h2>
          <div className="mt-9 grid gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
            <p className="max-w-xl text-sm leading-8 text-white/52">
              IRON DISTRICT is built around a simple idea: your training should have a reason. No random workouts. No unnecessary noise. Just intelligent programming, experienced coaching and an environment designed to make you better.
            </p>
            <p className="text-[10px] font-bold leading-5 tracking-[0.2em] text-[#d4a96b]">DISCIPLINE IS A DAILY PRACTICE, NOT A PERSONALITY.</p>
          </div>
        </div>
      </section>

      <section id="programs" className="section-band border-y border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <span className="eyebrow">02 / PROGRAMS</span>
              <h2 className="mt-5 text-5xl font-black leading-[0.82] tracking-[-0.075em] sm:text-7xl">CHOOSE<br />YOUR WORK.</h2>
            </div>
            <div className="hidden text-[9rem] font-black leading-none tracking-[-0.12em] text-white/[0.05] lg:block">03</div>
          </div>

          <div className="program-list">
            {programs.map((program) => (
              <article key={program.number} className="program-row group grid gap-5 py-8 md:grid-cols-[72px_1fr_0.85fr_130px_130px_34px] md:items-center">
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#d4a96b]">{program.number}</span>
                <h3 className="text-2xl font-bold tracking-[-0.04em] sm:text-3xl">{program.title}</h3>
                <p className="max-w-sm text-sm leading-6 text-white/45">{program.description}</p>
                <span className="text-[8px] font-bold tracking-[0.18em] text-white/35 md:text-right">{program.detail}</span>
                <span className="text-[8px] font-bold tracking-[0.18em] text-[#d4a96b] md:text-right">{program.priceHint.toUpperCase()}</span>
                <a href="#contact" aria-label={`Book ${program.title}`} className="row-arrow text-xl text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#d4a96b]">&rarr;</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <span className="eyebrow">03 / MEMBERSHIP</span>
        <h2 className="mt-5 max-w-3xl text-5xl font-black leading-[0.85] tracking-[-0.075em] sm:text-7xl">
          PAY FOR<br /><span className="text-white/28">PROGRESS.</span>
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-7 text-white/50">
          Simple pricing, no lock-ins, no hidden charges. Every plan starts with a free
          assessment session so we can place you correctly.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <article
              key={tier.name}
              className={`flex flex-col border p-8 ${tier.highlighted ? "border-[#d4a96b] bg-[#d4a96b]/[0.06]" : "border-white/12 bg-white/[0.02]"}`}
            >
              {tier.highlighted && (
                <span className="mb-4 w-fit bg-[#d4a96b] px-3 py-1 text-[8px] font-black tracking-[0.22em] text-[#101110]">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-[10px] font-bold tracking-[0.25em] text-white/55">{tier.name}</h3>
              <p className="mt-4 text-5xl font-black tracking-[-0.06em]">
                {tier.price}
                <span className="ml-2 align-middle text-[10px] font-bold tracking-[0.18em] text-white/40">{tier.period.toUpperCase()}</span>
              </p>
              <ul className="mt-6 grid gap-3 text-sm leading-6 text-white/55">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="text-[#d4a96b]">+</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`${tier.highlighted ? "button-solid" : "button-outline"} mt-8 inline-flex w-fit items-center gap-3 px-6 py-4 text-[9px] font-bold tracking-[0.22em]`}
              >
                {tier.cta.toUpperCase()} <span className="text-base">&rarr;</span>
              </a>
            </article>
          ))}
        </div>
        <p className="mt-8 text-[10px] tracking-[0.14em] text-white/30">
          SAMPLE PRICING — PRICES INCLUDE GST. STUDENT DISCOUNT AVAILABLE ON MONTHLY PLANS — ASK US ON WHATSAPP.
        </p>
      </section>

      <section id="coaches" className="section-band border-y border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="mb-14 grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-end">
            <span className="eyebrow">04 / THE COACHES</span>
            <div className="flex items-end justify-between gap-6">
              <h2 className="text-5xl font-black leading-[0.84] tracking-[-0.075em] sm:text-7xl">GOOD WORK<br /><span className="text-white/28">NEEDS GUIDANCE.</span></h2>
              <span className="hidden text-4xl text-[#d4a96b] md:block">+</span>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {coaches.map((coach) => (
              <article key={coach.name} className="coach-card group relative overflow-hidden">
                <img
                  src={coach.image}
                  alt={`${coach.name} — ${coach.role}`}
                  loading="lazy"
                  className="coach-image aspect-[1.1] w-full object-cover"
                />
                <span className="absolute right-4 top-4 text-[8px] font-bold tracking-[0.2em] text-white/65">SAMPLE PROFILE</span>
                <div className="absolute inset-x-0 bottom-0 bg-[#101110]/90 px-5 pb-5 pt-5 sm:px-7 sm:pb-7">
                  <p className="text-[9px] font-bold tracking-[0.2em] text-[#d4a96b]">{coach.role}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.05em]">{coach.name}</h3>
                  <p className="mt-2 max-w-sm text-xs leading-5 text-white/48">{coach.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="results-section border-b border-white/10">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12 lg:py-32">
          <div className="relative min-h-[360px] overflow-hidden">
            <img
              src={images.results}
              alt="Member training on the gym floor"
              loading="lazy"
              className="results-image absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#101110]/35" />
            <span className="absolute bottom-5 left-5 text-[8px] font-bold tracking-[0.2em] text-white/65">MEMBER STORY / SAMPLE</span>
          </div>
          <div className="self-end">
            <span className="eyebrow">05 / RESULTS</span>
            <p className="mt-5 text-[10px] font-bold tracking-[0.22em] text-[#d4a96b]">RAHUL K. / MEMBER SINCE 2021</p>
            <blockquote className="mt-12 max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-5xl">
              &ldquo;The room makes you accountable. The programming makes you capable.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-4 text-[9px] font-bold tracking-[0.2em] text-white/45">
              <span className="h-px w-10 bg-[#d4a96b]" />
              FICTIONAL MEMBER PROFILE / SAMPLE RESULT
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="cta-section relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-[center_35%] opacity-25"
          style={{ backgroundImage: `url('${images.ctaBackground}')` }}
          role="img"
          aria-label=""
        />
        <div className="relative mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
          <span className="eyebrow">06 / START HERE</span>
          <h2 className="mt-8 max-w-4xl text-6xl font-black leading-[0.8] tracking-[-0.09em] sm:text-8xl lg:text-[8rem]">SHOW UP.<br /><span className="text-[#d4a96b]">GET BETTER.</span></h2>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-8 max-w-md text-sm leading-7 text-white/55">
                Tell us where to reach you and we'll call back to schedule your free
                assessment session. No spam, no pressure.
              </p>
              <LeadForm />
            </div>

            <div className="flex flex-col gap-8 lg:pt-2">
              <div>
                <p className="text-[9px] font-bold tracking-[0.25em] text-white/40">PREFER TO TALK?</p>
                <a
                  href={whatsappLink("Hi IRON DISTRICT! I'd like to book a free assessment session.")}
                  target="_blank"
                  rel="noreferrer"
                  className="button-solid mt-4 inline-flex w-fit items-center gap-4 px-6 py-4 text-[9px] font-bold tracking-[0.22em]"
                >
                  WHATSAPP US <span className="text-base">&rarr;</span>
                </a>
              </div>
              <div className="grid gap-4 text-sm">
                <a href={`mailto:${siteConfig.email}`} className="nav-link w-fit text-white/60">{siteConfig.email}</a>
                <a href={`tel:${siteConfig.phoneHref}`} className="nav-link w-fit text-white/60">{siteConfig.phoneDisplay}</a>
                <p className="text-[10px] leading-6 tracking-[0.16em] text-white/40">
                  {siteConfig.address.line1.toUpperCase()}<br />
                  {siteConfig.address.city.toUpperCase()} {siteConfig.address.pin}<br />
                  {siteConfig.hours.display}
                </p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="nav-link w-fit text-[9px] font-bold tracking-[0.2em] text-white/50"
              >
                GET DIRECTIONS &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <a href="#top" className="text-2xl font-black tracking-[-0.08em]">IRON</a>
            <p className="mt-2 text-[8px] font-semibold tracking-[0.42em] text-white/40">DISTRICT / {siteConfig.city.toUpperCase()}</p>
          </div>
          <div className="grid gap-3 text-[9px] font-bold tracking-[0.18em] text-white/45 sm:grid-cols-2 sm:gap-x-8">
            <a href="#programs" className="nav-link">PROGRAMS</a>
            <a href="#pricing" className="nav-link">PRICING</a>
            <a href="#contact" className="nav-link">CONTACT / BOOKING</a>
            <a href={`mailto:${siteConfig.email}`} className="nav-link">EMAIL</a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapsQuery)}`} className="nav-link" target="_blank" rel="noreferrer">GOOGLE MAPS</a>
            <a
              href={whatsappLink("Hi IRON DISTRICT!")}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              WHATSAPP
            </a>
            {siteConfig.socials.instagram ? (
              <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="nav-link">INSTAGRAM</a>
            ) : (
              <span className="text-white/25">INSTAGRAM / COMING SOON</span>
            )}
          </div>
          <div className="text-[8px] leading-5 tracking-[0.16em] text-white/30">
            <p>{siteConfig.city.toUpperCase()}</p>
            <p>{siteConfig.hours.display}</p>
            <p>&copy; {year} IRON DISTRICT</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
