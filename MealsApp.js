import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, Button } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { Provider } from "react-redux";

import CategoriesScreen from "./screens/meals/CategoriesScreen";
import MealsOverviewScreen from "./screens/meals/MealsOverviewScreen";
import MealDetailScreen from "./screens/meals/MealDetailScreen";
import FavoritesScreen from "./screens/meals/FavoritesScreen";
// import FavoritesContextProvider from "./store/context/favorites-context";
import { store } from "./store/redux/store";

/*
    Here we are building application that can teach us more about NAVIGATION

    // STEP NO. 1 -> import { NavigationContainer } from "@react-navigation/native";
    NavigationContainer => This is a component that should be wrapped around all 
    the component in our app, that should benefit from navigation. And therefore,
    typically that is our entire app.

    // STEP NO. 2 -> import { createNativeStackNavigator } from "@react-navigation/native-stack";
    Stack.Navigator => it is one of the 2 components exposed over here
    Stack.Screen => is a component that allows us to register a screen, 
    that will be managed by a navigator, we can ofcourse have multiple screens ...
*/

const Stack = createNativeStackNavigator();
// Stack is a object with 2 properties
// where every property holds a object that acts as a component
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#351401" },
        headerTintColor: "white",
        sceneContainerStyle: { backgroundColor: "#3f2f25" },
        drawerContentStyle: { backgroundColor: "#351401" },
        drawerInactiveTintColor: "white",
        drawerActiveTintColor: "#351401",
        drawerActiveBackgroundColor: "#e4baa1",
      }}
    >
      <Drawer.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          title: "All Categories",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="star" color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

export default function MealsApp() {
  return (
    <>
      <StatusBar style="light" />
      {/* <FavoritesContextProvider> */}
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerTitleAlign: "center",
              headerStyle: { backgroundColor: "#351401" },
              headerTintColor: "white",
              contentStyle: { backgroundColor: "#3f2f25" },
            }}
          >
            <Stack.Screen
              name="Drawer"
              component={DrawerNavigator}
              options={{
                // title: "All Categories",
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="MealsOverview"
              component={MealsOverviewScreen}
              options={{
                title: "About the Meal",
              }}
              // options={({ route, navigation }) => {
              //   const catId = route.params.categoryId;

              //   return {
              //     title: catId,
              //   };
              // }}
            />
            <Stack.Screen name="MealDetail" component={MealDetailScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
      {/* </FavoritesContextProvider> */}
    </>
  );
}
// the top-most screen (i.e. the first child inside of <Stack.Navigator>) is used as the initial screen, in our case the CategoriesScreen

const styles = StyleSheet.create({
  container: {},
});
