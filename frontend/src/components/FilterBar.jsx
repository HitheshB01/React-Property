const FilterBar = ({ filters, onFiltersChange, properties }) => {
  const propertyTypes = [...new Set(properties.map(p => p.type))]

  const handleSearchChange = (e) => {
    onFiltersChange({
      ...filters,
      search: e.target.value
    })
  }

  const handleTypeChange = (e) => {
    onFiltersChange({
      ...filters,
      type: e.target.value
    })
  }

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      type: ''
    })
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search Properties
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by name or location..."
              value={filters.search}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="sm:w-48 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Property Type
          </label>
          <select 
            value={filters.type} 
            onChange={handleTypeChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Types</option>
            {propertyTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilterBar
