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
,
  {id:"cocacola",name:"Coca-Cola",description:"Gaseosa clásica. Consulta presentación y disponibilidad.",price:null,category:"bebidas",tag:"CLÁSICA",drink:true},
  {id:"cocacola-zero",name:"Coca-Cola Zero",description:"Todo el sabor, sin azúcar. Consulta disponibilidad.",price:null,category:"bebidas",tag:"SIN AZÚCAR",drink:true},
  {id:"pepsi",name:"Pepsi",description:"Gaseosa cola. Consulta presentación y disponibilidad.",price:null,category:"bebidas",tag:"COLA",drink:true},
  {id:"colombiana",name:"Colombiana",description:"La tradicional kola roja colombiana.",price:null,category:"bebidas",tag:"TRADICIONAL",drink:true},
  {id:"manzana",name:"Manzana Postobón",description:"Gaseosa sabor a manzana.",price:null,category:"bebidas",tag:"FRUTAL",drink:true},
  {id:"uva",name:"Uva Postobón",description:"Gaseosa sabor a uva.",price:null,category:"bebidas",tag:"FRUTAL",drink:true},
  {id:"naranja",name:"Naranja Postobón",description:"Gaseosa sabor a naranja.",price:null,category:"bebidas",tag:"FRUTAL",drink:true},
  {id:"kola-roman",name:"Kola Román",description:"Gaseosa tradicional de sabor característico.",price:null,category:"bebidas",tag:"TRADICIONAL",drink:true},
  {id:"sprite",name:"Sprite",description:"Gaseosa lima-limón.",price:null,category:"bebidas",tag:"LIMA-LIMÓN",drink:true},
  {id:"7up",name:"7UP",description:"Gaseosa refrescante lima-limón.",price:null,category:"bebidas",tag:"LIMA-LIMÓN",drink:true},
  {id:"bretaña",name:"Bretaña",description:"Agua gasificada. Consulta presentación.",price:null,category:"bebidas",tag:"CON GAS",drink:true},
  {id:"pony-malta",name:"Pony Malta",description:"Bebida de malta.",price:null,category:"bebidas",tag:"MALTA",drink:true},
  {id:"agua",name:"Agua",description:"Agua embotellada. Consulta presentación.",price:null,category:"bebidas",tag:"HIDRATACIÓN",drink:true},
  {id:"jugos",name:"Jugos",description:"Pregunta por sabores y presentaciones disponibles.",price:null,category:"bebidas",tag:"FRUTALES",drink:true},
  {id:"te-frio",name:"Té frío",description:"Consulta marcas, sabores y presentaciones.",price:null,category:"bebidas",tag:"REFRESCANTE",drink:true},
];
const money = value => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);
const grid = document.querySelector("#product-grid");
const toast = document.querySelector("#toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
function renderProducts(category="all"){
  const visible=products.filter(p=>category==="all"||p.category===category);
  grid.innerHTML=visible.map((p,index)=>`<article class="product-card" style="animation-delay:${index*65}ms"><div class="product-art"><span class="art-label">${p.tag}</span></div><div class="product-info"><div class="product-top"><h3>${p.name}</h3><span class="product-price">${p.price?money(p.price):"Consultar"}</span></div><p>${p.description}</p><button class="add-button" data-product="${p.id}">${p.price?"＋ AGREGAR AL PEDIDO":"＋ AGREGAR / CONFIRMAR PRECIO"}</button></div></article>`).join("");
}
document.querySelectorAll(".category-tab").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab").forEach(tab=>{tab.classList.remove("active");tab.setAttribute("aria-selected","false")});
  button.classList.add("active");button.setAttribute("aria-selected","true");renderProducts(button.dataset.category);
}));
const CART_STORAGE_KEY="arepera_el_sabor_criollo_cart_v1";
function loadSavedCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_STORAGE_KEY)||"[]");
    if(!Array.isArray(saved))return new Map();
    return new Map(saved.flatMap(item=>{
      const product=products.find(product=>product.id===item.id);
      const quantity=Number(item.quantity);
      if(!product||!Number.isInteger(quantity)||quantity<1)return [];
      return [[product.id,{id:product.id,name:product.name,price:product.price,quantity}]];
    }));
  }catch(error){
    return new Map();
  }
}
const cart=loadSavedCart();
const cartItems=document.querySelector("#cart-items");
function renderCart(){
  const entries=[...cart.values()];
  const count=entries.reduce((sum,item)=>sum+item.quantity,0);
  document.querySelector("#cart-count").textContent="("+count+")";
  document.querySelector("#floating-cart-count").textContent=count;
  document.querySelector("#floating-cart-total").textContent=money(entries.reduce((sum,item)=>sum+(item.price||0)*item.quantity,0));
  document.querySelector("#floating-cart").classList.toggle("has-items",count>0);
  cartItems.innerHTML=entries.length?entries.map(item=>`<div class="cart-line"><div class="cart-line-copy"><strong>${item.name}</strong><small>${item.price?money(item.price):"Precio por confirmar"}</small></div><div class="quantity-control"><button type="button" data-qty="${item.id}" data-change="-1" aria-label="Quitar una unidad">−</button><span>${item.quantity}</span><button type="button" data-qty="${item.id}" data-change="1" aria-label="Agregar una unidad">+</button></div><strong class="cart-line-total">${item.price?money(item.price*item.quantity):"Por confirmar"}</strong></div>`).join(""):'<p class="cart-empty">Todavía no has agregado productos. Explora el menú y toca “Agregar al pedido”.</p>';
  const total=entries.reduce((sum,item)=>sum+(item.price||0)*item.quantity,0);
  document.querySelector("#cart-total").textContent=money(total);
  document.querySelector("#cart-pending").hidden=!entries.some(item=>item.price===null);
  try{localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(entries.map(({id,quantity})=>({id,quantity}))));}catch(error){}
}
function addToCart(product){
  const current=cart.get(product.id);
  if(current)current.quantity++;else cart.set(product.id,{id:product.id,name:product.name,price:product.price,quantity:1});
  renderCart();notify(product.price?product.name+" agregado al pedido.":"Agregado. El restaurante confirmará su precio.");
}
grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-product]");if(!button)return;
  const product=products.find(item=>item.id===button.dataset.product);if(!product)return;
  addToCart(product);

});
cartItems.addEventListener("click",event=>{
  const button=event.target.closest("[data-qty]");if(!button)return;
  const item=cart.get(button.dataset.qty);if(!item)return;
  item.quantity+=Number(button.dataset.change);if(item.quantity<=0)cart.delete(item.id);renderCart();
});
document.querySelector("#clear-cart").addEventListener("click",()=>{cart.clear();renderCart();});
const methodSelect=document.querySelector("#order-method");
methodSelect.addEventListener("change",()=>{document.querySelector("#address-field").hidden=methodSelect.value!=="Domicilio";});
document.querySelector("#send-whatsapp").addEventListener("click",()=>{
  const entries=[...cart.values()];
  if(!entries.length){notify("Agrega al menos un producto antes de enviar el pedido.");return;}
  const name=document.querySelector("#customer-name").value.trim(),method=methodSelect.value;
  const address=document.querySelector("#customer-address").value.trim(),notes=document.querySelector("#order-notes").value.trim();
  if(!name){notify("Escribe tu nombre para identificar el pedido.");document.querySelector("#customer-name").focus();return;}
  if(method==="Domicilio"&&!address){notify("Escribe la dirección de entrega.");document.querySelector("#customer-address").focus();return;}
  const subtotal=entries.reduce((sum,item)=>sum+(item.price||0)*item.quantity,0),pending=entries.some(item=>item.price===null);
  const lines=entries.map(item=>`• ${item.quantity} x ${item.name} — ${item.price?money(item.price*item.quantity):"precio por confirmar"}`);
  const message=["¡Hola! Quiero hacer este pedido en Arepera El Sabor Criollo:","",...lines,"",`Subtotal de productos con precio: ${money(subtotal)}`,...(pending?["Hay productos con precio pendiente de confirmación."]:[]),`Nombre: ${name}`,`Entrega: ${method}`,...(method==="Domicilio"?[`Dirección: ${address}`]:[]),...(notes?[`Nota: ${notes}`]:[]),"","Quedo atento(a) a la confirmación. ¡Gracias!"].join("\n");
  window.open("https://wa.me/573162753293?text="+encodeURIComponent(message),"_blank","noopener");
});
renderCart();
document.querySelector("#floating-cart").addEventListener("click",()=>document.querySelector("#pedido").scrollIntoView({behavior:"smooth",block:"start"}));
document.querySelector("[data-open-drinks]").addEventListener("click",()=>{document.querySelector("[data-category=\"bebidas\"]").click();});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(element=>observer.observe(element));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
document.querySelector("#year").textContent=new Date().getFullYear();
renderProducts();