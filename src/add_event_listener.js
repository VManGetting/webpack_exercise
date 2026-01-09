import {tabMenu} from "./tab_menu.js";

export function addingEventListener() {  
    console.log("in addingEventListner() function.");
    let i;
    const addButtons = document.getElementsByClassName("menu_buttons");
    for(i = 0; i < addButtons.length; i++) {
        console.log("in adding button loop: " + i);
        console.log("getting id name: " + addButtons[i].id);
        addButtons[i].addEventListener("click", tabMenu);
    };
    //console.log("button name: " + addButtons[0].className);
    //return addButtons.addEventListener("click", tabMenu);
}