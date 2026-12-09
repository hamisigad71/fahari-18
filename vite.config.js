import { defineConfig } from 'vite'

export default defineConfig({
  cacheDir: '.vite',
  server: { port: 5182, host: true, fs: { allow: ['..'] } },
  preview: { port: 5182, host: true },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        blogFull: 'blog-full.html',
        blogSidebar: 'blog-sidebar.html',
        blogSingle: 'blog-single.html',
        contact: 'contact.html',
        reservation: 'reservation.html',
        menuDetailed: 'menu-detailed.html',
        gallery: 'gallery.html',
      }
    }
  }
})
