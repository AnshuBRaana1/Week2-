let arr=[12,34,'Welcome',898, 'Anshu'];
console.log(arr);
// Use push() to add elements into an array
arr.push("qwerty");
console.log(arr);
// Use pop() to remove the last element
arr.pop();
console.log(arr);
// Use shift() to remove the first element
arr.shift();
console.log(arr);
// Use unshift() to add an element at the beginning
arr.unshift("Welcome to playwright course", "Nice", "Work");
console.log(arr);
// Use includes() to check whether an element exists
console.log(arr.includes(8989));
// Use indexOf() to find the position of an element
console.log(arr.indexOf(34));
// Use join() to convert array into string
let arr2=["Playwright", "Automation"];
console.log(arr2.join("-"));
// Use reverse() to reverse the array
console.log(arr.reverse());
// Use sort() to sort the array
console.log(arr.sort());