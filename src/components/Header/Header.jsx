import React from "react";


function Header() {

  return (
   <header>
   <div>
{/* <div>
<nav class="navbar navbar-dark bg-transparent fixed-top">
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar">
      <span class="navbar-toggler-icon" id="togler-btn">
    <div id="bar1" class="bar" ></div>
    <div id="bar2" class="bar" ></div>
    <div id="bar3" class="bar" ></div>
      </span>
    </button>
    <div class="offcanvas offcanvas-end text-bg-dark" tabindex="-1" id="offcanvasDarkNavbar" aria-labelledby="offcanvasDarkNavbarLabel">
      <div class="offcanvas-header">
      
        <h5 class="offcanvas-title" id="offcanvasDarkNavbarLabel"></h5>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
        <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" href="#">MISSION</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">LAUNCHES</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">CAREERS</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">UPDATES</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">SHOP</a>
        </li>
      </ul>
        </ul>
      </div>
    </div>
  </div>
</nav>
</div> */}
   
   {/* <nav class="navbar navbar-expand-lg bg-transparent">
  <div class="container-fluid">
    <a class="navbar-brand active" aria-current="page" href="#">
    <div>
    <a href="/" id="logo" aria-label="SpaceX Homepage">
    <img className="img2 col-sm-4" src={require('./brand.png')} />
    </a>
      </div>
   </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav nav2">
        <li class="nav-item">
          <a class="nav-link" href="#">FALCON 9</a>
        </li>
        <li class="nav-item">
        <a href="#home" className="nav-link"><p class="section-3-link">FALCON HEAVY</p></a>
        </li>
        <li class="nav-item">
          <a class="nav-link">DRAGON</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">STARSHIP</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">HUMAN SPACEFLIGHT</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">RIDESHARE</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">STARSHIELD</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">STARLINK</a>
        </li>
        <li class="nav-item">
          <a class="nav-link ">SHOP</a>
        </li>
      </ul>
    </div>
    
  </div>
</nav> */}
<nav class="navbar navbar-dark bg-transparent ">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">
     <a href="/" id="logo" aria-label="SpaceX Homepage">
    <img className="nav-img col-sm-4" src={require('./brand.png')} />
    </a></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="offcanvas offcanvas-end text-bg-dark" tabindex="-1" id="offcanvasDarkNavbar" aria-labelledby="offcanvasDarkNavbarLabel">
      <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="offcanvasDarkNavbarLabel"></h5>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li class="nav-item">
          <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" href="#">MISSION</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">LAUNCHES</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">CAREERS</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">UPDATES</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">SHOP</a>
        </li>
      </ul>
          </li>
        </ul>

      </div>
    </div>
  </div>
</nav>
   </div>
    </header>
  );
}

export default Header;
