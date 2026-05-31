import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.inputContainer}>
        <TextInput style={styles.textInput} placeholder="Your course goal!" />
        <Button title="Add Goal"/> 
        
      </View>
      <View style={styles.goalsContainer}>
        <Text>List of goals...</Text>
      </View>
    </View>

    // LETS UNDERSTAND A BIT ABOUT FLEXBOX
    // <View 
    //   style={{
    //     paddingVertical: 50,
    //     paddingHorizontal: 20,
    //     flexDirection: 'row', // main-axis: 'start to end', cross-axis: 'top to bottom', for 'row reverse' -> main-axis: 'end to start', cross-axis: 'bottom to top'
    //     width: '80%',
    //     height: 300,
    //     justifyContent: 'space-around', // used to organize elements along the main axis
    //     alignItems: 'stretch' // alignItem: is used to align elements along the cross axis
    //   }}>
    //   <View
    //     style={{
    //       backgroundColor: 'red',
    //       flex: 1, // flex property is applied to the items, which are inside of a flexbox
    //       justifyContent: 'center',
    //       alignItems: 'center',
    //     }}>
    //     <Text>1</Text>
    //   </View>

    //   <View
    //     style={{
    //       backgroundColor: 'blue',
    //       flex: 2,
    //       justifyContent: 'center',
    //       alignItems: 'center',
    //     }}>
    //     <Text>2</Text>
    //   </View>

    //   <View
    //     style={{
    //       backgroundColor: 'green',
    //       justifyContent: 'center',
    //       alignItems: 'center',
    //     }}>
    //     <Text>3</Text>
    //   </View>
    // </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc"
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#cccccc",
    width: '70%',
    marginRight: 8,
    padding: 8
  },
  goalsContainer: {
    flex: 5
  }
})