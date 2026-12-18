import Link from 'next/link';
import Image from 'next/image';
import { Code, Database, Cpu } from 'lucide-react';
import { AskAiAboutMe } from '@/components/AskAiAboutMe';

/**
 * HeroCover — full-bleed magazine-cover first view.
 */
export function HeroCover() {
  return (
    <section
      id="home"
      aria-labelledby="hero-cover-name"
      className="relative isolate -mt-[3.25rem] flex min-h-screen min-h-[100svh] flex-col overflow-hidden text-foreground sm:-mt-14"
      style={{
        backgroundImage: "url('/hero-cover.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: 'hsl(38 32% 96%)',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[1] bg-[hsl(38_32%_96%/0.35)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[1] bg-gradient-to-br from-[hsl(15_68%_55%/0.06)] via-transparent to-[hsl(38_50%_70%/0.06)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background"
      />

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 pb-24 pt-[4.5rem] md:px-10 md:pb-28 md:pt-[5.25rem] lg:px-12">
        <div className="my-auto grid items-center gap-8 py-8 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16">
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <Image src="/avatar.jpg" alt="Amresh Chaurasiya" width={64} height={64}
                className="size-16 rounded-full object-cover object-[center_28%] lg:hidden" />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="type-meta text-accent">Hey, I&apos;m</p>
                <span className="rounded-full border border-foreground/15 bg-background/60 px-3 py-1 text-sm font-semibold">
                  2x remote startup.
                </span>
              </div>
            </div>
            <h1 id="hero-cover-name" className="font-display mt-3 text-balance text-[clamp(2.6rem,8vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
              Amresh Chaurasiya<span className="text-accent">.</span>
            </h1>
            <p className="font-display mt-4 text-xl italic text-foreground/80">
              I like knowing what happens between a click and a result.
            </p>

            <div className="mt-7 space-y-3 text-pretty text-lg leading-relaxed">
              <p>
                Forward Deployed Engineer at{' '}
                <strong className="inline-flex items-center gap-2 align-middle font-semibold">
                  <Image src="/stealth.jpg" alt="" width={24} height={24} className="rounded-full" />
                  Stealth Startup
                </strong>
              </p>
              <p className="font-semibold">I build tools that show how AI agents make decisions.</p>
              <p className="max-w-[48ch] text-base text-foreground/75 sm:text-lg">
                One year in contract engineering and open source. I&apos;ve had{' '}
                <strong className="text-foreground">30+ pull requests</strong> merged across 5 organizations.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm font-semibold">
              <a href="#projects" className="rounded-lg bg-foreground px-4 py-3 text-background hover:opacity-85">
                View my work <span aria-hidden>↘</span>
              </a>
              <a href="#contact" className="rounded-lg border border-foreground/25 px-4 py-3 hover:bg-foreground/5">
                Book a call
              </a>
              <Link href="/resume" className="px-2 py-3 underline decoration-accent underline-offset-4">
                Resume
              </Link>
            </div>
            <AskAiAboutMe className="mt-8 max-w-[34rem]" />
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="relative aspect-[4/5] w-[14rem] overflow-hidden rounded-2xl ring-1 ring-foreground/10 sm:w-[16rem] md:w-[18rem] lg:w-[22rem] xl:w-[24rem]">
              {/* Note: Update the avatar.jpg image later if Amresh has one */}
              <Image
                src="/avatar.jpg"
                alt="Portrait of Amresh"
                fill
                priority
                sizes="(max-width: 640px) 14rem, (max-width: 1024px) 18rem, (max-width: 1280px) 22rem, 24rem"
                className="object-cover object-[center_28%]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    'radial-gradient(ellipse 80% 60% at 80% 10%, hsl(28 90% 55% / 0.30), transparent 65%)',
                }}
              />

            </div>
          </div>
        </div>

        <div className="mt-auto pt-10">
          <div className="border-t border-foreground/15 pt-4">
            <ul className="type-meta grid grid-cols-2 gap-y-3 text-muted-foreground lg:grid-cols-4 lg:gap-0">
              <li className="flex items-baseline gap-2 lg:justify-start">
                <Code
                  aria-hidden
                  className="h-3 w-3 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <span className="text-foreground normal-case">
                  Frontend
                </span>
              </li>
              <li className="flex items-baseline gap-2 lg:justify-center">
                <Database aria-hidden className="h-3 w-3 shrink-0 text-accent" strokeWidth={1.5} />
                <span>Backend Architecture</span>
              </li>
              <li className="flex items-baseline gap-2 lg:justify-center">
                <Cpu aria-hidden className="h-3 w-3 shrink-0 text-accent" strokeWidth={1.5} />
                <span>AI Infrastructure</span>
              </li>
              <li className="flex items-baseline gap-2 lg:justify-end">
                <span aria-hidden className="text-accent">
                  ◎
                </span>
                <span className="tabular-nums text-foreground">Next.js / Python</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
