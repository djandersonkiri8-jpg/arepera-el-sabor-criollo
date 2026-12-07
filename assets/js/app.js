const products = [
  {id:"pollo",image:"assets/images/arepas/arepa-pollo.jpg",name:"Arepa de pollo",description:"Rellena de pollo desmechado.",price:8000,category:"arepas",tag:"CLÁSICA"},
  {id:"mechada",image:"assets/images/arepas/arepa-mechada.jpg",name:"Arepa mechada",description:"Carne de res desmechada, llena de sabor.",price:8000,category:"arepas",tag:"FAVORITA"},
  {id:"codorniz",image:"assets/images/arepas/arepa-codorniz.jpg",name:"Huevos de codorniz",description:"Huevos de codorniz con acompañamiento amarillo.",price:8000,category:"arepas",tag:"ESPECIAL"},
  {id:"pabellon",image:"assets/images/arepas/arepa-pabellon.jpg",name:"Arepa de pabellón",description:"Caraotas negras, carne mechada y queso blanco rallado.",price:10000,category:"arepas",tag:"DE LA CASA"},
  {id:"chorizo-bbq",image:"assets/images/arepas/arepa-chorizo-bbq.jpg",name:"Chorizo encebollado BBQ",description:"Chorizo con cebolla en salsa barbecue.",price:8000,category:"arepas",tag:"INTENSA"},
  {id:"reina-pepiada",image:"assets/images/arepas/arepa-reina-pepiada.jpg",name:"Reina pepiada",description:"Pollo desmechado con aguacate.",price:8000,category:"arepas",tag:"TRADICIONAL"},
  {id:"jamon-queso",image:"assets/images/arepas/arepa-jamon-queso.jpg",name:"Jamón y queso",description:"Jamón cocido y queso fundido.",price:8000,category:"arepas",tag:"CLÁSICA"},
  {id:"patacon",image:"assets/images/comidas/patacon.jpg",name:"Patacón",description:"Carne desmechada o pollo, salsas, queso, jamón y lechuga.",price:null,category:"otros",tag:"PARA COMPARTIR"},
  {id:"salchipapa",image:"assets/images/comidas/salchipapa.png",name:"Salchipapa",description:"Papas fritas, salchicha, salsas, queso y maíz.",price:null,category:"otros",tag:"ANTOJO"},
  {id:"cocacola",image:"assets/images/bebidas/coca-cola.png",name:"Coca-Cola",description:"Gaseosa clásica. Consulta presentación y disponibilidad.",price:null,category:"bebidas",tag:"CLÁSICA"},
  {id:"cocacola-zero",image:"assets/images/bebidas/coca-cola-zero.png",name:"Coca-Cola Zero",description:"Todo el sabor, sin azúcar. Consulta disponibilidad.",price:null,category:"bebidas",tag:"SIN AZÚCAR"},
  {id:"pepsi",image:"assets/images/bebidas/pepsi.png",name:"Pepsi",description:"Gaseosa cola. Consulta presentación y disponibilidad.",price:null,category:"bebidas",tag:"COLA"},
  {id:"colombiana",image:"assets/images/bebidas/colombiana.png",name:"Colombiana",description:"La tradicional kola roja colombiana.",price:null,category:"bebidas",tag:"TRADICIONAL"},
  {id:"manzana",image:"assets/images/bebidas/postobon-manzana.png",name:"Manzana Postobón",description:"Gaseosa sabor a manzana.",price:null,category:"bebidas",tag:"FRUTAL"},
  {id:"uva",image:"assets/images/bebidas/postobon-uva.png",name:"Uva Postobón",description:"Gaseosa sabor a uva.",price:null,category:"bebidas",tag:"FRUTAL"},
  {id:"naranja",image:"assets/images/bebidas/postobon-naranja.png",name:"Naranja Postobón",description:"Gaseosa sabor a naranja.",price:null,category:"bebidas",tag:"FRUTAL"},
  {id:"kola-roman",image:"assets/images/bebidas/kola-roman.png",name:"Kola Román",description:"Gaseosa tradicional de sabor característico.",price:null,category:"bebidas",tag:"TRADICIONAL"},
  {id:"sprite",image:"assets/images/bebidas/sprite.png",name:"Sprite",description:"Gaseosa lima-limón.",price:null,category:"bebidas",tag:"LIMA-LIMÓN"},
  {id:"7up",image:"assets/images/bebidas/7up.png",name:"7UP",description:"Gaseosa refrescante lima-limón.",price:null,category:"bebidas",tag:"LIMA-LIMÓN"},
  {id:"bretaña",image:"assets/images/bebidas/bretana.png",name:"Bretaña",description:"Agua gasificada. Consulta presentación.",price:null,category:"bebidas",tag:"CON GAS"},
  {id:"pony-malta",image:"assets/images/bebidas/pony-malta.png",name:"Pony Malta",description:"Bebida de malta.",price:null,category:"bebidas",tag:"MALTA"},
  {id:"agua",image:"assets/images/bebidas/agua.png",name:"Agua",description:"Agua embotellada. Consulta presentación.",price:null,category:"bebidas",tag:"HIDRATACIÓN"},
  {id:"jugos",image:"assets/images/bebidas/jugos.png",name:"Jugos",description:"Pregunta por sabores y presentaciones disponibles.",price:null,category:"bebidas",tag:"FRUTALES"},
  {id:"te-frio",image:"assets/images/bebidas/te-frio.png",name:"Té frío",description:"Consulta marcas, sabores y presentaciones.",price:null,category:"bebidas",tag:"REFRESCANTE"}
];
const drinkPresentations={
 "cocacola":["250 ml","400 ml","500 ml","600 ml","1 L","1.5 L","1.75 L","2 L","2.25 L","2.5 L","3 L"],
 "cocacola-zero":["250 ml","400 ml","600 ml","1 L","1.365 L","1.5 L","1.75 L","2.5 L"],
 "pepsi":["250 ml","400 ml","500 ml","1.25 L","1.5 L","2 L","2.5 L"],
 "colombiana":["250 ml","300 ml","350 ml","400 ml","500 ml","1.25 L","1.5 L","2 L","2.5 L","3.125 L"],
 "manzana":["250 ml","350 ml","400 ml","600 ml","1.25 L","1.5 L","2 L","2.5 L","3.125 L"],
 "uva":["250 ml","350 ml","400 ml"],
 "naranja":["250 ml","350 ml","400 ml"],
 "kola-roman":["250 ml","350 ml","400 ml","600 ml","1 L","1.5 L"],
 "sprite":["269 ml","350 ml","400 ml","1.5 L","3 L"],
 "7up":["250 ml","400 ml","500 ml","600 ml","1 L","1.25 L","1.5 L","1.75 L","2 L","2.5 L","3.125 L"],
 "bretaña":["250 ml","300 ml","350 ml","1.5 L","2.5 L"],
 "pony-malta":["200 ml","330 ml","1 L","1.5 L","2 L"],
 "agua":["300 ml","600 ml","1 L","1.5 L","3.125 L","5 L"],
 "jugos":["Hit Mango","Hit Mora","Hit Naranja","Hit Piña","Hit Frutas Tropicales"],
 "te-frio":["200 ml","250 ml","300 ml","500 ml","1 L","1.5 L"]
};
const CART_STORAGE_KEY="arepera_el_sabor_criollo_cart_v1";
const CHEESE_ADDON_PRICE=1000;
const money=value=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);
function cartItemKey(id,presentation="",extras=[]){return [id,presentation,...extras].join("::");}
function loadCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_STORAGE_KEY)||"[]");
    if(!Array.isArray(saved))return new Map();
    return new Map(saved.flatMap(item=>{
      const product=products.find(product=>product.id===item.id),quantity=Number(item.quantity),presentation=item.presentation||"",extras=Array.isArray(item.extras)?item.extras:[];
      const key=cartItemKey(item.id,presentation,extras);
      return product&&Number.isInteger(quantity)&&quantity>0?[[key,{key,id:product.id,name:product.name,price:product.price,quantity,presentation,extras,addonTotal:extras.includes("Queso adicional")?CHEESE_ADDON_PRICE:0}]]:[];
    }));
  }catch(error){return new Map();}
}
const cart=loadCart();
function saveCart(){try{localStorage.setItem(CART_STORAGE_KEY,JSON.stringify([...cart.values()].map(({id,quantity,presentation,extras})=>({id,quantity,...(presentation?{presentation}:{}),...(extras?.length?{extras}:{})}))));}catch(error){}}
function updateFloatingCart(){
  const count=[...cart.values()].reduce((sum,item)=>sum+item.quantity,0);
  const countNode=document.querySelector("#floating-cart-count"),totalNode=document.querySelector("#floating-cart-total"),button=document.querySelector("#floating-cart");
  if(countNode)countNode.textContent=count;
  if(totalNode)totalNode.textContent=money([...cart.values()].reduce((sum,item)=>sum+((item.price||0)+(item.addonTotal||0))*item.quantity,0));
  if(button)button.classList.toggle("has-items",count>0);
}
function notify(message){
  const toast=document.querySelector("#toast");
  if(!toast)return;
  toast.textContent=message;toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2200);
}
function renderProducts(category="all"){
  const grid=document.querySelector("#product-grid");
  if(!grid)return;
  const visible=products.filter(product=>category==="all"||product.category===category);
  grid.innerHTML=visible.map((product,index)=>{const presentations=drinkPresentations[product.id];return `<article class="product-card" style="animation-delay:${index*65}ms"><div class="product-art">${product.image?`<img class="product-photo" src="${product.image}" alt="${product.name}" loading="lazy">`:""}<span class="art-label">${product.tag}</span></div><div class="product-info"><div class="product-top"><h3>${product.name}</h3><span class="product-price">${product.price?money(product.price):"Consultar"}</span></div><p>${product.description}</p>${presentations?`<label class="presentation-field"><span>Presentación / sabor</span><div class="presentation-options" data-presentation-for="${product.id}">${presentations.map((size,i)=>`<button type="button" class="presentation-chip${i===0?" is-selected":""}" data-presentation="${size}" aria-pressed="${i===0?"true":"false"}">${size}</button>`).join("")}</div></label>`:""}${product.category==="arepas"?`<label class="addon-toggle"><input type="checkbox" data-addon-for="${product.id}" value="Queso adicional"><span class="addon-checkmark"></span><span>Agregar queso adicional</span><small>+ ${money(CHEESE_ADDON_PRICE)}</small></label>`:""}<button class="add-button" data-product="${product.id}">＋ AGREGAR AL PEDIDO</button></div></article>`}).join("");
}
document.querySelectorAll(".category-tab").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab").forEach(tab=>{tab.classList.remove("active");tab.setAttribute("aria-selected","false");});
  button.classList.add("active");button.setAttribute("aria-selected","true");renderProducts(button.dataset.category);
}));
document.querySelector("#product-grid")?.addEventListener("click",event=>{
  const chip=event.target.closest(".presentation-chip");if(chip){const group=chip.closest(".presentation-options");group.querySelectorAll(".presentation-chip").forEach(option=>{const selected=option===chip;option.classList.toggle("is-selected",selected);option.setAttribute("aria-pressed",String(selected));});return;}
  const button=event.target.closest("[data-product]");if(!button)return;
  const product=products.find(item=>item.id===button.dataset.product);if(!product)return;
  const selector=document.querySelector(`[data-presentation-for="${product.id}"]`),presentation=selector?.querySelector(".presentation-chip.is-selected")?.dataset.presentation||"";
  const addon=document.querySelector(`[data-addon-for="${product.id}"]`),extras=addon?.checked?[addon.value]:[];
  const key=cartItemKey(product.id,presentation,extras),current=cart.get(key);
  if(current)current.quantity++;else cart.set(key,{key,id:product.id,name:product.name,price:product.price,quantity:1,presentation,extras,addonTotal:extras.includes("Queso adicional")?CHEESE_ADDON_PRICE:0});
  if(addon)addon.checked=false;
  saveCart();updateFloatingCart();notify(product.name+(presentation?" · "+presentation:"")+(extras.length?" · con queso adicional":"")+" agregado al pedido.");
});
document.querySelector("#floating-cart")?.addEventListener("click",()=>{window.location.href="checkout.html";});
document.querySelectorAll(".desktop-nav a").forEach(link=>link.addEventListener("click",()=>document.querySelector(".desktop-nav")?.classList.remove("open")));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
document.querySelector("#year").textContent=new Date().getFullYear();
renderProducts();updateFloatingCart();
