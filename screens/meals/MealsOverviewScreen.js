import { useLayoutEffect } from "react";

import { CATEGORIES, MEALS } from "../../data/dummy-data";
import MealList from "../../components/meals/mealList/MealList";

function MealsOverviewScreen({ route, navigation }) {
  // just like 'navigation', we get a route prop in any component
  // which is registered as a screen with react navigation.

  const catId = route.params.categoryId;

  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catId) >= 0;
  });

  useLayoutEffect(() => {
    const categoryTitle = CATEGORIES.find(
      (category) => category.id == catId,
    ).title;

    navigation.setOptions({
      title: categoryTitle,
    });
  }, [catId, navigation]); // we are having caTId and navigation as the ones
  // we are having dependency on bcz CATEGORIES and NAVIGATION are called outside of method defined over here
  // they are imported ...

  return <MealList items={displayedMeals} />;
}

export default MealsOverviewScreen;
