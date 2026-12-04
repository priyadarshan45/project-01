const products = [
 {id:1,name:"AirFlex Everyday Sneakers",category:"Fashion",price:2499,old:3299,rating:4.8,reviews:124,badge:"BESTSELLER",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=80",description:"Lightweight everyday sneakers with a cushioned sole and a clean, versatile silhouette. Made for all-day comfort."},
 {id:2,name:"Studio Wireless Headphones",category:"Electronics",price:3499,old:4499,rating:4.7,reviews:89,badge:"-22%",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80",description:"Comfortable over-ear headphones with rich sound, a foldable design and a long-lasting battery."},
 {id:3,name:"Minimal Ceramic Vase",category:"Home",price:899,old:1199,rating:4.6,reviews:56,badge:"NEW",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700&auto=format&fit=crop&q=80",description:"A sculptural ceramic vase that adds a quiet, thoughtful touch to shelves, tables and corners."},
 {id:4,name:"Daily Glow Skincare Set",category:"Beauty",price:1299,old:1599,rating:4.9,reviews:203,badge:"POPULAR",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=80",description:"A simple daily skincare routine set designed to cleanse, hydrate and leave your skin feeling refreshed."},
 {id:5,name:"Classic Analog Watch",category:"Fashion",price:2199,old:2799,rating:4.5,reviews:72,badge:"-20%",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=80",description:"A timeless everyday watch with a clean dial and comfortable strap. An easy match for any outfit."},
 {id:6,name:"Portable Bluetooth Speaker",category:"Electronics",price:1799,old:2299,rating:4.7,reviews:145,badge:"TOP RATED",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&auto=format&fit=crop&q=80",description:"Take your music anywhere with a compact speaker, punchy sound and a travel-friendly design."},
 {id:7,name:"Soft Knit Cushion Cover",category:"Home",price:599,old:799,rating:4.4,reviews:41,badge:"",image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=700&auto=format&fit=crop&q=80",description:"A soft textured cushion cover to bring warmth and a relaxed feel to your favourite space."},
 {id:8,name:"Botanical Hand Care Duo",category:"Beauty",price:749,old:999,rating:4.6,reviews:68,badge:"VALUE SET",image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700&auto=format&fit=crop&q=80",description:"A refreshing hand-care duo for everyday softness, with a light botanical-inspired feel."}
];
// Replace demo image for headphones with a reliable image URL.
products[1].image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80";

let activeCategory = "All";
let searchTerm = "";
let cart = JSON.parse(localStorage.getItem("shopsmart-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("shopsmart-wishlist") || "[]");
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const save = () => { localStorage.setItem("shopsmart-cart", JSON.stringify(cart)); localStorage.setItem("shopsmart-wishlist", JSON.stringify(wishlist)); };
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2200)}
function filteredProducts(){
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category}`.toLowerCase().includes(searchTerm)));
 const sort=$("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
 return list;
}
function renderProducts(){
 const list=filteredProducts();$("resultCount").textContent=`${list.length} products`;
 $("productGrid").innerHTML=list.length?list.map(p=>`
 <article class="product-card">
  <div class="product-image" data-view="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.badge?`<span class="product-badge">${p.badge}</span>`:""}
   <button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button>
  </div>
  <div class="product-info"><span class="product-category">${p.category}</span><h3 data-view="${p.id}">${p.name}</h3><div class="rating"><span>★★★★★</span> ${p.rating} (${p.reviews})</div>
   <div class="product-bottom"><div><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span></div><button class="add-btn" data-add="${p.id}">＋ Add</button></div>
  </div>
 </article>`).join(""):`<div class="empty-results"><h3>No products found</h3><p>Try another search or category.</p></div>`;
}
function updateCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0),total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 $("cartCount").textContent=count;$("cartTotal").textContent=money(total);$("drawerCount").textContent=`(${count})`;$("subtotal").textContent=money(total);
 $("cartEmpty").style.display=count?"none":"block";$("cartFooter").style.display=count?"block":"none";
 $("cartItems").innerHTML=cart.map(i=>`<div class="cart-line"><img src="${i.image}" alt="${i.name}"><div><h4>${i.name}</h4><p>${money(i.price)}</p><div class="qty-controls"><button data-qty="${i.id}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-delta="1">+</button></div></div><button class="remove-btn" data-remove="${i.id}" aria-label="Remove item">×</button></div>`).join("");
}
function addToCart(id){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});save();updateCart();toast("Added to your cart")}
function openCart(){$("overlay").classList.add("open");$("cartDrawer").classList.add("open")}
function closeCart(){$("overlay").classList.remove("open");$("cartDrawer").classList.remove("open")}
function openModal(html){$("modalBody").innerHTML=html;$("modalBackdrop").classList.add("open")}
function closeModal(){$("modalBackdrop").classList.remove("open")}
function viewProduct(id){const p=products.find(x=>x.id===id);openModal(`<div class="product-modal"><img src="${p.image}" alt="${p.name}"><div><span class="eyebrow">${p.category.toUpperCase()}</span><h2>${p.name}</h2><div class="rating"><span>★★★★★</span> ${p.rating} (${p.reviews} reviews)</div><p>${p.description}</p><div class="price">${money(p.price)} <span class="old-price">${money(p.old)}</span></div><button class="primary-btn" data-add="${p.id}">Add to cart →</button></div></div>`)}
function setCategory(category){activeCategory=category;document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("selected",b.dataset.category===category));renderProducts();$("products").scrollIntoView({behavior:"smooth",block:"start"})}

$("productGrid").addEventListener("click",e=>{
 const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]"),view=e.target.closest("[data-view]");
 if(add){addToCart(Number(add.dataset.add));if($("modalBackdrop").classList.contains("open"))closeModal()}
 else if(wish){const id=Number(wish.dataset.wish);wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();toast(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist")}
 else if(view)viewProduct(Number(view.dataset.view));
});
$("modalBody").addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add){addToCart(Number(add.dataset.add));closeModal()}});
$("cartItems").addEventListener("click",e=>{
 const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
 if(qty){const item=cart.find(x=>x.id===Number(qty.dataset.qty));item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id)}
 if(remove)cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));
 save();updateCart();
});
$("filterButtons").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)setCategory(b.dataset.category)});
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
document.querySelectorAll("[data-category-link]").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.categoryLink)));
$("sortSelect").addEventListener("change",renderProducts);
$("searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("searchInput").value.trim().toLowerCase();renderProducts();$("products").scrollIntoView({behavior:"smooth"})});
$("searchInput").addEventListener("input",()=>{searchTerm=$("searchInput").value.trim().toLowerCase();renderProducts()});
$("cartBtn").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);$("continueShopping").addEventListener("click",closeCart);
$("closeModal").addEventListener("click",closeModal);$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal()});
$("wishlistBtn").addEventListener("click",()=>{activeCategory="All";searchTerm="";$("searchInput").value="";renderProducts();const ids=wishlist.map(id=>products.find(p=>p.id===id)).filter(Boolean);openModal(`<div class="form-modal"><span class="eyebrow">YOUR SAVED PICKS</span><h2>Wishlist</h2>${ids.length?ids.map(p=>`<p>♡ <strong>${p.name}</strong> — ${money(p.price)}</p>`).join(""):"<p>Your wishlist is empty. Tap the heart on a product to save it.</p>"}</div>`)});
$("accountBtn").addEventListener("click",()=>openModal(`<div class="form-modal"><span class="eyebrow">WELCOME TO SHOPSMART</span><h2>Your account</h2><p>This is a frontend demo. Connect an authentication backend to enable real customer accounts.</p><label>Email address</label><input type="email" placeholder="you@example.com"><label>Password</label><input type="password" placeholder="Your password"><button class="primary-btn" id="demoLogin">Continue (demo) →</button></div>`));
$("modalBody").addEventListener("click",e=>{if(e.target.id==="demoLogin")toast("Demo only — connect your backend for login")});
$("checkoutBtn").addEventListener("click",()=>{if(!cart.length)return;const total=cart.reduce((s,i)=>s+i.price*i.qty,0);openModal(`<div class="form-modal"><span class="eyebrow">ALMOST YOURS</span><h2>Checkout</h2><p>Order total: <strong>${money(total)}</strong></p><label>Full name</label><input id="checkoutName" placeholder="Your name"><label>Phone number</label><input id="checkoutPhone" placeholder="10-digit mobile number" maxlength="10"><label>Delivery address</label><input id="checkoutAddress" placeholder="House no., street, city, PIN"><label>Payment method</label><select id="paymentMethod" style="width:100%;padding:12px;border:1px solid #e9e8e3;border-radius:5px"><option>Cash on Delivery (demo)</option><option>Online payment (backend required)</option></select><button class="primary-btn" id="placeOrder">Place demo order →</button><p>Demo checkout only. No payment is collected and no order is sent to a server.</p></div>`)});
$("modalBody").addEventListener("click",e=>{if(e.target.id==="placeOrder"){const name=$("checkoutName").value.trim(),phone=$("checkoutPhone").value.trim(),address=$("checkoutAddress").value.trim();if(!name||!/^\d{10}$/.test(phone)||!address){toast("Please enter valid delivery details");return}const orderId="SS"+Date.now().toString().slice(-7);cart=[];save();updateCart();closeModal();closeCart();toast(`Demo order ${orderId} placed. Thank you, ${name}!`)}});
$("newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("newsletterMessage").textContent="Thanks for subscribing! (Demo only)";$("newsletterEmail").value=""});
$("menuBtn").addEventListener("click",()=>document.querySelector(".nav-inner").classList.toggle("menu-open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeModal()}});
renderProducts();updateCart();
