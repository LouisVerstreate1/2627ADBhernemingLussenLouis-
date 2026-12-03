// Je ken de uiterste basis - van zodra het iets moeilijker wordt slaag je er niet in om
// de opgave tot een goed resultaat te brengen of haak je af.

//oef1 ok
const leeftijd = 16;
if (leeftijd > 18) {
  console.log("Toegang toegestaan");
} else {
  console.log("Toegang geweigerd");
}
//oef2 ok
const getal = 0;
if (getal > 0) {
  console.log("positief");
} else if (getal < 0) {
  console.log("negatief");
} else {
  console.log("exact`0");
}
// oef3?
// oef4?

//oef5 ok
const score = 19;
if (score >= 18) {
  console.log("grote onderscheiding");
} else if (score >= 14) {
  console.log("onderscheiding");
} else if (score >= 10) {
  console.log("voldoende");
} else {
  console.log("onvoldoende");
}
//oef6 ok
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

//oef7  NIET OK - verkeerde print
for (let i = 10; i >= 1; i--) {
  console.log(i + "Lancering!");
}
const number = 6;

//oef9 Niet afgewerkt
for (let i = 0; i <= 20; i + 2) {
  console.log(i);
}
