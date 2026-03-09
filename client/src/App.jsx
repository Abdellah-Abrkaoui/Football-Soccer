import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import League from './pages/League'
import MatchDetails from './pages/MatchDetails'
import Standings from './pages/Standings'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import About from './pages/About'
import Contact from './pages/Contact'
import TopScorers from './pages/TopScorers'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/league/:id" element={<League />} />
        <Route path="/match/:id" element={<MatchDetails />} />
        <Route path="/standings/:leagueId" element={<Standings />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/topscorers/:leagueId" element={<TopScorers />} />

      </Routes>
    </Layout>
  )
}

export default App
