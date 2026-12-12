// src/App.tsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import './styles.css';

// Definir el tipo `Item` aquí o importarlo desde `types.d.ts`
interface Item {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function App() {
  const [cart, setCart] = useState<Item[]>([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is authenticated
    axios.get('/path/to/your/auth/check/endpoint')
      .then(response => {
        setUser(response.data.user);
      })
      .catch(error => {
        console.error('Error checking authentication', error);
      });
  }, []);

  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <Navbar user={user} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart cart={cart} clearCart={clearCart} />} />
          <Route path="/checkout" element={<Checkout total={cart.reduce((acc, item) => acc + item.price, 0)} />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;

