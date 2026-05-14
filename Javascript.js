let gameOver = false;
var character = document.getElementById("character");
var obstacle = document.getElementById("obstacle");
var counter = 0;

document.addEventListener("click", jump);

function jump() {
    if (!character.classList.contains("Animate")) {
        character.classList.add("Animate");
        setTimeout(function () {
            character.classList.remove("Animate");
        }, 300);
    }
}

var checkDead = setInterval(function () {
	
	if (gameOver) return;
	
    let characterTop = parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    let obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));

    if (obstacleLeft < 31 && obstacleLeft > -21 && characterTop >= 230) {
		gameOver = true;
		obstacle.style.animation = "none";
        
	document.getElementById("gameOverScreen").style.display = "flex";
	document.getElementById("gameOverText").innerHTML =
		"GGWP here's your Score: " + Math.floor(counter / 100);
        obstacle.style.animation = "obstacle 2s infinite linear";
		
    } else {
        counter++;
        document.getElementById("scoreSpan").innerHTML = Math.floor(counter / 100);
		}
	document.getElementById("restartBtn").addEventListener("click", function(){

	gameOver = false;

	counter = 0;
	document.getElementById("scoreSpan").innerHTML = 0;

	document.getElementById("gameOverScreen").style.display = "none";

	obstacle.style.animation = "none";
	obstacle.offsetHeight;
	obstacle.style.animation = "obstacle 2s infinite linear";
});
}, 10);
