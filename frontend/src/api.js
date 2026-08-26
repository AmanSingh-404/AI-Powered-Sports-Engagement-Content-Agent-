import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8001'

export async function generateBatch({ sport, difficulty, contentTypes, batchSize = 5, trending = false }) {
  const params = new URLSearchParams({ sport, difficulty, batch_size: batchSize, trending })
  const response = await axios.post(
    `${API_BASE}/generate-batch?${params.toString()}`,
    contentTypes
  )
  return response.data
}

export async function regenerateItem({ contentType, sport, difficulty = 'Medium' }) {
  const params = new URLSearchParams({ content_type: contentType, sport, difficulty })
  const response = await axios.post(`${API_BASE}/regenerate-item?${params.toString()}`)
  return response.data
}