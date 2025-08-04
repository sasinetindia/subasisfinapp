import React from 'react'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Subasis Management Application</h1>
        <nav className="nav">
          <a href="#" className="nav-item">Dashboard</a>
          <a href="#" className="nav-item">Portfolio</a>
          <a href="#" className="nav-item">Budget</a>
          <a href="#" className="nav-item">Investments</a>
          <a href="#" className="nav-item">Reports</a>
          <a href="#" className="nav-item">Settings</a>
        </nav>
      </header>

      <main className="dashboard">
        <div className="welcome">
          <h2>Hello Subasis</h2>
          <p>Welcome to your Financial Management Dashboard</p>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Portfolio Overview</h3>
            <div className="card-content">
              <div className="metric">
                <span>Total Value:</span>
                <span className="metric-value">₹8.5 Crores</span>
              </div>
              <div className="metric">
                <span>Today's Change:</span>
                <span className="metric-value">+₹2.8 Lakhs (+3.3%)</span>
              </div>
              <div className="metric">
                <span>Total Return:</span>
                <span className="metric-value">+₹3.2 Crores (+60.5%)</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Monthly Expenses</h3>
            <div className="card-content">
              <div className="metric">
                <span>Lifestyle Budget:</span>
                <span className="metric-value">₹8,50,000</span>
              </div>
              <div className="metric">
                <span>Spent:</span>
                <span className="metric-value">₹6,25,000</span>
              </div>
              <div className="metric">
                <span>Remaining:</span>
                <span className="metric-value">₹2,25,000</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Private Banking</h3>
            <div className="card-content">
              <div className="metric">
                <span>Current Balance:</span>
                <span className="metric-value">₹2.8 Crores</span>
              </div>
              <div className="metric">
                <span>This Month:</span>
                <span className="metric-value">+₹45 Lakhs</span>
              </div>
              <div className="metric">
                <span>Interest Earned:</span>
                <span className="metric-value">₹1.2 Lakhs</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Premium Investments</h3>
            <div className="card-content">
              <div className="metric">
                <span>Equity Portfolio:</span>
                <span className="metric-value">₹4.5 Crores</span>
              </div>
              <div className="metric">
                <span>Real Estate:</span>
                <span className="metric-value">₹12 Crores</span>
              </div>
              <div className="metric">
                <span>Alternative Assets:</span>
                <span className="metric-value">₹2.8 Crores</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App