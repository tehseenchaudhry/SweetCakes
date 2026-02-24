import { useEffect } from 'react';  
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AOS from 'aos';  
import 'aos/dist/aos.css'; 
import './App.css';
import Layout from './components/common/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Cakes from './pages/Cakes';
import ProductDetail from './components/cakes/CakesCollection/ProductDetail';
import { ToastContainer } from 'react-toastify';
import Wishlist from './pages/Wishlist';
import AddToCart from './pages/AddToCart';
import ScrollToTop from './pages/ScrollToTop';
import Login from './login/Login';
import Signup from './login/Signup';
import ForgotPassword from './login/ForgotPassword';

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,        
      once: true,            
      offset: 100,           
      delay: 0,              
      easing: 'ease-in-out',  
    });
  }, []);  

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/cakes' element={<Cakes />} />
          <Route path='/cake/:id' element={<ProductDetail />} />  
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/addtocart' element={<AddToCart/>}/>
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
         <Route path='/forgot-password' element={<ForgotPassword />} />
      </Routes>
      
      <ToastContainer 
        position="top-left"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        style={{ marginTop: '30px' }}
      />
    </BrowserRouter>
  );
}

export default App;