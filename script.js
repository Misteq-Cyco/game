let startTime;

function startGame(){
    startTime = Date.now();

    setTimeout(()=>{alert("CLICK NOW!");},Math.random()*3000);
}

document.body.onclick = function(){let reaction = Date.now() - startTime;
    document.getElementById("result").innerText = "Reaction time: " + reaction + " ms";

}