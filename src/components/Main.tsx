// import React from 'react'
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// //import './index.css'
// import App from './App.tsx'
// // import Navbar from './components/Navbar';
// import Contact from './components/Contact';
// import About from './components/About';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import './components/index.css';
// import Home from './Home.tsx';

// createRoot(document.getElementById('root')!).render(
//     <StrictMode>
//         <BrowserRouter>
//             <Navbar />
//             <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />
//             </Routes>
//         </BrowserRouter>
//     </StrictMode>,
// )


import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.tsx'


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App/>
    </StrictMode>
)
