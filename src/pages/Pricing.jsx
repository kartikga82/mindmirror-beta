import React from 'react'
export default function Pricing(){
  return (
    <div>
      <h2>Pricing</h2>
      <div className="card">
        <h3>Free Tier</h3>
        <ul><li>Daily mood tracking</li><li>Basic journaling</li><li>Limited insights</li><li>7-day history</li></ul>
      </div>
      <div className="card">
        <h3>Premium (CAD $15–$30 / month)</h3>
        <ul><li>Advanced analytics</li><li>Priority therapist access</li><li>Deep pattern analysis</li><li>Unlimited history</li></ul>
      </div>
      <div className="card">
        <h3>Pay-Per-Session</h3>
        <p>Book live therapist sessions. Platform commission applies.</p>
      </div>
      <div className="card">
        <h3>Corporate Plans</h3>
        <p>Enterprise subscriptions with anonymous analytics.</p>
      </div>
      <div className="card">
        <h3>Optional Add-Ons (CAD $10–$25 / month)</h3>
        <ul><li>Cognitive screening</li><li>Chronic illness support</li></ul>
      </div>
    </div>
  )
}
