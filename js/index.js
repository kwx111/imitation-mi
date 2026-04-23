var items = document.getElementsByClassName("item");
var goProBtn = document.getElementById("goPro");
var goNextBtn = document.getElementById("goNext");
var point = document.getElementsByClassName("pointitem");
var wrap = document.getElementsByClassName("wrap")[0];
var index = 0;
var autoPlayTimer = null;
var isPlaying = true;

var searchCarouselTimer = null;
var currentProductIndex = 0;
var isUserInput = false;
var currentPlaceholder = '';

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
goNextBtn.addEventListener('click',function(){
    goNext();
    resetAutoPlay();
})
goProBtn.addEventListener('click',function(){
    goPro();
    resetAutoPlay();
})
for(var i = 0 ;i<point.length; i++){
    point[i].addEventListener('click',function(){
        var points = this.getAttribute("data-index");
        index = points;
        goIndex();
        resetAutoPlay();
    })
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

if (wrap) {
    wrap.addEventListener('mouseenter', function() {
        stopAutoPlay();
    });
    wrap.addEventListener('mouseleave', function() {
        isPlaying = true;
    });
}

startAutoPlay();

var search = document.getElementById("search");
var searchBtn = document.getElementById("searchbtn");
var searchHot = document.getElementById("searchhot");
var searchForm = document.getElementById("search-form");

search.onblur = function(){
    searchBtn.style.border="1px solid #e0e0e0";
    searchHot.style.display="block";
    if (search.value === '') {
        isUserInput = false;
        startSearchCarousel();
    }
}
search.addEventListener('click',function(){
    searchBtn.style.border="1px solid #ff6700";
    searchBtn.style.borderLeft="none";
    searchHot.style.display="none";
})

search.addEventListener('input', function() {
    if (search.value !== '') {
        isUserInput = true;
        stopSearchCarousel();
    } else {
        isUserInput = false;
        startSearchCarousel();
    }
});

search.addEventListener('focus', function() {
    searchHot.style.display="none";
});

function startSearchCarousel() {
    if (typeof products === 'undefined') return;
    if (searchCarouselTimer) return;
    
    if (products.length === 0) return;
    
    updateSearchPlaceholder();
    searchCarouselTimer = setInterval(function() {
        if (!isUserInput) {
            currentProductIndex = (currentProductIndex + 1) % products.length;
            updateSearchPlaceholder();
        }
    }, 2000);
}

function stopSearchCarousel() {
    if (searchCarouselTimer) {
        clearInterval(searchCarouselTimer);
        searchCarouselTimer = null;
    }
}

function updateSearchPlaceholder() {
    if (typeof products === 'undefined') return;
    if (products.length === 0) return;
    
    var product = products[currentProductIndex];
    currentPlaceholder = product.name;
    search.placeholder = currentPlaceholder;
    search.style.color = '#b0b0b0';
    search.style.fontSize = '12px';
}

function performSearch() {
    var searchValue = search.value.trim();
    
    if (searchValue === '' && currentPlaceholder !== '') {
        searchValue = currentPlaceholder;
    }
    
    if (searchValue === '') {
        return;
    }
    
    if (typeof products === 'undefined') {
        alert('搜索功能暂时不可用');
        return;
    }
    
    var exactProduct = getProductByName(searchValue);
    if (exactProduct) {
        window.location.href = 'product.html?name=' + encodeURIComponent(exactProduct.name);
        return;
    }
    
    var results = searchProducts(searchValue);
    if (results.length > 0) {
        window.location.href = 'product.html?name=' + encodeURIComponent(results[0].name);
    } else {
        alert('未找到相关商品，请尝试其他关键词');
    }
}

if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
        e.preventDefault();
        performSearch();
    });
}

if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        performSearch();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    if (search && search.value === '') {
        startSearchCarousel();
    }
});

var itemcil = document.getElementById("item-chil");



//主菜单及其子项
var menu = document.getElementById("nav-list");
var menuItems = menu.getElementsByClassName("nav-z");
//子菜单及其子项
var subMenu = document.getElementById("item-chil");
var subMenuItems = subMenu.getElementsByClassName("item-children-list");

function setMenu() {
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