import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import AIVisibility from './pages/AIVisibility'
import Opportunities from './pages/Opportunities'
import AgentStudio from './pages/AgentStudio'
import Workflows from './pages/Workflows'
import ExpertNetwork from './pages/ExpertNetwork'
import GovernanceReview from './pages/GovernanceReview'
import Performance from './pages/Performance'
import SprintPlanner from './pages/SprintPlanner'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/visibility" element={<AIVisibility />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/agent-studio" element={<AgentStudio />} />
        <Route path="/workflows" element={<Workflows />} />
        <Route path="/experts" element={<ExpertNetwork />} />
        <Route path="/governance" element={<GovernanceReview />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/sprint" element={<SprintPlanner />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
