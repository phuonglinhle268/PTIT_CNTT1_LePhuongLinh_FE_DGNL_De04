// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.


import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import ProductListPage from './pages/ProductListPage';
import './App.css';

function Layout(){
  return (
    <>
      <header className="app-header">HomeChef Admin</header>
      <main className="app-main">
        <Outlet/>
      </main>
    </>
  );
}

function App(){
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route index element={<Navigate to="/products" replace />} />
        <Route path="products" element={<ProductListPage />} />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
