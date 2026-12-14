let inventory = ['tamagotchi', 'fall out boy cd', 'rolling stone magazine', 'xteink e-reader', 'gta6 game']; // this is an array of items in the store
console.log("Store Inventory"); // this will display the heading that introduces the store inventory
for (let i = 0; i < inventory.length; i++) { // this is a for loop that will iterate through the inventory array. the loop stops because at some point i will be 5 and i is supposed to be less than 5. when this is no longer true, the action will be to stop.
  console.log(inventory[i]); // this will display each item in the inventory array
} 

