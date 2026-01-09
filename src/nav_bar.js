export function addNavBar(buttonTitle, linkToURL) {
    //get nav element
    console.log("Inside addNavBar() function.");
    const navButton = document.getElementById("nav_bar");

    //create new list item
    const newListItem = document.createElement("li");
    const newButton = document.createElement("button");
    
    //set properties for button
    newButton.textContent = buttonTitle;
    newButton.className = "nav_button";
    newButton.onclick = function() {
        window.location.href= linkToURL; //action when button is clicked
    }

    newListItem.appendChild(newButton);
    console.log("adding a button to the list...");
    navButton.appendChild(newListItem);

    //return window.body.appendChild(navButton);


    /*
    const newButton1 = document.createElement("button");
    newButton1.textContent="Home1";

    const newButton2 = document.createElement("button");
    newButton2.textContent="Menu2";

    const newButton3 = document.createElement("button");
    newButton3.textContent="About3";

    const container = document.getElementById("nav_bar");

    container.appendChild(newButton1);
    console.log(container);

    container.appendChild(newButton2);
    console.log(container);

    container.appendChild(newButton3);
    console.log(container);

    return document.head.appendChild(container);

    */
};

//export {addNavBar};