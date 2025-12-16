import React from 'react'
import'@fortawesome/fontawesome-free/css/all.min.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import StartFrmework from './componants/StartFramework/StartFramework'
import About from './componants/About/About'
import Portfolio from './componants/Portfolio/Portfolio'
import Contact from './componants/Contact/Contact'
import Layout from './componants/Layout/Layout'

const routers = createBrowserRouter(
  [{path:'/',element:<Layout/>, children : [
    {index:true , element:<StartFrmework />},
    {path: '/about' , element:<About/>},
    {path: '/portfolio' , element:<Portfolio/>},
    {path: '/contact' , element:<Contact/>}
  ]
}
])

export default function App() {
  return<>
  <RouterProvider router={routers}></RouterProvider>
  </>
}


 
