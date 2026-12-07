
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'ant-design',
              test: /node_modules[\\/]ant-design-vue/,
              priority: 20,
              maxSize: 400000
            },
            {
              name: 'vendor',
              test: /node_modules/,
              priority: 10,
              maxSize: 400000
            }
          ]
        }
      }
    }
  }
})
