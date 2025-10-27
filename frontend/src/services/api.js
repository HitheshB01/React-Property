const API_BASE = process.env.NODE_ENV === 'production' 
  ? 'https://your-json-server-url.vercel.app' 
  : 'http://localhost:3001';
export const api = {
  getProperties: async () => {
    const response = await fetch(`${API_BASE}/properties`)
    if (!response.ok) {
      throw new Error('Failed to fetch properties')
    }
    return await response.json()
  },

  addProperty: async (propertyData) => {
    const response = await fetch(`${API_BASE}/properties`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(propertyData),
    })
    if (!response.ok) {
      throw new Error('Failed to add property')
    }
    return await response.json()
  }
}