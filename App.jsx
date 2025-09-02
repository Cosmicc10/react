import Header from'./components/Header.jsx'
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Home from'./components/Home.jsx'
import Movies from './components/Movies.jsx'
function App(){
  return (
    
    <BrowserRouter>
     <Header />
     
     <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/movies" element={<Movies/>}></Route>
     </Routes>
    </BrowserRouter>
  )
}
export default App