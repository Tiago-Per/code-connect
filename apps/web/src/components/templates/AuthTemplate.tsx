import type { ReactNode } from 'react'
import BrandLogo from '../atoms/BrandLogo.tsx'
import ChainLogo from '../atoms/ChainLogo.tsx'

const contentWidths = {
  narrow: 'lg:max-w-[318px]',
  wide: 'lg:max-w-[346px]',
}

type AuthTemplateProps = {
  banner: { src: string; alt: string }
  title: string
  subtitle: string
  contentWidth?: keyof typeof contentWidths
  children: ReactNode
}

/** Shared layout of the login and sign up pages: banner beside (or above) the form. */
export default function AuthTemplate({
  banner,
  title,
  subtitle,
  contentWidth = 'wide',
  children,
}: AuthTemplateProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page px-4 py-14">
      <ChainLogo className="absolute top-0 left-0 w-[76px] sm:w-[285px] lg:left-36 lg:w-[407px]" />
      <ChainLogo className="absolute right-0 bottom-0 w-[76px] sm:w-[285px] lg:right-36 lg:w-[407px]" />

      <section className="relative grid w-full max-w-[648px] gap-8 rounded-4xl border border-page bg-surface px-4 py-8 sm:px-[84px] sm:py-14 lg:max-w-[996px] lg:grid-cols-[407px_410px] lg:justify-between lg:px-[78px]">
        <div className="relative h-[360px] sm:h-[415px] lg:h-full lg:min-h-[628px]">
          <img
            src={banner.src}
            alt={banner.alt}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
          <BrandLogo className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-8" />
        </div>
        <div className="flex flex-col justify-center lg:px-8">
          <div
            className={`mx-auto flex w-full flex-col gap-8 ${contentWidths[contentWidth]}`}
          >
            <header className="flex flex-col gap-6">
              <h1 className="text-3xl font-semibold">{title}</h1>
              <p className="text-xl">{subtitle}</p>
            </header>
            {children}
          </div>
        </div>
      </section>
    </main>
  )
}
