import { Route, Routes } from 'react-router'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="grid min-h-screen place-items-center">
            <h1 className="text-2xl font-semibold">Portfolio setup complete</h1>
          </main>
        }
      />
    </Routes>
  )
}

export default App
