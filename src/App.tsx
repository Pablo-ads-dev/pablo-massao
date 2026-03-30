// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Auth from './pages/Auth'
import Index from './pages/Index';
import Dashboard from './pages/Dashboard';
function App() {
  return (
    <Routes>
      <Route path='/' element={<Index />}></Route>
      <Route path='/login' element={<Auth />}></Route>
      <Route path='/Dashboard' element={<Dashboard />}></Route>
    </Routes>
  )
}

export default App
