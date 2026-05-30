//selecting elements box, overlay, add book button, cancel button
var popupoverley = document.querySelector('.popup-overlay');
var popupbox = document.querySelector('.popup-box');
var addpopupbutton = document.getElementById("add-popup-button");


addpopupbutton.addEventListener("click", function(){
    popupoverley.style.display = "block";
    popupbox.style.display = "block";
}
);



var cancelpopupbutton = document.getElementById("cancel-popup");
cancelpopupbutton.addEventListener("click", function(){
    event.preventDefault();
    popupoverley.style.display = "none";
    popupbox.style.display = "none";
});




//selecting the container, book-container, book-title-input, book-author-input, book-description-input.
var container = document.querySelector('.container');
var bookcontainer = document.querySelector('.book-container');
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("book-author-input");
var bookdescriptioninput = document.getElementById("book-description-input");
var addbookbutton = document.getElementById("add-book");

addbookbutton.addEventListener("click", function(){
    event.preventDefault();
    var div = document.createElement("div");
    div.setAttribute("class", "book-container");
    div.innerHTML=`<h2>${booktitleinput.value}</h2><br>
            <h5>${bookauthorinput.value}</h5>
            <p>${bookdescriptioninput.value}</p>
            <button onclick="deletebook(event)">delete</button>`
    container.append(div);
    popupbox.style.display = "none";
    popupoverley.style.display = "none";
});

//function for deleting the book container
function deletebook(event){
    event.target.parentElement.remove();
}


// for that bommai
var yes = document.getElementById("yes");
var no = document.getElementById("no");
var ans = document.getElementById("answer-ques");
yes.addEventListener("click", function(){
    ans.style.display = "block";
    ans.textContent = "Good Job";
});
no.addEventListener("click", function(){
    ans.style.display = "block";
    ans.textContent = "No worries";
    ans.style.width = "100px";
});
