import { Navigate, Route, Routes } from "react-router-dom"

import { AppLayout } from "@/components/app-layout"
import { HomePage } from "@/pages/home-page"
import { PlaceholderPage } from "@/pages/placeholder-page"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="transactions"
          element={<PlaceholderPage title="Transacoes" />}
        />
        <Route
          path="accounts"
          element={<PlaceholderPage title="Contas e Cartoes" />}
        />
        <Route
          path="investments"
          element={<PlaceholderPage title="Investimentos" />}
        />
        <Route
          path="settings"
          element={<PlaceholderPage title="Configuracoes" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
