import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Text } from "react-native";

export default function FavoritePlacesApp() {
  return (
    <View>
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
