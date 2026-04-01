let addPopupButton=document.getElementById("add-popup-btn");
let popupOverlay=document.querySelector(".popup-overlay");
let popupBox=document.querySelector(".popup-box");
let cancelPopup=document.getElementById("cancel-popup");
let container=document.querySelector(".container");
let addBookButton=document.getElementById("add-book");
let titleInput=document.getElementById("title");
let authorInput=document.getElementById("author");
let descriptionInput=document.getElementById("description");

addPopupButton.addEventListener("click",function(){
    popupOverlay.style.display="block";
    popupBox.style.display="block";
});

cancelPopup.addEventListener("click",function(event){
    event.preventDefault();
    popupOverlay.style.display="none";
    popupBox.style.display="none";
});

addBookButton.addEventListener("click",function(event){
    event.preventDefault();
    let div=document.createElement("div");
    let closeButton=document.createElement("button");
    div.setAttribute("class","book-container");
    div.innerHTML=`
            <h2>${titleInput.value}</h2>
            <h5>${authorInput.value}</h5>
            <p>${descriptionInput.value}</p>
            <button onclick="deleteBook(event)">Delete</button>
    `;
    container.appendChild(div);
    popupOverlay.style.display="none";
    popupBox.style.display="none";
    container.appendChild(div);
});

function deleteBook(event){
     event.target.parentElement.remove();
}