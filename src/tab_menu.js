//https://www.w3schools.com/howto/howto_js_tabs.asp

export function tabMenu() {  //tabElement is the tab id[0]
    console.log("Inside the tabMenu() function.");
    //console.log("name of the tab Element: " + idName);
    //const choseTheMenu = choseTheMenu;
    //const tabElement = tabElement;
    var i, menuButtons, menuContent;
    

    //get all tabs and hide them
    menuContent = document.getElementsByClassName("menu_content");  //was menu_buttons
    //menuContent = document.getElementById(idName);  //was menu_buttons
    //console.log("how many tabs: " + menuContent.classList[0]);
    for(i=0; i < menuContent.length; i++){
        console.log("which menu: "+ menuContent[i]);
        menuContent[i].style.display = "none";
    }

    //get the elements with tabElements and remove active
    menuButtons = document.getElementsByClassName("menu_buttons")
    for(i=0; i < menuButtons.length; i++){
        menuButtons[i].className = menuButtons[i].className.replace(" active", "");
    }

    //const idOfElement = document.getElementById(idName);
    //console.log("Getting element name inside tabMenu(): " + idOfElement.id);
    //const selectedID = event.target.id;
    //console.log("the selected ID to make active is: " + selectedID.id);

}