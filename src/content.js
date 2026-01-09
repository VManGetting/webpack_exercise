import "./styles.css";

export function myComponent() {
    console.log("inside: myComponent()");
    const myContent = document.getElementById("content");
    //adding text to the content using innerHTML
    myContent.textContent = 'This restaraunt is to satiate your hunger needs.  We aim to please your pallets and to keep you returning with our reasonable prices and rotating menu of locally sources food....please enjoy Sucka!!!.';
    return document.body.appendChild(myContent);
};

//export {myComponent};