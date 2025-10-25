const products = [
  {name:'Shoes', price:50, rating:4.5, category:'Footwear'},
  {name:'Shirt', price:20, rating:4.0, category:'Clothing'},
  {name:'Jacket', price:60, rating:4.8, category:'Clothing'},
  {name:'Sandals', price:25, rating:4.2, category:'Footwear'}
];

function displayProducts(list){
  const container=document.getElementById('productContainer');
  container.innerHTML='';
  list.forEach(p=>{
    const div=document.createElement('div');
    div.className='product-card';
    div.innerHTML=`<h3>${p.name}</h3><p>Price: $${p.price}</p><p>Rating: ${p.rating}</p><p>Category: ${p.category}</p>`;
    container.appendChild(div);
  });
}

function filterCategory(cat){
  const filtered=products.filter(p=>p.category===cat);
  displayProducts(filtered);
}

function sortByPrice(){
  const sorted=[...products].sort((a,b)=>a.price-b.price);
  displayProducts(sorted);
}

// Initial display
displayProducts(products);
