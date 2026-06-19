import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Text } from "react-native";

/*
    Here we are building application that can teach us more about NAVIGATION
*/

export default function MealsApp() {
  return (
    <View style={styles.container}>
      <Text>Hello World!!!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
