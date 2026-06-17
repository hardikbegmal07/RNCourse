import { View, StyleSheet, Dimensions } from "react-native";

import Colors from "../../constants/colors";

function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}

export default Card;

const deviceWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  card: {
    justifyContent: "center", // main axis: "top to bottom"
    alignItems: "center", // cross axis: "start to end"
    padding: 16,
    backgroundColor: Colors.primary800,
    marginTop: deviceWidth < 320 ? 18 : 36,
    marginHorizontal: 24, // need to fix this .... for screen rotation <----
    borderRadius: 8,
    elevation: 10, // android - will add shadow in android just by elevation but we need 4 item as below for ios
    shadowColor: "black", // ios specific
    shadowOffset: { width: 0, height: 2 }, // ios specific
    shadowRadius: 6, // ios specific
    shadowOpacity: 0.25, // ios specific
  },
});
