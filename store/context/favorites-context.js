import { createContext, useState } from "react";

export const FavoritesContext = createContext({
  ids: [],
  addFavorite: () => {},
  removeFavorite: (id) => {},
}); /* 
    what is createContext()? -> think of it as creating a SHARED BOX 
    React, please create a shared place where my application can store favorite-related data
    why are we putting this object here?
    -> This object is simply the default value of the context.
*/

function FavoritesContextProvider({ children }) {
  // react automatically passes whatever is inside the component as a prop named children, object destructuring
  // we will write all the logic over here to manage this context
  const [favoriteMealIds, setFavoriteMealIds] = useState([]);

  function addFavorite(id) {
    setFavoriteMealIds((currentFavIds) => [...currentFavIds, id]);
  }

  function removeFavorite(id) {
    setFavoriteMealIds((currentFavIds) =>
      currentFavIds.filter((mealId) => mealId !== id),
    );
  }

  const value = {
    ids: favoriteMealIds,
    addFavorite: addFavorite,
    removeFavorite: removeFavorite,
  }; // why do we create this object?
  // because the Provider can only share one thing using its value prop.
  // Instead of sharing three seperate things, we put them into one object.

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
  // everything inside the Provider can access this shared value.
  // <FavoritesContext.Provider> - this creates the "sharing area"
  // value={value} - this is what we are sharing
  // const value = {
  //     ids: favoriteMealIds,
  //     addFavorite,
  //     removeFavorite
  // };
  // Provider - because it provides data to {children},
  // whatever it has inside the <FavoritesContextProvider></FavoritesContextProvider> component
  // who receives the data?
  // components use "useContext"
  // const favoriteCtx = useContext(FavoriteContext); - customer, bcz it consumes the data
}

export default FavoritesContextProvider;

/*
    Every component needs the user's favorite meals.

    Without Context, you'd have to pass props like this:

           App
            │
            ▼
           Home
            │
            ▼
        MealDetails
            │
            ▼
        FavoriteButton

    Every component passes the data down, even if it doesn't use it.

    This is called prop drilling.

    Provider Design Pattern

    Instead, we put the data in one central place.

                    Provider
                ----------------

                Favorite IDs
                Add Favorite()
                Remove Favorite()

                ----------------
                        │
               ┌────────┼────────┐
               ▼        ▼        ▼
              Home MealDetails Favorites

    Every component can access it directly.

*/
