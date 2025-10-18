

console.clear();
console.log("=== Part 3 – Arrays ===");

//STEP 1
const favMovies1 = ["Home Alone", "Interstellar", "Night At The Museum", "Bruce Almighty", "Baby's Day Out"];
console.log("[1] Second movie:", favMovies1[1]);

//STEP 2
const movies2 = new Array(5);
movies2[0] = "Home Alone";
movies2[1] = "Interstellar";
movies2[2] = "Night At The Museum";
movies2[3] = "Bruce Almighty";
movies2[4] = "Baby's Day Out";
console.log("[2] First movie:", movies2[0]);

//STEP 3
const movies3 = movies2.slice();
movies3.splice(2, 0, "Whiplash"); //insert
console.log("[3] Length after insert:", movies3.length);

//STEP 4
const movies4 = ["Home Alone", "Interstellar", "Night At The Museum", "Bruce Almighty", "Baby's Day Out"];
delete movies4[0]; 
console.log("[4] After delete first:", movies4);

//STEP 5
const movies5 = [
  "Home Alone",
  "Interstellar",
  "Night At The Museum",
  "Bruce Almighty",
  "Baby's Day Out",
  "Whiplash",
  "Blade Runner 2049"
];
console.log("[5] For loop:");
for (let i = 0; i < movies5.length; i++) {
  console.log(i, movies5[i]);
}

//STEP 6
console.log("[6] for-in loop:");
for (const idx in movies5) {
  console.log(idx, movies5[idx]);
}

//STEP 7
console.log("[7] for-in over sorted view:");
const sorted = movies5.slice().sort();
for (const idx in sorted) {
  console.log(idx, sorted[idx]);
}

//STEP 8
const leastFavMovies = ["Movie I Regret 1", "Movie I Regret 2", "Movie I Regret 3"];
console.log("[8]\nMovies I like:\n");
for (const m of movies5) console.log(m);
console.log("\nMovies I regret watching:\n");
for (const m of leastFavMovies) console.log(m);

//STEP 9
const movies9 = movies5.concat(leastFavMovies);
const revSorted = movies9.slice().sort().reverse();
console.log("[9] Reverse sorted list:", revSorted);

//STEP 10
const lastItem = revSorted[revSorted.length - 1];
console.log("[10] Last item:", lastItem);


