import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){
  return (
    <div className="grid">
      <div className="card">
        <h2>Daily Reflection</h2>
        <p>Write about your thoughts, experiences, and emotions.</p>
        <Link to="/journal" className="btn">Start Journaling</Link>
      </div>
      <div className="card">
        <h2>Mood Tracker</h2>
        <p>Log your mood using sliders and track trends.</p>
        <Link to="/mood" className="btn">Track Mood</Link>
      </div>
      <div className="card">
        <h2>Thought Analyzer</h2>
        <p>Identify recurring themes from your journal.</p>
        <Link to="/analyzer" className="btn">Analyze Thoughts</Link>
      </div>
      <div className="card">
        <h2>Insights Dashboard</h2>
        <p>View weekly summaries and mood graphs.</p>
        <Link to="/insights" className="btn">View Insights</Link>
      </div>
    </div>
  )
}
