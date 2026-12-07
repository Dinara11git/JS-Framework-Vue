
import { ref } from 'vue'

export function useApi() {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchData(request) {
    loading.value = true
    error.value = null

    try {
      const response = await request()
      data.value = response.data
      return data.value
    } catch (err) {
      error.value = 'Failed to load data'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    fetchData
  }
}
