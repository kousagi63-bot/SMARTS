function renderHeader(currentPage) {
  var headerHTML = `
<div class="fixed-header">
<div class="top-bar">
  <div class="container">
    <div class="top-bar-left">
      <a href="404.html"><i class="fas fa-phone-alt"></i>1-800-567-0123</a>
      <span class="top-bar-divider">|</span>
      <a href="404.html"><i class="fas fa-map-marker-alt"></i>107 SUNSET BLVD., BEVERLY HILLS, CA 90210</a>
    </div>
    <div class="top-bar-right">
      <a href="login.html"><i class="fas fa-user"></i> Login</a>
      <span class="top-bar-divider">|</span>
      <a href="404.html"><i class="fas fa-shopping-cart"></i> Cart (0)</a>
      <span class="top-bar-divider">|</span>
      <a href="404.html">Languages <i class="fas fa-chevron-down"></i></a>
    </div>
  </div>
</div>

<header>
  <div class="container">
    <a href="index.html" class="logo"><img src="logo.webp" alt="SMARTS Security"></a>
    <button class="mobile-toggle" aria-label="Menu"><i class="fas fa-bars"></i></button>
    <div class="mobile-overlay"></div>
    <nav>
      <button class="nav-close" aria-label="Close"><i class="fas fa-times"></i></button>
      <ul>
        <li data-page="home"><a href="index.html">Home</a></li>
        <li data-page="about"><a href="about.html">About</a></li>
        <li data-page="services"><a href="services.html">Services</a></li>
        <li data-page="portfolio"><a href="portfolio.html">Portfolio</a></li>
        <li data-page="blog"><a href="blog.html">Blog</a></li>
        <li data-page="shop"><a href="shop.html">Shop</a></li>
        <li data-page="contact"><a href="contact.html">Contact</a></li>
      </ul>
      <a href="login.html" class="nav-mobile-login"><i class="fas fa-user"></i> Login</a>
      <a href="404.html" class="cart-icon"><i class="fas fa-shopping-cart"></i> <span>0</span></a>
    </nav>
  </div>
</header>
</div>`;

  document.getElementById('header').innerHTML = headerHTML;

  // highlight active page
  if (currentPage) {
    var activeLis = document.querySelectorAll('li[data-page="' + currentPage + '"]');
    activeLis.forEach(function(li) { li.classList.add('active-page'); });
  }
}

