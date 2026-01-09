//menu tab
//import {tabMenu} from "./tab_menu.js";

export function menuMaker(nameTheTab, menuClass, idMenu){
    console.log("This is inside the menuMaker function....TODO");
    const menuButton = document.getElementById("menu_button");

    //create new list item for menu buttons
    const newMenuItem = document.createElement("li");
    const newMenuButton = document.createElement("button");

    //set button properties
    newMenuButton.textContent = nameTheTab;
    console.log("inside menuMaker, name of button is : " + nameTheTab);  //tab name
    newMenuButton.className = menuClass;
    console.log(menuClass);  //class name
    newMenuButton.id = idMenu;
    console.log(idMenu);  //id name
    //console.log(tabMenu);  //console log the tabMenu function
    //newMenuButton.addEventListener("click", tabMenu);  //taking out elements in the function
    //newMenuButton.addEventListener("click", tabMenu(" active", idMenu));  

    //adding a block style to each div
    //document.getElementById(idMenu).style.display = "block";

    newMenuItem.appendChild(newMenuButton);
    console.log("adding a new menu button to the list");
    console.log(newMenuItem);
    menuButton.appendChild(newMenuItem);


}

/*
    const nameTheTab = nameTheTab;
    const className = className;

    //console.log("in menuTab() making the tabs for: " + nameTab);
    //const menuTabs = document.getElementById("nav_bar");
    const menuDiv = document.getElementsByClassName("nav_bar");
    const menuListItems = document.createElement("li");
    const menuButton = document.createElement("button");
    menuButton.textContent = nameTheTab;  //setting the text in the tab
    menuButton.className = className;  //setting the class of the tab
    menuListItems.appendChild(menuButton);  // Adding the buttons to a list
    menuDiv.appendChild(menuListItems); //append the buttons to the div

}

//tab content
function tabContent(idName, className, imgSrc, imgAlt, mealContent) {
    const idName = idName;
    const className = className;
    const imgSrc = imgSrc;
    const imgAlt = imgAlt;
    const mealContent = mealContent;

    const mainContainer = document.getElementById("content");

    //setting the div container
    const myDiv = document.createElement("div");  //creating a new div= 
    const myImg = document.createElement("img");


    <div class="menu_options" id="breakfast">
        <img src="imagePath.jpg" alt="image of eggs, sausage, hashbrowns, and hot steaming coffee...">
        <h1>Breakfast</h1>
        <p>This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.</p>
    </div>


    //setting the breakfast menu content
    myImg.src = imgSrc;   //"path/to/breakfast_img.jpg"; //setting the source  --TODO this will be replaced with imgSrc
    myImg.alt = imgAlt;  //"image of eggs, sausage, hashbrowns, and hot steaming coffee..."; //TODO this will be replaced with imgAlt
    myDiv.appendChild(myImg);  //adding img to div

    myDiv.innerHTML ="<h1>breakfast</h1>";  //setting the inner text of the div
    myDiv.setAttribute("id", idName); //adding an id
    myDiv.setAttribute("className", className);  //adding a classname
    myDiv.textContent = mealContent;  //"This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.";  //TODO - this will be replaced with mealContent
    mainContainer.appendChild(myDiv);


    <div class="menu_options" id="lunch">
        <img src="imagePath.jpg" alt="image of hamburger, hotdog, salad, and coke...">
        <h1>Lunch</h1>
        <p>Lunch is also in important meal to get you through the mid day hump.  Fuel up to get you throug the rest of the day.,.</p>
    </div>
  

    //setting the lunch menu content
    myImg.src = "path/to/lunch_img.jpg"; //setting the source
    myImg.alt = "image of hamburger, hotdog, salad, and coke...";
    myDiv.appendChild(myImg);  //adding img to div


    myDiv.innerHTML ="<h1>lunch</h1>";  //setting the inner text of the div
    myDiv.setAttribute("id", idName); //adding an id
    myDiv.setAttribute("className", className);  //adding a classname
    myDiv.textContent = "Lunch is also in important meal to get you through the mid day hump.  Fuel up to get you throug the rest of the day...";
    mainContainer.appendChild(myDiv);

   
    <div class="menu_options" id="dinner">
        <img src="imagePath.jpg" alt="image of steak, lasagna, pizza, and cold ice tea...">
        <h1>Dinner</h1>
        <p>Complete your day with a nice fulfilling dinner to end the day and enjoy your accomplishments...</p>
    </div>


    //setting the dinner menu content
    myImg.src = "path/to/dinner_img.jpg"; //setting the source
    myImg.alt = "image of steak, lasagna, pizza, and cold ice tea...";
    myDiv.appendChild(myImg);  //adding img to div


    myDiv.innerHTML ="<h1>dinner</h1>";  //setting the inner text of the div
    myDiv.setAttribute("id", idName); //adding an id
    myDiv.setAttribute("className", className);  //adding a classname
    myDiv.textContent = "Complete your day with a nice fulfilling dinner to end the day and enjoy your accomplishments...";
    mainContainer.appendChild(myDiv);


}
*/