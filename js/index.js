var wrap = document.getElementsByClassName("wrap")[0];

if (wrap) {
    var items = document.getElementsByClassName("item");
    var goProBtn = document.getElementById("goPro");
    var goNextBtn = document.getElementById("goNext");
    var point = document.getElementsByClassName("pointitem");
    var index = 0;
    var autoPlayTimer = null;
    var isPlaying = true;

    var cleanAction = function(){
        for(var i = 0; i<items.length;i++){
            point[i].className = "pointitem";
            items[i].className = "item";
        }
    }

    var goIndex = function(){
        cleanAction();
        point[index].className = "pointitem active";
        items[index].className = "item active";
    }
    var goNext = function(){
        if(index < 4){
            index++;
        }else{
            index = 0;
        }
        goIndex();
    }
    var goPro = function(){
        if(index == 0){
            index = 4;
        }else{
            index --;
        }
        goIndex();
    }
    if (goNextBtn) {
        goNextBtn.addEventListener('click',function(){
            goNext();
            resetAutoPlay();
        })
    }
    if (goProBtn) {
        goProBtn.addEventListener('click',function(){
            goPro();
            resetAutoPlay();
        })
    }
    if (point && point.length > 0) {
        for(var i = 0 ;i<point.length; i++){
            point[i].addEventListener('click',function(){
                var points = this.getAttribute("data-index");
                index = points;
                goIndex();
                resetAutoPlay();
            })
        }
    }

    function startAutoPlay() {
        if (autoPlayTimer) return;
        isPlaying = true;
        autoPlayTimer = setInterval(function() {
            if (isPlaying) {
                goNext();
            }
        }, 4000);
    }

    function stopAutoPlay() {
        isPlaying = false;
    }

    function resetAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
        startAutoPlay();
    }

    wrap.addEventListener('mouseenter', function() {
        stopAutoPlay();
    });
    wrap.addEventListener('mouseleave', function() {
        isPlaying = true;
    });

    startAutoPlay();
}

var search = document.getElementById("search");
var searchBtn = document.getElementById("searchbtn");
var searchHot = document.getElementById("searchhot");
var searchForm = document.querySelector(".search-form");

var searchPlaceholder = null;
var carouselInterval = null;
var currentProductIndex = 0;
var isUserInput = false;
var productsForCarousel = [];

function initSearchCarousel() {
    if (typeof products !== 'undefined' && products.length > 0) {
        productsForCarousel = products;
    } else {
        productsForCarousel = [
            {name: "小米10 Pro"},
            {name: "小米10"},
            {name: "小米CC9 Pro"},
            {name: "Redmi K30 Pro"},
            {name: "Redmi K30"},
            {name: "小米电视4A 55英寸"},
            {name: "RedmiBook 14"},
            {name: "米家互联网空调C1"},
            {name: "小米AIoT路由器 AX3600"},
            {name: "Redmi小爱触屏音箱 8英寸"}
        ];
    }

    searchPlaceholder = document.getElementById("search-placeholder");
    if (!searchPlaceholder && searchHot) {
        searchPlaceholder = document.createElement("span");
        searchPlaceholder.id = "search-placeholder";
        searchPlaceholder.style.cssText = "color: #999; font-size: 12px;";
        searchHot.innerHTML = '';
        searchHot.appendChild(searchPlaceholder);
    }

    startSearchCarousel();
}

function startSearchCarousel() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
    }
    
    updateSearchPlaceholder();
    carouselInterval = setInterval(function() {
        if (!isUserInput) {
            updateSearchPlaceholder();
        }
    }, 2000);
}

function stopSearchCarousel() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

function updateSearchPlaceholder() {
    if (searchPlaceholder && productsForCarousel.length > 0) {
        searchPlaceholder.textContent = productsForCarousel[currentProductIndex].name;
        currentProductIndex = (currentProductIndex + 1) % productsForCarousel.length;
    }
}

function getCurrentPlaceholderProduct() {
    if (searchPlaceholder && searchPlaceholder.textContent) {
        return searchPlaceholder.textContent.trim();
    }
    return null;
}

function searchProducts(keyword) {
    if (typeof products !== 'undefined') {
        if (!keyword || keyword.trim() === '') return products;
        var lowerKeyword = keyword.toLowerCase();
        return products.filter(function(p) { 
            return p.name.toLowerCase().includes(lowerKeyword) || 
                   p.category.toLowerCase().includes(lowerKeyword) ||
                   p.description.toLowerCase().includes(lowerKeyword);
        });
    }
    return [];
}

function findProductByName(name) {
    if (typeof products !== 'undefined') {
        return products.find(function(p) { 
            return p.name === name; 
        });
    }
    return null;
}

