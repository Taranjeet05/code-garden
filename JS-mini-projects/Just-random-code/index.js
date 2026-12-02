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

