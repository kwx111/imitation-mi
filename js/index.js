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


//主菜单及其子项
var menu = document.getElementById("nav-list");
//子菜单及其子项
var subMenu = document.getElementById("item-chil");

function setMenu() {
    if (!menu || !subMenu) return;
    
    var menuItems = menu.getElementsByClassName("nav-z");
    var subMenuItems = subMenu.getElementsByClassName("item-children-list");
    
    if (!menuItems || !subMenuItems) return;
    
    //遍历主菜单，绑定事件
    for (var i = 0; i<menuItems.length; i++)
    {
        //为每一个菜单项添加一个自定义的索引属性,因为for循环内的function用i全是最大值,无法具体索引到某一个节点
        menuItems[i].setAttribute("data-index",i);
        //鼠标滑过触发事件
        menuItems[i].onmouseover = function () {
            //显示子菜单
            console.log("1");
            subMenu.style.display = 'block';
            //显示子菜单项
            for (var j = 0; j < subMenuItems.length; j++){
                subMenuItems[j].style.display = 'none';
                
                menuItems[j].style.background = 'none';
            }
            var idx = this.getAttribute("data-index");
            subMenuItems[idx].style.display = 'block';
        };

        //鼠标离开整个主菜单触发事件
        menu.onmouseout = function () {
            //隐藏子菜单
            subMenu.style.display = 'none';
        };
        //保证鼠标移动到子菜单上，离开主菜单时，子菜单不会消失
        subMenu.onmouseover = function () {
            this.style.display = 'block';
        };
        //鼠标离开子菜单时，子菜单消失
        subMenu.onmouseout = function () {
            this.style.display = 'none';
        };
    }
}
setMenu();