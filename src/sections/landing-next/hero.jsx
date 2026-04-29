import dynamic from 'next/dynamic';
import LandingNextZohoHtmlForm from 'components/landing-next-zoho-html-form';
import {
  landingNextHeroYoutubeTitle,
  landingNextHeroYoutubeVideoId,
} from 'data/landingNextHeroVideo';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const LiteYouTubeEmbed = dynamic(() => import('react-lite-youtube-embed'), {
  ssr: false,
  loading: () => (
    <div
      className='aspect-video w-full rounded-xl bg-brandPink5/50'
      aria-hidden
    />
  ),
});

export default function LandingNextHero() {
  return (
    <>
      <section
        className='relative overflow-hidden bg-gradient-to-br from-[#ffe7ef] via-white to-[#f3ecff]'
        id='consultation'
        aria-labelledby='landing-next-hero-heading'
      >
        <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.85),_transparent_40%)]' />

        <div className='relative mx-auto max-w-7xl px-4 pb-5 pt-3 sm:px-6 sm:pb-6 sm:pt-4 lg:pb-7 lg:pt-4'>
          <div className='grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.12fr)_360px] lg:gap-6'>
            <div className='h-full rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-white/70 backdrop-blur sm:p-6 lg:p-7'>
              <p className='text-xs font-bold uppercase tracking-[0.2em] text-brandPink sm:text-sm'>
                GarbhaGudi IVF
              </p>
              <h1
                id='landing-next-hero-heading'
                className='mt-4 max-w-2xl font-heading text-3xl font-bold leading-tight text-brandPurpleDark sm:text-4xl'
              >
                Start your fertility journey with experienced specialists who make
                every next step clear.
              </h1>
              <div className='mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brandPink via-brandPurple to-brandPurpleDark' />
              <p className='mt-5 max-w-2xl text-base leading-7 text-brandDark/85'>
                We combine medical expertise, transparent guidance, and compassionate
                care so you can move forward with confidence from your very first
                consultation.
              </p>

              <div className='mt-5 rounded-2xl border border-brandPink4/50 bg-white px-4 py-4 shadow-sm'>
                <p className='text-xs font-bold uppercase tracking-[0.2em] text-brandPink'>
                  What to expect
                </p>
                <div className='mt-4 grid gap-4 sm:grid-cols-3'>
                  <div>
                    <p className='text-sm font-bold text-brandPurpleDark'>
                      1. Initial review
                    </p>
                    <p className='mt-1 text-sm leading-6 text-brandDark/75'>
                      We understand your history and current concerns.
                    </p>
                  </div>
                  <div>
                    <p className='text-sm font-bold text-brandPurpleDark'>
                      2. Doctor guidance
                    </p>
                    <p className='mt-1 text-sm leading-6 text-brandDark/75'>
                      Our team helps match you with the right specialist.
                    </p>
                  </div>
                  <div>
                    <p className='text-sm font-bold text-brandPurpleDark'>
                      3. Clear next steps
                    </p>
                    <p className='mt-1 text-sm leading-6 text-brandDark/75'>
                      You get a practical plan for consultation and treatment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className='h-full rounded-2xl border border-brandPink4/70 bg-white p-4 shadow-xl shadow-brandPink/10 ring-1 ring-brandPink5/60 sm:p-4'>
              <div className='border-b border-brandPink5/70 pb-2'>
                <p className='text-xs font-bold uppercase tracking-[0.2em] text-brandPink'>
                  Consultation form
                </p>
                <h2 className='mt-1 font-heading text-2xl font-bold text-brandPurpleDark'>
                  Book your consultation
                </h2>
              </div>

              <div className='mt-2'>
                <LandingNextZohoHtmlForm variant='hero' />
              </div>

              <p className='mt-3 text-sm text-brandPurpleDark'>
                Prefer calling?{' '}
                <a
                  href='tel:+919108910832'
                  className='font-bold text-brandPink underline decoration-brandPink/40 underline-offset-2 hover:text-brandPink2'
                >
                  +91 9108 9108 32
                </a>
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className='bg-white pb-10 pt-2 sm:pb-12 sm:pt-3 lg:pb-14 lg:pt-3' aria-labelledby='landing-next-video-heading'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6'>
          <div className='mx-auto max-w-4xl text-center'>
            <p className='text-xs font-bold uppercase tracking-[0.2em] text-brandPink'>
              Doctor insight
            </p>
            <h2
              id='landing-next-video-heading'
              className='mt-3 font-heading text-2xl font-bold text-brandPurpleDark sm:text-3xl'
            >
              Hear directly from our Fertility Specialist
            </h2>
          </div>

          <div className='mx-auto mt-5 max-w-4xl overflow-hidden rounded-2xl border border-brandPink4/60 bg-black shadow-lg shadow-brandPurple/10 ring-1 ring-brandPink5/40'>
              <LiteYouTubeEmbed
                id={landingNextHeroYoutubeVideoId}
                title={landingNextHeroYoutubeTitle}
                poster='maxresdefault'
                params='rel=0'
                wrapperClass='yt-lite w-full [&_.lty-playbtn]:!border-[#ea4b6a] [&_.lty-playbtn]:!bg-brandPink/95 [&_iframe]:rounded-none'
              />
          </div>
        </div>
      </section>
    </>
  );
}
