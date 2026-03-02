filterSelection("all")

function filterSelection(category){

let images = document.getElementsByClassName("image")

for(let i = 0; i < images.length; i++){

images[i].style.display = "none"

if(category == "all"){

images[i].style.display = "block"

}

else if(images[i].classList.contains(category)){

images[i].style.display = "block"

}

}

}