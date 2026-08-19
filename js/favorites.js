const container =
document.getElementById("favoriteGames");


let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];



games.forEach(game=>{


if(favorites.includes(game.file)){


let card =
document.createElement("div");


card.className="card";


card.innerHTML=`

<div class="cover">
${game.icon}
</div>

<h3>
${game.name}
</h3>

<p>
⭐ ${game.rating}
</p>

`;



card.onclick=()=>{

window.location.href =
"game.html?game=" + game.file;

};


container.appendChild(card);


}



});