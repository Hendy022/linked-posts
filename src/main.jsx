import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HeroUIProvider } from '@heroui/react'
import AuthContextProvider from './Context/AuthContext.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export const queryClient = new QueryClient();


createRoot(document.getElementById('root')).render(

  <HeroUIProvider>
    <QueryClientProvider client={queryClient}>

      <AuthContextProvider>

        <App />

      </AuthContextProvider>

    </QueryClientProvider>

  </HeroUIProvider>
)
