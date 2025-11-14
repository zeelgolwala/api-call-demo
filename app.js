const container= document.getElementById("productContainer");
fetch("https://dummyjson.com/products")

.then((res)=>res.json())
.then((data)=>{
    data.products.forEach((product) =>{
        const card = document.createElement("div");
        card.className="card";
        card.innerHTML=`
        <img src="${product.thumbnail}" alt="productimg">
        <h3>${product.title}</h3>
        <p class="price">${product.price}</p>
        <button>Add To Cart</button>
        `;
        container.appendChild(card);
    });
});