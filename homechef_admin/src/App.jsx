import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import ProductListPage from './pages/ProductListPage';
import NewProductPage from './pages/NewProductPage';
import EditProductPage from './pages/EditProductPage';
import './App.css';

function Layout() {
  return (
    <>
      <header className="app-header">HomeChef Admin</header>
      <main className="app-main">
        <Outlet />
      </main>
    </>
  );
}

function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/products" replace />} />
          <Route path="products" element={<ProductListPage />}>
            <Route path="new" element={<NewProductPage />} />
            <Route path=":id/edit" element={<EditProductPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}

export default App;