import {myComponent} from "./content.js";
import {addNavBar} from "./nav_bar.js";
import {createBreakfastMenu} from "./breakfast_menu.js";
import {createLunchMenu} from "./lunch_menu.js";
import {createDinnerMenu} from "./dinner_menu.js";
import {menuMaker} from "./menu.js";
//import {tabMenu} from "./tab_menu.js";
import {addingEventListener} from "./add_event_listener.js";
import "./styles.css";

console.log("in: index.js");
addNavBar("Home", "/login");
console.log("running: addNavBar for Home");

addNavBar("Menu", "/menu");
console.log("running: addNavBar for Menu");

addNavBar("About", "/about");
console.log("running: addNavBar for About");

//creating the menu content
createBreakfastMenu();  //creating the breakfast menu
createLunchMenu();  //creating the lunch menu
createDinnerMenu();  //creating the dinner menu


//adding menu buttons
menuMaker("Breakfast Menu", "menu_buttons", "breakfast");  //button name, class name, id
console.log("adding breakfast menu button");
menuMaker("Lunch Menu", "menu_buttons", "lunch");  //tab name, class name, id
console.log("adding lunch menu button");
menuMaker("Dinner Menu", "menu_buttons", "dinner");  //tab name, class name, id
console.log("adding dinner menu button");

//implementing adding event listener function
addingEventListener();

//myComponent();
//console.log("running: myComponent");



/*
//making a menu tab with three menus:  breakfast, lunch, dinner
//entries include a tabName and className
console.log("...about to make the menu tabs");
menuMaker("breakfast", "menu_tab");
menuMaker("lunch", "menu_tab");
menuMaker("dinner", "menu_tab"); 


//making the tab content, need these elements: idName, className, imgSrc, imgAlt, mealContent
console.log("about to make the details for each tab content...");
tabContent("breakfast", "menu_content", "path/to/breakfast_img.jpg", "image of eggs, sausage, hashbrowns, and hot steaming coffee...", "This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.");  //TODO - I can have these as variables content before calling this function or add to function call
tabContent("lunch", "menu_content", "path/to/lunch_img.jpg", "image of hamburger, hotdog, salad, and coke...", "Lunch is also in important meal to get you through the mid day hump.  Fuel up to get you throug the rest of the day...");  //TODO - I can have these as variables content before calling this function or add to function call
tabContent("dinner", "menu_content", "path/to/dinner_img.jpg", "image of steak, lasagna, pizza, and cold ice tea...", "Complete your day with a nice fulfilling dinner to end the day and enjoy your accomplishments...");  //TODO - I can have these as variables content before calling this function or add to function call
*/


/*
//adding the nav bar
const newButton1 = document.createElement("button");
newButton1.textContent="Home1";

const newButton2 = document.createElement("button");
newButton2.textContent="Menu2";

const newButton3 = document.createElement("button");
newButton3.textContent="About3";

const container = document.getElementById("nav_bar");

container.appendChild(newButton1);

container.appendChild(newButton2);

container.appendChild(newButton3);

//adding the content
const myContent = document.getElementById("content");
//adding text to the content using innerHTML
myContent.textContent = 'This restaraunt is to satiate your hunger needs.  We aim to please your pallets and to keep you returning with our reasonable prices and rotating menu of locally sources food....please enjoy.';
*/