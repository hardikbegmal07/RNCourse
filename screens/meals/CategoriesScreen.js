import { FlatList } from "react-native";

import { CATEGORIES } from "../../data/dummy-data";
import CategoryGridTile from "../../components/meals/CategoryGridTile";

function CategoriesScreen({ navigation }) {
  // navigation is the default prop which we get only on the Screen registered ... by react

  function renderCategoryItem(itemData) {
    function pressHandler() {
      navigation.navigate("MealsOverview", {
        categoryId: itemData.item.id,
      });
    }

    return (
      <CategoryGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={pressHandler}
      />
    );
  }

  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryItem}
      numColumns={2}
    />
  );
}

export default CategoriesScreen;