function handleSearch() {
    var userInput = search ? search.value.trim() : '';
    var searchKeyword = '';

    if (userInput) {
        searchKeyword = userInput;
    } else {
        searchKeyword = getCurrentPlaceholderProduct();
    }

    if (searchKeyword) {
        if (!userInput) {
            var product = findProductByName(searchKeyword);
            if (product) {
                window.location.href = 'product-detail.html?id=' + product.id;
                return;
            }
        }
        
        window.location.href = 'product-detail.html?keyword=' + encodeURIComponent(searchKeyword);
    }
}

if (search) {
    search.onblur = function(){
        if (searchBtn) searchBtn.style.border="1px solid #e0e0e0";
        isUserInput = this.value.trim() !== '';
        if (!isUserInput && searchHot) {
            searchHot.style.display="block";
            startSearchCarousel();
        }
    };
    
    search.addEventListener('focus',function(){
        if (searchBtn) {
            searchBtn.style.border="1px solid #ff6700";
            searchBtn.style.borderLeft="none";
        }
        if (searchHot) searchHot.style.display="none";
        stopSearchCarousel();
    });

    search.addEventListener('input', function() {
        isUserInput = this.value.trim() !== '';
        if (isUserInput) {
            stopSearchCarousel();
        }
    });
}

if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSearch();
    });
}

if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
        e.preventDefault();
        handleSearch();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initSearchCarousel();
});

var itemcil = document.getElementById("item-chil");


var menu = document.getElementById("nav-list");
var subMenu = document.getElementById("item-chil");
var hideTimeout = null;
var currentActiveIndex = -1;

function setMenu() {
    if (!menu || !subMenu) return;
    
    var menuItems = menu.getElementsByClassName("nav-z");
    var subMenuItems = subMenu.getElementsByClassName("item-children-list");
    
    if (!menuItems || !subMenuItems) return;
    
    function showSubMenu(index) {
        if (hideTimeout) {
            clearTimeout(hideTimeout);
            hideTimeout = null;
        }
        
        subMenu.style.display = 'block';
        currentActiveIndex = index;
        
        for (var j = 0; j < subMenuItems.length; j++) {
            subMenuItems[j].style.display = 'none';
        }
        if (index >= 0 && index < subMenuItems.length) {
            subMenuItems[index].style.display = 'block';
        }
    }
    
    function hideSubMenu() {
        hideTimeout = setTimeout(function() {
            subMenu.style.display = 'none';
            currentActiveIndex = -1;
        }, 300);
    }
    
    function cancelHide() {
        if (hideTimeout) {
            clearTimeout(hideTimeout);
            hideTimeout = null;
        }
    }
    
    for (var i = 0; i < menuItems.length; i++) {
        menuItems[i].setAttribute("data-index", i);
        
        menuItems[i].addEventListener('mouseenter', function() {
            var idx = parseInt(this.getAttribute("data-index"));
            showSubMenu(idx);
        });
        
        menuItems[i].addEventListener('mouseleave', function() {
            hideSubMenu();
        });
    }
    
    subMenu.addEventListener('mouseenter', function() {
        cancelHide();
    });
    
    subMenu.addEventListener('mouseleave', function() {
        hideSubMenu();
    });
}
setMenu();

function getCurrentUser() {
    var user = localStorage.getItem('mi_current_user');
    return user ? JSON.parse(user) : null;
}

function logout() {
    localStorage.removeItem('mi_current_user');
    updateLoginStatus();
}

function updateLoginStatus() {
    var user = getCurrentUser();
    var loginLink = document.querySelector('.login-link');
    var registerLink = document.querySelector('.register-link');
    var userInfo = document.querySelector('.user-info');
    
    if (user) {
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (userInfo) {
            userInfo.style.display = 'inline';
            userInfo.innerHTML = '<span style="color: #ff6700;">' + user.username + '</span> | <a href="#" onclick="logout(); return false;" style="color: #b0b0b0;">退出</a>';
        }
    } else {
        if (loginLink) loginLink.style.display = 'inline';
        if (registerLink) registerLink.style.display = 'inline';
        if (userInfo) userInfo.style.display = 'none';
    }
}

