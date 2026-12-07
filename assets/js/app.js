const products = [
  {id:"pollo",name:"Arepa de pollo",description:"Rellena de pollo desmechado.",price:8000,category:"arepas",tag:"CLÁSICA"},
  {id:"mechada",name:"Arepa mechada",description:"Carne de res desmechada, llena de sabor.",price:8000,category:"arepas",tag:"FAVORITA"},
  {id:"codorniz",name:"Huevos de codorniz",description:"Huevos de codorniz con acompañamiento amarillo.",price:8000,category:"arepas",tag:"ESPECIAL"},
  {id:"pabellon",name:"Arepa de pabellón",description:"Caraotas negras, carne mechada y queso blanco rallado.",price:10000,category:"arepas",tag:"DE LA CASA"},
  {id:"chorizo-bbq",name:"Chorizo encebollado BBQ",description:"Chorizo con cebolla en salsa barbecue.",price:8000,category:"arepas",tag:"INTENSA"},
  {id:"reina-pepiada",name:"Reina pepiada",description:"Pollo desmechado con aguacate.",price:8000,category:"arepas",tag:"TRADICIONAL"},
  {id:"jamon-queso",name:"Jamón y queso",description:"Jamón cocido y queso fundido.",price:8000,category:"arepas",tag:"CLÁSICA"},
  {id:"patacon",name:"Patacón",description:"Carne desmechada o pollo, salsas, queso, jamón y lechuga.",price:null,category:"otros",tag:"PARA COMPARTIR"},
  {id:"salchipapa",name:"Salchipapa",description:"Papas fritas, salchicha, salsas, queso y maíz.",price:null,category:"otros",tag:"ANTOJO"}
];
const money = value => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);
const grid = document.querySelector("#product-grid");
const toast = document.querySelector("#toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
function renderProducts(category="all"){
  const visible=products.filter(p=>category==="all"||p.category===category);
  grid.innerHTML=visible.map((p,index)=>`<article class="product-card" style="animation-delay:${index*65}ms"><div class="product-art"><span class="art-label">${p.tag}</span></div><div class="product-info"><div class="product-top"><h3>${p.name}</h3><span class="product-price">${p.price?money(p.price):"Consultar"}</span></div><p>${p.description}</p><button class="add-button" data-product="${p.id}">${p.price?"＋ AGREGAR AL PEDIDO":"CONSULTAR PRECIO ↗"}</button></div></article>`).join("");
}
document.querySelectorAll(".category-tab").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab").forEach(tab=>{tab.classList.remove("active");tab.setAttribute("aria-selected","false")});
  button.classList.add("active");button.setAttribute("aria-selected","true");renderProducts(button.dataset.category);
}));
grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-product]");if(!button)return;
  const product=products.find(item=>item.id===button.dataset.product);
  notify(product.price?`${product.name} estará disponible para agregar al pedido próximamente.`:`Consulta el precio de ${product.name} por WhatsApp.`);
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(element=>observer.observe(element));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
document.querySelector("#year").textContent=new Date().getFullYear();
renderProducts();