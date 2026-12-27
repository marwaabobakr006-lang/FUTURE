// Edit dishes here: [name, price, ingredients]. Use [medium, large] for two sizes.
const menu = [
  { title: "Salads & Appetizers", image: "salads", items: [["Corn with Mayonnaise",100],["Red Cabbage",100],["Coleslaw",100],["Spicy Sauce Salad",100],["Turkish Salad",100],["Garlic Dip",100],["Hummus",75],["Mohanad Platter",450,"Vine leaves, musakhan rolls, kibbeh, cheese fingers"]] },
  { title: "Shawarma", image: "shawarma", items: [["Regular Farshouha",180],["Double Farshouha",220],["Shawarma Baguette",250],["Syrian Shawarma",380],["Shawarma Rocket Wrap",350],["Shawarma Safiha",400],["Arabi Shawarma",400],["Nabulsi Shawarma",450],["Shawarma Meal",380]] },
  { title: "Western Meals", image: "western", items: [["Chicken Pizza",[350,500],"Chicken, vegetables, olives, cheese"],["Scaloppine",[350,500],"Chicken breast, mushroom sauce, cheese"],["Barocci",[350,500],"Breaded chicken, spicy sauce, cheese"],["Crispiano",[350,500],"Chicken breast, hot sauce, cream, cheese"],["Cordon Bleu",[350,500],"Chicken breast, kofta with vegetables, mushroom sauce"],["Chicken Champignon",[350,500],"Chicken breast, mushroom sauce, cheese"],["Beef Fillet Stroganoff",[450,650],"Veal fillet, vegetables, white sauce"]] },
  { title: "Pies & Pizza", image: "pizza", items: [["Calzone",400],["Golden Pie",400],["Shredded Chicken Pie",400],["Vegetable Pizza",350],["Margherita Pizza",350],["Four Seasons Pizza",350]] },
  { title: "Grills", image: "grills", items: [["Mixed Grill",600],["Shish Meal",400],["Half Chicken",350],["Kebab Meal",300],["Grilled Veal Fillet",700],["Lamb Chops Meal",800]] },
  { title: "Oriental Dishes", image: "oriental", items: [["Half Chicken Mandi",500],["Half Chicken Musakhan",500],["Baladi Fattah",480],["Jordanian Mansaf",750],["Lamb Rib",1830],["Duck Mandi",750],["Freekeh Chicken",600],["Rotisserie Chicken",800],["Quarter Chicken Mandi",220]] },
  { title: "Drinks", image: "drinks", items: [["Soft Drink",60],["Mineral Water",35]] }
];

const price = p => `<span class="price">${p} EGP</span>`;
const nav = document.getElementById("nav");

menu.forEach((group, n) => {
  const sized = group.items.some(item => Array.isArray(item[1]));
  nav.insertAdjacentHTML("beforeend", `<a href="#s${n}">${group.title}</a>`);
  document.getElementById("menu").insertAdjacentHTML("beforeend", `
    <section id="s${n}" style="background-image:url('images/${group.image}.jpg')">
      <h2>${group.title}</h2>
      <ul class="list ${sized ? "sized" : ""}">
        ${sized ? '<li class="row labels"><span class="price">Medium</span><span class="price">Large</span></li>' : ""}
        ${group.items.map(([name, cost, info]) => `
          <li class="item">
            <div class="row"><span class="name">${name}</span><span class="dots"></span>${[cost].flat().map(price).join("")}</div>
            ${info ? `<p class="info">${info}</p>` : ""}
          </li>`).join("")}
      </ul>
    </section>`);
});

// Wave effect on the restaurant name
const brand = document.getElementById("brand");
brand.setAttribute("aria-label", brand.textContent);
let i = 0;
brand.innerHTML = brand.textContent.split(" ").map(word =>
  `<span class="word" aria-hidden="true">${[...word].map(c => `<span class="letter" style="animation-delay:${i++ * 0.05}s">${c}</span>`).join("")}</span>`
).join(" ");

// Reveal items one after another while scrolling
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const reveal = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, k) => {
      e.target.style.setProperty("--delay", `${k * 0.08}s`);
      e.target.classList.add("show");
      // remove the animation afterwards so the hover effect works
      e.target.addEventListener("animationend", () => { e.target.classList.remove("show"); e.target.style.opacity = 1; }, { once: true });
      reveal.unobserve(e.target);
    });
  });
  document.querySelectorAll(".item, section h2").forEach(el => reveal.observe(el));

  // Highlight the category on screen
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section").forEach(s => spy.observe(s));
}