import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export default function Page() {
    return (
        <main className="bg-brand-cream">
      <section className="px-6 pb-4 pt-16 sm:px-10 lg:px-16 lg:pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="ui-label text-sm text-brand-orange">Giving</p>
          <h1 className="font-brand-header mt-3 text-4xl leading-tight text-brand-green-900 sm:text-5xl lg:text-6xl">
            Blessed2Bless
          </h1>
          <p className="mt-3 font-lato text-lg text-brand-green-900/70">
            The B2B fund
          </p>
          <p className="body-text mt-6 text-lg leading-relaxed text-brand-green-900/80">
            Blessed2Bless helps sponsor the education of children whose families
            cannot meet the cost of school on their own. A gift keeps a learner
            in class.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-3xl border-t border-brand-green-900/10">
          <h2 className="font-brand-header mt-10 text-3xl text-brand-green-900">
            What the fund is for
          </h2>
          <p className="body-text mt-4 text-base leading-relaxed text-brand-green-900/80">
            B2B is the school’s sponsorship fund. It supports children from
            families with limited means so they can continue learning at Aura
            International Christian School. The school receives the gift and
            applies it to a learner’s education.
          </p>
          <p className="body-text mt-4 text-base leading-relaxed text-brand-green-900/80">
            To give, or to ask how a gift is used, write or call the school.
            This page does not take payment online.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:infoaics25@gmail.com"
              className="inline-flex items-center rounded-lg bg-brand-orange px-6 py-3.5 font-lato text-sm font-bold text-white transition hover:bg-brand-gold hover:text-brand-green-900"
            >
              Email the school
            </a>
            <a
              href="tel:+256751420955"
              className="inline-flex items-center rounded-lg border border-brand-green-900/20 px-6 py-3.5 font-lato text-sm font-bold text-brand-green-900 transition hover:border-brand-orange hover:text-brand-orange"
            >
              +256 751 420 955
            </a>
          </div>
        </div>
      </section>

      <section className="bg-brand-primary px-6 py-16 text-center text-white sm:px-10">
        <h2 className="font-brand-header text-3xl sm:text-4xl">
          One gift, one child’s schooling.
        </h2>
        <Link
          href={ROUTES.contact}
          className="mt-8 inline-flex items-center rounded-lg bg-brand-orange px-6 py-3.5 font-lato text-base font-bold text-white transition hover:bg-brand-gold hover:text-brand-green-900"
        >
          Contact AICS
        </Link>
      </section>
    </main>
    )
}