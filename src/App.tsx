// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
     
//     </>
//   )
// }

// export default App


// function App() {
//   return (
//     <h1 className="text-4x1 font-bold text-red-500">
//     Tailwind CSS is working!
//     </h1> 
//   )
// }
// export default App;


// function App() {
//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <h1 className="text-4xl font-bold text-center text-blue-500 py-8">
//         John Doe
//       </h1>
//       <p className="text-center text-gray-700">
//         This is a simple React application styled with Tailwind CSS.
//       </p>
//     </div>
//   );
// }

// export default App;


import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Sidebar />
      <Home />
      <Footer />
    </>
  );
}

export default App;

