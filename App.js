import { useState } from 'react'; // imports a special React feature called a Hook.
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

// useState help our app to store data, update data and automatically update the UI when data changes

// useState() -> stores changing data -> IF DATA CHANGES OVER TIME
// useEffect() -> runs code automatically -> IF SOMETHING HAPPENS AUTOAMTICALLY -> API call, timer, fetch data
// useRef() -> directly access input/button

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState(''); // creates 2 things, enteredGoalText: current stored value and setEnteredGoalText: funtion to update the value
  const [courseGoals, setCourseGoals] = useState([]);

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }; // fetches the user input, as the user types 

  function addGoalHandler() {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals, 
      enteredGoalText
    ])
    
  }; // works on Add Goal button click ...

  return (
    <View style={styles.appContainer}>
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.textInput} 
          placeholder="Your course goal!"
          onChangeText={goalInputHandler}
        />
        <Button 
          title="Add Goal"
          onPress={addGoalHandler}
        /> 
        
      </View>
      <View style={styles.goalsContainer}>
        {courseGoals.map((goal) => <Text key={goal}>{goal}</Text>)}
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