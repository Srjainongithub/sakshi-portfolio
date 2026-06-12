import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans, JetBrains_Mono } from 'next/font/google'
import "./globals.css"
import { ThemeProvider } from '@/components/ui/ThemeProvider'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Sakshi Jain — Software Engineer Developer",
  description: "Software Engineer & Full-Stack Developer specializing in OOP, Multithreading, and Web Development. Turning complex backend logic into elegant, high-performance applications.",
  keywords: ["Software Engineer", "Sakshi Jain", "Portfolio", "Software Developer", "Mumbai"],
  authors: [{ name: "Sakshi Jain" }],
  openGraph: {
    title: "Sakshi Jain — Software Engineer Developer",
    description: "Software Engineer & Full-Stack Developer with hands-on experience building responsive web applications using Next.js, TypeScript, and Tailwind CSS. Skilled in combining robust backend logic with interactive frontends using Framer Motion. Quick learner passionate about writing clean, scalable code and deploying modern digital solutions.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-body antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
