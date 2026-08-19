// ============================
// NovaPlay Multi Account System
// ============================


function getAccounts(){

    return JSON.parse(
        localStorage.getItem("accounts")
    ) || [];

}




function saveAccounts(accounts){

    localStorage.setItem(
        "accounts",
        JSON.stringify(accounts)
    );

}




// Create account

function createUser(username,password){


    let accounts = getAccounts();



    let exists = accounts.find(
        user => user.username === username
    );



    if(exists){

        return false;

    }



    accounts.push({

        username: username,
        password: password

    });



    saveAccounts(accounts);



    return true;


}







// Login

function loginUser(username,password){


    let accounts = getAccounts();



    let user = accounts.find(

        user =>

        user.username === username &&
        user.password === password

    );




    if(user){


        localStorage.setItem(
            "currentUser",
            username
        );


        return true;


    }



    return false;


}







// Check login

function isLoggedIn(){


    return localStorage.getItem(
        "currentUser"
    ) !== null;


}






// Protect games

function requireLogin(){


    if(!isLoggedIn()){


        alert(
        "🔒 Login required!"
        );


        location.href =
        "login.html";


        return false;


    }


    return true;


}







// Current user

function getUsername(){


    return localStorage.getItem(
        "currentUser"
    );


}







// Logout

function logout(){


    localStorage.removeItem(
        "currentUser"
    );


    location.href =
    "login.html";


}






// Navbar update

function updateUserNavbar(){


    let link =
    document.getElementById(
        "loginLink"
    );



    if(link && isLoggedIn()){


        link.innerHTML =
        "👤 " + getUsername();


        link.href =
        "profile.html";


    }


}




updateUserNavbar();