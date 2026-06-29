const products = [

{
    id:1,
    name:"Laptop",
    price:65000
},

{
    id:2,
    name:"Phone",
    price:30000
},

{
    id:3,
    name:"Headphones",
    price:2500
}

];

const productContainer = document.getElementById("products");

products.forEach(product=>{

productContainer.innerHTML += `

<div>

<h2>${product.name}</h2>

<p>₹${product.price}</p>

<button>Add to Cart</button>

</div>

`;

});