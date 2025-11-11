import { resolve } from 'path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path';

const root = resolve(__dirname, 'src'); //defines directory of our hydrated html file. The basic html that's used for all pages which we incert html into with jsx
const outDirectory = resolve(__dirname, "dist"); //directory location when we run a production bulid
//
/*SUPER IMPORTANT 
there are two different types of builds, one is the dev build. Dev build dosen't require all templates to be added to the input section
of the config below, in order to load the page. However when we run a produdation build, all templates will need to be added 
to the input section of the config below.

//templates are within the pages folder
//compoents used for the pages are in the react compoents folder
*/
// https://vite.dev/config/
export default defineConfig({
  server:
  {
    //hmr:true,
    port: 3001,
    proxy:
    {
      '/api':{  //proxy server uses cors. Cors are used to definine what soures a server will accept requests from
        target:"http://localhost:3000",  //sets up the location we want to grab information from when this custom path is used
        changeOrigin:true, //in the background the orgin is changed to port 3000, however in the for ground we trick the brower to think its still 3001
        rewrite: (path) => path.replace(/^\/api/,''), //resolves to https://localhost:3000 + /apiRoute  during the sending of the promise 
      },
      // '/assets':
      // {
      //   target:"http://localhost:3001",
      //   rewrite: (path) => path.replace(/^\/assets/,''),
      // },
    }
  },
  root,
  plugins: [
    tailwindcss(),
    react(),
  ],
  build: {
    outDirectory,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root,"index.html"),
        pages: resolve(root, "Pages","/index.html"),
      }
    }
  }
})
