import React from 'react'
// import Navbar from './components/common/Navbar';
import { Routes, Route, Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Services from './pages/Services';
import Vision from './pages/Vision';
import Booking from './pages/Booking';
import Register from './pages/Register';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';


// new method of routing so we dont have to define or add the navbar and the footer to every 
// oage we simply add it to the function and then using oulet to load the different pages content as 
// child 
const MainFunction = () => {
  return (
    <div>
      {/* not a middle ware but Scroll Restoration Component setting the scroll window to 0,0 */}
      <ScrollToTop />
      <Navbar />
      {/* child pages components render here outlet placeholder for routes  */}
      <Outlet />
      <Footer />
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <MainFunction />,
    children: [
      { path : "/", element: <Home /> },
      { path : "/services" , element :<Services />} , 
      { path : "/about" , element : <About />} , 
      { path : "/vision" , element:<Vision />} , 
      { path : "/contact" , element : <Contact />  } ,
      { path : "/booking" , element : <Booking />}
    ]
  },

  // independent routes or the routes we want that they behave differently 
  {path:"/login",element:<Login />} ,
  
  {path:"/register", element : <Register />}

  
])

// old routing that i perform bot have to add the navbar and footer to every page 
// < Routes >
//       <Route path="/" element={<Home />} />

//       <Route path="/services" element={<Services />} />

//       <Route path="/about" element={<About />} />

//       <Route path="/vision" element={<Vision />} />

//       <Route path="/contact" element={<Contact />} />

//       <Route path="/login" element={<Login />} />

//       <Route path="/booking" element={<Booking />} />

//       <Route path="/register" element={<Register />} />
//     </Routes >

const App = () => {
  // RouterProvider connects your router configuration with your React application.
  return (<RouterProvider router={router} />)
}

export default App