function getCart() {
    var cart = localStorage.getItem('mi_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('mi_cart', JSON.stringify(cart));
    updateCartCount();
    updateCartMenu();
}

function addToCart(productId, quantity) {
    quantity = quantity || 1;
    var cart = getCart();
    var existingItem = cart.find(function(item) { return item.productId === productId; });
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId: productId,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    return true;
}

function removeFromCart(productId) {
    var cart = getCart();
    var newCart = cart.filter(function(item) { return item.productId !== productId; });
    saveCart(newCart);
}

function updateCartCount() {
    var cart = getCart();
    var totalCount = cart.reduce(function(sum, item) { return sum + item.quantity; }, 0);
    var countElements = document.querySelectorAll('#cart-count, .topbar-cart .a-menu span');
    
    countElements.forEach(function(el) {
        el.textContent = '(' + totalCount + ')';
    });
}

function getProductById(id) {
    if (typeof products !== 'undefined') {
        return products.find(function(p) { return p.id === parseInt(id); });
    }
    return null;
}

function updateCartMenu() {
    var cartMenu = document.querySelector('.cart-menu');
    if (!cartMenu) return;
    
    var cart = getCart();
    var cartMenuContent = '';
    
    if (cart.length === 0) {
        cartMenuContent = '<p style="padding: 30px 0; text-align: center; color: #b0b0b0; font-size: 14px;">购物车为空，快去选购吧</p>';
    } else {
        var totalPrice = 0;
        cartMenuContent = '<div style="max-height: 300px; overflow-y: auto; padding: 10px 20px;">';
        
        cart.forEach(function(item) {
            var product = getProductById(item.productId);
            if (product) {
                var itemTotal = product.price * item.quantity;
                totalPrice += itemTotal;
                cartMenuContent += `
                    <div style="display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid #e0e0e0;">
                        <a href="product-detail.html?id=${product.id}" style="display: block; width: 50px; height: 50px; margin-right: 10px;">
                            <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: contain;">
                        </a>
                        <div style="flex: 1; min-width: 0;">
                            <a href="product-detail.html?id=${product.id}" style="display: block; font-size: 12px; color: #333; text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 5px;">
                                ${product.name}
                            </a>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="font-size: 12px; color: #ff6700;">¥${product.price} × ${item.quantity}</span>
                                <span style="font-size: 12px; color: #ff6700; font-weight: bold;">¥${itemTotal}</span>
                            </div>
                        </div>
                    </div>
                `;
            }
        });
        
        cartMenuContent += '</div>';
        cartMenuContent += `
            <div style="padding: 15px 20px; background-color: #fafafa;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <span style="font-size: 12px; color: #757575;">共 ${cart.length} 件商品</span>
                    <span style="font-size: 12px; color: #ff6700;">合计: <span style="font-size: 18px; font-weight: bold;">¥${totalPrice}</span></span>
                </div>
                <a href="cart.html" style="display: block; width: 100%; height: 36px; line-height: 36px; text-align: center; background-color: #ff6700; color: #fff; font-size: 14px; text-decoration: none; border-radius: 2px;">
                    去购物车结算
                </a>
            </div>
        `;
    }
    
    cartMenu.innerHTML = cartMenuContent;
}

function handleAddToCart(productId, quantity) {
    var user = getCurrentUser();
    
    if (!user) {
        alert('请先登录后再添加商品到购物车');
        window.location.href = 'login.html';
        return false;
    }
    
    addToCart(productId, quantity);
    alert('已成功添加到购物车！');
    return true;
}

function getProductIdByName(name) {
    if (typeof products !== 'undefined') {
        var product = products.find(function(p) { return p.name === name; });
        return product ? product.id : null;
    }
    return null;
}

function initProductLinks() {
    var figures = document.querySelectorAll('.figure');
    figures.forEach(function(figure) {
        var figTitle = figure.querySelector('.figTitle');
        if (figTitle) {
            var productName = figTitle.textContent.trim();
            var productId = getProductIdByName(productName);
            
            if (productId) {
                figure.style.cursor = 'pointer';
                figure.addEventListener('click', function() {
                    window.location.href = 'product-detail.html?id=' + productId;
                });
            }
        }
    });
}

function initThemeToggle() {
    var themeToggle = document.getElementById('themeToggle');
    var themeIcon = document.querySelector('.theme-icon');
    
    if (!themeToggle || !themeIcon) return;
    
    function getSavedTheme() {
        return localStorage.getItem('mi_theme') || 'light';
    }
    
    function saveTheme(theme) {
        localStorage.setItem('mi_theme', theme);
    }
    
    function applyTheme(theme) {
        var html = document.documentElement;
        
        if (theme === 'dark') {
            html.classList.add('dark-mode');
            themeIcon.textContent = '☀️';
            themeIcon.title = '切换到浅色模式';
        } else {
            html.classList.remove('dark-mode');
            themeIcon.textContent = '🌙';
            themeIcon.title = '切换到深色模式';
        }
    }
    
    var savedTheme = getSavedTheme();
    applyTheme(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        var currentTheme = getSavedTheme();
        var newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        saveTheme(newTheme);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    updateLoginStatus();
    updateCartCount();
    updateCartMenu();
    initProductLinks();
});