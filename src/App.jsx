import { useState } from 'react'
import './App.css'



import AgentQueue from './pages/AgentQueue'
import ActivityTimeline from './pages/ActivityTimeline'
import ApproverInbox from './pages/ApproverInbox'
import RequesterPortal from './pages/RequesterPortal'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  const [view, setView] = useState('agent')

  const [density, setDensityState] =
    useState(() => {
      return localStorage.getItem('requestsQueueDensity') || 'compact'
    })

  function setDensity(nextDensity) {
    setDensityState(nextDensity)
    localStorage.setItem('requestsQueueDensity', nextDensity)
  }

  function renderView() {
    if (view === 'timeline') {
      return <ActivityTimeline density={density} />    }

    if (view === 'approver') {
      return <ApproverInbox density={density} />    }

    if (view === 'requester') {
      return (
        <RequesterPortal
          density={density}
          setDensity={setDensity}
        />
      )
    }

    if (view === 'settings') {
      return (
        <SettingsPage
          density={density}
          setDensity={setDensity}
        />
      )
    }

    return (
      <AgentQueue
        density={density}
      />
    )
  }

  return (
    <>


      <p role="note">Workflow preview • Sample requests only. Changes are temporary. Do not enter private information.</p>
      <div className="view-switcher">

        <button onClick={() => setView('agent')}>
          Agent
        </button>

        <button onClick={() => setView('timeline')}>
          Timeline
        </button>

        <button onClick={() => setView('approver')}>
          Approver
        </button>

        <button onClick={() => setView('requester')}>
          Requester
        </button>

        <button onClick={() => setView('settings')}>
          Settings
        </button>

      </div>

      {renderView()}
    </>
  )
}
