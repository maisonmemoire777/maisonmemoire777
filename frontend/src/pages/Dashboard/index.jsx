import React from 'react'
import Sidebar from '../../components/common/Sidebar'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-paper flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="font-display text-4xl text-chocolate mb-4">Dashboard</h1>
        <p className="font-body text-lg text-coffee italic">Welcome to your personal space.</p>
      </main>
    </div>
  )
}

export default Dashboard
