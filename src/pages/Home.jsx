import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import productsData from "../data/products";

const Home = () => {

const [products,setProducts] = useState([])
const [search,setSearch] = useState("")
const [category,setCategory] = useState("All")
const [loading,setLoading] = useState(true)

useEffect(()=>{

setTimeout(()=>{
setProducts(productsData)
setLoading(false)
},1000)

},[])

const filteredProducts = products.filter((product)=>{

const matchSearch = product.name
.toLowerCase()
.includes(search.toLowerCase())

const matchCategory =
category === "All" || product.category === category

return matchSearch && matchCategory

})

return(

<div className="container">

<h1 className="title">Latest at eGov</h1>

<div className="controls">

<SearchBar search={search} setSearch={setSearch} />

<select
className="dropdown"
onChange={(e)=>setCategory(e.target.value)}
>

<option value="All">All Categories</option>
<option value="Article">Article</option>
<option value="Newsletter">Newsletter</option>
<option value="Case Study">Case Study</option>

</select>

</div>

{loading ? (

<div className="loading">Loading products...</div>

) : filteredProducts.length === 0 ? (

<div className="no-results">No results found</div>

) : (

<div className="grid">

{filteredProducts.map((product)=>(
<ProductCard key={product.id} product={product}/>
))}

</div>

)}

</div>

)

}

export default Home