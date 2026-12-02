import { motion } from 'framer-motion';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Hero() {
  const scrollToCollection = () => {
    document.getElementById('coins-bars')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[#070709]">
        <img
          src="/hero.png"
          alt=""
          className="h-full w-full object-cover object-[70%_center] sm:object-center"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,9,0.1)_0%,rgba(7,7,9,0.3)_42%,rgba(7,7,9,0.92)_100%)] md:hidden"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(7,7,9,0.72)_0%,rgba(7,7,9,0.36)_34%,rgba(7,7,9,0.08)_68%,transparent_100%)] md:block"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 flex min-h-[calc(100svh-4rem)] w-full items-end px-[6vw] pb-24 pt-14 md:items-center md:pb-0 lg:px-[8vw] lg:py-16">
        <div className="max-w-3xl">
          <h1 className="font-[var(--font-serif)] text-[15vw] leading-[0.9] tracking-[-0.02em] text-white sm:text-[10vw] lg:text-[6.8vw]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
              className="block"
            >
              The Art
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
              className="block"
            >
              of Silver
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
            className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-300 md:mt-8"
          >
            Discover thoughtfully crafted sterling silver jewellery, timeless collections and distinctive silver creations from Sharjah.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
            className="mt-8 md:mt-10"
          >
            <button
              type="button"
              onClick={scrollToCollection}
              className="maison-underline cursor-pointer text-[11px] uppercase tracking-[0.22em] text-white"
            >
              Discover the Collection
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
