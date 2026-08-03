import Nav from './components/Nav'
import Hero from './components/Hero'
import Audience from './components/Audience'
import Problem from './components/Problem'
import Platform from './components/Platform'
import Capabilities from './components/Capabilities'
import Approach from './components/Approach'
import Deploy from './components/Deploy'
import Growth from './components/Growth'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main className="shell">
        <Hero />
        <Audience />
        <Problem />
        <Platform />
        <Capabilities />
        <Approach />
        <Deploy />
        <Growth />
        <Team />
        <Contact />
      </main>
      <div className="shell border-t-0">
        <Footer />
      </div>
    </>
  )
}
