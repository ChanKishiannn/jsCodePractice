const lightBtn = document.getElementById("toggleBtn");
const lightMode = document.getElementById("lightBulb");


lightBtn.addEventListener("click", function(event){

    if(lightMode.style.backgroundColor == "yellow"){
        lightMode.style.backgroundColor = "#555";
        lightBtn.textContent = "Turn On"
    }else{
        lightMode.style.backgroundColor = "yellow";
        lightBtn.textContent = "Turn Off"
    }
    
});
