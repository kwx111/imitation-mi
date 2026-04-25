var products = [
    {
        id: 1,
        name: "小米10 Pro",
        price: 4999,
        originalPrice: 4999,
        category: "小米手机",
        image: "images/mi10Pro.webp",
        description: "骁龙865处理器 | 1亿像素 | 50倍变焦",
        features: ["骁龙865处理器", "1亿像素主摄", "50倍数字变焦", "4500mAh大电池", "50W快充"],
        specs: {
            "处理器": "骁龙865",
            "屏幕": "6.67英寸 AMOLED",
            "摄像头": "1亿像素主摄",
            "电池": "4500mAh",
            "充电": "50W有线快充",
            "网络": "双模5G"
        },
        flag: "new"
    },
    {
        id: 2,
        name: "小米10",
        price: 3999,
        originalPrice: 3999,
        category: "小米手机",
        image: "images/mi10.webp",
        description: "骁龙865处理器 | 1亿像素 | 30W快充",
        features: ["骁龙865处理器", "1亿像素主摄", "30W快充", "4780mAh大电池", "双模5G"],
        specs: {
            "处理器": "骁龙865",
            "屏幕": "6.67英寸 AMOLED",
            "摄像头": "1亿像素主摄",
            "电池": "4780mAh",
            "充电": "30W有线快充",
            "网络": "双模5G"
        },
        flag: "hot"
    },
    {
        id: 3,
        name: "小米CC9 Pro",
        price: 2599,
        originalPrice: 2799,
        category: "小米手机",
        image: "images/micc9Pro.webp",
        description: "1亿像素主摄 | 五摄四闪 | 5260mAh",
        features: ["1亿像素主摄", "五摄四闪", "5260mAh大电池", "30W快充", "骁龙730G"],
        specs: {
            "处理器": "骁龙730G",
            "屏幕": "6.47英寸 AMOLED",
            "摄像头": "1亿像素主摄",
            "电池": "5260mAh",
            "充电": "30W有线快充",
            "网络": "4G"
        },
        flag: "sale"
    },
    {
        id: 4,
        name: "小米CC9 Pro 5G",
        price: 3699,
        originalPrice: 3699,
        category: "小米手机",
        image: "images/micc9Pro5G.webp",
        description: "双模5G | 1亿像素 | 超级夜景",
        features: ["双模5G", "1亿像素主摄", "超级夜景", "5260mAh大电池", "骁龙765G"],
        specs: {
            "处理器": "骁龙765G",
            "屏幕": "6.47英寸 AMOLED",
            "摄像头": "1亿像素主摄",
            "电池": "5260mAh",
            "充电": "30W有线快充",
            "网络": "双模5G"
        },
        flag: "new"
    },
    {
        id: 5,
        name: "小米CC9",
        price: 1499,
        originalPrice: 1499,
        category: "小米手机",
        image: "images/micc9.webp",
        description: "索尼4800万 | 3200万自拍",
        features: ["索尼4800万主摄", "3200万自拍", "4030mAh电池", "骁龙710", "多功能NFC"],
        specs: {
            "处理器": "骁龙710",
            "屏幕": "6.39英寸 AMOLED",
            "摄像头": "4800万主摄",
            "电池": "4030mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 6,
        name: "小米CC9e",
        price: 1299,
        originalPrice: 1299,
        category: "小米手机",
        image: "images/micc9e.webp",
        description: "索尼4800万 | 4030mAh大电池",
        features: ["索尼4800万主摄", "4030mAh大电池", "骁龙665", "18W快充", "AI三摄"],
        specs: {
            "处理器": "骁龙665",
            "屏幕": "6.088英寸 AMOLED",
            "摄像头": "4800万主摄",
            "电池": "4030mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 7,
        name: "小米10 至尊纪念版",
        price: 5299,
        originalPrice: 5299,
        category: "小米手机",
        image: "images/mi10Pro.webp",
        description: "120倍变焦 | 120W快充",
        features: ["120倍变焦", "120W快充", "骁龙865", "120Hz高刷", "双模5G"],
        specs: {
            "处理器": "骁龙865",
            "屏幕": "6.67英寸 AMOLED 120Hz",
            "摄像头": "4800万主摄 120倍变焦",
            "电池": "4500mAh",
            "充电": "120W有线快充",
            "网络": "双模5G"
        },
        flag: "new"
    },
    {
        id: 8,
        name: "小米10 青春版",
        price: 2099,
        originalPrice: 2099,
        category: "小米手机",
        image: "images/mi10.webp",
        description: "50倍潜望式变焦 | 双模5G",
        features: ["50倍潜望式变焦", "双模5G", "骁龙765G", "4160mAh电池", "AI四摄"],
        specs: {
            "处理器": "骁龙765G",
            "屏幕": "6.57英寸 AMOLED",
            "摄像头": "4800万主摄 50倍变焦",
            "电池": "4160mAh",
            "充电": "22.5W快充",
            "网络": "双模5G"
        },
        flag: "hot"
    },
    {
        id: 9,
        name: "Redmi K30 Pro",
        price: 2999,
        originalPrice: 2999,
        category: "Redmi 红米",
        image: "images/Redmi30Pro.webp",
        description: "骁龙865处理器 | 弹出式全面屏",
        features: ["骁龙865处理器", "弹出式全面屏", "双模5G", "4700mAh大电池", "33W快充"],
        specs: {
            "处理器": "骁龙865",
            "屏幕": "6.67英寸 AMOLED",
            "摄像头": "6400万主摄",
            "电池": "4700mAh",
            "充电": "33W快充",
            "网络": "双模5G"
        },
        flag: "new"
    },
    {
        id: 10,
        name: "Redmi K30Pro 变焦版",
        price: 3799,
        originalPrice: 3799,
        category: "Redmi 红米",
        image: "images/Redmi30Pro1.webp",
        description: "骁龙865 | 30倍变焦 | 8K视频",
        features: ["骁龙865处理器", "30倍变焦", "8K视频", "弹出式全面屏", "4700mAh"],
        specs: {
            "处理器": "骁龙865",
            "屏幕": "6.67英寸 AMOLED",
            "摄像头": "6400万主摄 30倍变焦",
            "电池": "4700mAh",
            "充电": "33W快充",
            "网络": "双模5G"
        },
        flag: "hot"
    },
    {
        id: 11,
        name: "Redmi k30",
        price: 1699,
        originalPrice: 1899,
        category: "Redmi 红米",
        image: "images/Redmi30.webp",
        description: "120Hz流速屏 | 6400万四摄",
        features: ["120Hz流速屏", "6400万四摄", "骁龙730G", "4500mAh", "27W快充"],
        specs: {
            "处理器": "骁龙730G",
            "屏幕": "6.67英寸 120Hz",
            "摄像头": "6400万四摄",
            "电池": "4500mAh",
            "充电": "27W快充",
            "网络": "4G"
        },
        flag: "sale"
    },
    {
        id: 12,
        name: "Redmi K30 5G",
        price: 1999,
        originalPrice: 1999,
        category: "Redmi 红米",
        image: "images/Redmi305g.webp",
        description: "双模5G | 120Hz流速屏 | 6400万",
        features: ["双模5G", "120Hz流速屏", "6400万四摄", "骁龙765G", "4500mAh"],
        specs: {
            "处理器": "骁龙765G",
            "屏幕": "6.67英寸 120Hz",
            "摄像头": "6400万四摄",
            "电池": "4500mAh",
            "充电": "30W快充",
            "网络": "双模5G"
        },
        flag: "new"
    },
    {
        id: 13,
        name: "Redmi A8",
        price: 599,
        originalPrice: 599,
        category: "Redmi 红米",
        image: "images/RedmiA8.webp",
        description: "5000mAh大电池 | 人脸解锁",
        features: ["5000mAh大电池", "人脸解锁", "AI双摄", "骁龙439", "18W快充"],
        specs: {
            "处理器": "骁龙439",
            "屏幕": "6.22英寸",
            "摄像头": "AI双摄",
            "电池": "5000mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 14,
        name: "RedmiNote 8",
        price: 899,
        originalPrice: 899,
        category: "Redmi 红米",
        image: "images/Redminote8.webp",
        description: "4800万四摄 | 骁龙665",
        features: ["4800万四摄", "骁龙665", "4000mAh", "18W快充", "指纹+人脸双解锁"],
        specs: {
            "处理器": "骁龙665",
            "屏幕": "6.3英寸",
            "摄像头": "4800万四摄",
            "电池": "4000mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 15,
        name: "RedmiNote 8 Pro",
        price: 1199,
        originalPrice: 1199,
        category: "Redmi 红米",
        image: "images/Redminote8.webp",
        description: "6400万全场景四摄 | 液冷游戏芯",
        features: ["6400万全场景四摄", "液冷游戏芯", "4500mAh", "18W快充", "NFC"],
        specs: {
            "处理器": "Helio G90T",
            "屏幕": "6.53英寸",
            "摄像头": "6400万四摄",
            "电池": "4500mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 16,
        name: "Redmi Note 9",
        price: 999,
        originalPrice: 999,
        category: "Redmi 红米",
        image: "images/Redmi30.webp",
        description: "5000mAh大电池 | 18W快充",
        features: ["5000mAh大电池", "18W快充", "4800万三摄", "骁龙662", "指纹解锁"],
        specs: {
            "处理器": "骁龙662",
            "屏幕": "6.53英寸",
            "摄像头": "4800万三摄",
            "电池": "5000mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 17,
        name: "Redmi Note 9 Pro",
        price: 1599,
        originalPrice: 1599,
        category: "Redmi 红米",
        image: "images/Redmi305g.webp",
        description: "一亿像素 | 骁龙750G | 120Hz",
        features: ["一亿像素", "骁龙750G", "120Hz高刷", "4820mAh", "33W快充"],
        specs: {
            "处理器": "骁龙750G",
            "屏幕": "6.67英寸 120Hz",
            "摄像头": "一亿像素",
            "电池": "4820mAh",
            "充电": "33W快充",
            "网络": "双模5G"
        },
        flag: "new"
    },
    {
        id: 18,
        name: "Redmi 8A",
        price: 699,
        originalPrice: 699,
        category: "Redmi 红米",
        image: "images/RedmiA8.webp",
        description: "5000mAh | 骁龙439 | 18W快充",
        features: ["5000mAh", "骁龙439", "18W快充", "人脸解锁", "AI双摄"],
        specs: {
            "处理器": "骁龙439",
            "屏幕": "6.22英寸",
            "摄像头": "AI双摄",
            "电池": "5000mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 19,
        name: "Redmi 9",
        price: 799,
        originalPrice: 799,
        category: "Redmi 红米",
        image: "images/Redmi30.webp",
        description: "5020mAh | 1080P全高清 | 全场景AI四摄",
        features: ["5020mAh", "1080P全高清", "全场景AI四摄", "Helio G80", "18W快充"],
        specs: {
            "处理器": "Helio G80",
            "屏幕": "6.53英寸 1080P",
            "摄像头": "全场景AI四摄",
            "电池": "5020mAh",
            "充电": "18W快充",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 20,
        name: "Redmi 9A",
        price: 599,
        originalPrice: 599,
        category: "Redmi 红米",
        image: "images/Redmi305g.webp",
        description: "5000mAh大电量 | 人脸解锁",
        features: ["5000mAh大电量", "人脸解锁", "1300万AI相机", "Helio G25", "6.53英寸大屏"],
        specs: {
            "处理器": "Helio G25",
            "屏幕": "6.53英寸",
            "摄像头": "1300万AI相机",
            "电池": "5000mAh",
            "充电": "10W",
            "网络": "4G"
        },
        flag: ""
    },
    {
        id: 21,
        name: "Redmi 智能电视 MAX 98",
        price: 19999,
        originalPrice: 19999,
        category: "电视",
        image: "images/Redmi 智能电视 MAX 98.webp",
        description: "98英寸巨屏 | 4K超高清 | 动态直降",
        features: ["98英寸巨屏", "4K超高清", "动态直降", "MEMC运动补偿", "小爱同学"],
        specs: {
            "屏幕尺寸": "98英寸",
            "分辨率": "4K超高清",
            "MEMC": "支持",
            "处理器": "四核A73+A53",
            "存储": "4GB+64GB",
            "AI语音": "支持小爱同学"
        },
        flag: "new"
    },
    {
        id: 22,
        name: "Redmi 红米电视 70英寸",
        price: 3199,
        originalPrice: 3199,
        category: "电视",
        image: "images/Redmi 红米电视 70英寸.webp",
        description: "70英寸巨屏 | 4K超高清 | 杜比音效",
        features: ["70英寸巨屏", "4K超高清", "杜比音效", "HDR", "PatchWall"],
        specs: {
            "屏幕尺寸": "70英寸",
            "分辨率": "4K超高清",
            "HDR": "支持",
            "处理器": "四核A53",
            "存储": "2GB+16GB",
            "AI语音": "支持"
        },
        flag: "hot"
    },
    {
        id: 23,
        name: "小米壁画电视65英寸",
        price: 6999,
        originalPrice: 6999,
        category: "电视",
        image: "images/小米壁画电视65.jpg",
        description: "壁画形态设计 | 4K超高清 | 人工智能",
        features: ["壁画形态设计", "4K超高清", "人工智能", "远场语音", "超薄机身"],
        specs: {
            "屏幕尺寸": "65英寸",
            "分辨率": "4K超高清",
            "设计": "壁画形态",
            "远场语音": "支持",
            "存储": "2GB+32GB",
            "厚度": "13.9mm"
        },
        flag: "new"
    },
    {
        id: 24,
        name: "小米全面屏电视E55A",
        price: 1799,
        originalPrice: 1799,
        category: "电视",
        image: "images/小米全面屏电视E55A.jpg",
        description: "全面屏设计 | 4K超高清 | 杜比音效",
        features: ["全面屏设计", "4K超高清", "杜比音效", "HDR", "PatchWall"],
        specs: {
            "屏幕尺寸": "55英寸",
            "分辨率": "4K超高清",
            "设计": "全面屏",
            "HDR": "支持",
            "存储": "1GB+8GB",
            "AI语音": "支持"
        },
        flag: "sale"
    },
    {
        id: 25,
        name: "小米电视4A 32英寸",
        price: 699,
        originalPrice: 699,
        category: "电视",
        image: "images/小米电视4A.png",
        description: "高清智能 | 人工智能语音 | 64位处理器",
        features: ["高清智能", "人工智能语音", "64位处理器", "1GB+8GB", "PatchWall"],
        specs: {
            "屏幕尺寸": "32英寸",
            "分辨率": "高清",
            "处理器": "64位四核",
            "存储": "1GB+8GB",
            "AI语音": "支持",
            "蓝牙": "支持"
        },
        flag: ""
    },
    {
        id: 26,
        name: "小米电视4A 55英寸",
        price: 1699,
        originalPrice: 1699,
        category: "电视",
        image: "images/小米电视4A 55英寸.jpg",
        description: "4K超高清 | 人工智能语音 | 64位处理器",
        features: ["4K超高清", "人工智能语音", "64位处理器", "2GB+8GB", "HDR"],
        specs: {
            "屏幕尺寸": "55英寸",
            "分辨率": "4K超高清",
            "HDR": "支持",
            "处理器": "64位四核",
            "存储": "2GB+8GB",
            "AI语音": "支持"
        },
        flag: ""
    },
    {
        id: 27,
        name: "RedmiBook",
        price: 4199,
        originalPrice: 4199,
        category: "笔记本",
        image: "images/RedmiBook 4199.webp",
        description: "第十代酷睿 | 全金属机身 | 高性能轻薄本",
        features: ["第十代酷睿", "全金属机身", "高性能轻薄本", "14英寸", "指纹解锁"],
        specs: {
            "处理器": "第十代酷睿i5",
            "屏幕": "14英寸 全高清",
            "内存": "8GB",
            "硬盘": "512GB SSD",
            "显卡": "MX250",
            "重量": "1.5kg"
        },
        flag: "new"
    },
    {
        id: 28,
        name: "小米笔记本Pro 15",
        price: 5499,
        originalPrice: 5499,
        category: "笔记本",
        image: "images/小米笔记本Pro 15 5499.png",
        description: "第十代酷睿 | 全功能Type-C | 高性能专业本",
        features: ["第十代酷睿", "全功能Type-C", "高性能专业本", "15.6英寸", "指纹解锁"],
        specs: {
            "处理器": "第十代酷睿i5",
            "屏幕": "15.6英寸 全高清",
            "内存": "8GB",
            "硬盘": "512GB SSD",
            "显卡": "MX250",
            "重量": "2.0kg"
        },
        flag: "hot"
    },
    {
        id: 29,
        name: "RedmiBook 14",
        price: 3999,
        originalPrice: 3999,
        category: "笔记本",
        image: "images/RedmiBook 14 3999.webp",
        description: "第十代酷睿 | 全金属机身 | 轻薄便携",
        features: ["第十代酷睿", "全金属机身", "轻薄便携", "14英寸", "MX250独显"],
        specs: {
            "处理器": "第十代酷睿i5",
            "屏幕": "14英寸 全高清",
            "内存": "8GB",
            "硬盘": "512GB SSD",
            "显卡": "MX250",
            "重量": "1.5kg"
        },
        flag: "sale"
    },
    {
        id: 30,
        name: "游戏本2019款",
        price: 6999,
        originalPrice: 6999,
        category: "笔记本",
        image: "images/游戏本2019款 6999.webp",
        description: "第九代酷睿i7 | GTX1660Ti | 144Hz电竞屏",
        features: ["第九代酷睿i7", "GTX1660Ti", "144Hz电竞屏", "15.6英寸", "RGB键盘"],
        specs: {
            "处理器": "第九代酷睿i7",
            "屏幕": "15.6英寸 144Hz",
            "内存": "16GB",
            "硬盘": "512GB SSD",
            "显卡": "GTX1660Ti",
            "散热": "双风扇四热管"
        },
        flag: "new"
    },
    {
        id: 31,
        name: "小米笔记本15.6",
        price: 3999,
        originalPrice: 3999,
        category: "笔记本",
        image: "images/小米笔记本15.6 3999.png",
        description: "第八代酷睿 | 15.6英寸大屏 | 独立显卡",
        features: ["第八代酷睿", "15.6英寸大屏", "独立显卡", "256GB SSD", "指纹解锁"],
        specs: {
            "处理器": "第八代酷睿i5",
            "屏幕": "15.6英寸 全高清",
            "内存": "8GB",
            "硬盘": "256GB SSD",
            "显卡": "MX110",
            "重量": "2.18kg"
        },
        flag: ""
    },
    {
        id: 32,
        name: "小米笔记本Air 12.5",
        price: 3299,
        originalPrice: 3299,
        category: "笔记本",
        image: "images/小米笔记本Air 12.5 3299.png",
        description: "12.5英寸全金属 | 超轻薄 | 长续航",
        features: ["12.5英寸全金属", "超轻薄", "长续航", "256GB SSD", "指纹解锁"],
        specs: {
            "处理器": "酷睿M3",
            "屏幕": "12.5英寸 全高清",
            "内存": "4GB",
            "硬盘": "256GB SSD",
            "显卡": "核显",
            "重量": "1.07kg"
        },
        flag: ""
    },
    {
        id: 33,
        name: "米家互联网空调C1（一级能效）",
        price: 1999,
        originalPrice: 1999,
        category: "家电",
        image: "images/米家互联网空调C1（一级能效） 1999webp.webp",
        description: "一级能效 | 1.5匹 | 智能控制 | 静音运行",
        features: ["一级能效", "1.5匹", "智能控制", "静音运行", "自清洁"],
        specs: {
            "能效等级": "一级能效",
            "匹数": "1.5匹",
            "制冷量": "3500W",
            "制热量": "4500W",
            "智能控制": "支持小爱同学",
            "自清洁": "支持"
        },
        flag: "new"
    },
    {
        id: 34,
        name: "米家互联网空调C1",
        price: 1999,
        originalPrice: 1999,
        category: "家电",
        image: "images/米家互联网空调C1 1999.png",
        description: "1.5匹 | 智能控制 | 静音运行 | 快速制冷",
        features: ["1.5匹", "智能控制", "静音运行", "快速制冷", "自清洁"],
        specs: {
            "能效等级": "三级能效",
            "匹数": "1.5匹",
            "制冷量": "3500W",
            "制热量": "4500W",
            "智能控制": "支持小爱同学",
            "自清洁": "支持"
        },
        flag: "hot"
    },
    {
        id: 35,
        name: "Redmi全自动波轮洗衣机1A 8kg",
        price: 779,
        originalPrice: 779,
        category: "家电",
        image: "images/Redmi全自动波轮洗衣机1A 8kg 779.jpg",
        description: "8公斤大容量 | 全自动波轮 | 10种洗涤程序",
        features: ["8公斤大容量", "全自动波轮", "10种洗涤程序", "不锈钢内桶", "一键脱水"],
        specs: {
            "容量": "8kg",
            "类型": "全自动波轮",
            "洗涤程序": "10种",
            "内桶材质": "不锈钢",
            "能效等级": "三级能效",
            "脱水转速": "700转/分"
        },
        flag: "sale"
    },
    {
        id: 36,
        name: "米家互联网洗烘一体机",
        price: 1999,
        originalPrice: 1999,
        category: "家电",
        image: "images/米家互联网洗烘一体机 1999.png",
        description: "洗烘一体 | 10kg大容量 | 智能控制",
        features: ["洗烘一体", "10kg大容量", "智能控制", "BLDC变频", "14种程序"],
        specs: {
            "洗涤容量": "10kg",
            "烘干容量": "6kg",
            "电机": "BLDC变频",
            "能效等级": "一级能效",
            "智能控制": "支持小爱同学",
            "程序数量": "14种"
        },
        flag: "new"
    },
    {
        id: 37,
        name: "米家风冷对开门冰箱 483L",
        price: 2299,
        originalPrice: 2299,
        category: "家电",
        image: "images/米家风冷对开门冰箱 483L 2299.webp",
        description: "483L大容量 | 风冷无霜 | 智能温控",
        features: ["483L大容量", "风冷无霜", "智能温控", "双循环", "节能静音"],
        specs: {
            "总容量": "483L",
            "冷冻室": "172L",
            "冷藏室": "311L",
            "制冷方式": "风冷无霜",
            "能效等级": "二级能效",
            "温控方式": "电脑温控"
        },
        flag: "hot"
    },
    {
        id: 38,
        name: "米家两门冰箱 160L",
        price: 899,
        originalPrice: 899,
        category: "家电",
        image: "images/米家两门冰箱 160L 899.webp",
        description: "160L容量 | 节能静音 | 小巧不占地",
        features: ["160L容量", "节能静音", "小巧不占地", "双温区", "三级能效"],
        specs: {
            "总容量": "160L",
            "冷冻室": "51L",
            "冷藏室": "109L",
            "制冷方式": "直冷",
            "能效等级": "三级能效",
            "温控方式": "机械温控"
        },
        flag: "sale"
    },
    {
        id: 39,
        name: "小米AIoT路由器 AX3600",
        price: 599,
        originalPrice: 599,
        category: "路由器",
        image: "images/小米AIoT路由器 AX3600.webp",
        description: "WiFi6 | 5G双频 | 6核处理器 | 智能天线",
        features: ["WiFi6", "5G双频", "6核处理器", "智能天线", "AIoT智能天线"],
        specs: {
            "WiFi标准": "WiFi6 (802.11ax)",
            "频段": "2.4G+5G双频",
            "处理器": "6核",
            "天线数量": "7根",
            "信号放大": "6颗独立放大器",
            "AIoT": "支持"
        },
        flag: "new"
    },
    {
        id: 40,
        name: "Redmi路由器AC2100",
        price: 169,
        originalPrice: 169,
        category: "路由器",
        image: "images/Redmi路由器AC2100.webp",
        description: "双频合一 | 千兆端口 | 6路信号放大器",
        features: ["双频合一", "千兆端口", "6路信号放大器", "双核处理器", "游戏加速"],
        specs: {
            "WiFi标准": "802.11ac",
            "频段": "2.4G+5G双频",
            "处理器": "双核",
            "端口": "全千兆",
            "信号放大": "6路独立放大器",
            "无线速率": "2100Mbps"
        },
        flag: "sale"
    },
    {
        id: 41,
        name: "小米路由器AC2100",
        price: 229,
        originalPrice: 229,
        category: "路由器",
        image: "images/小米路由器AC2100.webp",
        description: "双频千兆 | 双核处理器 | 6路信号放大器",
        features: ["双频千兆", "双核处理器", "6路信号放大器", "全千兆端口", "MU-MIMO"],
        specs: {
            "WiFi标准": "802.11ac",
            "频段": "2.4G+5G双频",
            "处理器": "双核",
            "端口": "全千兆",
            "信号放大": "6路独立放大器",
            "无线速率": "2100Mbps"
        },
        flag: "hot"
    },
    {
        id: 42,
        name: "小米路由器 Mesh",
        price: 999,
        originalPrice: 999,
        category: "路由器",
        image: "images/小米路由器 Mesh.jpg",
        description: "Mesh分布式 | 千兆双频 | 大户型全覆盖",
        features: ["Mesh分布式", "千兆双频", "大户型全覆盖", "无缝漫游", "双频合一"],
        specs: {
            "WiFi标准": "802.11ac",
            "频段": "2.4G+5G双频",
            "技术": "Mesh分布式",
            "端口": "全千兆",
            "适用户型": "120-240㎡",
            "漫游": "无缝漫游"
        },
        flag: "new"
    },
    {
        id: 43,
        name: "小米路由器4A 千兆版",
        price: 129,
        originalPrice: 129,
        category: "路由器",
        image: "images/小米路由器4A 千兆版.jpg",
        description: "全千兆端口 | 双频合一 | 高性价比",
        features: ["全千兆端口", "双频合一", "高性价比", "双核处理器", "4天线"],
        specs: {
            "WiFi标准": "802.11ac",
            "频段": "2.4G+5G双频",
            "处理器": "双核",
            "端口": "全千兆",
            "天线数量": "4根",
            "无线速率": "1200Mbps"
        },
        flag: "sale"
    },
    {
        id: 44,
        name: "小米路由器4C",
        price: 69,
        originalPrice: 69,
        category: "路由器",
        image: "images/小米路由器4C.jpg",
        description: "300M高速 | 4天线 | 高性价比",
        features: ["300M高速", "4天线", "高性价比", "智能控制", "安全防护"],
        specs: {
            "WiFi标准": "802.11n",
            "频段": "2.4G单频",
            "无线速率": "300Mbps",
            "天线数量": "4根",
            "端口": "百兆",
            "智能控制": "支持"
        },
        flag: ""
    },
    {
        id: 45,
        name: "小米智能摄像机 云台版",
        price: 179,
        originalPrice: 179,
        category: "智能硬件",
        image: "images/小米智能摄像机 云台版.jpg",
        description: "1080P高清 | 360°全景 | AI人形侦测",
        features: ["1080P高清", "360°全景", "AI人形侦测", "红外夜视", "双向通话"],
        specs: {
            "分辨率": "1080P",
            "视角": "360°全景",
            "AI功能": "人形侦测",
            "夜视": "红外夜视 10米",
            "存储": "MicroSD卡/云存储",
            "通话": "双向语音"
        },
        flag: "hot"
    },
    {
        id: 46,
        name: "小米小爱老师",
        price: 425,
        originalPrice: 425,
        category: "智能硬件",
        image: "images/小米小爱老师.jpg",
        description: "AI翻译学习机 | 英语口语练习 | 海量内容",
        features: ["AI翻译学习机", "英语口语练习", "海量内容", "4英寸触控屏", "离线翻译"],
        specs: {
            "屏幕": "4英寸触控屏",
            "功能": "翻译+学习",
            "翻译语言": "14种语言",
            "离线翻译": "支持",
            "电池": "2200mAh",
            "存储": "8GB"
        },
        flag: "new"
    },
    {
        id: 47,
        name: "小米米家智能门锁",
        price: 1199,
        originalPrice: 1199,
        category: "智能硬件",
        image: "images/小米米家智能门锁.jpg",
        description: "指纹识别 | 密码开锁 | 智能联动",
        features: ["指纹识别", "密码开锁", "智能联动", "C级锁芯", "6种开锁方式"],
        specs: {
            "识别方式": "指纹/密码/NFC/蓝牙/钥匙",
            "锁芯": "C级锁芯",
            "指纹识别": "半导体指纹",
            "密码容量": "50组",
            "指纹容量": "50枚",
            "智能联动": "支持米家"
        },
        flag: "hot"
    },
    {
        id: 48,
        name: "Redmi小爱触屏音箱 8英寸",
        price: 349,
        originalPrice: 349,
        category: "智能硬件",
        image: "images/Redmi小爱触屏音箱 8英寸.webp",
        description: "8英寸大屏 | 小爱同学 | 智能控制",
        features: ["8英寸大屏", "小爱同学", "智能控制", "视频通话", "海量内容"],
        specs: {
            "屏幕": "8英寸",
            "AI助手": "小爱同学",
            "分辨率": "1280×800",
            "智能控制": "支持米家",
            "视频通话": "支持",
            "存储": "1GB+8GB"
        },
        flag: "new"
    },
    {
        id: 49,
        name: "小爱触屏音箱",
        price: 199,
        originalPrice: 199,
        category: "智能硬件",
        image: "images/小爱触屏音箱.jpg",
        description: "3.97英寸触屏 | 小爱同学 | 智能家居控制",
        features: ["3.97英寸触屏", "小爱同学", "智能家居控制", "视频通话", "海量内容"],
        specs: {
            "屏幕": "3.97英寸",
            "AI助手": "小爱同学",
            "分辨率": "800×480",
            "智能控制": "支持米家",
            "视频通话": "支持",
            "蓝牙": "支持"
        },
        flag: "sale"
    },
    {
        id: 50,
        name: "Redmi小爱音箱 Play",
        price: 79,
        originalPrice: 79,
        category: "智能硬件",
        image: "images/Redmi小爱音箱 Play.webp",
        description: "小爱同学 | 智能音箱 | 高性价比",
        features: ["小爱同学", "智能音箱", "高性价比", "蓝牙网关", "海量内容"],
        specs: {
            "AI助手": "小爱同学",
            "连接方式": "WiFi+蓝牙",
            "蓝牙网关": "支持",
            "语音控制": "支持",
            "尺寸": "95×95×140mm",
            "重量": "520g"
        },
        flag: "sale"
    }
];

function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

function getProductsByCategory(category) {
    return products.filter(p => p.category === category);
}

function searchProducts(keyword) {
    if (!keyword || keyword.trim() === '') return products;
    const lowerKeyword = keyword.toLowerCase();
    return products.filter(p => 
        p.name.toLowerCase().includes(lowerKeyword) || 
        p.category.toLowerCase().includes(lowerKeyword) ||
        p.description.toLowerCase().includes(lowerKeyword)
    );
}
