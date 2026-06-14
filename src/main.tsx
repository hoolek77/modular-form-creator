import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from 'styled-components'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { GlobalStyles } from './design-system/theme/GlobalStyles'
import { theme } from './design-system/theme/theme'
import { queryClient } from './lib/queryClient'
import { router } from './routes/router'
import { CompletedEditsBufferProvider } from './contexts/CompletedEditsBuffer/CompletedEditsBufferContext'
import { ToastProvider } from './contexts/ToastContext/ToastProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <QueryClientProvider client={queryClient}>
        <CompletedEditsBufferProvider>
          <ToastProvider>
            <RouterProvider router={router} />
          </ToastProvider>
        </CompletedEditsBufferProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
)
