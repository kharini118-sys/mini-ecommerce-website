fetch("/api/products")
.then(r=>r.json())
.then(data=>{
let box=document.getElementById("products");
data.forEach(p=>{
box.innerHTML+=`
<div class="card">
<img src="${p.image}" width="150">
<h3>${p.name}</h3>
<p>${p.description}</p>
<p>₹${p.price}</p>
<button onclick='addCart(${JSON.stringify(p)})'>Add Cart</button>
</div>`;
});
});

function addCart(product){
let cart=JSON.parse(localStorage.cart||"[]");
cart.push(product);
localStorage.cart=JSON.stringify(cart);
alert("Added to cart");
}