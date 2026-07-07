import {Link} from "react-router-dom";
import RECIPES from "../data/recipedata"
function Home()
{
    return(
        <div className="w-full p-4 bg-stone-50">
            <div className="text-center font-black text-4xl mb-4 text-amber-900 tracking-wide">RECIPE BOOK</div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
                {RECIPES.map((recipe,index)=>(
                    <Link to={`/recipe/${recipe.id}`} key={recipe.id}>
                      <div  className="h-full flex flex-col justify-between border border-stone-300 rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                        <img src={recipe.image} className="w-full h-48 object-cover rounded-t-2xl"/>
                        <div className="text-center text-stone-800 text-base  font-semibold m-2">{recipe.title}</div>
                      </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
export default Home;