import {Routes,Route } from 'react-router'
import Dashboard from './pages/Dashboard';
import Habits from './pages/Habits';
import Statistics from './pages/Statistics';
import Navbar from './components/Navbar';
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>

        <Route path= "/" element = { <Dashboard/>}/>
        <Route path="/habits" element = { <Habits/>}/>
        <Route path ="/statistics" element ={ <Statistics/>}/>
      </Routes>
    </div>
  )
}

export default App