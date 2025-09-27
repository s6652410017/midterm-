import './globals.css'
import { ReactNode } from 'react'
import { Libre_Franklin } from 'next/font/google'
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

const libreFranklin = Libre_Franklin({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-libre'
})

export const metadata = {
  title: 'My App',
  description: 'Next.js App with Libre Franklin',
}

type RootLayoutProps = {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={libreFranklin.variable}>
      <body>{children}</body>
    </html>
  )
}
