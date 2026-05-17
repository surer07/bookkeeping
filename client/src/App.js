import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Signup from './pages/Signup';
import CompleteSignup from './pages/CompleteSignup'
import Login from './pages/Login'
import BookkeepList from './pages/BookkeepList'
import Admin from './pages/Admin'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/complete-signup" element={<CompleteSignup/>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/bookkeep" element={<BookkeepList/>}/>
        <Route path="/admin" element={<Admin/>}/>
      </Routes>
    </Router>
  );
}

export default App;
