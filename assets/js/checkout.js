const PRODUCTS={
  "pollo":{name:"Arepa de pollo",price:8000},"mechada":{name:"Arepa mechada",price:8000},"codorniz":{name:"Huevos de codorniz",price:8000},"pabellon":{name:"Arepa de pabellón",price:10000},"chorizo-bbq":{name:"Chorizo encebollado BBQ",price:8000},"reina-pepiada":{name:"Reina pepiada",price:8000},"jamon-queso":{name:"Jamón y queso",price:8000},"patacon":{name:"Patacón",price:null},"salchipapa":{name:"Salchipapa",price:null},"cocacola":{name:"Coca-Cola",price:null},"cocacola-zero":{name:"Coca-Cola Zero",price:null},"pepsi":{name:"Pepsi",price:null},"colombiana":{name:"Colombiana",price:null},"manzana":{name:"Manzana Postobón",price:null},"uva":{name:"Uva Postobón",price:null},"naranja":{name:"Naranja Postobón",price:null},"kola-roman":{name:"Kola Román",price:null},"sprite":{name:"Sprite",price:null},"7up":{name:"7UP",price:null},"bretaña":{name:"Bretaña",price:null},"pony-malta":{name:"Pony Malta",price:null},"agua":{name:"Agua",price:null},"jugos":{name:"Jugos",price:null},"te-frio":{name:"Té frío",price:null}
};
const KEY="arepera_el_sabor_criollo_cart_v1";
const money=value=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);
function itemKey(id,presentation="",extras=[]){return [id,presentation,...extras].join("::");}
const EXTRA_PRICES={"Queso adicional":1000};
function extrasTotal(extras=[]){return extras.reduce((sum,extra)=>sum+(EXTRA_PRICES[extra]||0),0);}
function readCart(){try{const data=JSON.parse(localStorage.getItem(KEY)||"[]");return new Map(data.flatMap(row=>{const p=PRODUCTS[row.id],q=Number(row.quantity),presentation=row.presentation||"",extras=Array.isArray(row.extras)?row.extras:[],key=itemKey(row.id,presentation,extras);return p&&Number.isInteger(q)&&q>0?[[key,{key,id:row.id,name:p.name,price:p.price,quantity:q,presentation,extras}]]:[]}));}catch(error){return new Map();}}
const cart=readCart();
function save(){try{localStorage.setItem(KEY,JSON.stringify([...cart.values()].map(({id,quantity,presentation,extras})=>({id,quantity,...(presentation?{presentation}:{}),...(extras?.length?{extras}:{})}))));}catch(error){}}
function render(){
 const items=[...cart.values()],count=items.reduce((s,p)=>s+p.quantity,0),total=items.reduce((s,p)=>s+((p.price||0)+extrasTotal(p.extras))*p.quantity,0);
 document.querySelector("#checkout-count").textContent="("+count+")";
 document.querySelector("#checkout-total").textContent=money(total);
 document.querySelector("#checkout-pending").hidden=!items.some(p=>p.price===null||p.extras?.length);
 document.querySelector("#checkout-items").innerHTML=items.length?items.map(p=>`<article class="checkout-line"><div class="checkout-line-copy"><strong>${p.name}</strong><small>${p.presentation?`Presentación/sabor: ${p.presentation} · `:""}${p.extras?.length?`<span class="checkout-extra">Adicional: ${p.extras.join(", ")} (+${money(extrasTotal(p.extras))}) <button type="button" class="checkout-remove-extra" data-remove-extra="${encodeURIComponent(p.key)}">Quitar queso</button></span> · `:""}${p.price?money(p.price+extrasTotal(p.extras)):"Precio por confirmar"}</small></div><div class="checkout-qty"><button type="button" data-key="${encodeURIComponent(p.key)}" data-change="-1" aria-label="Quitar una unidad">−</button><span>${p.quantity}</span><button type="button" data-key="${encodeURIComponent(p.key)}" data-change="1" aria-label="Agregar una unidad">+</button></div><strong class="checkout-line-total">${p.price?money((p.price+extrasTotal(p.extras))*p.quantity):"Por confirmar"}</strong></article>`).join(""):'<p class="checkout-empty">Tu pedido está vacío. Vuelve al menú para elegir tus favoritos.</p>';
 document.querySelector("#checkout-clear").hidden=!count;
 save();
}
function notify(message){const toast=document.querySelector("#toast");toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200);}
document.querySelector("#checkout-items").addEventListener("click",event=>{const removeExtra=event.target.closest("[data-remove-extra]");if(removeExtra){const oldKey=decodeURIComponent(removeExtra.dataset.removeExtra),item=cart.get(oldKey);if(!item)return;cart.delete(oldKey);const extras=item.extras.filter(extra=>extra!=="Queso adicional"),newKey=itemKey(item.id,item.presentation,extras),existing=cart.get(newKey);if(existing)existing.quantity+=item.quantity;else cart.set(newKey,{...item,key:newKey,extras});render();return;}const b=event.target.closest("[data-key]");if(!b)return;const key=decodeURIComponent(b.dataset.key),item=cart.get(key);if(!item)return;item.quantity+=Number(b.dataset.change);if(item.quantity<1)cart.delete(key);render();});
document.querySelector("#checkout-clear").addEventListener("click",()=>{cart.clear();render();});
const method=document.querySelector("#order-method"),address=document.querySelector("#address-field");
method.addEventListener("change",()=>{address.hidden=method.value!=="Domicilio";});
address.hidden=method.value!=="Domicilio";
document.querySelector("#send-whatsapp").addEventListener("click",()=>{
 const items=[...cart.values()];if(!items.length){notify("Tu pedido está vacío. Agrega productos desde el menú.");return;}
 const name=document.querySelector("#customer-name").value.trim(),delivery=method.value,addr=document.querySelector("#customer-address").value.trim(),notes=document.querySelector("#order-notes").value.trim();
 if(!name){notify("Escribe tu nombre para identificar el pedido.");document.querySelector("#customer-name").focus();return;}
 if(delivery==="Domicilio"&&!addr){notify("Escribe la dirección de entrega.");document.querySelector("#customer-address").focus();return;}
 const total=items.reduce((s,p)=>s+((p.price||0)+extrasTotal(p.extras))*p.quantity,0),pending=items.some(p=>p.price===null);
 const lines=items.map(p=>`• ${p.quantity} x ${p.name}${p.presentation?" ("+p.presentation+")":""}${p.extras?.length?" + "+p.extras.join(", "):""} — ${p.price?money((p.price+extrasTotal(p.extras))*p.quantity):"precio por confirmar"}`);
 const message=["¡Hola! Quiero hacer este pedido en Arepera El Sabor Criollo:","",...lines,"",`Subtotal de productos con precio: ${money(total)}`,...(pending?["Hay productos con precio pendiente de confirmación."]:[]),`Nombre: ${name}`,`Entrega: ${delivery}`,...(delivery==="Domicilio"?[`Dirección: ${addr}`]:[]),...(notes?[`Nota: ${notes}`]:[]),"","Quedo atento(a) a la confirmación. ¡Gracias!"].join("\n");
 window.open("https://wa.me/573162753293?text="+encodeURIComponent(message),"_blank","noopener");
});
document.querySelector("#year").textContent=new Date().getFullYear();
render();