function renderFooter() {
  var footerHTML = `
<footer>
  <div class="footer-main">
    <div class="container">
      <div class="footer-col">
        <div class="footer-logo"><h4><img src="logo.webp" alt="SMARTS Security"></h4></div>
        <p>SMARTS Security is a leading provider of smart AI-powered security systems and installation services built for modern dealerships. We help you protect your home and business, manage smart access, and view live feeds seamlessly with a stunning online presence. With over 20 years of industry experience, we are your trusted partner in smart protection and security excellence.</p>
        <div class="footer-social">
          <a href="404.html" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="404.html" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
          <a href="404.html" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="404.html" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          <a href="404.html" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="404.html" aria-label="Pinterest"><i class="fab fa-pinterest-p"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul class="footer-menu">
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="portfolio.html">Portfolio</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="shop.html">Shop</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Recent Posts</h4>
        <div class="f-post">
          <span class="f-post-img"><img src="image/pic1.webp" alt="Charger"></span>
          <div class="f-post-info">
            <span class="f-post-title">Top 5 Vulnerabilities in Modern Smart Locks</span>
            <span class="f-post-date">January 15, 2026</span>
          </div>
        </div>
        <div class="f-post">
          <span class="f-post-img"><img src="image/pic2.webp" alt="BMW"></span>
          <div class="f-post-info">
            <span class="f-post-title">Why Cloud-Based AI CCTV is the Future of Business Security</span>
            <span class="f-post-date">December 28, 2025</span>
          </div>
        </div>
        <div class="f-post">
          <span class="f-post-img"><img src="image/pic4.webp" alt="GT-R"></span>
          <div class="f-post-info">
            <span class="f-post-title">How to Set Up Automated Perimeter Alerts</span>
            <span class="f-post-date">December 10, 2025</span>
          </div>
        </div>
      </div>
      <div class="footer-col">
        <h4>Newsletter</h4>
        <p>Subscribe to our newsletter for the latest deals, new arrivals, and automotive news delivered to your inbox.</p>
        <form class="footer-newsletter">
          <input type="email" placeholder="Enter your email" required>
          <button type="submit"><i class="fas fa-paper-plane"></i></button>
        </form>
        <h4 style="margin-top:25px">Opening Hours</h4>
        <ul class="footer-hours">
          <li><span>Mon - Fri</span><span>8:00am - 6:00pm</span></li>
          <li><span>Saturday</span><span>9:00am - 5:00pm</span></li>
          <li><span>Sunday</span><span>Closed</span></li>
        </ul>
      </div>
    </div>
  </div>
      <div class="footer-bottom">
    <div class="container">
      <div class="copy">&copy; 2026 <a href="404.html">Automotive Template</a>. All rights reserved. Powered by <a href="404.html">WordPress</a>.</div>
      <div class="footer-links">
        <a href="404.html">Home</a>
        <a href="404.html">About</a>
        <a href="404.html">Inventory</a>
        <a href="404.html">Services</a>
        <a href="404.html">Our Team</a>
        <a href="404.html">Blog</a>
        <a href="404.html">Contact</a>
        <a href="404.html">Privacy Policy</a>
        <a href="404.html">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>`;

  document.getElementById('footer').innerHTML = footerHTML;

  // Append modals
  var modalsHTML = `
<div class="modal-overlay" id="loginModal">
  <div class="modal">
    <button class="close-modal">&times;</button>
    <h3>Login to your account</h3>
    <form onsubmit="event.preventDefault();alert('Login functionality would be integrated here.')">
      <div class="form-group">
        <label>Username or Email *</label>
        <input type="text" required>
      </div>
      <div class="form-group">
        <label>Password *</label>
        <input type="password" required>
      </div>
      <div class="form-group form-group-inline">
        <input type="checkbox" id="remember" class="cb-auto">
        <label for="remember">Remember Me</label>
      </div>
      <button type="submit" class="btn btn-primary">Login</button>
      <p style="text-align:center;margin-top:12px;font-size:13px;color:#888"><a href="#" style="color:#0066ff">Forgot Password?</a> | <a href="#" style="color:#0066ff">Create Account</a></p>
    </form>
  </div>
</div>

<div class="modal-overlay" id="languageModal">
  <div class="modal">
    <button class="close-modal">&times;</button>
    <h3>Select Language</h3>
    <div class="language-grid">
      <a href="#"><img src="https://flagcdn.com/20x15/us.png" alt="English"> English</a>
      <a href="#"><img src="https://flagcdn.com/20x15/es.png" alt="Spanish"> Espa&ntilde;ol</a>
      <a href="#"><img src="https://flagcdn.com/20x15/fr.png" alt="French"> Fran&ccedil;ais</a>
      <a href="#"><img src="https://flagcdn.com/20x15/de.png" alt="German"> Deutsch</a>
      <a href="#"><img src="https://flagcdn.com/20x15/it.png" alt="Italian"> Italiano</a>
      <a href="#"><img src="https://flagcdn.com/20x15/pt.png" alt="Portuguese"> Portugu&ecirc;s</a>
    </div>
  </div>
</div>`;

  // Append modals to body if not already present
  if (!document.getElementById('loginModal')) {
    var div = document.createElement('div');
    div.innerHTML = modalsHTML;
    while (div.firstChild) {
      document.body.appendChild(div.firstChild);
    }
  }
}

function isParentActive(current, children) {
  return children.indexOf(current) !== -1;
}
