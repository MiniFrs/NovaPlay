// =============================
// NovaPlay App.js
// =============================


// =============================
// DARK / LIGHT MODE
// =============================


const themeButton = document.getElementById("themeToggle");


let savedTheme = localStorage.getItem("theme");



if(savedTheme === "light"){

    document.body.classList.add("light");

}



function updateThemeButton(){

    if(!themeButton) return;


    if(document.body.classList.contains("light")){

        themeButton.innerHTML = "☀️";

    }

    else{

        themeButton.innerHTML = "🌙";

    }

}



updateThemeButton();





if(themeButton){


themeButton.addEventListener("click", function(){


    document.body.classList.toggle("light");



    if(document.body.classList.contains("light")){


        localStorage.setItem(
            "theme",
            "light"
        );


    }

    else{


        localStorage.setItem(
            "theme",
            "dark"
        );


    }



    updateThemeButton();



});


}