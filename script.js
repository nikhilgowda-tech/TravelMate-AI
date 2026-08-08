/*=====================================================

        AI TRAVEL PLANNER
        JavaScript Version 2.0

======================================================*/


/*=====================================================

                DOM ELEMENTS

======================================================*/

const landingScreen = document.getElementById("landingScreen");
const questionScreen = document.getElementById("questionScreen");
const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");

const destinationStep = document.getElementById("destinationStep");
const daysStep = document.getElementById("daysStep");
const budgetStep = document.getElementById("budgetStep");

const destinationInput = document.getElementById("destinationInput");
const daysInput = document.getElementById("daysInput");
const budgetInput = document.getElementById("budgetInput");

const progressFill = document.getElementById("progressFill");
const stepText = document.getElementById("stepText");

const loadingMessage = document.getElementById("loadingMessage");


/*=====================================================

                RESULT ELEMENTS

======================================================*/

const destinationBanner = document.getElementById("destinationBanner");

const hotelContainer = document.getElementById("hotelContainer");

const foodContainer = document.getElementById("foodContainer");

const placeContainer = document.getElementById("placeContainer");

const budgetContainer = document.getElementById("budgetContainer");

const timelineContainer = document.getElementById("timelineContainer");

const tipsContainer = document.getElementById("tipsContainer");

const bestTimeContainer = document.getElementById("bestTimeContainer");

const copyButton = document.getElementById("copyButton");

const printButton = document.getElementById("printButton");

const planAgainButton = document.getElementById("planAgainButton");


/*=====================================================

                VARIABLES

======================================================*/

let currentStep = 1;

let tripData = {

    destination: "",

    days: "",

    budget: ""

};


/*=====================================================

            SCREEN FUNCTIONS

======================================================*/

function hideAllScreens() {

    document.querySelectorAll(".screen").forEach(screen => {

        screen.classList.remove("active");

    });

}

function showScreen(screen) {

    hideAllScreens();

    screen.classList.add("active");

}


/*=====================================================

            STEP FUNCTIONS

======================================================*/

function hideSteps() {

    destinationStep.classList.remove("active-step");

    daysStep.classList.remove("active-step");

    budgetStep.classList.remove("active-step");

}

function updateStep() {

    hideSteps();

    if (currentStep === 1) {

        destinationStep.classList.add("active-step");

        progressFill.style.width = "33%";

        stepText.innerHTML = "Step 1 of 3";

        backButton.style.visibility = "hidden";

        nextButton.innerHTML = "Next →";

    }

    if (currentStep === 2) {

        daysStep.classList.add("active-step");

        progressFill.style.width = "66%";

        stepText.innerHTML = "Step 2 of 3";

        backButton.style.visibility = "visible";

        nextButton.innerHTML = "Next →";

    }

    if (currentStep === 3) {

        budgetStep.classList.add("active-step");

        progressFill.style.width = "100%";

        stepText.innerHTML = "Step 3 of 3";

        backButton.style.visibility = "visible";

        nextButton.innerHTML = "Generate Trip ✨";

    }

}
/*=====================================================

            START BUTTON

======================================================*/

startButton.addEventListener("click", () => {

    currentStep = 1;

    updateStep();

    showScreen(questionScreen);

});


/*=====================================================

            BACK BUTTON

======================================================*/

backButton.addEventListener("click", () => {

    if (currentStep > 1) {

        currentStep--;

        updateStep();

    }

});


/*=====================================================

            NEXT BUTTON

======================================================*/

nextButton.addEventListener("click", () => {

    if (currentStep === 1) {

        if (destinationInput.value.trim() === "") {

            alert("Please enter a destination.");

            return;

        }

        tripData.destination = destinationInput.value.trim();

        currentStep++;

        updateStep();

        return;

    }

    if (currentStep === 2) {

        if (daysInput.value === "" || Number(daysInput.value) <= 0) {

            alert("Enter valid number of days.");

            return;

        }

        tripData.days = daysInput.value;

        currentStep++;

        updateStep();

        return;

    }

    if (currentStep === 3) {

        if (budgetInput.value === "" || Number(budgetInput.value) <= 0) {

            alert("Enter a valid budget.");

            return;

        }

        tripData.budget = budgetInput.value;

        generateTrip();

    }

});


