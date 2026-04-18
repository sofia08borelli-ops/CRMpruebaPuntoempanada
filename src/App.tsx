import { useState } from 'react'
import Login from './components/Login'
import Layout from './components/Layout'
import { Section } from './types'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [section, setSection] = useState<Section>('conversations')

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />
  }

  return (
    <Layout
      section={section}
      onSection={setSection}
      onLogout={() => setLoggedIn(false)}
    />
  )
}
