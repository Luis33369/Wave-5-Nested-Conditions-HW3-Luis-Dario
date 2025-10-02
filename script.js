// GOAL: Practice nested if/else and logical operators (&&, ||) to compute a shipping cost.
//
// RULES (example logic):
// - Base cost by country:
//   US → 5, CA → 7, OTHER → 10
// - Add by weight:
//   If weight > 5kg add 10, else if weight > 1kg add 5, else add 0
// - Express shipping adds 15 if selected
//
// STEP 1: GET ELEMENTS
// - select#country, input#weight, select#isExpress, button#calcBtn, p#result
//
// STEP 2: LISTEN FOR CLICK
// - Parse weight as Number; validate it.
// - Read isExpress selection ("yes"/"no") and country code.
//
// STEP 3: START WITH baseCost BY COUNTRY (if / else if / else)
// - If country === "US" → baseCost = 5
// - Else if country === "CA" → baseCost = 7
// - Else → baseCost = 10
//
// STEP 4: ADD WEIGHT SURCHARGE (nested conditions)
// - If weight > 5 → add 10
// - Else if weight > 1 → add 5
// - Else → add 0
//
// STEP 5: EXPRESS OPTION
// - If isExpress === "yes" → add 15
//
// STEP 6: DISPLAY TOTAL AS A NICE MESSAGE
//

const country = document.getElementById('country');
const weight = document.getElementById('weight');
const isExpress = document.getElementById('isExpress');
const calcBtn =document.getElementById('calcBtn');
const result = document.getElementById('result');


calcBtn.addEventListener('click', () => {
  let totalCost = 0;
  let weightValidation = weight.valueAsNumber;
  let expressValue = isExpress.value;
  let countryValue = country.value;
  let weightInput = weight.value;

  if (weightValidation && weightValidation >= 0.1 ) {
    totalCost = 
      (countryValue === 'US' ? 5 : countryValue === 'CA' ? 7 : 10) +
      (weightInput > 5 ? 10 : weightInput > 1 ? 5 : 0) + 
      (expressValue === 'yes' ? 15 : 0);
    result.innerHTML = `
      Shipping to: ${countryValue}<br>
      Weight (kg): ${weightInput}<br>
      Express shipping: ${expressValue}<br>
      Total shipping cost: ${totalCost}
    `;

  } else {
    result.textContent = 'Data invalid';
  }

});

//Testing inputs
// | #  | Country    | Weight input | Express | Expected (current code)       |
// | -- | ---------- | ------------ | ------- | ----------------------------- |
// | 1  | US         | 0.5          | no      | Total = **5**                 |
// | 2  | US         | 1            | no      | Total = **5**                 |
// | 3  | US         | 1.01         | no      | Total = **10**                |
// | 4  | US         | 5            | no      | Total = **10**                |
// | 5  | US         | 5.01         | no      | Total = **15**                |
// | 6  | US         | 2            | yes     | Total = **25** (5 + 5 + 15)   |
// | 7  | CA         | 0.8          | no      | Total = **7**                 |
// | 8  | CA         | 6            | yes     | Total = **32** (7 + 10 + 15)  |
// | 9  | MX (other) | 3            | no      | Total = **15** (10 + 5)       |
// | 10 | GB (other) | 7.2          | yes     | Total = **35** (10 + 10 + 15) |
//
