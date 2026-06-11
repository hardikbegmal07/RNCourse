const name = "Max";
let age = 29;
var hasHobbies = true;

age = 30;
hasHobbies = false;

const summarizeUser = (userName, userAge, userHasHobby) => {
  return (
    "Name is " +
    userName +
    ", age is " +
    userAge +
    " and the user has hobbies: " +
    userHasHobby
  );
}; // function body
// summarizeUser: name of the function
// (userName, userAge, userHasHobby) : arguments of the function

// const add = (a, b) => a + b;
// const addOne = (a) => a + 1;
const addRandom = () => 1 + 2;

// console.log(addOne(1));
console.log(addRandom());
console.log(summarizeUser(name, age, hasHobbies));

// OBJECTS in JS
// objects have {key: value} pair
const person = {
  name: "Max",
  age: 29,
  greet() {
    console.log("Hi, I am " + this.name);
  },
};

// person.greet();

const copiedPerson = { ...person };
console.log(copiedPerson);

// ARRAYS
const hobbies = ["sports", "cooking"];
// for (let hobby of hobbies) {
//   console.log(hobby);
// }

console.log(hobbies.map((hobby) => "Hobby: " + hobby));
// .map() creates a new copy of array and the following function works on the new array
console.log(hobbies); // this remains intact

hobbies.push("Programming");

console.log(hobbies);

// SPREAD OPERATOR -> [...hobbies], when we are using it to
// pull elements or properties out of an array or object then it is spread operator
const copiedArray = [...hobbies];
console.log(copiedArray);

// REST OPERATOR -> if we are going to merge multiple arguments into an array
// and we use it argument list of a function then its the rest operator
const toArray = (...args) => {
  return args;
};

console.log(toArray(1, 2, 3, 4));

// DESTRUCTURING

const anotherPerson = {
  age: 25,
  gender: "Male",
  name: "Hardik",
};

const printName = (personData) => {
  console.log(personData.name);
};
// object destructing
const printAge = ({ age }) => {
  console.log(age);
};

printName(person);
printName(anotherPerson);

printAge(anotherPerson);

const { gender } = anotherPerson;
console.log(gender);

const listOfhobbies = ["Sports", "Cooking"];
const [hobby1, hobby2] = listOfhobbies;

console.log(hobby1, hobby2);

// ANSYN CODE

const fetchData = () => {
  // PROMISES
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Done!");
    }, 1500);
  });

  return promise;
};

setTimeout(() => {
  console.log("Timer is done");
  fetchData()
    .then((text) => {
      console.log(text);
      return fetchData();
    })
    .then((text2) => {
      console.log(text2);
    });
  // this is a asynchronous code as it doesn't finish imediately,
  // even if it is supershort like 1ms, it is async code only
}, 2000);

console.log("Hello!");
console.log("Hi!");
