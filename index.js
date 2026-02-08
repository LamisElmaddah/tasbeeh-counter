let countEl = document.getElementById("count-el");
let tasbeehEl = document.getElementById("tasbeeh-el");
let hamdEl = document.getElementById("hamd-el");
let greatestEl = document.getElementById("greatest-el");
let tawheedEl = document.getElementById("tawheed-el");
let istghfarEl = document.getElementById("istghfar-el");
let count = 0;
function increment(){
 count += 1;
 countEl.textContent = count;
}
function tasbeeh(){
let subhanAllah   = "SubhanAllah   " + count + " ";
 tasbeehEl.textContent += subhanAllah  ;
 countEl.textContent = 0;
 count = 0;
}
function hamd(){
let elhamdulillah  = "Elhamdulillah  " + count + " ";
 hamdEl.textContent += elhamdulillah ;
 countEl.textContent = 0;
 count = 0;
}
function greatest(){
let allahuAkbar  = "Allahu Akbar " + count + " ";
 greatestEl.textContent += allahuAkbar ;
 countEl.textContent = 0;
 count = 0;
}
function tawheed(){
let laIllahIlaAllah  = "La ilah illAllah " + count + " ";
 tawheedEl.textContent += laIllahIlaAllah ;
 countEl.textContent = 0;
 count = 0;
}
function istghfar(){
let astaghfirullah   = "Astaghfirullah " + count + " ";
 istghfarEl.textContent += astaghfirullah  ;
 countEl.textContent = 0;
 count = 0;
}