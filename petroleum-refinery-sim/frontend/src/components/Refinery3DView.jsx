import React from 'react'
import './Refinery3DView.css'

function Refinery3DView({ processes, flowData, onProcessSelect, selectedProcess, flowRate, isPlaying }) {
  return (
    <div className="refinery-3d-container">
      <div className="canvas-header">
        <h3>3D Refinery Visualization</h3>
        <div className="status-indicator">
          <div className={`status-dot ${isPlaying ? 'playing' : 'paused'}`}></div>
          <span>{isPlaying ? 'Simulation Running' : 'Simulation Paused'}</span>
        </div>
      </div>
      <div className="canvas-placeholder">
        <div className="placeholder-content">
          <div className="placeholder-3d">
            <div className="process-unit" style={{ left: '20%', top: '50%' }} onClick={() => onProcessSelect(processes[0])}>
              Desalter
            </div>
            <div className="process-unit" style={{ left: '50%', top: '30%' }} onClick={() => onProcessSelect(processes[1])}>
              Distillation
            </div>
            <div className="process-unit" style={{ left: '80%', top: '50%' }} onClick={() => onProcessSelect(processes[2])}>
              Vacuum
            </div>
            <div className="flow-line" style={{ left: '20%', top: '50%', width: '30%' }}></div>
            <div className="flow-line" style={{ left: '50%', top: '30%', width: '30%' }}></div>
          </div>
          <p>3D visualization would be rendered here with Three.js</p>
        </div>
      </div>
      <div className="canvas-footer">
        <p>Flow Rate: <span className="flow-rate-value">{flowRate}%</span></p>
        <p>Units Active: {processes?.length || 0}</p>
        <p>Click on any unit to inspect details</p>
      </div>
    </div>
  )
}

export default Refinery3DView
