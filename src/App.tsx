import { RouterProvider } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import { router } from './routes.tsx'

function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  )
}

export default App
