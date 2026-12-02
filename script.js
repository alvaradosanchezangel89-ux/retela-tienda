const products = [
  {id:1,name:"Camisa Re:work",category:"ropa",type:"Camisa intervenida",price:390,tag:"PIEZA ÚNICA",img:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Bolso Retazo",category:"bolsos",type:"Textil recuperado",price:320,tag:"HECHO A MANO",img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Top Segunda Vida",category:"ropa",type:"Patchwork textil",price:280,tag:"EDICIÓN LIMITADA",img:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Bandana Archivo",category:"accesorios",type:"Accesorio reutilizado",price:150,tag:"NUEVO",img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Chaleco Fragmento",category:"ropa",type:"Reconstrucción textil",price:450,tag:"PIEZA ÚNICA",img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Tote Re:uso",category:"bolsos",type:"Bolsa de uso diario",price:230,tag:"HECHO EN PUEBLA",img:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Collar Textil",category:"accesorios",type:"Accesorio artesanal",price:180,tag:"DETALLE ÚNICO",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Sobrecamisa N°08",category:"ropa",type:"Prenda reconstruida",price:520,tag:"PIEZA ÚNICA",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
const grid = document.getElementById("productGrid");
const money = n => "$" + n.toLocaleString("es-MX") + " MXN";

function renderProducts(category="todos"){
  const shown = category === "todos" ? products : products.filter(p=>p.category===category);
  grid.innerHTML = shown.map(p=>`
    <article class="product-card">
      <div class="product-photo">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80'">
        <span class="tag">${p.tag}</span>
        <button class="add-button" onclick="addToCart(${p.id})">AÑADIR A LA BOLSA +</button>
      </div>
      <div class="product-info"><strong>${p.name}</strong><span>${money(p.price)}</span></div>
      <div class="product-sub">${p.type}</div>
    </article>`).join("");
}
function addToCart(id){
  const item=cart.find(p=>p.id===id);
  if(item)item.qty++; else cart.push({...products.find(p=>p.id===id),qty:1});
  renderCart(); showToast();
}
function renderCart(){
  const count=cart.reduce((s,p)=>s+p.qty,0);
  const total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartItemsLabel").textContent=`(${count})`;
  document.getElementById("cartTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`
    <div class="cart-row"><img src="${p.img}" alt=""><div><strong>${p.name}</strong><small>${p.qty} × ${money(p.price)}</small></div><button class="remove-item" onclick="removeItem(${p.id})">Quitar</button></div>`).join(""):'<p class="empty-cart">Tu bolsa está esperando una nueva historia.</p>';
}
function removeItem(id){cart=cart.filter(p=>p.id!==id);renderCart()}
function showToast(){const t=document.getElementById("toast");t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1600)}
const panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");
function openCart(){panel.classList.add("open");overlay.classList.add("show")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest(".filter");if(!b)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");renderProducts(b.dataset.category);
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){showToast();document.getElementById("toast").textContent="Agrega alguna pieza primero ✳";return}
  const lines=cart.map(p=>`${p.qty} x ${p.name} — ${money(p.price*p.qty)}`).join("%0A");
  const total=money(cart.reduce((s,p)=>s+p.price*p.qty,0));
  const msg=`Hola, me interesa hacer este pedido en RE:TELA:%0A${lines}%0A%0ATotal: ${total}%0A¿Me pueden dar información sobre disponibilidad y entrega?`;
  window.open(`https://wa.me/?text=${msg}`,"_blank");
});
renderProducts();renderCart();
