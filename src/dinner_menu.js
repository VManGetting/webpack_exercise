import "./styles.css";
import dinnerPic from "./dinner.jpg";

//tab content
function createDinnerMenu(idName, className, imgSrc, imgAlt, mealContent) {
    console.log("inside createDinnerMenu");


    /*
    const idName = idName;
    const className = className;
    const imgSrc = imgSrc;
    const imgAlt = imgAlt;
    const mealContent = mealContent;

    */

    const mainContainer = document.getElementById("myContent");

    //setting the div container
    const myDiv = document.createElement("div");  //creating a new div= 
    const myImg = document.createElement("img");

    myDiv.innerHTML ="<h1>dinner</h1>";  //setting the inner text of the div
    myDiv.setAttribute("id", "dinner"); //adding an id
    myDiv.setAttribute("className","nenu_content");  //adding a classname
    myDiv.textContent = "Complete your day with a nice fulfilling dinner to end the day and enjoy your accomplishments...";  
    mainContainer.appendChild(myDiv);

    //setting the dinner menu content
    myImg.src = dinnerPic;   //"path/to/breakfast_img.jpg"; //setting the source  --TODO this will be replaced with imgSrc
    myImg.alt = "image of steak, lasagna, pizza, and cold ice tea...";  //"image of eggs, sausage, hashbrowns, and hot steaming coffee..."; //TODO this will be replaced with imgAlt
    myDiv.appendChild(myImg);  //adding img to div

    //createDinnerMenu("dinner", "menu_content", "path/to/dinner_img.jpg", "image of steak, lasagna, pizza, and cold ice tea...", "Complete your day with a nice fulfilling dinner to end the day and enjoy your accomplishments...");  //TODO - I can have these as variables content before calling this function or add to function call

}
    

export {createDinnerMenu};
