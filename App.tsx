import { useState } from 'react'
import { Sidebar, Screen } from './components/Sidebar'
import { Dashboard } from './components/Dashboard'
import { PlaceholderScreen } from './components/PlaceholderScreen'

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard')

  function renderScreen() {
    switch (screen) {
      case 'dashboard':
        return <Dashboard />
      case 'leads':
        return <PlaceholderScreen title="Leads" description="Capture, qualify, assign, and follow up on every opportunity." />
      case 'customers':
        return <PlaceholderScreen title="Customers" description="Unified customer records, properties, history, and documents." />
      case 'jobs':
        return <PlaceholderScreen title="Jobs" description="Track estimates, approvals, scheduling, materials, production, and completion." />
      case 'calendar':
        return <PlaceholderScreen title="Calendar" description="Manage estimates, jobs, appointments, reminders, and conflicts." />
      case 'communications':
        return <PlaceholderScreen title="Communications" description="Keep customer email, SMS, notes, and follow-up history attached to the right record." />
      case 'documents':
        return <PlaceholderScreen title="Documents" description="Store estimates, contracts, photos, change orders, invoices, and other job records." />
      case 'settings':
        return <PlaceholderScreen title="Settings" description="Configure company information, users, AI permissions, templates, and automations." />
    }
  }

  return (
    <div className="app-shell">
      <Sidebar screen={screen} onNavigate={setScreen} />
      <main className="main">{renderScreen()}</main>
    </div>
  )
}
