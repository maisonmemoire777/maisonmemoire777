import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Letters from './pages/Letters'
import WriteLetter from './pages/WriteLetter'
import Journal from './pages/Journal'
import Gallery from './pages/Gallery'
import Timeline from './pages/Timeline'
import Partner from './pages/Partner'
import Settings from './pages/Settings'
import DevNavigator from './components/common/DevNavigator'
import TimeCapsule from './pages/TimeCapsule'

function LegacyEditorRedirect() {
  const { id } = useParams()
  return <Navigate to={`/write-letter/${id}`} replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/letters" element={<Letters />} />
        <Route path="/letters/:id" element={<Letters />} />
        <Route path="/write-letter" element={<WriteLetter />} />
        <Route path="/write-letter/:id" element={<WriteLetter />} />
        <Route path="/editor" element={<Navigate to="/write-letter" replace />} />
        <Route path="/editor/:id" element={<LegacyEditorRedirect />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/time-capsule" element={<TimeCapsule />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {import.meta.env.DEV && <DevNavigator />}
    </BrowserRouter>
  )
}

export default App