import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import ForYou from './pages/ForYou'
import ArticleDetail from './pages/ArticleDetail'

function PrivateRoute({ children }) {
  const userId = localStorage.getItem('user_id')
  return userId ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/for-you"
          element={
            <PrivateRoute>
              <ForYou />
            </PrivateRoute>
          }
        />
        <Route
          path="/article/:id"
          element={
            <PrivateRoute>
              <ArticleDetail />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
