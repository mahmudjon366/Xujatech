import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { lazy, Suspense } from 'react';
import { store } from './store/store';
import { LanguageProvider } from './i18n';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import { OfflineIndicator } from './components/PWA';
import './App.css';

// Lazy loading sahifalari
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const POS = lazy(() => import('./pages/POS'));
const Products = lazy(() => import('./pages/Products'));
const Customers = lazy(() => import('./pages/Customers'));
const Cashiers = lazy(() => import('./pages/Cashiers'));
const Branches = lazy(() => import('./pages/Branches'));
const Debts = lazy(() => import('./pages/Debts'));
const Deliveries = lazy(() => import('./pages/Deliveries'));
const Warehouses = lazy(() => import('./pages/Warehouses'));
const Returns = lazy(() => import('./pages/Returns'));
const History = lazy(() => import('./pages/History'));
const Settings = lazy(() => import('./pages/Settings'));

// Loading komponenti
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600 font-medium">Юкланмоқда...</p>
    </div>
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
      <LanguageProvider>
      <Router>
        <div className="App">
          <OfflineIndicator />
          <Toaster position="top-right" />
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Asosiy sahifa - Kassirlar ro'yxati */}
              <Route path="/" element={<Home />} />
              
              {/* POS - Kassir ID bilan */}
              <Route path="/:cashierId/pos" element={<POS />} />
              <Route path="/:cashierId/pos/products" element={<POS />} />
              <Route path="/:cashierId/pos/customers" element={<POS />} />
              <Route path="/:cashierId/pos/debts" element={<POS />} />
              
              {/* Admin Panel */}
              <Route path="/admin" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="cashiers" element={<Cashiers />} />
                <Route path="branches" element={<Branches />} />
                <Route path="products" element={<Products />} />
                <Route path="deliveries" element={<Deliveries />} />
                <Route path="warehouses" element={<Warehouses />} />
                <Route path="returns" element={<Returns />} />
                <Route path="debts" element={<Debts />} />
                <Route path="history" element={<History />} />
                <Route path="customers" element={<Customers />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Routes>
          </Suspense>
        </div>
      </Router>
      </LanguageProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
