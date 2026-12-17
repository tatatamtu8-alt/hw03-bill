// split the bill between friends

const billText = "87";
const friends = 4
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

//calculate each friend's share of the bill
const share = (bill - leftover) / friends;

//check if number of friends is even or odd
const isEven = friends % 2 === 0;

//check if there's enough money in the wallet to cover the bill
const enoughMoney = wallet >= share && bill >0;

//print the results
console.log("bill: ", bill);
console.log("friends: ", friends);
console.log("leftover: ", leftover);
console.log("share: ", share);
console.log("isEven: ", isEven);
console.log("enoughMoney: ", enoughMoney);

//check what happens with invalid text
console.log(Number("ten")); // NaN, cause "ten" cannot be converted to a number