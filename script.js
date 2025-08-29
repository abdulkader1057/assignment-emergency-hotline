// Heart Icons
const heartCounter = document.getElementById('heart-count');
const heartIcons = document.getElementsByClassName('heart-icon');

let count = 0;

for (let i = 0; i < heartIcons.length; i++) {
    heartIcons[i].addEventListener('click', function () {
        count++;
        heartCounter.innerText = count;
    });
}

// Coins
const coinCountEl = document.getElementById('coin-count');
const callHistoryEl = document.querySelector('.call-history');
const callButtons = document.getElementsByClassName('btn-call');

for (let i = 0; i < callButtons.length; i++) {
    callButtons[i].onclick = function () {
        let currentCoins = parseInt(coinCountEl.innerText);

        const card = callButtons[i].closest("div.bg-white");
        const serviceName = card.querySelector("h1").innerText;
        const serviceNumber = card.querySelector("h2").innerText;
        const date = new Date().toLocaleTimeString()

        if (currentCoins < 20) {
            alert("Not enough coins to make this call!");
            return;
        }

        alert("Calling " + serviceName + " at " + serviceNumber);

        coinCountEl.innerText = currentCoins - 20;

        const entry = document.createElement("div");
        
        entry.innerHTML = `
            <div class="flex justify-between items-center bg-[#fafafa]  mt-3 rounded-lg">
                <div class="p-2 ">
                    <h1 class="font-semibold w-42">${serviceName}</h1>
                    <h2 class="">${serviceNumber}</h2>
                </div>
                <div class="text-xs pr-1">${date}</div>
            </div>
                    
        `;
        callHistoryEl.appendChild(entry);
    };
}

const clearBtn = callHistoryEl.querySelector("button");
clearBtn.onclick = function () {
    while (callHistoryEl.children.length > 1) {
        callHistoryEl.removeChild(callHistoryEl.lastChild);
    }
};




const copyButtons = document.getElementsByClassName("copy-icon");

const copyCountEl = document.getElementById("copy-count");
let total = 0; 

for (let i = 0; i < copyButtons.length; i++) {
    copyButtons[i].addEventListener('click', function (){
        total++;
        copyCountEl.innerText = total;
    
        const card = this.closest(".nums");
        // const hotlineNumber = card.querySelectorAll(".number").innerText;
        const hotlineNumber = card.querySelector(".number").innerText;

    
        navigator.clipboard.writeText(hotlineNumber).then(() => {
      
            alert("Copied: " + hotlineNumber);
        });
    });
}
   
