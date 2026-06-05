import { TextInput, View, StyleSheet } from "react-native";

import PrimaryButton from "../components/PrimaryButton";

function StartGameScreen() {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.numberInput}
        maxLength={2}
        keyboardType="number-pad"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <PrimaryButton>Reset</PrimaryButton>
      <PrimaryButton>Confirm</PrimaryButton>
    </View>
  );
}

export default StartGameScreen;

const styles = StyleSheet.create({
  inputContainer: {
    padding: 16,
    backgroundColor: "#72063c",
    marginTop: 100,
    marginHorizontal: 24,
    borderRadius: 8,
    elevation: 10, // android - will add shadow in android just by elevation but we need 4 item as below for ios
    shadowColor: "black", // ios specific
    shadowOffset: { width: 0, height: 2 }, // ios specific
    shadowRadius: 6, // ios specific
    shadowOpacity: 0.25, // ios specific
  },
  numberInput: {
    height: 50,
    width: 70,
    textAlign: "center",
    fontSize: 32,
    borderBottomColor: "#ddb52f",
    borderBottomWidth: 2,
    color: "#ddb52f",
    marginVertical: 8,
    fontWeight: "bold",
  },
});
