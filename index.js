import { registerRootComponent } from "expo";

import GoalApp from "./GoalApp";
import GameApp from "./GameApp";
import MealsApp from "./MealsApp";
import NavigationApp from "./NavigationApp";
import ExpensesTrackerApp from "./ExpensesTrackerApp";
import LoginApp from "./LoginApp";
import FavoritePlacesApp from "./FavoritePlacesApp";

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(FavoritePlacesApp);
