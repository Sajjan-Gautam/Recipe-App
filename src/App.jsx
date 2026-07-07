import Home from "./Components/Home";
import Recipe from "./Components/Recipe";
import { BrowserRouter,Routes,Route } from "react-router-dom";
function App()
{
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/recipe/:recipeId" element={<Recipe/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}
export default App;