import { BrowserRouter, Route, Routes } from 'react-router';
import { ChatWidget } from './components/ChatWidget';
import { Header } from './components/Header';
import { CatalogPage } from './pages/CatalogPage';
import { ProductPage } from './pages/ProductPage';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-24">
        <Routes>
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="*" element={<CatalogPage />} />
        </Routes>
      </main>
      <ChatWidget />
    </BrowserRouter>
  );
}

export default App;
