//import "./styles.css";
import lunchPic from "./lunch.jpg";

//tab content
function createLunchMenu() {
    console.log("inside createLunchMenu function.");

    /*
    const lunchId = lunchId;
    const lunchName = lunchName;
    const lunchImg = lunchImg;
    const lunchAlt = lunchAlt;
    const lunchContent = lunchContent;

    */


    const mainContainer = document.getElementById("myContent");

    //setting the div container
    const myDiv = document.createElement("div");  //creating a new div= 
    const myImg = document.createElement("img");


    myDiv.innerHTML ="<h1>lunch</h1>";  //setting the inner text of the div
    myDiv.setAttribute("id","lunch"); //adding an id
    myDiv.setAttribute("className", "menu_content");  //adding a classname
    myDiv.textContent = "Lunch is also in important meal to get you through the mid day hump.  Fuel up to get you throug the rest of the day..."; 
    mainContainer.appendChild(myDiv);

    //setting the lunch menu content
    myImg.src = lunchPic;   //"path/to/breakfast_img.jpg"; //setting the source  --TODO this will be replaced with imgSrc
    myImg.alt = "image of hamburger, hotdog, salad, and coke...";  //"image of eggs, sausage, hashbrowns, and hot steaming coffee..."; //TODO this will be replaced with imgAlt
    myDiv.appendChild(myImg);  //adding img to div

    /*  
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
    

    createLunchMenu("lunch", "menu_content", "path/to/lunch_img.jpg", "image of hamburger, hotdog, salad, and coke...", "Lunch is also in important meal to get you through the mid day hump.  Fuel up to get you throug the rest of the day...");  //TODO - I can have these as variables content before calling this function or add to function call

}
    */
}

export {createLunchMenu};
