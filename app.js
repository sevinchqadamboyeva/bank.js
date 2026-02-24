let ism = "Sevinch";
let balans = 50000;
let yechish = 20000;

console.log("Mijoz:", ism);
console.log("Boshlang‘ich balans:", balans);

if (yechish <= balans) {
  balans = balans - yechish;
  console.log("Pul yechildi:", yechish);
} else {
  console.log("Balans yetarli emas");
}

console.log("Qolgan balans:", balans);
console.log("Operatsiya tugadi");