import React from 'react'
import { FiPlay, FiPause, FiRotateCcw, FiZap } from 'react-icons/fi'
import './ControlPanel.css'

function ControlPanel({ flowRate, onFlowRateChange, isPlaying, onPlayPause, onReset }) {
  return (
    <div className="control-panel">
      <div className="control-header">
        <FiZap className="control-icon" />
        <h3>Simulation Controls</h3>
      </div>
      
      <div className="control-group">
        <label className="control-label">
          Flow Rate: {flowRate}%
          <input
            type="range"
            min="0"
            max="200"
            value={flowRate}
            onChange={(e) => onFlowRateChange(parseInt(e.target.value))}
            className="slider"
          />
        </label>
        
        <div className="button-group">
          <button 
            className={`control-btn ${isPlaying ? 'pause' : 'play'}`}
            onClick={onPlayPause}
          >
            {isPlaying ? <FiPause /> : <FiPlay />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          
          <button 
            className="control-btn reset"
            onClick={onReset}
          >
            <FiRotateCcw />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ControlPanel
