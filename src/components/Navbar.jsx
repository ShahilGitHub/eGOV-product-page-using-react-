import React from "react";

const Navbar = () => {

return (

<nav className="navbar">

<div className="nav-container">

{/* Logo */}

<div className="logo">
eGov
</div>

{/* Menu */}

<ul className="nav-links">

<li>About Us</li>
<li>Areas of Work</li>
<li>Products</li>
<li>Platform</li>
<li>Resources</li>

</ul>

{/* Right side */}

<div className="nav-right">

<span className="nav-btn">Contact</span>

</div>

</div>

</nav>

)

}

export default Navbar