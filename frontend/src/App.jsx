import { useState, useEffect } from 'react'
import PropertyList from './components/PropertyList'
import FilterBar from './components/FilterBar'
import AddPropertyForm from './components/AddPropertyForm'
import PropertyModal from './components/PropertyModal'
import { api } from './services/api'

function App() {
  const [properties, setProperties] = useState([])
  const [filteredProperties, setFilteredProperties] = useState([])
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    type: ''
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProperties()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [properties, filters])

  const fetchProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getProperties()
      setProperties(data)
    } catch (err) {
      setError('Failed to fetch properties. Make sure JSON server is running on port 3001.')
      console.error('Error fetching properties:', err)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = properties

    if (filters.search) {
      filtered = filtered.filter(property =>
        property.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.location.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    if (filters.type) {
      filtered = filtered.filter(property => property.type === filters.type)
    }

    setFilteredProperties(filtered)
  }

  const handleAddProperty = async (propertyData) => {
    try {
      setError(null)
      await api.addProperty({
        ...propertyData,
        id: Date.now(),
        coordinates: { lat: 40.7128, lng: -74.0060 }
      })
      await fetchProperties()
    } catch (err) {
      setError('Failed to add property. Please try again.')
      console.error('Error adding property:', err)
    }
  }

  const handleViewDetails = (property) => {
    setSelectedProperty(property)
  }

  const handleCloseModal = () => {
    setSelectedProperty(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">🏠 Property Listings</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-red-800">{error}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar with Form */}
          <div className="lg:col-span-1">
            <AddPropertyForm onSubmit={handleAddProperty} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <FilterBar 
              filters={filters}
              onFiltersChange={setFilters}
              properties={properties}
            />
            
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <PropertyList 
                properties={filteredProperties}
                onViewDetails={handleViewDetails}
              />
            )}
          </div>
        </div>
      </div>

      {selectedProperty && (
        <PropertyModal 
          property={selectedProperty}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default App


