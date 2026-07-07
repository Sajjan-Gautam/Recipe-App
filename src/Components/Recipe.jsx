import RECIPES from "../data/recipedata";
import { Link, useParams } from "react-router-dom";

function Recipe()
{
    const {recipeId}=useParams();
    const recipe=RECIPES.find((recipe)=>recipe.id===recipeId);
    if(!recipe)
    {
        return(
            <div>
                <div>Page not found</div>
                <Link to="/">Back to Home</Link>
            </div>
        );
    } 
    return(
        <div className="w-full min-h-screen bg-stone-50 p-4 md:p-8 flex justify-center items-start">
            <div className="w-full max-w-3xl bg-white p-6 md:p-8 rounded-2xl shadow-md border border-stone-200">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-stone-900 tracking-tight">{recipe.title}</h1>
                    <p className="text-stone-600 mt-2 text-sm italic">{recipe.description}</p>

                    <div className="flex gap-6 mt-4 text-stone-700 text-sm font-medium border-t border-b border-stone-100 py-2">
                      <div>⏱️ Cook Time: <span className="font-semibold text-stone-900">{recipe.cookTime}</span></div>
                      <div>🍽️ Servings: <span className="font-semibold text-stone-900">{recipe.servings}</span></div>
                    </div>
                </div>
                <div className="mb-8">
                     <img src={recipe.image} alt={recipe.title} className="w-full h-64 md:h-96 object-cover rounded-xl" />
                </div>
                <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-stone-800 mb-3">Ingredients</h2>
                      <ul className="bg-stone-50 p-5 rounded-xl border border-stone-200 divide-y divide-stone-200/60">
                     {recipe.ingredients.map((ingredient, idx) => (
                     <li key={idx} className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3 text-stone-600 text-base leading-relaxed">
                    <span className="text-amber-700 mt-1 select-none">•</span>
                    <span>{ingredient}</span>
                     </li>
                     ))}
                   </ul>
                   </div>
                   <div>
                      <h2 className="text-xl font-bold text-stone-800 mb-3">Steps</h2>
                      <ol className="space-y-3">
                     {recipe.steps.map((step, idx) => (
                     <li key={idx} className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex items-start gap-4 text-stone-600 text-base leading-relaxed">
                     <span className="flex items-center justify-center bg-amber-100 text-amber-900 font-bold text-sm min-w-[24px] h-6 rounded-full select-none mt-0.5">
                      {idx + 1}
                       </span>
                       <span>{step}</span>
                    </li>
                  ))}
                  </ol>
                   </div>
               </div>
               <div className="pt-6 border-t border-stone-200 mt-8 flex justify-center">
                  <Link to="/" className=" inline-block w-full sm:w-auto px-12 py-3 bg-stone-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-stone-950 active:scale-95 cursor-pointer">
                  Go Back
                  </Link>
               </div>
            </div>
        </div>
    )
}
export default Recipe;