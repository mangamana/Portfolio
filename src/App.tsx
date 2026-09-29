import { useTheme } from '@/hooks/useTheme'
import { Navbar } from '@/components/Navbar/Navbar'
import { Hero } from '@/components/Hero/Hero'
import { Profile } from '@/components/Profile/Profile'
import { Journey } from '@/components/Journey/Journey'
import { Services } from '@/components/Services/Services'
import { Projects } from '@/components/Projects/Projects'
import { Contact } from '@/components/Contact/Contact'
import { Footer } from '@/components/Footer/Footer'
import { Background } from '@/components/UI/Background'
import { BackToTop } from '@/components/UI/BackToTop'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-contrast"
      >
        Aller au contenu principal
      </a>

      <Background theme={theme} />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="contenu">
        <Hero />
        <Profile />
        <Journey />
        <Services />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
