import React from 'react'
import { FiTrendingUp, FiZap, FiCloud, FiDollarSign } from 'react-icons/fi'
import './SystemMetrics.css'

function SystemMetrics({ metrics }) {
  if (!metrics) {
    return (
      <div className="system-metrics">
        <div className="metrics-header">
          <h3>System Metrics</h3>
        </div>
        <div className="metrics-grid">
          <p>Loading metrics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="system-metrics">
      <div className="metrics-header">
        <h3>System Metrics</h3>
        <span className="metrics-update">Real-time</span>
      </div>
      <div className="metrics-grid">
        <div className="metric-card" style={{ borderLeftColor: '#00e676' }}>
          <div className="metric-icon" style={{ backgroundColor: '#00e67620', color: '#00e676' }}>
            <FiTrendingUp />
          </div>
          <div className="metric-content">
            <span className="metric-title">Throughput</span>
            <div className="metric-value">
              {metrics.throughput} <span className="metric-unit">k bbl/day</span>
            </div>
          </div>
        </div>
        
        <div className="metric-card" style={{ borderLeftColor: '#4fc3f7' }}>
          <div className="metric-icon" style={{ backgroundColor: '#4fc3f720', color: '#4fc3f7' }}>
            <FiZap />
          </div>
          <div className="metric-content">
            <span className="metric-title">Efficiency</span>
            <div className="metric-value">
              {metrics.efficiency} <span className="metric-unit">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemMetrics
