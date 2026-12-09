let currentInventory = 3;
let targetInventory = 10;
console.log("Restocking Milk..."); // this will display a message indicating that milk is being restocked
while (currentInventory < targetInventory) { // this is a while loop that will continue to run as long as currentInventory is less than targetInventory
    currentInventory++; // this increments the current inventory by 1 each time the loop runs
    console.log(currentInventory); // this will display the current inventory count
}
console.log("Inventory restocking complete!"); // this will display this message.