/*=====================================================

            INITIALIZE

======================================================*/

updateStep();
/*=====================================================

                GENERATE TRIP

======================================================*/

async function generateTrip() {

    showScreen(loadingScreen);

    animateLoading();

    try {

        const response = await fetch("/generate", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                destination: tripData.destination,

                days: tripData.days,

                budget: tripData.budget

            })

        });

        const data = await response.json();

        displayTrip(data);

    }

    catch(error){

        console.error(error);

        alert("Unable to generate trip.");

        showScreen(questionScreen);

    }

}
/*=====================================================

                LOADING ANIMATION

======================================================*/

function animateLoading(){

    const messages=[

        "🔍 Finding beautiful destinations...",

        "🏨 Searching hotels...",

        "🍛 Looking for famous food...",

        "📍 Finding attractions...",

        "📅 Preparing itinerary...",

        "💰 Calculating budget...",

        "✨ Almost Ready..."

    ];

    let i=0;

    loadingMessage.innerHTML=messages[0];

    const interval=setInterval(()=>{

        i++;

        if(i<messages.length){

            loadingMessage.innerHTML=messages[i];

        }

        else{

            clearInterval(interval);

        }

    },700);

}
/*=====================================================

                DISPLAY TRIP

======================================================*/

function displayTrip(data){

    showScreen(resultScreen);

    renderBanner(data);

    renderHotels(data);

    renderFood(data);

    renderPlaces(data);

    renderBudget(data);

    renderTimeline(data);

    renderTips(data);

    renderBestTime(data);

    createConfetti();

}
/*=====================================================

                DESTINATION BANNER

======================================================*/

function renderBanner(data){

destinationBanner.innerHTML=`

<h1>${data.destination}</h1>

<h3>🇮🇳 Incredible India</h3>

<p>

${data.days} Day Trip

&nbsp;&nbsp; • &nbsp;&nbsp;

Budget ₹${data.total_budget}

</p>

`;

}
/*=====================================================

                HOTELS

======================================================*/

function renderHotels(data){

hotelContainer.innerHTML="";

const hotels=[

["Budget Hotel",data.hotels.budget],

["Mid-range Hotel",data.hotels.mid],

["Luxury Hotel",data.hotels.luxury]

];

hotels.forEach(h=>{

hotelContainer.innerHTML+=`

<div class="hotel-item">

<h3>${h[0]}</h3>

<strong>${h[1]}</strong>

</div>

`;

});

}
/*=====================================================

                FOOD

======================================================*/

function renderFood(data){

foodContainer.innerHTML="";

data.food.forEach(item=>{

foodContainer.innerHTML+=`

<div class="food-chip">

${item}

</div>

`;

});

}
/*=====================================================

                PLACES

======================================================*/

function renderPlaces(data){

placeContainer.innerHTML="";

data.attractions.forEach(place=>{

placeContainer.innerHTML+=`

<div class="place-item">

📍 ${place}

</div>

`;

});

}
/*=====================================================

                BEST TIME

======================================================*/

function renderBestTime(data){

    bestTimeContainer.innerHTML = `
        <div class="best-time">
            🌤 ${data.best_time}
        </div>
    `;

}


/*=====================================================

                TRAVEL TIPS

======================================================*/

function renderTips(data){

    tipsContainer.innerHTML = `
        <div class="tip-box">
            ${data.travel_tips}
        </div>
    `;

}


/*=====================================================

                BUDGET

======================================================*/

function renderBudget(data){

    budgetContainer.innerHTML = "";

    const budget = data.budget_breakdown;

    for(const key in budget){

        budgetContainer.innerHTML += `

        <div class="budget-row">

            <div class="budget-label">

                <span>${key}</span>

                <span>${budget[key]}</span>

            </div>

            <div class="budget-track">

                <div class="budget-fill"
                     style="width:80%">

                </div>

            </div>

        </div>

        `;

    }

}
    /*=====================================================

                TIMELINE

======================================================*/

