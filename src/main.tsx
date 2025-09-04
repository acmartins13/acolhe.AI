
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Root from './routes/Root'
import Home from './routes/Home'
import Chat from './routes/Chat'
import Urgent from './routes/Urgent'
import Vent from './routes/Vent'
import Distract from './routes/Distract'

const router = createBrowserRouter([
  { path: '/', element: <Root />, children: [
    { index: true, element: <Home /> },
    { path: 'conversar', element: <Chat /> },
    { path: 'ajuda-urgente', element: <Urgent /> },
    { path: 'desabafar', element: <Vent /> },
    { path: 'distracao', element: <Distract /> },
  ]}
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><RouterProvider router={router} /></React.StrictMode>
)
