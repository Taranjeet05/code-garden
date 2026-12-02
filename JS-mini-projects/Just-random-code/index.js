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
