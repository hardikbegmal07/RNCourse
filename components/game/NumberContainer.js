import { Text, View, StyleSheet, Dimensions } from "react-native";

import Colors from "../../constants/colors";

function NumberContainer({ children }) {
  return (
    <View style={styles.container}>
      <Text style={styles.numberText}>{children}</Text>
    </View>
  );
}

export default NumberContainer;

const deviceWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: {
    borderWidth: 4,
    borderColor: Colors.accent500,
    padding: deviceWidth < 320 ? 12 : 24,
    marginHorizontal: deviceWidth < 320 ? 12 : 24,
    marginTop: deviceWidth < 320 ? 12 : 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  }, // smaller screens we take padding of 12px and on bigger we take of 24px
  numberText: {
    color: Colors.accent500,
    fontSize: deviceWidth < 380 ? 28 : 36,
    // fontWeight: "bold",
    fontFamily: "open-sans-bold",
  },
});
