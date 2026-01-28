import React, { useState, useEffect } from 'react'
import Refinery3DView from './components/Refinery3DView'
import ControlPanel from './components/ControlPanel'
import ProductDisplay from './components/ProductDisplay'
import ProcessInfo from './components/ProcessInfo'
import SystemMetrics from './components/SystemMetrics'
import Navbar from './components/Navbar'
import { fetchSimulationData } from './services/api'
import './App.css'

function App() {
  const [simulationData, setSimulationData] = useState(null)
  const [selectedProcess, setSelectedProcess] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [flowRate, setFlowRate] = useState(100)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await fetchSimulationData()
      setSimulationData(data)
      if (data.processes && data.processes.length > 0) {
        setSelectedProcess(data.processes[0])
      }
    } catch (error) {
      console.error('Failed to load simulation data:', error)
    }
  }

  const handleProcessSelect = (process) => {
    setSelectedProcess(process)
    setSelectedProduct(null)
  }

  const handleProductSelect = (product) => {
    setSelectedProduct(product)
    setSelectedProcess(null)
  }

  const handleFlowRateChange = (rate) => {
    setFlowRate(rate)
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setFlowRate(100)
    setIsPlaying(true)
  }

  return (
    <div className="app">
      <Navbar />
      <div className="app-container">
        <div className="left-panel">
          <Refinery3DView 
            processes={simulationData?.processes || []}
            flowData={simulationData?.flowData || []}
            selectedProcess={selectedProcess}
            onProcessSelect={handleProcessSelect}
            flowRate={flowRate}
            isPlaying={isPlaying}
          />
        </div>
        <div className="right-panel">
          <div className="control-section">
            <ControlPanel
              flowRate={flowRate}
              onFlowRateChange={handleFlowRateChange}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onReset={handleReset}
            />
            <SystemMetrics metrics={simulationData?.systemMetrics} />
          </div>
          <div className="info-section">
            {selectedProcess && (
              <ProcessInfo process={selectedProcess} />
            )}
            {selectedProduct && (
              <ProductDisplay product={selectedProduct} />
            )}
            {!selectedProcess && !selectedProduct && (
              <div className="welcome-message">
                <h2>Petroleum Refinery Simulation</h2>
                <p>Select a process unit or product to view details.</p>
                <p>Adjust the flow rate to see how it affects the refinery operations.</p>
                <div className="simulation-stats">
                  <p>Throughput: {simulationData?.systemMetrics?.throughput || 0} thousand barrels/day</p>
                  <p>System Efficiency: {simulationData?.systemMetrics?.efficiency || 0}%</p>
                </div>
              </div>
            )}
          </div>
          <div className="products-section">
            <ProductDisplay 
              products={simulationData?.products || []}
              onProductSelect={handleProductSelect}
              selectedProduct={selectedProduct}
            />
          </div>
        </div>
      </div>
      <footer className="footer">
        <p>Petroleum Refinery Simulation | Educational Tool | 3D Visualization</p>
      </footer>
    </div>
  )
}

export default App
