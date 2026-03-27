import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import { BrowserRouter ,  Routes , Route , Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
function App() {
  return (
    <BrowserRouter>
    
    <div className="App">
      <header className="App-header">
       <h1 className='italianno-regular' > 🔧 Prime Auto Hub  🚘 </h1> 
      </header>
      {/* nav links */}
      <nav className='nav  navbar'>
        <Link to ="/Signup" className='btn btn-dark m-1'>Sign up 👤</Link> 
        <Link to = "/Signin" className='btn btn-dark m-1'>Sign in 👤 </Link>
        <Link to = "/addproduct" className='btn btn-dark m-1'>Add product 🏪 </Link>
        <Link to = "/" className='btn btn-dark m-1 '>Get product 🏎️ </Link>
      </nav>
      <Routes>
        <Route path="/" element = {<Getproduct/>}/>
        <Route path="/Signup" element = {<Signup/>} />
        <Route path="/Signin" element = {<Signin/>}/>
        <Route path="/addproduct" element = {<Addproduct/>}/>
        <Route path="/makepayment" element = {<Makepayment/>}/>
      </Routes>
    </div>
    </BrowserRouter> 
  );
}

export default App;
