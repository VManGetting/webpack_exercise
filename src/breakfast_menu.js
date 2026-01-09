//tab content
import breakfastPic from "./breakfast.jpg";

function createBreakfastMenu() {
    console.log("inside of createBreakfastMenu");
    
    /*
    const breakfastId = breakfastId;
    const breakfastName = breakfastName;
    const breakfastImg = breakfastImg;
    const breakfastAlt = breakfastAlt;
    const breakfastContent = breakfastContent;

    */


    const idName = "breakfast";
    const className = "menu_content active";
    const imgSrc = breakfastPic;
    const imgAlt = "image of eggs, sausage, hashbrowns, and hot steaming coffee...";
    const mealContent = "This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.";

    const mainContainer = document.getElementById("myContent");

    //setting the div container
    const myDiv = document.createElement("div");  //creating a new div= 
    const myImg = document.createElement("img");

    /*
    <div class="menu_options" id="breakfast">
        <img src="imagePath.jpg" alt="image of eggs, sausage, hashbrowns, and hot steaming coffee...">
        <h1>Breakfast</h1>
        <p>This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.</p>
    </div>
    */

    myDiv.innerHTML ="<h1>breakfast</h1>";  //setting the inner text of the div
    myDiv.setAttribute("id", idName); //adding an id
    myDiv.setAttribute("className", className);  //adding a classname
    myDiv.textContent = mealContent;  //"This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.";  //TODO - this will be replaced with mealContent
    mainContainer.appendChild(myDiv);

    //setting the breakfast menu content
    myImg.src = imgSrc;   //"path/to/breakfast_img.jpg"; //setting the source  --TODO this will be replaced with imgSrc
    myImg.alt = imgAlt;  //"image of eggs, sausage, hashbrowns, and hot steaming coffee..."; //TODO this will be replaced with imgAlt
    console.log(myImg);
    myDiv.appendChild(myImg);  //adding img to div

    //createBreakfastMenu("breakfast", "menu_content", "path/to/breakfast_img.jpg", "image of eggs, sausage, hashbrowns, and hot steaming coffee...", "This is the yummy start to your day breakfast platter that will kick off your wonderful and productive day.");  //TODO - I can have these as variables content before calling this function or add to function call
    
}

export {createBreakfastMenu};