function renderTimeline(data){

    timelineContainer.innerHTML = "";


    data.itinerary.forEach((day)=>{


        let activitiesHTML = "";


        day.activities.forEach(activity=>{


            activitiesHTML += `

            <li>

                ✨ ${activity}

            </li>

            `;


        });



        timelineContainer.innerHTML += `


        <div class="timeline">


            <div class="timeline-item">


                <h3>

                    Day ${day.day}

                </h3>



                <h4>

                    ${day.title}

                </h4>



                <ul>

                    ${activitiesHTML}

                </ul>



            </div>


        </div>


        `;


    });


}
    /*=====================================================

                COPY PLAN

======================================================*/

copyButton.addEventListener("click",()=>{

    let text = destinationBanner.innerText;

    text += "\n\nHotels\n";

    text += hotelContainer.innerText;

    text += "\n\nFood\n";

    text += foodContainer.innerText;

    text += "\n\nPlaces\n";

    text += placeContainer.innerText;

    text += "\n\nBudget\n";

    text += budgetContainer.innerText;

    text += "\n\nTimeline\n";

    text += timelineContainer.innerText;

    text += "\n\nTravel Tips\n";

    text += tipsContainer.innerText;

    navigator.clipboard.writeText(text);

    alert("Trip copied successfully!");

});
/*=====================================================

                PRINT

======================================================*/

printButton.addEventListener("click",()=>{

    window.print();

});
/*=====================================================

                PLAN AGAIN

======================================================*/

planAgainButton.addEventListener("click",()=>{

    destinationInput.value="";

    daysInput.value="";

    budgetInput.value="";

    currentStep=1;

    updateStep();

    showScreen(landingScreen);

});
/*=====================================================

                CONFETTI

======================================================*/

function createConfetti(){

    const colors=[

        "#00d4ff",

        "#7c3aed",

        "#ffb703",

        "#ffffff"

    ];

    for(let i=0;i<80;i++){

        const confetti=document.createElement("div");

        confetti.className="confetti";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.background=colors[
            Math.floor(Math.random()*colors.length)
        ];

        confetti.style.animationDuration=
            (3+Math.random()*2)+"s";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },5000);

    }

}
/*=====================================================

        ENTER KEY SUPPORT

======================================================*/

document.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        if(questionScreen.classList.contains("active")){

            nextButton.click();

        }

    }

});



/*=====================================================

        BUTTON LOADING EFFECT

======================================================*/

function buttonLoading(button){

    const originalText = button.innerHTML;

    button.innerHTML = "⏳ Generating...";

    button.disabled = true;


    setTimeout(()=>{

        button.innerHTML = originalText;

        button.disabled = false;

    },3000);

}



nextButton.addEventListener("click",()=>{

    if(currentStep===3){

        buttonLoading(nextButton);

    }

});



/*=====================================================

        SMOOTH RESULT ANIMATION

======================================================*/

function animateCards(){

    const cards=document.querySelectorAll(".glass-card");


    cards.forEach((card,index)=>{


        card.style.opacity="0";


        setTimeout(()=>{

            card.style.opacity="1";

            card.style.transform="translateY(0)";


        },index*150);


    });

}



/*=====================================================

        SEARCH INPUT EFFECT

======================================================*/

const inputs=document.querySelectorAll("input");


inputs.forEach(input=>{


    input.addEventListener("focus",()=>{


        input.parentElement.classList.add("input-focus");


    });



    input.addEventListener("blur",()=>{


        input.parentElement.classList.remove("input-focus");


    });


});



/*=====================================================

        VALIDATE BUDGET FORMAT

======================================================*/

function formatCurrency(value){


    return Number(value).toLocaleString("en-IN");


}



/*=====================================================

        PREVENT EMPTY API REQUEST

======================================================*/

function validateTrip(){


    if(

        tripData.destination === "" ||

        tripData.days === "" ||

        tripData.budget === ""

    ){

        return false;

    }


    return true;

}



/*=====================================================

        CONNECTION CHECK

======================================================*/

window.addEventListener("load",()=>{


    console.log(

        "🌍 AI Travel Planner Loaded Successfully"

    );


});



/*=====================================================

        FINAL INITIALIZATION

======================================================*/

updateStep();
