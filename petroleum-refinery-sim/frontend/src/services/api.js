import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const fetchSimulationData = async () => {
  try {
    const response = await api.get('/simulation-data/')
    return response.data
  } catch (error) {
    console.error('Error fetching simulation data:', error)
    // Return mock data for development
    return {
      processes: [
        {
          id: 1,
          name: 'Desalter',
          description: 'Removes salt, water and sediments from crude oil',
          temperature: 120,
          pressure: 10.5,
          input_material: 'Crude Oil',
          output_materials: 'Desalted Crude, Water, Sediments',
          efficiency: 98.5,
          diagram_position: {x: 0, y: 0, z: 0}
        }
      ],
      products: [
        {
          id: 1,
          name: 'Gasoline',
          description: 'Motor fuel for spark-ignition engines',
          source_process: 'FCC, Reformer, Coker, Blending',
          density: 740,
          boiling_point: 30,
          carbon_atoms: 8,
          uses: 'Automotive Fuel',
          color: '#ff3300'
        }
      ],
      flowData: [
        {id: "crude_in", from: "source", to: "desalter", flowRate: 100, material: "Crude Oil"}
      ],
      systemMetrics: {
        throughput: 100,
        efficiency: 87.5,
        energyConsumption: 345,
        co2Emissions: 123,
        operatingCost: 45.7
      }
    }
  }
}

export default api
