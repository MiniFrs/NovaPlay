const library =
document.getElementById("libraryGames");


const count =
document.getElementById("count");



count.innerText =
games.length + " Games Available";



games.forEach(game=>{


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

<small>
${game.category}
</small>

`;



card.onclick=()=>{

window.location.href =
"game.html?game=" + game.file;

};



library.appendChild(card);


});