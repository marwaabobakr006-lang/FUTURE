// FUTURE - Luxury Fashion Website
// Welcome Massage
console. log("Welcome to FUTURE Luxury Fashion");
//Navigation
console navLink = document.queryselectorAll("nav a")
navLink. forEach(function(link) {
link. addEventListener("click",function(){
  console. log("Navigation clicked");
});
});
//Explore Collection Button
const exploreButton = document.queryselector("btn");
if (explore) {
  exploreButton. addEventListener("click",function(){
    console. log("Welcome to FUTURE Collection");
  });
}//Scroll Effect
window. addEventListener("scroll",function(){
  const hearder = document. querySelector("header");
  if (header) {
    header. style. backgroundcolor = "#111111";
  }
});
