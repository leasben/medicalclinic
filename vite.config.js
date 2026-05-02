import { defineConfig } from 'vite'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  root: '.', 
  build: {
    sourcemap: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'), 
        about: resolve(__dirname, 'about.html'), 
        services: resolve(__dirname, 'services.html'), 
        pharmacy: resolve(__dirname, 'pharmacy.html'), 
        bookAppointment: resolve(__dirname, 'book-appointment.html'), 
        contact: resolve(__dirname, 'contact.html'), 
      },
      output: {
        dir: 'dist', // Output directory for the build
       
      },
    },
  },
})

