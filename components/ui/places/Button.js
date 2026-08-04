import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "../../../constants/favouritePlaces/colors";

function Button({ children, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.text}>{children}</Text>
    </Pressable>
  );
}

export default Button;

const styles = StyleSheet.create({
  button: {
    margin: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.primary800,
    elevation: 2,
    shadowColor: "black",
    shadowOpacity: 0.15,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 2,
    borderRadius: 4,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.primary50,
  },
  pressed: {
    opacity: 0.7,
  },
});
