import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Auth } from './components/Auth/Auth';

// Временные заглушки для компонентов других участников, 
// чтобы приложение сейчас запустилось без ошибок.
// Когда участники 2, 3 и 4 пришлют код, ты заменишь их импортами.
const Home = () => <h1>Главная страница (Каталог товаров)</h1>;
const Basket = () => <h1>Корзина</h1>;
const Delivery = () => <h1>Оформление доставки</h1>;

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Навигация (меню сайта) */}
        <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Каталог</Link>
          <Link to="/basket" style={{ marginRight: '10px' }}>Корзина</Link>
          <Link to="/checkout" style={{ marginRight: '10px' }}>Оформление</Link>
          <Link to="/auth">Войти / Регистрация</Link>
        </nav>

        {/* Роуты (сопоставление URL и компонентов) */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/basket" element={<Basket />} />
          <Route path="/checkout" element={<Delivery />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;