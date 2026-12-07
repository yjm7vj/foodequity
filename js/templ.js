class FoodEquityNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `<nav class="navbar navbar-expand-lg bg-light shadow-lg">
        <div class="container">
          <a class="navbar-brand" href="index.html">
            <img src="images/food_equity_logo.png" class="logo img-fluid" alt="Kind Heart Charity" style="width:100px;">
          </a>
    
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
    
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" href="./index.html">Home</a>
              </li>      

              <li class="nav-item dropdown">
                <a class="nav-link click-scroll dropdown-toggle" href="#section_3" id="navbarLightDropdownMenuLink"
                  role="button" data-bs-toggle="dropdown" aria-expanded="false">About</a>

                <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                  <li><a class="dropdown-item" href="team.html">Team</a></li>

                  <li><a class="dropdown-item" href="index.html/#section_2">Mission</a></li>
                </ul>
              </li>
    
              <li class="nav-item dropdown">
                <a class="nav-link click-scroll dropdown-toggle" href="#section_3" id="navbarLightDropdownMenuLink"
                  role="button" data-bs-toggle="dropdown" aria-expanded="false">Causes</a>
    
                <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                  <li><a class="dropdown-item" href="na.html">United States</a></li>
    
                  <li><a class="dropdown-item" href="india.html">India</a></li>
                </ul>
              </li>
    
              <li class="nav-item ms-3">
                <a class="nav-link custom-btn custom-border-btn btn" href="donate.html">Donate</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>`        
    }
}

class FoodEquityFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `<footer class="site-footer">
        <div class="container">
          <div class="row">
            <div class="col-lg-3 col-12 mb-4">
              <img src="images/food_equity_logo.png" class="logo img-fluid" alt="" style="width:12rem;">
            </div>
    
            <div class="col-lg-4 col-md-6 col-12 mb-4">
              <h5 class="site-footer-title mb-3">Quick Links</h5>
    
              <ul class="footer-menu">
                <li class="footer-menu-item"><a href="#our-story" class="footer-menu-link">Our Story</a></li>
    
                <li class="footer-menu-item"><a href="why_vegan.html" class="footer-menu-link">Why Vegan?</a></li>
    
                <li class="footer-menu-item"><a href="ai.html" class="footer-menu-link">Equity.AI</a></li>
    
                <li class="footer-menu-item"><a href="transparency.html" class="footer-menu-link">Transparency Policy</a></li>
              </ul>
            </div>
    
            <div class="col-lg-4 col-md-6 col-12 mx-auto">
              <h5 class="site-footer-title mb-3">Contact Infomation</h5>
    
              <p class="text-white d-flex mb-2">
                <i class="bi-telephone me-2"></i>
    
                <a href="tel: 703-794-5181" class="site-footer-link">
                  +1 (703) 794-5181
                </a>
              </p>
    
              <p class="text-white d-flex">
                <i class="bi-envelope me-2"></i>
    
                <a href="mailto:info@foodequity.org" class="site-footer-link">
                  info@foodequity.org
                </a>
              </p>
            </div>
          </div>
        </div>
    
        <div class="site-footer-bottom" style="background-color: #000000;">
          <div class="container">
            <div class="row">
    
              <div class="col-lg-6 col-md-7 col-12">
                <p class="copyright-text mb-0" style="color:#5dce49"> Copyright © 2026 Food Equity Inc. is a 501(c)(3) organization. <br> All rights reserved.  </p>
              </div>
    
              <div class="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
                <ul class="social-icon">
                  <li class="social-icon-item">
                    <a href="https://twitter.com/@foodequityinc" class="social-icon-link bi-twitter"></a>
                  </li>
    
    
                  <li class="social-icon-item" style="border: 1px;">
                    <a href="https://instagram.com/foodequityinc" class="social-icon-link bi-instagram" ></a>
                  </li>
    
    
                  <li class="social-icon-item">
                    <a href="https://youtube.com/foodequityinc" class="social-icon-link bi-youtube"></a>
                  </li>
                </ul>
              </div>
    
            </div>
          </div>
        </div>
      </footer>`        
    }
}

customElements.define('foodequity-navbar', FoodEquityNavbar)
customElements.define('foodequity-footer', FoodEquityFooter)