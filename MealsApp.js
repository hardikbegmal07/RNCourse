import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, Button } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CategoriesScreen from "./screens/meals/CategoriesScreen";
import MealsOverviewScreen from "./screens/meals/MealsOverviewScreen";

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

export default function MealsApp() {
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="MealsCategories" component={CategoriesScreen} />
          <Stack.Screen name="MealsOverview" component={MealsOverviewScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
// the top-most screen (i.e. the first child inside of <Stack.Navigator>) is used as the initial screen, in our case the CategoriesScreen

const styles = StyleSheet.create({
  container: {},
});
