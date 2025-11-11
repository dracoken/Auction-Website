import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
//import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom'

//"RouterProvider is html element  the router we will be using to navigate between pages on the client side"
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> 
  </React.StrictMode>,
);