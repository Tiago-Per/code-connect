import type { ReactNode } from 'react'
import ChainLogo from '../atoms/ChainLogo.tsx'

type AuthTemplateProps = {
  banner: { src: string; alt: string }
  title: string
  subtitle: string
  children: ReactNode
}

/** Shared layout of the login and sign up pages: banner on the left, form on the right. */
export default function AuthTemplate({
  banner,
  title,
  subtitle,
  children,
}: AuthTemplateProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page p-4">
      <ChainLogo className="absolute -top-10 left-[7%] hidden h-[480px] text-decor lg:block" />
      <ChainLogo className="absolute -right-10 -bottom-20 hidden h-[500px] rotate-180 text-decor lg:block" />

      <section className="relative grid w-full max-w-[480px] gap-10 rounded-[40px] bg-surface p-6 sm:p-10 lg:max-w-[995px] lg:grid-cols-[407px_1fr] lg:p-[77px]">
        <img
          src={banner.src}
          alt={banner.alt}
          className="hidden h-[628px] w-[407px] object-cover lg:block"
        />
        <div className="flex flex-col justify-start gap-8 lg:max-w-[318px]">
          <header className="flex flex-col gap-8">
            <h1 className="text-3xl font-semibold">{title}</h1>
            <p className="text-xl">{subtitle}</p>
          </header>
          {children}
        </div>
      </section>
    </main>
  )
}
