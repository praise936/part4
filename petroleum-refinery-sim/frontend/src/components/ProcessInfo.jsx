import React from 'react'
import { FiThermometer, FiActivity, FiDroplet, FiPackage } from 'react-icons/fi'
import './ProcessInfo.css'

function ProcessInfo({ process }) {
  return (
    <div className="process-info">
      <div className="process-header">
        <h3>{process.name}</h3>
        <div className="process-efficiency">
          <FiActivity />
          <span>{process.efficiency}% Efficiency</span>
        </div>
      </div>
      
      <div className="process-description">
        <p>{process.description}</p>
      </div>
      
      <div className="process-stats">
        <div className="process-stat">
          <div className="stat-icon">
            <FiThermometer />
          </div>
          <div className="stat-content">
            <span className="stat-label">Temperature</span>
            <span className="stat-value">{process.temperature}°C</span>
          </div>
        </div>
        
        <div className="process-stat">
          <div className="stat-icon">
            <FiDroplet />
          </div>
          <div className="stat-content">
            <span className="stat-label">Pressure</span>
            <span className="stat-value">{process.pressure} atm</span>
          </div>
        </div>
      </div>
      
      <div className="process-io">
        <div className="input-section">
          <h4>
            <FiPackage />
            Input Material
          </h4>
          <div className="material-tags">
            <span className="material-tag input">
              {process.input_material}
            </span>
          </div>
        </div>
        
        <div className="output-section">
          <h4>
            <FiPackage />
            Output Materials
          </h4>
          <div className="material-tags">
            {process.output_materials.split(',').map((material, index) => (
              <span key={index} className="material-tag output">
                {material.trim()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProcessInfo
