import { View, StyleSheet, useWindowDimensions } from "react-native";

import Colors from "../../constants/colors";

function Card({ children }) {
  const { width, height } = useWindowDimensions();

  const marginFromTop = height < 320 ? 18 : 36;
  const marginFromHorizontal = height < 340 ? 100 : 24;

  return (
    <View
      style={[
        styles.card,
        { marginTop: marginFromTop, marginHorizontal: marginFromHorizontal },
      ]}
    >
      {children}
    </View>
  );
}

export default Card;

// const deviceWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  card: {
    justifyContent: "center", // main axis: "top to bottom"
    alignItems: "center", // cross axis: "start to end"
    padding: 16,
    backgroundColor: Colors.primary800,
    borderRadius: 8,
    elevation: 10, // android - will add shadow in android just by elevation but we need 4 item as below for ios
    shadowColor: "black", // ios specific
    shadowOffset: { width: 0, height: 2 }, // ios specific
    shadowRadius: 6, // ios specific
    shadowOpacity: 0.25, // ios specific
  },
});
