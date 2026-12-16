'use client';

import { ArrowUpRight } from 'lucide-react';

export default function StudioAppreciation() {
  return (
    <section className="bg-zinc-950 px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              Website credit
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              This website was designed by VISH studio.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400">
              VISH studio is a Mauritius-based design team building immersive digital
              experiences for music and entertainment brands.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap gap-3 text-xs font-bold uppercase tracking-widest text-zinc-500 lg:justify-end">
              {['Creative direction', 'Website design', 'Digital experience'].map(
                (item) => (
                  <span key={item}>{item}</span>
                ),
              )}
            </div>
            <a
              href="https://www.vish.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-zinc-400"
            >
              Built by VISH studio
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
