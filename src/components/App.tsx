// import { BrowserRouter, Routes, type Route } from "react-router-dom";
// import Contact from "./components/contact";           
// import Navbar from "./components/Navbar"; 
// function App() {
//   return (
//     <>
//       <BrowserRouter>
//       <Navbar/>
//       <Routes>
//         <Route path="/" element={<Home/>}/>
//         <Route path="/about" element={<About/>}/>
//         <Route path="/contact" element={<Contact/>}/>   
//       </Routes>
//       </BrowserRouter>
//     </>
//   )



// }

// export default App;


// import React from 'react';
// import Navbar from './components/Navbar';
// import Contact from './components/Contact'; 
// import About from './components/About';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import './components/index.css';
// import Home from './Home.tsx';
// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
// import Home from "./components/Home";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <>
//       <Header />
//       <Sidebar />
//       <Home />
//       <Footer />
//     </>
//   );
// }

// export default App;

import{browserRouter,Routes,Route, BrowserRouter}from'react-router-dom';
import Home from "./components/Home";
import About from "./components/About";
import contact from "./components/contact.tsx";

function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='/Home'element={<Home/>} />
        <Route path='/about'element={<About/>} />
        <Route path='/contact'element={<contact/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;