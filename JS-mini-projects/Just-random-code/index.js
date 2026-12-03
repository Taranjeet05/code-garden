// MAP

const newMap = new Map();

newMap.set("a", "Hello I am a");
newMap.set("b", "Hello I am b ");
newMap.set("c", "Hello I am c ");

const check = newMap.has("a");
console.log(check);

// newMap.delete('c');

console.log(newMap.get("a"));
console.log(newMap.get("b"));
console.log(newMap.get("c"));

console.log(newMap.size);

console.log("********************************");

// Creating contact map

const contactMap = new Map();

// Set
contactMap.set("Harry", { phone: "01223456789", country: "USA" });
contactMap.set("Bin", { phone: "452410052000", country: "INDIA" });
contactMap.set("Jas", { phone: "9876543210", country: "SRI Lanka" });

// GET
console.log("Bin contact:", contactMap.get("Bin"));
console.log("Jas contact:", contactMap.get("Jas"));

// Has
console.log("Checking Harry:", contactMap.has("Harry"));

// Delete
console.log("Deleting Harry", contactMap.delete("Harry"));

// Check
console.log("Checking Harry:", contactMap.has("Harry"));

// Size
console.log("Checking the Size of map:", contactMap.size);

console.log("********************************************");

const myMap = new Map();

const keyString = "a string";
const keyObj = {};
const keyFunc = () => {};

// setting the values
myMap.set(keyString, "Value associated with 'a string' 🪖");
myMap.set(keyObj, "Value associated with keyObject 💚");
myMap.set(keyFunc, "Value associated with keyFunc ✨");

// getting the Values
console.log("Getting the value of 'a string':", myMap.get(keyString)); // Getting the value of 'a string': Value associated with 'a string' 🪖
console.log("Getting the value of keyObject:", myMap.get(keyObj)); // Getting the value of keyObject: Value associated with keyObject 💚
console.log("Getting the Value of keyFunc:", myMap.get(keyFunc)); // Getting the Value of keyFunc: Value associated with keyFunc ✨

console.log(myMap.get("a string")); // Value associated with 'a string' 🪖
console.log(myMap.get({})); // undefined
console.log(myMap.get(() => {})); //undefined

console.log("//////////*");
console.log(myMap);

console.log("************************************************");

const singleMap = new Map();

singleMap.set(NaN, "not a number");

console.log("Getting NaN Value:", singleMap.get(NaN));

console.log(singleMap);

const otherNaN = Number("Foo");

console.log("Getting the Value of anotherMap:", singleMap.get(otherNaN));

console.log("*-*******************************************");

// Iterating Map with for...of

const bingoMap = new Map();

bingoMap.set(0, "Zero");
bingoMap.set(1, "One");
bingoMap.set(2, "Two");

console.log("Accessing Bingo Map :::>", bingoMap);

for (const [key, value] of bingoMap) {
  console.log(`${key} = ${value}`);
}

for (const key of bingoMap.keys()) {
  console.log("key of bingoMap :>", key);
}

for (const value of bingoMap.values()) {
  console.log("Values of Bingo Map :>", value);
}

for (const [key, value] of bingoMap.entries()) {
  console.log(`${key} > ${value}`);
}

console.log("********************************************************");

// Iterating Map with forEach()

bingoMap.forEach((key, value) => {
  console.log(`Getting keys & values using foreach: ${key} : ${value} `);
});

console.log("********************************************************");

// Relation with Array objects

const kvArray = [
  ["key1", "value 1"],
  ["key 2", "value 2"],
];

const bin = new Map(kvArray);
console.log(`Getting bin key1 value:`, bin.get("key1"));
console.log("Getting key and value in Array :>", Array.from(bin));
console.log("Getting key and value in Array using spread operator :>", [
  ...bin,
]);

// Getting keys and values separate

console.log("Getting Keys:", Array.from(bin.keys()));
console.log("Getting Values:", Array.from(bin.values()));

console.log("********************************************************");

// Cloning and merging Maps

const original = [
  [1, "One"],
  [2, "two"],
];

const clone = new Map(original);

console.log(clone.get(1));
console.log(clone.get(2));

console.log(original === clone); // false (useful for shallow comparison)

console.log("********************************************************");

const first = new Map([
  [1, "one"],
  [2, "two"],
  [3, "three"],
]);

const second = new Map([
  [1, "uno"],
  [2, "dos"],
]);

const merged = new Map([...first, ...second]);

console.log(merged.get(1)); // uno
console.log(merged.get(2)); // dos
console.log(merged.get(3)); // three

console.log("********************************************************");
