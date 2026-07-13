// ==========================================================
// AI Nutrition Agent
// IBM watsonx.ai + Granite
// JavaScript Part 1
// ==========================================================

// ---------- Form ----------
const form = document.getElementById("nutritionForm");

// ---------- Personal ----------
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");

// ---------- Height ----------
const heightUnit = document.getElementById("heightUnit");

const heightCM = document.getElementById("heightCM");
const heightFT = document.getElementById("heightFT");

const heightInput = document.getElementById("height");
const feetInput = document.getElementById("feet");
const inchInput = document.getElementById("inches");

// ---------- Weight ----------
const weightInput = document.getElementById("weight");
const weightUnit = document.getElementById("weightUnit");

// ---------- Lifestyle ----------
const activityInput = document.getElementById("activity");
const goalInput = document.getElementById("goal");

// ---------- Summary ----------
const bmiValue = document.getElementById("bmiValue");
const bmiStatus = document.getElementById("bmiStatus");
const calorieValue = document.getElementById("calorieValue");
const waterValue = document.getElementById("waterValue");

// ---------- AI ----------
const loadingOverlay = document.getElementById("loadingOverlay");
const loadingText = document.getElementById("loading-text");
const aiResult = document.getElementById("aiResult");

// ---------- Loading Messages ----------

const loadingMessages = [

"🧠 Analyzing body measurements...",

"🥗 Understanding your lifestyle...",

"💧 Calculating hydration needs...",

"🔥 Estimating calorie requirements...",

"🤖 IBM Granite AI is generating recommendations..."

];

let loadingInterval;
// ==========================================================
// Height Unit Switch
// ==========================================================

heightUnit.addEventListener("change", function () {

    if (heightUnit.value === "cm") {

        heightCM.style.display = "block";
        heightFT.style.display = "none";

    }

    else {

        heightCM.style.display = "none";
        heightFT.style.display = "block";

    }

    calculateBMI();

});

// ==========================================================
// Convert Height to Meters
// ==========================================================

function getHeightInMeters() {

    if (heightUnit.value === "cm") {

        let cm = parseFloat(heightInput.value);

        if (isNaN(cm) || cm <= 0) return null;

        return cm / 100;

    }

    else {

        let feet = parseFloat(feetInput.value) || 0;

        let inches = parseFloat(inchInput.value) || 0;

        let totalInches = (feet * 12) + inches;

        if (totalInches <= 0) return null;

        return totalInches * 0.0254;

    }

}

// ==========================================================
// Convert Weight to KG
// ==========================================================

function getWeightInKg() {

    let weight = parseFloat(weightInput.value);

    if (isNaN(weight) || weight <= 0) return null;

    if (weightUnit.value === "lbs") {

        weight = weight * 0.453592;

    }

    return weight;

}

// ==========================================================
// Calculate BMI
// ==========================================================

function calculateBMI() {

    const height = getHeightInMeters();

    const weight = getWeightInKg();

    if (!height || !weight) {

        bmiValue.innerHTML = "--";
        bmiStatus.innerHTML = "Waiting...";
        calorieValue.innerHTML = "--";
        waterValue.innerHTML = "--";

        return;

    }

    const bmi = weight / (height * height);

    bmiValue.innerHTML = bmi.toFixed(1);

    if (bmi < 18.5) {

        bmiStatus.innerHTML = "🔵 Underweight";

    }

    else if (bmi < 25) {

        bmiStatus.innerHTML = "🟢 Healthy";

    }

    else if (bmi < 30) {

        bmiStatus.innerHTML = "🟠 Overweight";

    }

    else {

        bmiStatus.innerHTML = "🔴 Obese";

    }

    calculateCalories(weight);

}
// ==========================================================
// Calories & Water
// ==========================================================

function calculateCalories(weightKg){

    let calories = 2000;

    switch(activityInput.value){

        case "Sedentary":
            calories = 1800;
            break;

        case "Lightly Active":
            calories = 2200;
            break;

        case "Moderately Active":
            calories = 2500;
            break;

        case "Very Active":
            calories = 2900;
            break;

        case "Athlete":
            calories = 3300;
            break;

    }

    if(goalInput.value==="Weight Loss"){

        calories -= 400;

    }

    else if(goalInput.value==="Weight Gain"){

        calories += 400;

    }

    calorieValue.innerHTML = calories + " kcal";

    waterValue.innerHTML = (weightKg * 0.035).toFixed(1) + " L";

}

// ==========================================================
// Live Updates
// ==========================================================

heightInput.addEventListener("input", calculateBMI);

feetInput.addEventListener("input", calculateBMI);

inchInput.addEventListener("input", calculateBMI);

weightInput.addEventListener("input", calculateBMI);

weightUnit.addEventListener("change", calculateBMI);

activityInput.addEventListener("change", calculateBMI);

goalInput.addEventListener("change", calculateBMI);

// ==========================================================
// Loading Animation
// ==========================================================

function startLoading(){

    loadingOverlay.style.display="flex";

    let index = 0;

    loadingText.innerHTML = loadingMessages[index];

    loadingInterval = setInterval(function(){

        index++;

        if(index < loadingMessages.length){

            loadingText.innerHTML = loadingMessages[index];

        }

    },1500);

}

function stopLoading(){

    clearInterval(loadingInterval);

    loadingOverlay.style.display="none";

}

// ==========================================================
// Form Submit (Temporary)
// ==========================================================

form.addEventListener("submit",function(e){

    e.preventDefault();

    startLoading();

    setTimeout(function(){

        stopLoading();

        aiResult.innerHTML=`

<div class="alert alert-success">



<p>

</p>

</div>

`;

    },6000);

});

// ==========================================================
// Initial State
// ==========================================================

calculateBMI();