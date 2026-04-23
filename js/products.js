var products = [
    {
        id: 1,
        name: "小米10 Pro",
        price: 4999,
        category: "小米手机",
        categoryLink: "xiaomi-phone.html",
        image: "images/mi10Pro.webp",
        subtitle: "骁龙865处理器 | 1亿像素 | 50倍变焦",
        specs: ["8GB+256GB", "12GB+256GB", "12GB+512GB"],
        features: [
            "骁龙865旗舰处理器，性能强劲",
            "1亿像素超清主摄，50倍变焦",
            "50W快充，30W无线快充",
            "双曲面OLED屏幕，显示效果出色"
        ]
    },
    {
        id: 2,
        name: "小米10",
        price: 3999,
        category: "小米手机",
        categoryLink: "xiaomi-phone.html",
        image: "images/mi10.webp",
        subtitle: "骁龙865处理器 | 1亿像素 | 30W快充",
        specs: ["8GB+128GB", "8GB+256GB", "12GB+256GB"],
        features: [
            "骁龙865处理器，旗舰性能",
            "1亿像素主摄，拍照出色",
            "30W快充，续航无忧",
            "90Hz刷新率屏幕，流畅体验"
        ]
    },
    {
        id: 3,
        name: "小米CC9 Pro",
        price: 2599,
        category: "小米手机",
        categoryLink: "xiaomi-phone.html",
        image: "images/micc9Pro.webp",
        subtitle: "1亿像素主摄 | 五摄四闪 | 5260mAh",
        specs: ["6GB+128GB", "8GB+128GB", "8GB+256GB"],
        features: [
            "1亿像素超清主摄",
            "五摄四闪，专业拍照",
            "5260mAh大电池",
            "30W快充，快速回血"
        ]
    },
    {
        id: 4,
        name: "小米CC9 Pro 5G",
        price: 3699,
        category: "小米手机",
        categoryLink: "xiaomi-phone.html",
        image: "images/micc9Pro5G.webp",
        subtitle: "双模5G | 1亿像素 | 超级夜景",
        specs: ["8GB+128GB", "8GB+256GB", "12GB+256GB"],
        features: [
            "双模5G，全场景覆盖",
            "1亿像素主摄",
            "超级夜景模式",
            "大电池长续航"
        ]
    },
    {
        id: 5,
        name: "小米CC9",
        price: 1499,
        category: "小米手机",
        categoryLink: "xiaomi-phone.html",
        image: "images/micc9.webp",
        subtitle: "索尼4800万 | 3200万自拍",
        specs: ["6GB+64GB", "6GB+128GB"],
        features: [
            "索尼4800万超清主摄",
            "3200万自拍镜头",
            "4030mAh大电池",
            "屏幕指纹解锁"
        ]
    },
    {
        id: 6,
        name: "小米CC9e",
        price: 1299,
        category: "小米手机",
        categoryLink: "xiaomi-phone.html",
        image: "images/micc9e.webp",
        subtitle: "索尼4800万 | 4030mAh大电池",
        specs: ["4GB+64GB", "6GB+64GB", "6GB+128GB"],
        features: [
            "索尼4800万主摄",
            "4030mAh大电池",
            "18W快充",
            "水滴全面屏"
        ]
    },
    {
        id: 7,
        name: "Redmi K30 Pro",
        price: 2999,
        category: "Redmi 红米",
        categoryLink: "redmi-phone.html",
        image: "images/Redmi30Pro.webp",
        subtitle: "骁龙865 | 弹出式全面屏",
        specs: ["6GB+128GB", "8GB+128GB", "8GB+256GB"],
        features: [
            "骁龙865旗舰处理器",
            "弹出式全面屏设计",
            "索尼6400万主摄",
            "4700mAh大电池"
        ]
    },
    {
        id: 8,
        name: "Redmi K30Pro 变焦版",
        price: 3799,
        category: "Redmi 红米",
        categoryLink: "redmi-phone.html",
        image: "images/Redmi30Pro1.webp",
        subtitle: "30倍变焦 | 骁龙865",
        specs: ["8GB+128GB", "8GB+256GB", "12GB+512GB"],
        features: [
            "30倍数码变焦",
            "骁龙865处理器",
            "弹出式全面屏",
            "4700mAh大电池"
        ]
    },
    {
        id: 9,
        name: "Redmi k30",
        price: 1699,
        category: "Redmi 红米",
        categoryLink: "redmi-phone.html",
        image: "images/Redmi30.webp",
        subtitle: "120Hz流速屏 | 索尼6400万",
        specs: ["6GB+64GB", "6GB+128GB", "8GB+128GB"],
        features: [
            "120Hz流速屏",
            "索尼6400万主摄",
            "4500mAh大电池",
            "27W快充"
        ]
    },
    {
        id: 10,
        name: "Redmi K30 5G",
        price: 1999,
        category: "Redmi 红米",
        categoryLink: "redmi-phone.html",
        image: "images/Redmi305g.webp",
        subtitle: "双模5G | 120Hz流速屏",
        specs: ["6GB+64GB", "6GB+128GB", "8GB+128GB"],
        features: [
            "双模5G全网通",
            "120Hz流速屏",
            "索尼6400万主摄",
            "4500mAh大电池"
        ]
    },
    {
        id: 11,
        name: "Redmi A8",
        price: 599,
        category: "Redmi 红米",
        categoryLink: "redmi-phone.html",
        image: "images/RedmiA8.webp",
        subtitle: "大电池 | 大字体",
        specs: ["3GB+32GB", "4GB+64GB"],
        features: [
            "5000mAh大电池",
            "大字体大音量",
            "人脸解锁",
            "AI相机"
        ]
    },
    {
        id: 12,
        name: "RedmiNote 8",
        price: 899,
        category: "Redmi 红米",
        categoryLink: "redmi-phone.html",
        image: "images/Redminote8.webp",
        subtitle: "4800万四摄 | 高通骁龙",
        specs: ["4GB+64GB", "6GB+64GB", "6GB+128GB"],
        features: [
            "4800万超清四摄",
            "高通骁龙处理器",
            "4000mAh大电池",
            "18W快充"
        ]
    },
    {
        id: 13,
        name: "Redmi 智能电视 MAX 98",
        price: 19999,
        category: "电视",
        categoryLink: "tv.html",
        image: "images/Redmi 智能电视 MAX 98.webp",
        subtitle: "98英寸巨幕 | 4K超高清",
        specs: ["标准版"],
        features: [
            "98英寸4K超高清屏幕",
            "MEMC运动补偿",
            "大功率立体音响",
            "PatchWall人工智能系统"
        ]
    },
    {
        id: 14,
        name: "Redmi 红米电视 70英寸",
        price: 3199,
        category: "电视",
        categoryLink: "tv.html",
        image: "images/Redmi 红米电视 70英寸.webp",
        subtitle: "70英寸4K | 人工智能",
        specs: ["标准版"],
        features: [
            "70英寸4K超高清",
            "人工智能语音",
            "海量内容",
            "杜比音效"
        ]
    },
    {
        id: 15,
        name: "小米壁画电视65英寸",
        price: 6999,
        category: "电视",
        categoryLink: "tv.html",
        image: "images/小米壁画电视65.jpg",
        subtitle: "壁画外观 | 4K超高清",
        specs: ["65英寸"],
        features: [
            "壁画式外观设计",
            "4K HDR超高清",
            "远场语音",
            "分体式音响"
        ]
    },
    {
        id: 16,
        name: "小米全面屏电视E55A",
        price: 1799,
        category: "电视",
        categoryLink: "tv.html",
        image: "images/小米全面屏电视E55A.jpg",
        subtitle: "55英寸全面屏 | 4K HDR",
        specs: ["55英寸"],
        features: [
            "全面屏设计",
            "4K HDR画质",
            "人工智能语音",
            "海量影视内容"
        ]
    },
    {
        id: 17,
        name: "小米电视4A 32英寸",
        price: 699,
        category: "电视",
        categoryLink: "tv.html",
        image: "images/小米电视4A.png",
        subtitle: "高清画质 | 人工智能",
        specs: ["32英寸"],
        features: [
            "高清分辨率",
            "PatchWall系统",
            "人工智能语音",
            "64位高性能处理器"
        ]
    },
    {
        id: 18,
        name: "小米电视4A 55英寸",
        price: 1699,
        category: "电视",
        categoryLink: "tv.html",
        image: "images/小米电视4A 55英寸.jpg",
        subtitle: "4K超高清 | 人工智能",
        specs: ["55英寸"],
        features: [
            "4K超高清分辨率",
            "HDR画质增强",
            "人工智能语音",
            "64位四核处理器"
        ]
    },
    {
        id: 19,
        name: "RedmiBook",
        price: 4199,
        category: "笔记本",
        categoryLink: "laptop.html",
        image: "images/RedmiBook 4199.webp",
        subtitle: "全金属轻薄 | 第十代酷睿",
        specs: ["i5+8GB+512GB", "i7+16GB+512GB"],
        features: [
            "第十代英特尔酷睿处理器",
            "全金属机身",
            "14英寸IPS屏幕",
            "快速充电"
        ]
    },
    {
        id: 20,
        name: "小米笔记本Pro 15",
        price: 5499,
        category: "笔记本",
        categoryLink: "laptop.html",
        image: "images/小米笔记本Pro 15 5499.png",
        subtitle: "15.6英寸 | 专业性能",
        specs: ["i5+8GB+256GB", "i7+16GB+512GB"],
        features: [
            "15.6英寸全高清屏幕",
            "专业级性能",
            "全金属机身",
            "长效续航"
        ]
    },
    {
        id: 21,
        name: "RedmiBook 14",
        price: 3999,
        category: "笔记本",
        categoryLink: "laptop.html",
        image: "images/RedmiBook 14 3999.webp",
        subtitle: "14英寸轻薄 | 高性能",
        specs: ["i5+8GB+512GB", "R5+8GB+512GB"],
        features: [
            "14英寸全高清屏幕",
            "高性能处理器",
            "轻薄便携",
            "快速充电"
        ]
    },
    {
        id: 22,
        name: "游戏本2019款",
        price: 6999,
        category: "笔记本",
        categoryLink: "laptop.html",
        image: "images/游戏本2019款 6999.webp",
        subtitle: "专业游戏本 | 高性能显卡",
        specs: ["i5+8GB+512GB+GTX1660", "i7+16GB+1TB+RTX2060"],
        features: [
            "高性能独立显卡",
            "高刷新率电竞屏",
            "专业级散热系统",
            "RGB背光键盘"
        ]
    },
    {
        id: 23,
        name: "小米笔记本15.6",
        price: 3999,
        category: "笔记本",
        categoryLink: "laptop.html",
        image: "images/小米笔记本15.6 3999.png",
        subtitle: "15.6英寸 | 大屏办公",
        specs: ["i5+8GB+256GB", "i5+8GB+1TB"],
        features: [
            "15.6英寸大屏幕",
            "独立数字键盘",
            "长效续航",
            "轻薄便携"
        ]
    },
    {
        id: 24,
        name: "小米笔记本Air 12.5",
        price: 3299,
        category: "笔记本",
        categoryLink: "laptop.html",
        image: "images/小米笔记本Air 12.5 3299.png",
        subtitle: "12.5英寸 | 超轻薄",
        specs: ["M3+4GB+128GB", "i5+8GB+256GB"],
        features: [
            "12.5英寸超轻薄",
            "全金属机身",
            "长效续航",
            "快速充电"
        ]
    },
    {
        id: 25,
        name: "米家互联网空调C1（一级能效）",
        price: 1999,
        category: "家电",
        categoryLink: "appliance.html",
        image: "images/米家互联网空调C1（一级能效） 1999webp.webp",
        subtitle: "一级能效 | 智能控制",
        specs: ["1.5匹"],
        features: [
            "一级能效，省电节能",
            "智能APP控制",
            "自清洁功能",
            "静音设计"
        ]
    },
    {
        id: 26,
        name: "米家互联网空调C1",
        price: 1999,
        category: "家电",
        categoryLink: "appliance.html",
        image: "images/米家互联网空调C1 1999.png",
        subtitle: "智能控制 | 高效制冷",
        specs: ["1.5匹"],
        features: [
            "智能APP控制",
            "高效制冷制热",
            "自清洁功能",
            "静音运行"
        ]
    },
    {
        id: 27,
        name: "Redmi全自动波轮洗衣机1A 8kg",
        price: 779,
        category: "家电",
        categoryLink: "appliance.html",
        image: "images/Redmi全自动波轮洗衣机1A 8kg 779.jpg",
        subtitle: "8公斤容量 | 全自动",
        specs: ["8kg"],
        features: [
            "8公斤大容量",
            "全自动操作",
            "多种洗涤程序",
            "省水省电"
        ]
    },
    {
        id: 28,
        name: "米家互联网洗烘一体机",
        price: 1999,
        category: "家电",
        categoryLink: "appliance.html",
        image: "images/米家互联网洗烘一体机 1999.png",
        subtitle: "洗烘一体 | 智能控制",
        specs: ["10kg"],
        features: [
            "洗烘一体，一步到位",
            "智能APP控制",
            "10公斤大容量",
            "多种洗涤模式"
        ]
    },
    {
        id: 29,
        name: "米家风冷对开门冰箱 483L",
        price: 2299,
        category: "家电",
        categoryLink: "appliance.html",
        image: "images/米家风冷对开门冰箱 483L 2299.webp",
        subtitle: "483L大容量 | 风冷无霜",
        specs: ["483L"],
        features: [
            "483L超大容量",
            "风冷无霜技术",
            "智能温控",
            "静音运行"
        ]
    },
    {
        id: 30,
        name: "米家两门冰箱 160L",
        price: 899,
        category: "家电",
        categoryLink: "appliance.html",
        image: "images/米家两门冰箱 160L 899.webp",
        subtitle: "160L | 小巧实用",
        specs: ["160L"],
        features: [
            "160L实用容量",
            "小巧不占地",
            "高效制冷",
            "静音设计"
        ]
    },
    {
        id: 31,
        name: "小米AIoT路由器 AX3600",
        price: 599,
        category: "路由器",
        categoryLink: "router.html",
        image: "images/小米AIoT路由器 AX3600.webp",
        subtitle: "WiFi6 | AIoT天线",
        specs: ["标准版"],
        features: [
            "WiFi6新一代技术",
            "AIoT智能天线",
            "6路独立信号放大器",
            "高通四核处理器"
        ]
    },
    {
        id: 32,
        name: "Redmi路由器AC2100",
        price: 169,
        category: "路由器",
        categoryLink: "router.html",
        image: "images/Redmi路由器AC2100.webp",
        subtitle: "2100M双频 | 高性价比",
        specs: ["标准版"],
        features: [
            "2100M双频并发",
            "6路高增益天线",
            "双核处理器",
            "游戏加速"
        ]
    },
    {
        id: 33,
        name: "小米路由器AC2100",
        price: 229,
        category: "路由器",
        categoryLink: "router.html",
        image: "images/小米路由器AC2100.webp",
        subtitle: "2100M | 游戏加速",
        specs: ["标准版"],
        features: [
            "2100M双频WiFi",
            "4路高增益天线",
            "游戏加速器",
            "高通双核处理器"
        ]
    },
    {
        id: 34,
        name: "小米路由器 Mesh",
        price: 999,
        category: "路由器",
        categoryLink: "router.html",
        image: "images/小米路由器 Mesh.jpg",
        subtitle: "Mesh分布式 | 全屋覆盖",
        specs: ["双母装"],
        features: [
            "Mesh分布式路由",
            "全屋WiFi覆盖",
            "自动切换最优信号",
            "千兆网口"
        ]
    },
    {
        id: 35,
        name: "小米路由器4A 千兆版",
        price: 129,
        category: "路由器",
        categoryLink: "router.html",
        image: "images/小米路由器4A 千兆版.jpg",
        subtitle: "千兆端口 | 双频并发",
        specs: ["标准版"],
        features: [
            "全千兆网口",
            "1200M双频WiFi",
            "4路高增益天线",
            "APP远程管理"
        ]
    },
    {
        id: 36,
        name: "小米路由器4C",
        price: 69,
        category: "路由器",
        categoryLink: "router.html",
        image: "images/小米路由器4C.jpg",
        subtitle: "300M | 高性价比",
        specs: ["标准版"],
        features: [
            "300M无线速率",
            "4路高增益天线",
            "智能防蹭网",
            "APP远程管理"
        ]
    },
    {
        id: 37,
        name: "小米智能摄像机 云台版",
        price: 179,
        category: "智能硬件",
        categoryLink: "smart-hardware.html",
        image: "images/小米智能摄像机 云台版.jpg",
        subtitle: "1080P高清 | 360°视角",
        specs: ["标准版", "1080P版"],
        features: [
            "1080P高清画质",
            "360°全景视角",
            "AI人形侦测",
            "双向语音对讲"
        ]
    },
    {
        id: 38,
        name: "小米小爱老师",
        price: 425,
        category: "智能硬件",
        categoryLink: "smart-hardware.html",
        image: "images/小米小爱老师.jpg",
        subtitle: "AI翻译机 | 学习机",
        specs: ["标准版", "4G版"],
        features: [
            "AI智能翻译",
            "多国语言学习",
            "电子词典",
            "口语训练"
        ]
    },
    {
        id: 39,
        name: "小米米家智能门锁",
        price: 1199,
        category: "智能硬件",
        categoryLink: "smart-hardware.html",
        image: "images/小米米家智能门锁.jpg",
        subtitle: "指纹锁 | 智能安防",
        specs: ["标准版", "NFC版"],
        features: [
            "指纹识别开锁",
            "多种开锁方式",
            "智能联动",
            "安全防护"
        ]
    },
    {
        id: 40,
        name: "Redmi小爱触屏音箱 8英寸",
        price: 349,
        category: "智能硬件",
        categoryLink: "smart-hardware.html",
        image: "images/Redmi小爱触屏音箱 8英寸.webp",
        subtitle: "8英寸大屏 | 智能音箱",
        specs: ["标准版"],
        features: [
            "8英寸高清大屏",
            "小爱同学语音控制",
            "海量影视内容",
            "智能家电控制"
        ]
    },
    {
        id: 41,
        name: "小爱触屏音箱",
        price: 199,
        category: "智能硬件",
        categoryLink: "smart-hardware.html",
        image: "images/小爱触屏音箱.jpg",
        subtitle: "触屏音箱 | 智能控制",
        specs: ["标准版"],
        features: [
            "触屏操作",
            "小爱同学语音助手",
            "智能家电控制",
            "丰富内容资源"
        ]
    },
    {
        id: 42,
        name: "Redmi小爱音箱 Play",
        price: 79,
        category: "智能硬件",
        categoryLink: "smart-hardware.html",
        image: "images/Redmi小爱音箱 Play.webp",
        subtitle: "高性价比 | 智能音箱",
        specs: ["标准版"],
        features: [
            "小爱同学语音控制",
            "高性价比",
            "智能家电控制",
            "丰富音频内容"
        ]
    }
];

function getProductById(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            return products[i];
        }
    }
    return null;
}

function getProductByName(name) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].name === name) {
            return products[i];
        }
    }
    return null;
}

function searchProducts(keyword) {
    var results = [];
    keyword = keyword.toLowerCase();
    for (var i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase().indexOf(keyword) !== -1 ||
            products[i].subtitle.toLowerCase().indexOf(keyword) !== -1 ||
            products[i].category.toLowerCase().indexOf(keyword) !== -1) {
            results.push(products[i]);
        }
    }
    return results;
}

function getProductPageName(productName) {
    return 'product-' + productName.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '-') + '.html';
}
