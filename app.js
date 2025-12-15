document.getElementById("bill")
function Newbill() {
    InputElement = prompt("Rekeningnaam:");
    if (InputElement != null && InputElement != "") {
        const newDiv = document.createElement("div");
        newDiv.className = "block";
        const newH2 = document.createElement("h2");
        const h2Text = document.createTextNode(InputElement);
        newH2.appendChild(h2Text);
        newH2.className = "textContent";
        
        const h2_2 = document.createElement("h2");
        h2_2.textContent = "Uw totaal:";
        h2_2.className = "textContent";
        
        const h2_3 = document.createElement("h2");
        h2_3.textContent = "€0";
        h2_3.className = "textContent";
        
        newDiv.appendChild(newH2);
        newDiv.appendChild(h2_2);
        newDiv.appendChild(h2_3);
        const container = document.querySelector(".container");
        container.appendChild(newDiv);
    } 
}


