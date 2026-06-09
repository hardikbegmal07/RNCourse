import { useState } from "react"; // imports a special React feature called a Hook.
import { StyleSheet, View, Button, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";

import GoalItem from "./components/goal/GoalItem";
import GoalInput from "./components/goal/GoalInput";

// useState help our app to store data, update data and automatically update the UI when data changes

// useState() -> stores changing data -> IF DATA CHANGES OVER TIME
// useEffect() -> runs code automatically -> IF SOMETHING HAPPENS AUTOAMTICALLY -> API call, timer, fetch data
// useRef() -> directly access input/button

export default function GoalApp() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }

  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, id: Math.random().toString() }, // we can add key over here as a property ... like key**, id, text and more.
    ]);
    endAddGoalHandler();
  } // works on Add Goal button click ...

  function deleteGoalHandler(id) {
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal) => goal.id !== id);
    });
  }

  return (
    <>
      <StatusBar style="light" />
      <View style={styles.appContainer}>
        <Button
          title="Add New Goal"
          color="#a065ec"
          onPress={startAddGoalHandler}
        />
        <GoalInput
          onAddGoal={addGoalHandler}
          visible={modalIsVisible}
          onCancel={endAddGoalHandler}
        />
        <View style={styles.goalsContainer}>
          <FlatList
            data={courseGoals} // points to the data that need to be output in this list ...
            renderItem={(itemData) => {
              // itemData: is object, it contains values and metadata(.index, .item, ...)
              return (
                <GoalItem
                  text={itemData.item.text}
                  id={itemData.item.id}
                  onDeleteItem={deleteGoalHandler}
                />
              );
            }} // tells flatlist how to render individual data items
            keyExtractor={(item, index) => {
              return item.id;
            }} // if we are not having key as a property then we use keyExtractor
            alwaysBounceVertical={false}
          />
          {/* flatlist: is specifically build for scrollable list, internall it ONLY renders the items which are currentky visible */}
        </View>
      </View>
    </>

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
    paddingHorizontal: 16,
    backgroundColor: "#1e085a",
  },
  goalsContainer: {
    flex: 5,
    marginTop: 10,
    marginBottom: 40,
  },
});
