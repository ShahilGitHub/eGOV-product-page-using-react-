import React from "react";

const ProductCard = ({ product }) => {

return(

<div className="card">

<img src={product.image} alt={product.name}/>

<div className="card-body">

<h3>{product.name}</h3>

<p className="category">
Category: {product.category}
</p>

<p className="price">
${product.price}
</p>

</div>

</div>

)

}

export default ProductCard;