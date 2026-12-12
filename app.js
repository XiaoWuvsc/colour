/* =========================================================
   色历 · CHROMATIC ALMANAC
   Data, rendering, palette logic and interactions
   ========================================================= */
(() => {
  "use strict";

  /* -------------------------------------------------------
     Data: PANTONE Color of the Year, 2000—2027
     Screen hex values are sRGB approximations.
     Palette supporting colors are editorial pairings.
     ------------------------------------------------------- */
  const YEAR_COLORS = [
    {
      id: "2027",
      year: 2027,
      name: "Aqua Splash",
      zh: "水漾蓝",
      title: "流动状态",
      titleEn: "FLUID STATE",
      pantone: "PANTONE 14-4812",
      hex: "#85CED1",
      category: "future",
      tags: ["水感", "流动", "新生"],
      concept: "蓝色与绿色之间，水没有固定的形状。它流动、适应、继续向前，也把技术、自然与身心重新连接在一起。",
      usage: "适合科技、健康、旅行与可持续品牌。大面积水漾蓝需要留白，深海青承担文字，陶土色加入一点人的触感。",
      palette: [
        { hex: "#85CED1", name: "Aqua Splash", zh: "水漾蓝", role: "主色", ratio: 32, annual: true },
        { hex: "#E7F1EA", name: "Salt Air", zh: "盐雾", role: "背景", ratio: 22 },
        { hex: "#173C42", name: "Deep Current", zh: "深流", role: "文字", ratio: 16 },
        { hex: "#4C9CA4", name: "Tidal Teal", zh: "潮汐青", role: "辅助", ratio: 16 },
        { hex: "#C88361", name: "Terracotta", zh: "陶土", role: "点缀", ratio: 14 }
      ]
    },
    {
      id: "2026",
      year: 2026,
      name: "Cloud Dancer",
      zh: "云舞白",
      title: "静默之形",
      titleEn: "QUIET FORM",
      pantone: "PANTONE 11-4201",
      hex: "#F0EEE9",
      category: "neutral",
      tags: ["中性", "留白", "柔和"],
      concept: "潘通第一次把年度色交给一种白色。它不急于表达，而是为别的颜色腾出位置。",
      usage: "适合高质感品牌、建筑与编辑设计。大面积近白承托内容，深咖负责文字与结构，砂色只在边缘小面积出现。",
      palette: [
        { hex: "#F0EEE9", name: "Cloud Dancer", zh: "云舞白", role: "主色", ratio: 34, annual: true },
        { hex: "#DCD5C8", name: "Linen", zh: "亚麻", role: "背景", ratio: 24 },
        { hex: "#A8A195", name: "Stone", zh: "岩灰", role: "辅助", ratio: 18 },
        { hex: "#463F36", name: "Espresso", zh: "浓咖", role: "文字", ratio: 14 },
        { hex: "#B79D80", name: "Raw Sand", zh: "生砂", role: "点缀", ratio: 10 }
      ]
    },
    {
      id: "2025",
      year: 2025,
      name: "Mocha Mousse",
      zh: "摩卡慕斯",
      title: "慢仪式",
      titleEn: "SLOW RITUAL",
      pantone: "PANTONE 17-1230",
      hex: "#A47864",
      category: "nature",
      tags: ["自然", "温暖", "质感"],
      concept: "像一勺可可与奶油，带着触感、气味和日常的松弛感。它不喧哗，却让人想靠近。",
      usage: "适合食品、家居与生活方式品牌。摩卡作主视觉或背景，燕麦色留白，鼠尾草绿做小面积点缀，避免整屏同温。",
      palette: [
        { hex: "#A47864", name: "Mocha Mousse", zh: "摩卡慕斯", role: "主色", ratio: 33, annual: true },
        { hex: "#E9DCCB", name: "Oat Foam", zh: "燕麦奶泡", role: "背景", ratio: 23 },
        { hex: "#3F2D24", name: "Cocoa Bean", zh: "可可豆", role: "文字", ratio: 16 },
        { hex: "#CFAD96", name: "Almond Milk", zh: "杏仁奶", role: "辅助", ratio: 17 },
        { hex: "#7D8974", name: "Sage Smoke", zh: "鼠尾草", role: "点缀", ratio: 11 }
      ]
    },
    {
      id: "2024",
      year: 2024,
      name: "Peach Fuzz",
      zh: "柔和桃",
      title: "柔焦",
      titleEn: "SOFT FOCUS",
      pantone: "PANTONE 13-1023",
      hex: "#FEBE98",
      category: "warm",
      tags: ["温暖", "轻柔", "日常"],
      concept: "游走在粉色与橙色之间，柔软、亲密，让屏幕重新拥有体温。",
      usage: "适合美妆、亲子与 wellness 类项目。奶油色托住桃色，可可棕建立可读性，鼠尾草绿为画面降温。",
      palette: [
        { hex: "#FEBE98", name: "Peach Fuzz", zh: "柔和桃", role: "主色", ratio: 31, annual: true },
        { hex: "#F8EFE5", name: "Whipped Cream", zh: "打发的奶油", role: "背景", ratio: 22 },
        { hex: "#6A4F40", name: "Cocoa Dust", zh: "可可粉", role: "文字", ratio: 16 },
        { hex: "#EA9474", name: "Apricot Jam", zh: "杏子酱", role: "辅助", ratio: 18 },
        { hex: "#A7B79F", name: "Quiet Sage", zh: "静默鼠尾草", role: "点缀", ratio: 13 }
      ]
    },
    {
      id: "2023",
      year: 2023,
      name: "Viva Magenta",
      zh: "非凡洋红",
      title: "盛放",
      titleEn: "LOUD BLOOM",
      pantone: "PANTONE 18-1750",
      hex: "#BE3455",
      category: "warm",
      tags: ["张力", "大胆", "编辑"],
      concept: "从自然与数字中同时借力，浓郁、直接，带着不被驯服的生命力。",
      usage: "适合需要表达态度的品牌与活动视觉。洋红控制在 30% 以下，用纸张色做呼吸，黄铜色负责细节。",
      palette: [
        { hex: "#BE3455", name: "Viva Magenta", zh: "非凡洋红", role: "主色", ratio: 31, annual: true },
        { hex: "#F1E7DC", name: "Paper Petal", zh: "纸瓣", role: "背景", ratio: 22 },
        { hex: "#271A1D", name: "Black Cherry", zh: "黑樱桃", role: "文字", ratio: 16 },
        { hex: "#E8A4AD", name: "Rose Punch", zh: "玫瑰 punch", role: "辅助", ratio: 18 },
        { hex: "#C6995B", name: "Brass Leaf", zh: "黄铜叶", role: "点缀", ratio: 13 }
      ]
    },
    {
      id: "2022",
      year: 2022,
      name: "Very Peri",
      zh: "长春花蓝",
      title: "超现实",
      titleEn: "HYPERREAL",
      pantone: "PANTONE 17-3938",
      hex: "#6667AB",
      category: "future",
      tags: ["数字", "未来", "梦幻"],
      concept: "一种在现实与虚拟之间被发明出来的颜色，回应正在生成的数字世界。",
      usage: "适合科技、文化与体验设计。长春花蓝与冰蓝构成数字感，珊瑚色作为暖性提醒，避免整屏铺紫。",
      palette: [
        { hex: "#6667AB", name: "Very Peri", zh: "长春花蓝", role: "主色", ratio: 34, annual: true },
        { hex: "#EEE8F2", name: "Digital Mist", zh: "数字雾", role: "背景", ratio: 22 },
        { hex: "#212036", name: "After Hours", zh: "午夜之后", role: "文字", ratio: 16 },
        { hex: "#A6C6E1", name: "Sky Buffer", zh: "天空缓存", role: "辅助", ratio: 17 },
        { hex: "#EFA69D", name: "Coral Cache", zh: "珊瑚缓存", role: "点缀", ratio: 11 }
      ]
    },
    {
      id: "2021",
      year: 2021,
      name: "Ultimate Gray & Illuminating",
      zh: "极致灰与亮丽黄",
      title: "信号与石",
      titleEn: "SIGNAL & STONE",
      pantone: "PANTONE 17-5104 + 13-0647",
      hex: "#F5DF4D",
      secondHex: "#939597",
      category: "warm",
      tags: ["城市", "信号", "希望"],
      concept: "灰色代表坚韧，黄色代表希望。这一年的答案不是二选一，而是并置。",
      usage: "适合公共空间、编辑和活动视觉。明黄负责注意力，灰色负责秩序，石墨色承担正文与结构。",
      palette: [
        { hex: "#F5DF4D", name: "Illuminating", zh: "亮丽黄", role: "主色", ratio: 28, annual: true },
        { hex: "#939597", name: "Ultimate Gray", zh: "极致灰", role: "主色", ratio: 22, annual: true },
        { hex: "#F3F0E6", name: "Daylight", zh: "日光", role: "背景", ratio: 20 },
        { hex: "#2B2B2D", name: "Graphite", zh: "石墨", role: "文字", ratio: 16 },
        { hex: "#C66C4C", name: "Signal Rust", zh: "信号锈", role: "点缀", ratio: 14 }
      ]
    },
    {
      id: "2020",
      year: 2020,
      name: "Classic Blue",
      zh: "经典蓝",
      title: "公共空气",
      titleEn: "CIVIC AIR",
      pantone: "PANTONE 19-4052",
      hex: "#0F4C81",
      category: "future",
      tags: ["数字", "秩序", "信任"],
      concept: "一种沉着、可信、没有攻击性的蓝，为不确定的世界提供秩序感。",
      usage: "适合金融、B2B 与需要信任感的界面。经典蓝作品牌主色，雾气蓝做次级信息，琥珀色只用于关键动作。",
      palette: [
        { hex: "#0F4C81", name: "Classic Blue", zh: "经典蓝", role: "主色", ratio: 38, annual: true },
        { hex: "#F1F2ED", name: "Cloud Nine", zh: "九号云", role: "背景", ratio: 22 },
        { hex: "#17262D", name: "Ink Harbor", zh: "墨色港湾", role: "文字", ratio: 16 },
        { hex: "#96B3C3", name: "Harbor Mist", zh: "港湾雾", role: "辅助", ratio: 14 },
        { hex: "#D7A34C", name: "Amber Signal", zh: "琥珀信号", role: "点缀", ratio: 10 }
      ]
    },
    {
      id: "2019",
      year: 2019,
      name: "Living Coral",
      zh: "活珊瑚橘",
      title: "潮汐花园",
      titleEn: "TIDAL BLOOM",
      pantone: "PANTONE 16-1546",
      hex: "#FF6F61",
      category: "warm",
      tags: ["自然", "海洋", "温暖"],
      concept: "珊瑚礁的暖橙提醒我们：人类与自然的共生，并不是一个可选项。",
      usage: "适合度假、餐饮与生活方式。珊瑚色做情绪入口，深海绿稳定画面，海玻璃绿保证清爽。",
      palette: [
        { hex: "#FF6F61", name: "Living Coral", zh: "活珊瑚橘", role: "主色", ratio: 32, annual: true },
        { hex: "#F6E9D9", name: "Shell Sand", zh: "贝壳沙", role: "背景", ratio: 22 },
        { hex: "#153D3E", name: "Deep Tide", zh: "深海潮", role: "文字", ratio: 18 },
        { hex: "#F1B0A4", name: "Coral Foam", zh: "珊瑚泡沫", role: "辅助", ratio: 16 },
        { hex: "#8FAFA1", name: "Sea Glass", zh: "海玻璃", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2018",
      year: 2018,
      name: "Ultra Violet",
      zh: "紫外光",
      title: "宇宙花园",
      titleEn: "COSMIC GARDEN",
      pantone: "PANTONE 18-3838",
      hex: "#5F4B8B",
      category: "future",
      tags: ["未来", "神秘", "文化"],
      concept: "介于蓝与紫之间，通向夜色、梦境与尚未被命名的未来。",
      usage: "适合音乐、潮流与文化内容。紫外光做主视觉，奶油色缓冲高饱和，金色用于少量精致点缀。",
      palette: [
        { hex: "#5F4B8B", name: "Ultra Violet", zh: "紫外光", role: "主色", ratio: 34, annual: true },
        { hex: "#F0E7DB", name: "Cream Static", zh: "奶油噪点", role: "背景", ratio: 22 },
        { hex: "#1B1628", name: "Night Signal", zh: "夜信号", role: "文字", ratio: 16 },
        { hex: "#B9A8D6", name: "Wisteria Haze", zh: "紫藤雾", role: "辅助", ratio: 17 },
        { hex: "#D7A34B", name: "Gilded Dust", zh: "鎏金尘", role: "点缀", ratio: 11 }
      ]
    },
    {
      id: "2017",
      year: 2017,
      name: "Greenery",
      zh: "草木绿",
      title: "新绿",
      titleEn: "FRESH CUT",
      pantone: "PANTONE 15-0343",
      hex: "#88B04B",
      category: "nature",
      tags: ["自然", "生机", "可持续"],
      concept: "一株新芽的颜色，把户外、呼吸与可持续重新带回城市生活。",
      usage: "适合可持续、健康与户外品牌。草绿与森林绿建立自然层次，陶土橘给画面加入人的温度。",
      palette: [
        { hex: "#88B04B", name: "Greenery", zh: "草木绿", role: "主色", ratio: 32, annual: true },
        { hex: "#F4F0E3", name: "Chalk Soil", zh: "粉笔土", role: "背景", ratio: 22 },
        { hex: "#203328", name: "Forest Floor", zh: "森林地面", role: "文字", ratio: 18 },
        { hex: "#C7D8AB", name: "New Leaf", zh: "新叶", role: "辅助", ratio: 16 },
        { hex: "#D8765A", name: "Terracotta Sun", zh: "陶土日光", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2016",
      year: 2016,
      name: "Rose Quartz & Serenity",
      zh: "粉晶与静谧蓝",
      title: "粉彩空气",
      titleEn: "PASTEL AIR",
      pantone: "PANTONE 13-1520 + 15-3919",
      hex: "#F7CAC9",
      secondHex: "#92A8D1",
      category: "neutral",
      tags: ["双色", "柔和", "平衡"],
      concept: "潘通第一次同时选出两种颜色。粉晶与静谧蓝并置，像一份关于性别、情绪与边界的柔和宣言。",
      usage: "适合美妆、生活方式与体验设计。两种年度色可以 1:1 并置，用暮紫承担文字，暖沙色留白，避免画面过甜。",
      palette: [
        { hex: "#F7CAC9", name: "Rose Quartz", zh: "粉晶", role: "主色", ratio: 25, annual: true },
        { hex: "#92A8D1", name: "Serenity", zh: "静谧蓝", role: "主色", ratio: 20, annual: true },
        { hex: "#F5EFEA", name: "Powder Paper", zh: "粉纸", role: "背景", ratio: 22 },
        { hex: "#3D3448", name: "Dusk Ink", zh: "暮紫", role: "文字", ratio: 17 },
        { hex: "#D3B59F", name: "Warm Sand", zh: "暖沙", role: "点缀", ratio: 16 }
      ]
    },
    {
      id: "2015",
      year: 2015,
      name: "Marsala",
      zh: "马萨拉红",
      title: "酒窖时刻",
      titleEn: "CELLAR HOUR",
      pantone: "PANTONE 18-1438",
      hex: "#955251",
      category: "warm",
      tags: ["醇厚", "秋冬", "土地"],
      concept: "一款来自酒窖的深红棕，像冬夜里的一杯酒，把丰盛、土地与缓慢的日常收进画面。",
      usage: "适合餐饮、家居与秋冬系列。马萨拉作大面积背景会显得沉，用奶油色、灰玫瑰和一点橄榄绿让它重新呼吸。",
      palette: [
        { hex: "#955251", name: "Marsala", zh: "马萨拉红", role: "主色", ratio: 34, annual: true },
        { hex: "#F2E8DC", name: "Parchment", zh: "羊皮纸", role: "背景", ratio: 23 },
        { hex: "#2B1D1A", name: "Cocoa Ink", zh: "可可墨", role: "文字", ratio: 16 },
        { hex: "#C79A8C", name: "Dusty Rose", zh: "灰玫瑰", role: "辅助", ratio: 15 },
        { hex: "#75806D", name: "Olive Smoke", zh: "橄榄烟", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2014",
      year: 2014,
      name: "Radiant Orchid",
      zh: "兰花紫",
      title: "兰花频率",
      titleEn: "ORCHID FREQUENCY",
      pantone: "PANTONE 18-3224",
      hex: "#B163A3",
      category: "future",
      tags: ["创意", "花卉", "表达"],
      concept: "一束从兰花中心发出的紫粉色光，鼓励表达、创造，以及不那么循规蹈矩的自我。",
      usage: "适合美妆、创意与文化活动。大面积兰花紫容易过甜，用灰粉、墨紫和一点金属色把质感压回来。",
      palette: [
        { hex: "#B163A3", name: "Radiant Orchid", zh: "兰花紫", role: "主色", ratio: 33, annual: true },
        { hex: "#F2E8EC", name: "Orchid Milk", zh: "兰乳", role: "背景", ratio: 22 },
        { hex: "#2C1E2D", name: "Plum Ink", zh: "梅子墨", role: "文字", ratio: 16 },
        { hex: "#D7AFC9", name: "Petal Haze", zh: "花瓣雾", role: "辅助", ratio: 17 },
        { hex: "#B99A6A", name: "Gilded Stem", zh: "鎏金枝", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2013",
      year: 2013,
      name: "Emerald",
      zh: "翡翠绿",
      title: "常青",
      titleEn: "EVERGREEN",
      pantone: "PANTONE 17-5641",
      hex: "#009473",
      category: "nature",
      tags: ["生长", "繁盛", "可持续"],
      concept: "一种被宝石与森林共享的绿，代表生长、繁荣与可持续的长期主义。",
      usage: "适合金融、健康与高端品牌。翡翠绿配奶油白和暖金最稳，与黑绿并置会更有戏剧性。",
      palette: [
        { hex: "#009473", name: "Emerald", zh: "翡翠绿", role: "主色", ratio: 36, annual: true },
        { hex: "#F2EDE1", name: "Ivory Paper", zh: "象牙纸", role: "背景", ratio: 22 },
        { hex: "#082F27", name: "Forest Ink", zh: "森墨", role: "文字", ratio: 16 },
        { hex: "#8BC9B6", name: "Emerald Mist", zh: "翡翠雾", role: "辅助", ratio: 14 },
        { hex: "#C7A15C", name: "Brass", zh: "黄铜", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2012",
      year: 2012,
      name: "Tangerine Tango",
      zh: "探戈橘",
      title: "橘色探戈",
      titleEn: "ORANGE TANGO",
      pantone: "PANTONE 17-1463",
      hex: "#DD4124",
      category: "warm",
      tags: ["热烈", "运动", "能量"],
      concept: "热情的橘红，像一束探戈的光，提醒设计有时需要一点不假思索的能量。",
      usage: "适合运动、活动与年轻消费品牌。探戈橘控制在小面积高亮，与奶油、木色或灰蓝搭配减噪。",
      palette: [
        { hex: "#DD4124", name: "Tangerine Tango", zh: "探戈橘", role: "主色", ratio: 34, annual: true },
        { hex: "#F5E9DA", name: "Cream Soda", zh: "奶油苏打", role: "背景", ratio: 22 },
        { hex: "#2A1A15", name: "Burnt Ink", zh: "焦墨", role: "文字", ratio: 16 },
        { hex: "#E9A18A", name: "Sunburn", zh: "晒红", role: "辅助", ratio: 16 },
        { hex: "#7B8E86", name: "Mineral Blue", zh: "矿物蓝", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2011",
      year: 2011,
      name: "Honeysuckle",
      zh: "忍冬花",
      title: "甜藤",
      titleEn: "SWEET VINE",
      pantone: "PANTONE 18-2120",
      hex: "#D94F70",
      category: "warm",
      tags: ["亲切", "甜感", "日常"],
      concept: "从忍冬花蕊里取出的粉红，轻快、亲切，像一句不需要理由的问候。",
      usage: "适合餐饮、婚礼与生活方式。忍冬花粉做主角时，用奶油白平衡甜度，墨紫与鼠尾草绿负责成年感。",
      palette: [
        { hex: "#D94F70", name: "Honeysuckle", zh: "忍冬花", role: "主色", ratio: 33, annual: true },
        { hex: "#F6EBDB", name: "Milk Paper", zh: "奶纸", role: "背景", ratio: 22 },
        { hex: "#2A1A20", name: "Plum Ink", zh: "梅墨", role: "文字", ratio: 16 },
        { hex: "#EEAFB3", name: "Honeysuckle Tint", zh: "忍冬浅", role: "辅助", ratio: 16 },
        { hex: "#8E9B86", name: "Sage", zh: "鼠尾草", role: "点缀", ratio: 13 }
      ]
    },
    {
      id: "2010",
      year: 2010,
      name: "Turquoise",
      zh: "绿松石",
      title: "泻湖假日",
      titleEn: "LAGOON HOLIDAY",
      pantone: "PANTONE 15-5519",
      hex: "#45B5AA",
      category: "nature",
      tags: ["度假", "水感", "旅行"],
      concept: "土耳其石般的蓝绿，把水、旅行与一颗想出门的心一起带进屏幕。",
      usage: "适合度假、美妆与生活方式。大面积的绿松石需要沙色或奶油色留白，深海蓝可以建立层次。",
      palette: [
        { hex: "#45B5AA", name: "Turquoise", zh: "绿松石", role: "主色", ratio: 34, annual: true },
        { hex: "#F3EFE3", name: "Sand Paper", zh: "沙纸", role: "背景", ratio: 22 },
        { hex: "#0E3236", name: "Deep Lagoon", zh: "深泻湖", role: "文字", ratio: 16 },
        { hex: "#A9DCD3", name: "Turquoise Foam", zh: "松石沫", role: "辅助", ratio: 16 },
        { hex: "#E3B879", name: "Sun Sand", zh: "日光沙", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2009",
      year: 2009,
      name: "Mimosa",
      zh: "含羞草黄",
      title: "日光房",
      titleEn: "SUN ROOM",
      pantone: "PANTONE 14-0848",
      hex: "#F0C05A",
      category: "warm",
      tags: ["乐观", "出发", "日光"],
      concept: "含羞草黄像一束清晨的光，带着乐观、探索与出发的暗示。",
      usage: "适合旅行、零售与节庆。黄色做主色时，以炭黑提起轮廓，用灰绿与奶油色避免廉价感。",
      palette: [
        { hex: "#F0C05A", name: "Mimosa", zh: "含羞草黄", role: "主色", ratio: 33, annual: true },
        { hex: "#F4F0E2", name: "Daylight Paper", zh: "日光纸", role: "背景", ratio: 22 },
        { hex: "#29261F", name: "Charcoal", zh: "炭黑", role: "文字", ratio: 16 },
        { hex: "#E7D49A", name: "Mimosa Tint", zh: "含羞草浅", role: "辅助", ratio: 16 },
        { hex: "#7F8B76", name: "Olive Gray", zh: "橄榄灰", role: "点缀", ratio: 13 }
      ]
    },
    {
      id: "2008",
      year: 2008,
      name: "Blue Iris",
      zh: "蓝色鸢尾",
      title: "鸢尾电场",
      titleEn: "IRIS FIELD",
      pantone: "PANTONE 18-3943",
      hex: "#5A5B9F",
      category: "future",
      tags: ["数字", "想象", "蓝紫"],
      concept: "蓝色鸢尾介于蓝与紫之间，带着一种清醒的想象力，属于数字时代早期的浪漫。",
      usage: "适合科技、文化与合作项目。蓝鸢尾配奶油白与暖铜色，既保留未来感，也不会太冷。",
      palette: [
        { hex: "#5A5B9F", name: "Blue Iris", zh: "蓝色鸢尾", role: "主色", ratio: 34, annual: true },
        { hex: "#F0E9EC", name: "Pearl Paper", zh: "珠纸", role: "背景", ratio: 22 },
        { hex: "#1D1A2E", name: "Midnight", zh: "午夜", role: "文字", ratio: 16 },
        { hex: "#A8A6CE", name: "Iris Mist", zh: "鸢尾雾", role: "辅助", ratio: 16 },
        { hex: "#D2A26B", name: "Copper Dust", zh: "铜尘", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2007",
      year: 2007,
      name: "Chili Pepper",
      zh: "辣椒红",
      title: "热核",
      titleEn: "HOT CORE",
      pantone: "PANTONE 19-1557",
      hex: "#9B1B30",
      category: "warm",
      tags: ["锋利", "性感", "焦点"],
      concept: "一种带着辣度的深红，锋利、性感，像设计里那句必须说出口的反对。",
      usage: "适合时尚、餐饮与强表达品牌。辣椒红用在小面积焦点，奶油纸与石墨色可以让它更昂贵。",
      palette: [
        { hex: "#9B1B30", name: "Chili Pepper", zh: "辣椒红", role: "主色", ratio: 35, annual: true },
        { hex: "#F1E8DE", name: "Paper Pepper", zh: "纸胡椒", role: "背景", ratio: 22 },
        { hex: "#1D1315", name: "Ink", zh: "墨", role: "文字", ratio: 16 },
        { hex: "#D69AA0", name: "Chili Tint", zh: "辣椒浅", role: "辅助", ratio: 15 },
        { hex: "#B99A6C", name: "Aged Brass", zh: "旧黄铜", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2006",
      year: 2006,
      name: "Sand Dollar",
      zh: "沙钱色",
      title: "空岸",
      titleEn: "BARE SHORE",
      pantone: "PANTONE 13-1106",
      hex: "#DECDBE",
      category: "neutral",
      tags: ["中性", "自然", "安静"],
      concept: "沙钱色像被海水磨平的贝壳，提醒设计不必时刻用力，自然本身就有一种高级的中性。",
      usage: "适合家居、建筑与慢生活品牌。大面积沙色需要深棕建立轮廓，用一点灰绿或铜色提亮。",
      palette: [
        { hex: "#DECDBE", name: "Sand Dollar", zh: "沙钱色", role: "主色", ratio: 36, annual: true },
        { hex: "#F5F0E8", name: "Shell Paper", zh: "贝壳纸", role: "背景", ratio: 24 },
        { hex: "#443A31", name: "Dune Ink", zh: "沙丘墨", role: "文字", ratio: 16 },
        { hex: "#C1AC9B", name: "Dry Sand", zh: "干沙", role: "辅助", ratio: 14 },
        { hex: "#8B9A87", name: "Sea Sage", zh: "海鼠尾草", role: "点缀", ratio: 10 }
      ]
    },
    {
      id: "2005",
      year: 2005,
      name: "Blue Turquoise",
      zh: "蓝绿松石",
      title: "浅海",
      titleEn: "SHALLOW SEA",
      pantone: "PANTONE 15-5217",
      hex: "#53B0AE",
      category: "nature",
      tags: ["海感", "自由", "清爽"],
      concept: "蓝绿松石像一片被阳光照透的浅海，带着度假的自由与轻松的秩序。",
      usage: "适合旅行、健康与饮品品牌。蓝绿松石搭配沙色和白能营造呼吸感，深蓝绿负责文字。",
      palette: [
        { hex: "#53B0AE", name: "Blue Turquoise", zh: "蓝绿松石", role: "主色", ratio: 34, annual: true },
        { hex: "#F2EEE2", name: "Tidal Sand", zh: "潮沙纸", role: "背景", ratio: 22 },
        { hex: "#0C3438", name: "Deep Sea", zh: "深海", role: "文字", ratio: 16 },
        { hex: "#A8DCD7", name: "Turquoise Mist", zh: "松石雾", role: "辅助", ratio: 16 },
        { hex: "#D9B176", name: "Sun Sand", zh: "日光沙", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2004",
      year: 2004,
      name: "Tigerlily",
      zh: "虎皮百合",
      title: "野百合",
      titleEn: "WILD LILY",
      pantone: "PANTONE 17-1456",
      hex: "#E2583E",
      category: "warm",
      tags: ["热烈", "花卉", "生命力"],
      concept: "虎皮百合的橙红介于花朵与火焰之间，带着一种不掩饰的、热烈的生命力。",
      usage: "适合时尚、餐饮与活动视觉。橙红做主色时，用奶油纸和深棕降温，少量金属色增加精致度。",
      palette: [
        { hex: "#E2583E", name: "Tigerlily", zh: "虎皮百合", role: "主色", ratio: 34, annual: true },
        { hex: "#F6EAD9", name: "Cream Paper", zh: "奶油纸", role: "背景", ratio: 22 },
        { hex: "#2B1C16", name: "Burnt Umber", zh: "焦棕", role: "文字", ratio: 16 },
        { hex: "#EDB199", name: "Lily Tint", zh: "百合浅", role: "辅助", ratio: 16 },
        { hex: "#7C8B7B", name: "Sage Smoke", zh: "鼠尾草烟", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2003",
      year: 2003,
      name: "Aqua Sky",
      zh: "水色天空",
      title: "清水天空",
      titleEn: "CLEAR SKY",
      pantone: "PANTONE 14-4811",
      hex: "#7BC4C4",
      category: "nature",
      tags: ["清透", "水色", "轻盈"],
      concept: "水色天空是一种清透的蓝绿，像初夏的泳池，也像互联网时代刚刚展开时的轻盈想象。",
      usage: "适合科技、旅行与生活方式。水色天空与白色、深海军蓝搭配最利落，用沙色加入温度。",
      palette: [
        { hex: "#7BC4C4", name: "Aqua Sky", zh: "水色天空", role: "主色", ratio: 34, annual: true },
        { hex: "#F4F1E7", name: "Cloud Paper", zh: "云纸", role: "背景", ratio: 22 },
        { hex: "#123A44", name: "Deep Harbor", zh: "深港", role: "文字", ratio: 16 },
        { hex: "#B9E2DE", name: "Aqua Mist", zh: "水色雾", role: "辅助", ratio: 16 },
        { hex: "#E1B47A", name: "Sand Light", zh: "沙光", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2002",
      year: 2002,
      name: "True Red",
      zh: "真实红",
      title: "红色索引",
      titleEn: "RED INDEX",
      pantone: "PANTONE 19-1664",
      hex: "#BF1932",
      category: "warm",
      tags: ["直接", "经典", "强记忆"],
      concept: "真实红是一种没有退路的正红，直接、坚定，把注意力重新拉回眼前。",
      usage: "适合品牌、节庆与需要强记忆点的设计。正红配奶油白和黑色最经典，灰粉可软化它的攻击性。",
      palette: [
        { hex: "#BF1932", name: "True Red", zh: "真实红", role: "主色", ratio: 36, annual: true },
        { hex: "#F2E9DD", name: "Cream Index", zh: "奶油索引", role: "背景", ratio: 22 },
        { hex: "#1D1214", name: "Black Ink", zh: "黑墨", role: "文字", ratio: 16 },
        { hex: "#E3A2A0", name: "Red Tint", zh: "红浅", role: "辅助", ratio: 14 },
        { hex: "#B5A79A", name: "Stone", zh: "岩", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2001",
      year: 2001,
      name: "Fuchsia Rose",
      zh: "紫红玫瑰",
      title: "玫瑰信号",
      titleEn: "ROSE SIGNAL",
      pantone: "PANTONE 17-2031",
      hex: "#C74375",
      category: "warm",
      tags: ["成熟", "女性", "玫瑰"],
      concept: "紫红玫瑰把粉色推向更成熟的方向：甜里带一点刺，柔软但不顺从。",
      usage: "适合美妆、时尚与女性叙事。紫红玫瑰配粉色浅调和深梅色，再用一点灰绿收尾。",
      palette: [
        { hex: "#C74375", name: "Fuchsia Rose", zh: "紫红玫瑰", role: "主色", ratio: 34, annual: true },
        { hex: "#F4E6E5", name: "Rose Paper", zh: "玫瑰纸", role: "背景", ratio: 22 },
        { hex: "#2A1720", name: "Plum Ink", zh: "梅墨", role: "文字", ratio: 16 },
        { hex: "#E4A9B9", name: "Rose Tint", zh: "玫瑰浅", role: "辅助", ratio: 16 },
        { hex: "#8E9A84", name: "Sage", zh: "鼠尾草", role: "点缀", ratio: 12 }
      ]
    },
    {
      id: "2000",
      year: 2000,
      name: "Cerulean",
      zh: "蔚蓝",
      title: "开阔天空",
      titleEn: "OPEN SKY",
      pantone: "PANTONE 15-4020",
      hex: "#9BB7D4",
      category: "future",
      tags: ["开阔", "新世纪", "天空"],
      concept: "新世纪的第一种年度色，是一片干净的蔚蓝。它像刚刚打开的天空，也像数字世界的第一口气。",
      usage: "适合科技、建筑与旅行品牌。蔚蓝配近白和深海军蓝，用暖沙色作为唯一的暖点。",
      palette: [
        { hex: "#9BB7D4", name: "Cerulean", zh: "蔚蓝", role: "主色", ratio: 36, annual: true },
        { hex: "#F1F0E8", name: "Cloud Paper", zh: "云纸", role: "背景", ratio: 22 },
        { hex: "#152C3E", name: "Navy Ink", zh: "海军墨", role: "文字", ratio: 16 },
        { hex: "#C7D7E4", name: "Cerulean Tint", zh: "蔚蓝浅", role: "辅助", ratio: 14 },
        { hex: "#D3A26C", name: "Warm Sand", zh: "暖沙", role: "点缀", ratio: 12 }
      ]
    }
  ];

  const HARMONY = {
    analogous: {
      label: "邻近色",
      en: "ANALOGOUS",
      desc: "色相相邻，过渡柔和，适合营造统一、耐看的氛围。",
      tint: 22,
      shade: -18,
      accent: 46,
      neutral: 10
    },
    complementary: {
      label: "互补色",
      en: "COMPLEMENTARY",
      desc: "色轮两端，张力最强；让低饱和的中和色负责收住画面。",
      tint: 9,
      shade: -8,
      accent: 180,
      neutral: 180
    },
    triadic: {
      label: "三分色",
      en: "TRIADIC",
      desc: "三个等距色相，活泼又平衡，适合需要记忆点的设计。",
      tint: 0,
      shade: 0,
      accent: 120,
      neutral: -120
    },
    split: {
      label: "分裂互补",
      en: "SPLIT",
      desc: "取互补色的两翼，保留对比，但比正互补更耐看。",
      tint: 0,
      shade: 0,
      accent: 150,
      neutral: -150
    },
    mono: {
      label: "单色",
      en: "MONO",
      desc: "同一色相，靠明度与饱和度拉开层次，克制而高级。",
      tint: 0,
      shade: 0,
      accent: 0,
      neutral: 0
    }
  };

  const CUSTOM_ROLES = [
    { key: "base", zh: "主色", en: "BASE", ratio: 34 },
    { key: "tint", zh: "浅调", en: "TINT", ratio: 22 },
    { key: "shade", zh: "深调", en: "SHADE", ratio: 18 },
    { key: "accent", zh: "点缀", en: "ACCENT", ratio: 16 },
    { key: "neutral", zh: "中和", en: "NEUTRAL", ratio: 10 }
  ];

  const CATEGORY_LABELS = {
    nature: "自然",
    future: "未来",
    warm: "温度",
    neutral: "中性"
  };

  const SAVED_KEY = "chromatic-almanac:saved:v1";
  const LAB_KEY = "chromatic-almanac:lab:v1";
  const INK = "#171512";
  const CREAM = "#F3EFE6";

  /* -------------------------------------------------------
     Color utilities
     ------------------------------------------------------- */
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function smoothBehavior() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  function normalizeHex(value) {
    if (typeof value !== "string") return null;
    let hex = value.trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(hex)) {
      hex = hex
        .split("")
        .map((char) => char + char)
        .join("");
    }
    if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
    return `#${hex.toUpperCase()}`;
  }

  function hexToRgb(hex) {
    const clean = normalizeHex(hex);
    if (!clean) return { r: 0, g: 0, b: 0 };
    return {
      r: parseInt(clean.slice(1, 3), 16),
      g: parseInt(clean.slice(3, 5), 16),
      b: parseInt(clean.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (value) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  function rgbToHsl(r, g, b) {
    const red = r / 255;
    const green = g / 255;
    const blue = b / 255;
    const max = Math.max(red, green, blue);
    const min = Math.min(red, green, blue);
    const lightness = (max + min) / 2;
    let hue = 0;
    let saturation = 0;

    if (max !== min) {
      const delta = max - min;
      saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
      switch (max) {
        case red:
          hue = (green - blue) / delta + (green < blue ? 6 : 0);
          break;
        case green:
          hue = (blue - red) / delta + 2;
          break;
        default:
          hue = (red - green) / delta + 4;
          break;
      }
      hue *= 60;
    }

    return { h: hue, s: saturation * 100, l: lightness * 100 };
  }

  function hslToRgb(h, s, l) {
    const hue = ((h % 360) + 360) % 360 / 360;
    const saturation = clamp(s, 0, 100) / 100;
    const lightness = clamp(l, 0, 100) / 100;

    if (saturation === 0) {
      const value = Math.round(lightness * 255);
      return { r: value, g: value, b: value };
    }

    const hueToRgb = (p, q, t) => {
      let segment = t;
      if (segment < 0) segment += 1;
      if (segment > 1) segment -= 1;
      if (segment < 1 / 6) return p + (q - p) * 6 * segment;
      if (segment < 1 / 2) return q;
      if (segment < 2 / 3) return p + (q - p) * (2 / 3 - segment) * 6;
      return p;
    };

    const q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
    const p = 2 * lightness - q;
    return {
      r: Math.round(hueToRgb(p, q, hue + 1 / 3) * 255),
      g: Math.round(hueToRgb(p, q, hue) * 255),
      b: Math.round(hueToRgb(p, q, hue - 1 / 3) * 255)
    };
  }

  function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHsl(r, g, b);
  }

  function hslToHex(h, s, l) {
    const { r, g, b } = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
  }

  function luminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const channels = [r, g, b].map((value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(a, b) {
    const l1 = luminance(a);
    const l2 = luminance(b);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function bestInk(hex) {
    return contrastRatio(hex, INK) >= contrastRatio(hex, CREAM) ? INK : CREAM;
  }

  function contrastGrade(ratio) {
    if (ratio >= 7) return { label: "AAA", className: "is-aaa" };
    if (ratio >= 4.5) return { label: "AA", className: "is-aa" };
    if (ratio >= 3) return { label: "AA LARGE", className: "is-large" };
    return { label: "FAIL", className: "is-fail" };
  }

  function signedNoise(seed, index, amount) {
    if (!seed) return 0;
    const value = Math.sin(seed * 78.233 + index * 12.9898) * 43758.5453;
    return (value - Math.floor(value) - 0.5) * amount;
  }

  function slugify(value) {
    return String(value)
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .replace(/^(\d)/, "c-$1");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[character];
    });
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function randomId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `${prefix}-${window.crypto.randomUUID()}`;
    }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function formatDate(date = new Date()) {
    try {
      return new Intl.DateTimeFormat("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      })
        .format(date)
        .replace(/\//g, ".");
    } catch (error) {
      return date.toISOString().slice(0, 10);
    }
  }

  function getCategoryLabel(category) {
    return CATEGORY_LABELS[category] || "未分类";
  }

  /* -------------------------------------------------------
     Palette generation
     ------------------------------------------------------- */
  function generatePalette(baseHex, ruleKey, seed = 0) {
    const base = normalizeHex(baseHex) || "#A47864";
    const rule = HARMONY[ruleKey] || HARMONY.analogous;
    const baseHsl = hexToHsl(base);
    const { h: baseH, s: baseS, l: baseL } = baseHsl;

    const tintHue = baseH + rule.tint + signedNoise(seed, 3, 6);
    const tintSat = clamp(baseS * 0.62 + 8 + signedNoise(seed, 2, 6), 12, 52);
    const isLightBase = baseL > 68;
    const tintLight = isLightBase
      ? clamp(baseL - 12 + signedNoise(seed, 1, 4), 48, 78)
      : clamp(Math.max(baseL + 24, 77) + signedNoise(seed, 1, 4), 74, 92);

    const shadeHue = baseH + rule.shade + signedNoise(seed, 6, 4);
    const shadeSat = clamp(baseS * 0.72 + 4 + signedNoise(seed, 5, 4), 7, 51);
    const shadeLight = clamp(Math.min(baseL - 30, 28) + signedNoise(seed, 4, 4), 9, 33);

    const accentHue = baseH + rule.accent + signedNoise(seed, 9, 10);
    const accentSat =
      ruleKey === "mono"
        ? clamp(baseS * 1.05 + 8 + signedNoise(seed, 8, 6), 28, 66)
        : clamp(baseS * 0.85 + 12 + signedNoise(seed, 8, 6), 36, 58);
    const accentBaseLight = baseL > 66 ? 48 : baseL < 30 ? 57 : 53;
    const accentLight = clamp(accentBaseLight + signedNoise(seed, 7, 6), 38, 62);

    const neutralHue = baseH + rule.neutral + signedNoise(seed, 12, 5);
    const neutralSat = clamp(baseS * 0.14 + 6 + signedNoise(seed, 11, 2), 6, 15);
    const neutralLight =
      baseL > 60
        ? clamp(56 + signedNoise(seed, 10, 4), 50, 63)
        : clamp(88 + signedNoise(seed, 10, 4), 82, 92);

    const colors = [
      base,
      hslToHex(tintHue, tintSat, tintLight),
      hslToHex(shadeHue, shadeSat, shadeLight),
      hslToHex(accentHue, accentSat, accentLight),
      hslToHex(neutralHue, neutralSat, neutralLight)
    ];

    // Guard against accidental duplicate swatches in extreme cases.
    const seen = new Set();
    return colors.map((color, index) => {
      let next = color;
      let attempt = 0;
      while (seen.has(next) && attempt < 6) {
        const hsl = hexToHsl(next);
        next = hslToHex(hsl.h, hsl.s, clamp(hsl.l + (index % 2 === 0 ? 4 : -4), 5, 97));
        attempt += 1;
      }
      seen.add(next);
      return next;
    });
  }

  function hueFamily(hex) {
    const { h, s } = hexToHsl(hex);
    if (s < 12) return { en: "Fog", zh: "雾" };
    if (h < 18 || h >= 342) return { en: "Ember", zh: "余烬" };
    if (h < 42) return { en: "Amber", zh: "琥珀" };
    if (h < 70) return { en: "Solar", zh: "日光" };
    if (h < 155) return { en: "Moss", zh: "苔原" };
    if (h < 200) return { en: "Tide", zh: "潮汐" };
    if (h < 250) return { en: "Blue Hour", zh: "蓝调时刻" };
    if (h < 292) return { en: "Violet", zh: "紫罗兰" };
    if (h < 326) return { en: "Blush", zh: "绯色" };
    return { en: "Ember", zh: "余烬" };
  }

  /* -------------------------------------------------------
     Storage
     ------------------------------------------------------- */
  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  /* -------------------------------------------------------
     App state & elements
     ------------------------------------------------------- */
  const state = {
    base: "#A47864",
    rule: "analogous",
    palette: [],
    locks: [false, false, false, false, false],
    seed: 0,
    source: { kind: "generated", label: "ANALOGOUS" },
    saved: [],
    activeFilter: "all",
    modalId: null
  };

  const els = {};
  let revealObserver = null;
  let toastTimer = null;
  let baseHexTimer = null;
  let generationTimer = null;
  let lastFocus = null;
  let skipFocusRestore = false;
  let lastToastParent = null;
  let scrollTicking = false;

  function cacheElements() {
    els.header = document.getElementById("siteHeader");
    els.scrollProgress = document.getElementById("scrollProgress");
    els.yearRail = document.getElementById("yearRail");
    els.heroPalette = document.getElementById("heroPalette");
    els.paletteGrid = document.getElementById("paletteGrid");
    els.archiveEmpty = document.getElementById("archiveEmpty");
    els.visibleCount = document.getElementById("visibleCount");
    els.emptyShowAll = document.getElementById("emptyShowAll");
    els.libraryGrid = document.getElementById("libraryGrid");
    els.libraryEmpty = document.getElementById("libraryEmpty");
    els.libraryCount = document.getElementById("libraryCount");
    els.footerSpectrum = document.getElementById("footerSpectrum");
    els.labPalette = document.getElementById("labPalette");
    els.labRatio = document.getElementById("labRatio");
    els.labSourceLabel = document.getElementById("labSourceLabel");
    els.labShell = document.querySelector(".lab-shell");
    els.baseColorInput = document.getElementById("baseColorInput");
    els.baseColorPreview = document.getElementById("baseColorPreview");
    els.baseHexInput = document.getElementById("baseHexInput");
    els.randomBase = document.getElementById("randomBase");
    els.annualPresets = document.getElementById("annualPresets");
    els.harmonyGroup = document.getElementById("harmonyGroup");
    els.harmonyDesc = document.getElementById("harmonyDesc");
    els.generateBtn = document.getElementById("generateBtn");
    els.savePaletteBtn = document.getElementById("savePaletteBtn");
    els.copyCssBtn = document.getElementById("copyCssBtn");
    els.exportPngBtn = document.getElementById("exportPngBtn");
    els.paletteDialog = document.getElementById("paletteDialog");
    els.modalContent = document.getElementById("modalContent");
    els.modalInner = document.getElementById("modalInner");
    els.modalClose = document.getElementById("modalClose");
    els.toast = document.getElementById("toast");
    els.toastText = document.getElementById("toastText");
  }

  /* -------------------------------------------------------
     Toast and clipboard
     ------------------------------------------------------- */
  function showToast(message) {
    if (!els.toast || !els.toastText) return;
    els.toastText.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  function fallbackCopy(text) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-9999px";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  async function copyText(text, successMessage = "已复制") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return true;
      }
      const copied = fallbackCopy(text);
      showToast(copied ? successMessage : "复制失败，请手动选择色值");
      return copied;
    } catch (error) {
      const copied = fallbackCopy(text);
      showToast(copied ? successMessage : "复制失败，请手动选择色值");
      return copied;
    }
  }

  /* -------------------------------------------------------
     Hero, rail, footer
     ------------------------------------------------------- */
  function renderHeroPalette() {
    const data = YEAR_COLORS[0];
    if (!els.heroPalette) return;
    els.heroPalette.innerHTML = data.palette
      .map(
        (color) =>
          `<span style="background:${color.hex};flex-grow:${color.ratio}" title="${escapeHtml(color.name)} ${color.hex}" aria-hidden="true"></span>`
      )
      .join("");

    const paletteHead = document.querySelector(".hero-palette-head");
    if (paletteHead && paletteHead.children.length >= 2) {
      paletteHead.children[0].textContent = `THE ${data.year} PALETTE`;
      paletteHead.children[1].textContent = `${data.palette[0].hex} — ${data.palette[data.palette.length - 1].hex}`;
    }
  }

  function renderYearRail() {
    if (!els.yearRail) return;
    els.yearRail.innerHTML = YEAR_COLORS.map((data, index) => {
      const dotBackground = data.secondHex
        ? `linear-gradient(90deg, ${data.hex} 0 50%, ${data.secondHex} 50% 100%)`
        : data.hex;
      return `
        <button class="year-chip${index === 0 ? " is-active" : ""}" type="button" data-year="${data.id}" aria-label="跳到 ${data.year} 年 ${escapeHtml(data.zh)}配色">
          <span class="year-chip-top"><span>${data.year}</span><span class="year-chip-dot" style="background:${dotBackground}"></span></span>
          <span class="year-chip-name">${escapeHtml(data.zh)}</span>
        </button>`;
    }).join("");
  }

  function renderFooterSpectrum() {
    if (!els.footerSpectrum) return;
    els.footerSpectrum.innerHTML = YEAR_COLORS.map((data) => {
      const spectrumColor = data.secondHex
        ? `linear-gradient(90deg, ${data.hex} 0 50%, ${data.secondHex} 50% 100%)`
        : data.hex;
      return `
        <span style="--c:${spectrumColor};--spectrum-ink:${bestInk(data.hex)}" title="${data.year} · ${escapeHtml(data.zh)}">
          ${data.year}<em>${escapeHtml(data.zh)}</em>
        </span>`;
    }).join("");
  }

  function updateYearRailActive(yearId) {
    if (!els.yearRail) return;
    els.yearRail.querySelectorAll(".year-chip").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.year === yearId);
    });
  }

  /* -------------------------------------------------------
     Archive
     ------------------------------------------------------- */
  function renderArchive() {
    if (!els.paletteGrid) return;

    els.paletteGrid.innerHTML = YEAR_COLORS.map((data, index) => {
      const isSaved = state.saved.some((item) => item.id === `annual-${data.id}`);
      const swatches = data.palette
        .map(
          (color) => `
            <span class="rail-swatch" style="--c:${color.hex};--rail-ink:${bestInk(color.hex)};flex-grow:${color.ratio}" data-annual="${color.annual ? "true" : "false"}">
              <span class="rail-caption"><strong>${escapeHtml(color.name)}</strong><span>${color.hex}</span></span>
            </span>`
        )
        .join("");

      const codes = data.palette
        .map(
          (color) =>
            `<span style="flex-grow:${color.ratio}" title="${escapeHtml(color.name)}">${color.hex}</span>`
        )
        .join("");

      const tags = data.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");

      return `
        <article class="palette-card reveal" data-id="${data.id}" data-category="${data.category}" style="--i:${index}">
          <div class="card-head">
            <span class="card-index">${pad2(index + 1)} / ${YEAR_COLORS.length}</span>
            <span class="card-head-divider" aria-hidden="true"></span>
            <span class="card-year">${data.year}</span>
            <span class="card-pantone">${escapeHtml(data.pantone)}</span>
            <button class="fav-btn" type="button" data-fav-id="${data.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "取消收藏" : "收藏"} ${data.year} ${escapeHtml(data.name)} 配色">
              <svg class="icon" aria-hidden="true"><use href="#i-bookmark"></use></svg>
            </button>
          </div>
          <div class="card-name card-open-zone${data.name.length > 19 ? " is-long" : ""}">
            <h3>${escapeHtml(data.name)}</h3>
            <span class="card-zh">${escapeHtml(data.zh)} · ${escapeHtml(data.title)}</span>
            <span class="card-title-cn">${escapeHtml(data.titleEn)}</span>
          </div>
          <div class="palette-rail card-open-zone" role="button" tabindex="0" aria-label="查看 ${data.year} ${escapeHtml(data.name)} 配色详情">
            ${swatches}
          </div>
          <div class="swatch-codes">${codes}</div>
          <div class="card-foot">
            <div class="card-tags">${tags}</div>
            <button class="detail-btn" type="button" data-detail-id="${data.id}">查看配方
              <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
            </button>
          </div>
        </article>`;
    }).join("");

    updateFilterCounts();
    applyFilter(state.activeFilter, { userInitiated: false });
    observeReveals();
  }

  function updateFilterCounts() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((button) => {
      const filter = button.dataset.filter;
      const countSpan = button.querySelector("span");
      if (!countSpan) return;
      if (filter === "saved") {
        countSpan.textContent = pad2(state.saved.filter((item) => item.kind === "annual").length);
        return;
      }
      const count = filter === "all" ? YEAR_COLORS.length : YEAR_COLORS.filter((data) => data.category === filter).length;
      countSpan.textContent = filter === "all" ? String(count) : pad2(count);
    });
    const totalCount = document.getElementById("totalCount");
    if (totalCount) totalCount.textContent = String(YEAR_COLORS.length);
  }

  function applyFilter(filter, options = {}) {
    const { userInitiated = true } = options;
    const validFilter = ["all", "nature", "future", "warm", "neutral", "saved"].includes(filter)
      ? filter
      : "all";
    state.activeFilter = validFilter;

    document.querySelectorAll(".filter-btn").forEach((button) => {
      const active = button.dataset.filter === validFilter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    let visible = 0;
    els.paletteGrid.querySelectorAll(".palette-card").forEach((card) => {
      const id = card.dataset.id;
      const category = card.dataset.category;
      let show = false;
      if (validFilter === "all") show = true;
      else if (validFilter === "saved") show = state.saved.some((item) => item.id === `annual-${id}`);
      else show = category === validFilter;

      card.hidden = !show;
      if (show) {
        visible += 1;
        if (userInitiated) card.classList.add("is-inview");
      }
    });

    if (els.visibleCount) els.visibleCount.textContent = pad2(visible);
    if (els.archiveEmpty) els.archiveEmpty.hidden = visible !== 0;
  }

  function setFilter(filter, options = {}) {
    applyFilter(filter, { userInitiated: true, ...options });
    updateFilterCounts();
  }

  /* -------------------------------------------------------
     Card bookmark state
     ------------------------------------------------------- */
  function annualSavedItem(data) {
    return {
      id: `annual-${data.id}`,
      kind: "annual",
      title: data.name,
      titleCn: `${data.zh} · ${data.title}`,
      meta: `${data.year} · ${getCategoryLabel(data.category)}`,
      colors: data.palette.map((color) => ({ ...color })),
      year: data.year,
      savedAt: new Date().toISOString()
    };
  }

  function updateAllFavoriteUI() {
    document.querySelectorAll("[data-fav-id]").forEach((button) => {
      const id = button.dataset.favId;
      const saved = state.saved.some((item) => item.id === `annual-${id}`);
      button.setAttribute("aria-pressed", String(saved));
      button.setAttribute("aria-label", `${saved ? "取消收藏" : "收藏"} ${id} 年度配色`);
    });
    const modalFav = els.modalContent ? els.modalContent.querySelector("[data-modal-fav]") : null;
    if (modalFav && state.modalId) {
      const saved = state.saved.some((item) => item.id === `annual-${state.modalId}`);
      modalFav.setAttribute("aria-pressed", String(saved));
      modalFav.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#i-bookmark"></use></svg>${saved ? "已收藏" : "收藏配色"}`;
    }
  }

  function toggleAnnualSave(id) {
    const data = YEAR_COLORS.find((item) => item.id === id);
    if (!data) return;
    const savedId = `annual-${id}`;
    const index = state.saved.findIndex((item) => item.id === savedId);
    const willSave = index < 0;

    if (willSave) {
      state.saved.unshift(annualSavedItem(data));
    } else {
      state.saved.splice(index, 1);
    }

    writeStorage(SAVED_KEY, state.saved);
    updateAllFavoriteUI();
    renderLibrary();
    updateFilterCounts();
    updateSavedCounts();
    if (state.activeFilter === "saved") applyFilter("saved");

    showToast(willSave ? `已收藏 ${data.year} ${data.zh}` : `已从我的色谱移除 ${data.year} 年度配色`);
  }

  /* -------------------------------------------------------
     Lab: structure
     ------------------------------------------------------- */
  function buildLab() {
    if (!els.labPalette) return;

    els.labPalette.innerHTML = CUSTOM_ROLES.map(
      (role, index) => `
        <article class="lab-swatch" data-index="${index}">
          <div class="swatch-top">
            <div class="swatch-role">
              <span><i class="role-number">${pad2(index + 1)} / </i>${role.zh}</span>
              <em>${role.en}</em>
            </div>
            <button class="lock-btn" type="button" data-lock-index="${index}" aria-pressed="false" aria-label="锁定${role.zh}">
              <svg class="icon icon-unlocked" aria-hidden="true"><use href="#i-unlock"></use></svg>
              <svg class="icon icon-locked" aria-hidden="true"><use href="#i-lock"></use></svg>
            </button>
          </div>
          <label class="swatch-picker" aria-label="调整${role.zh}颜色">
            <span class="swatch-big-index">${pad2(index + 1)}</span>
            <span class="swatch-edit-hint"><svg class="icon" aria-hidden="true"><use href="#i-pencil"></use></svg>调整</span>
            <input class="swatch-color" type="color" value="#A47864" aria-label="调整${role.zh}颜色" />
          </label>
          <div class="swatch-bottom">
            <span class="swatch-name">${role.zh}</span>
            <button class="swatch-hex-btn" type="button" data-copy-index="${index}" aria-label="复制${role.zh}色值">
              <span class="hex-text">#A47864</span>
              <svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg>
            </button>
            <span class="swatch-ratio">${role.ratio}% RATIO</span>
          </div>
        </article>`
    ).join("");

    if (els.labRatio) {
      els.labRatio.innerHTML = CUSTOM_ROLES.map(
        (role) => `<span style="background:transparent;flex-grow:${role.ratio}" title="${role.zh} ${role.ratio}%"></span>`
      ).join("");
    }

    if (els.annualPresets) {
      els.annualPresets.innerHTML = YEAR_COLORS.map((data) => {
        const dotBackground = data.secondHex
          ? `linear-gradient(90deg, ${data.hex} 0 50%, ${data.secondHex} 50% 100%)`
          : data.hex;
        return `
          <button class="preset-btn" type="button" data-preset-hex="${data.hex}" title="以 ${data.year} ${escapeHtml(data.zh)} ${data.hex} 为基准色" aria-label="以 ${data.year} ${escapeHtml(data.zh)} 为基准色">
            <span class="preset-dot" style="background:${dotBackground}"></span>
            <span>${data.year}</span>
          </button>`;
      }).join("");
    }

    if (els.harmonyGroup) {
      els.harmonyGroup.insertAdjacentHTML(
        "beforeend",
        Object.entries(HARMONY)
          .map(
            ([key, rule]) => `
              <label class="harmony-option" data-rule="${key}">
                <input type="radio" name="harmony" value="${key}" ${key === state.rule ? "checked" : ""} />
                <span>${rule.label}</span>
                <small>${rule.en}</small>
              </label>`
          )
          .join("")
      );
    }
  }

  function paintLab({ animate = false } = {}) {
    if (!els.labPalette) return;

    els.labPalette.querySelectorAll(".lab-swatch").forEach((swatch, index) => {
      const hex = normalizeHex(state.palette[index]) || "#A47864";
      const ink = bestInk(hex);
      swatch.style.setProperty("--c", hex);
      swatch.style.setProperty("--swatch-ink", ink);

      const lockButton = swatch.querySelector(".lock-btn");
      const locked = Boolean(state.locks[index]);
      lockButton.setAttribute("aria-pressed", String(locked));
      lockButton.setAttribute("aria-label", `${locked ? "解锁" : "锁定"}${CUSTOM_ROLES[index].zh}`);

      const picker = swatch.querySelector(".swatch-color");
      if (picker) picker.value = hex.toLowerCase();

      const hexText = swatch.querySelector(".hex-text");
      if (hexText) hexText.textContent = hex.toUpperCase();

      const copyButton = swatch.querySelector(".swatch-hex-btn");
      if (copyButton) copyButton.setAttribute("aria-label", `复制${CUSTOM_ROLES[index].zh}色值 ${hex}`);

      const ratioSpan = swatch.querySelector(".swatch-ratio");
      if (ratioSpan) ratioSpan.textContent = `${CUSTOM_ROLES[index].ratio}% RATIO`;
    });

    if (els.labRatio) {
      const ratioSpans = els.labRatio.querySelectorAll("span");
      ratioSpans.forEach((span, index) => {
        span.style.background = state.palette[index] || "#A47864";
        span.title = `${CUSTOM_ROLES[index].zh} ${CUSTOM_ROLES[index].ratio}% · ${state.palette[index]}`;
      });
    }

    if (els.baseColorPreview) els.baseColorPreview.style.background = state.base;
    if (els.baseColorInput) els.baseColorInput.value = state.base.toLowerCase();
    if (els.baseHexInput && document.activeElement !== els.baseHexInput) {
      els.baseHexInput.value = state.base.replace("#", "");
    }

    if (els.annualPresets) {
      els.annualPresets.querySelectorAll(".preset-btn").forEach((button) => {
        button.classList.toggle("is-current", normalizeHex(button.dataset.presetHex) === state.base);
      });
    }

    if (els.labSourceLabel) {
      els.labSourceLabel.textContent =
        state.source && state.source.label ? state.source.label : HARMONY[state.rule].en;
    }

    updateHarmonyUI();
    syncGenerateLabel();

    if (animate && els.labShell) {
      els.labShell.classList.remove("is-generating");
      // Force a reflow so a rapid second generation restarts the wipe.
      void els.labShell.offsetWidth;
      els.labShell.classList.add("is-generating");
      window.clearTimeout(generationTimer);
      generationTimer = window.setTimeout(() => {
        els.labShell.classList.remove("is-generating");
      }, 640);
    }
  }

  function updateHarmonyUI() {
    if (!els.harmonyGroup) return;
    els.harmonyGroup.querySelectorAll(".harmony-option").forEach((label) => {
      const isActive = label.dataset.rule === state.rule;
      label.classList.toggle("is-active", isActive);
      const input = label.querySelector("input");
      if (input) input.checked = isActive;
    });
    if (els.harmonyDesc) {
      els.harmonyDesc.textContent = HARMONY[state.rule]?.desc || "";
    }
  }

  function syncGenerateLabel() {
    if (!els.generateBtn) return;
    const label = els.generateBtn.querySelector("span");
    if (label) label.textContent = "重新生成";
  }

  function paintBasePreview(hex) {
    if (els.baseColorPreview) els.baseColorPreview.style.background = hex;
    if (els.baseHexInput) els.baseHexInput.value = hex.replace("#", "");
  }

  /* -------------------------------------------------------
     Lab: generation & editing
     ------------------------------------------------------- */
  function generateUnlocked({ animate = true, advanceSeed = false } = {}) {
    if (state.locks.every(Boolean)) {
      showToast("五个颜色都锁定了，先解锁一个再生成");
      return false;
    }
    if (advanceSeed) state.seed += 1;
    const next = generatePalette(state.base, state.rule, state.seed);
    state.palette = next.map((hex, index) => (state.locks[index] ? state.palette[index] || hex : hex));
    state.source = { kind: "generated", label: HARMONY[state.rule].en };
    paintLab({ animate });
    persistLab();
    return true;
  }

  function setBaseHex(hex, { regenerate = true, unlockMain = true } = {}) {
    const normalized = normalizeHex(hex);
    if (!normalized) {
      showToast("请输入 6 位十六进制色值，例如 A47864");
      paintBasePreview(state.base);
      return false;
    }

    const same = normalized === state.base;
    state.base = normalized;
    if (unlockMain) state.locks[0] = false;
    if (regenerate && (!same || !state.palette.length)) {
      state.seed = 0;
      generateUnlocked({ animate: true });
    } else {
      paintLab({ animate: false });
      persistLab();
    }
    paintBasePreview(state.base);
    return true;
  }

  function randomizeBase() {
    const curated = YEAR_COLORS.map((data) => data.hex);
    const extras = ["#C56A45", "#2F6F6B", "#D8A441", "#8A5D83", "#557A4E", "#CE5D7A", "#496D89", "#D6925E"];
    const pool = [...curated, ...extras];
    let next = state.base;
    let attempts = 0;
    while (next === state.base && attempts < 20) {
      next = pool[Math.floor(Math.random() * pool.length)];
      attempts += 1;
    }
    state.base = next;
    state.locks = [false, false, false, false, false];
    state.seed = Math.floor(Math.random() * 40) + 1;
    generateUnlocked({ animate: true });
    paintBasePreview(state.base);
  }

  function applySwatchColor(index, value) {
    const normalized = normalizeHex(value);
    if (!normalized) return;
    state.palette[index] = normalized;
    state.locks[index] = true;
    if (index === 0) {
      state.base = normalized;
      paintBasePreview(normalized);
    }
    state.source = { kind: "manual", label: "MANUAL EDIT" };
    paintLab({ animate: false });
    persistLab();
  }

  function toggleLock(index) {
    state.locks[index] = !state.locks[index];
    paintLab({ animate: false });
    persistLab();
    if (state.locks.every(Boolean)) {
      showToast("五个颜色都已锁定，重新生成时会保留它们");
    }
  }

  function setHarmony(ruleKey) {
    if (!HARMONY[ruleKey]) return;
    state.rule = ruleKey;
    state.seed = 0;
    generateUnlocked({ animate: true });
    updateHarmonyUI();
  }

  function persistLab() {
    writeStorage(LAB_KEY, {
      v: 1,
      base: state.base,
      rule: state.rule,
      palette: state.palette,
      locks: state.locks,
      seed: state.seed,
      source: state.source
    });
  }

  function restoreLab() {
    const stored = readStorage(LAB_KEY, null);
    if (
      stored &&
      stored.v === 1 &&
      normalizeHex(stored.base) &&
      HARMONY[stored.rule] &&
      Array.isArray(stored.palette) &&
      stored.palette.length === 5 &&
      stored.palette.every((hex) => normalizeHex(hex))
    ) {
      state.base = normalizeHex(stored.base);
      state.rule = stored.rule;
      state.palette = stored.palette.map(normalizeHex);
      state.locks = CUSTOM_ROLES.map((_, index) => Boolean(stored.locks && stored.locks[index]));
      state.seed = Number.isFinite(stored.seed) ? stored.seed : 0;
      if (stored.source && typeof stored.source.label === "string") {
        state.source = stored.source;
      } else {
        state.source = { kind: "generated", label: HARMONY[state.rule].en };
      }
      return;
    }

    state.base = "#A47864";
    state.rule = "analogous";
    state.seed = 0;
    state.palette = generatePalette(state.base, state.rule, state.seed);
    state.locks = [false, false, false, false, false];
    state.source = { kind: "generated", label: HARMONY[state.rule].en };
  }

  /* -------------------------------------------------------
     Saved palettes / library
     ------------------------------------------------------- */
  function getStudyTitle() {
    if (state.source && state.source.kind === "annual" && state.source.annualId) {
      const annual = YEAR_COLORS.find((data) => data.id === state.source.annualId);
      if (annual) {
        return {
          title: `${annual.name} Remix`,
          titleCn: `${annual.zh}变奏 · ${HARMONY[state.rule].label}`
        };
      }
    }
    const hue = hueFamily(state.palette[0] || state.base);
    return {
      title: `${hue.en} Study`,
      titleCn: `${hue.zh}练习 · ${HARMONY[state.rule].label}`
    };
  }

  function saveCurrentPalette() {
    const study = getStudyTitle();
    const item = {
      id: randomId("custom"),
      kind: "custom",
      title: study.title,
      titleCn: study.titleCn,
      meta: `${HARMONY[state.rule].label} · ${formatDate(new Date())}`,
      colors: state.palette.map((hex, index) => ({
        hex,
        name: CUSTOM_ROLES[index].en,
        zh: CUSTOM_ROLES[index].zh,
        role: CUSTOM_ROLES[index].zh,
        ratio: CUSTOM_ROLES[index].ratio
      })),
      base: state.base,
      rule: state.rule,
      source: state.source,
      savedAt: new Date().toISOString()
    };

    state.saved.unshift(item);
    writeStorage(SAVED_KEY, state.saved);
    renderLibrary();
    updateSavedCounts();
    updateFilterCounts();
    if (state.activeFilter === "saved") applyFilter("saved");
    showToast("已存入我的色谱");
    flashSaveButton();
  }

  function flashSaveButton() {
    if (!els.savePaletteBtn) return;
    const label = els.savePaletteBtn.querySelector("span");
    if (!label) return;
    const original = label.textContent;
    label.textContent = "已存入 ✓";
    els.savePaletteBtn.classList.add("is-saved");
    window.setTimeout(() => {
      label.textContent = original;
      els.savePaletteBtn.classList.remove("is-saved");
    }, 1600);
  }

  function renderLibrary() {
    if (!els.libraryGrid || !els.libraryEmpty) return;

    const hasItems = state.saved.length > 0;
    els.libraryGrid.hidden = !hasItems;
    els.libraryEmpty.hidden = hasItems;
    if (els.libraryCount) els.libraryCount.textContent = pad2(state.saved.length);

    if (!hasItems) {
      els.libraryGrid.innerHTML = "";
      return;
    }

    els.libraryGrid.innerHTML = state.saved
      .map((item) => {
        const preview = item.colors
          .map((color) => `<span style="--c:${normalizeHex(color.hex) || "#A47864"}" title="${escapeHtml(color.zh || color.name || "")}"></span>`)
          .join("");
        const kindLabel = item.kind === "annual" ? "ANNUAL" : "CUSTOM";
        const primaryLabel = item.kind === "annual" ? "查看配方" : "继续编辑";
        const primaryIcon = item.kind === "annual" ? "i-arrow-up-right" : "i-pencil";
        return `
          <article class="library-card" data-save-id="${item.id}">
            <div class="library-preview" aria-hidden="true">${preview}</div>
            <div class="library-body">
              <div>
                <div class="library-title-row">
                  <div class="library-name-wrap">
                    <h3 class="library-name">${escapeHtml(item.title)}</h3>
                    <p class="library-name-cn">${escapeHtml(item.titleCn || item.meta)}</p>
                  </div>
                  <span class="library-kind">${kindLabel}</span>
                </div>
                <div class="library-meta-row"><span>${escapeHtml(item.meta)}</span><span>05 COLORS</span></div>
              </div>
              <div class="library-actions">
                <button class="library-primary" type="button" data-library-action="open">
                  ${primaryLabel}
                  <svg class="icon" aria-hidden="true"><use href="#${primaryIcon}"></use></svg>
                </button>
                <button type="button" data-library-action="copy" aria-label="复制这组配色的 CSS">
                  CSS
                  <svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg>
                </button>
                <button class="library-delete" type="button" data-library-action="remove" aria-label="从我的色谱移除这组配色">
                  <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function updateSavedCounts() {
    document.querySelectorAll("[data-save-count]").forEach((element) => {
      element.textContent = String(state.saved.length);
    });
    if (els.libraryCount) els.libraryCount.textContent = pad2(state.saved.length);
    const savedFilterCount = document.querySelector("[data-saved-filter-count]");
    if (savedFilterCount) {
      savedFilterCount.textContent = pad2(state.saved.filter((item) => item.kind === "annual").length);
    }
  }

  function loadAnnualToLab(id) {
    const data = YEAR_COLORS.find((item) => item.id === id);
    if (!data) return;
    state.base = data.palette[0].hex;
    state.palette = data.palette.map((color) => color.hex);
    state.locks = [false, false, false, false, false];
    state.seed = 0;
    state.source = { kind: "annual", annualId: data.id, label: `${data.year} / ${data.name.toUpperCase()}` };
    paintLab({ animate: true });
    paintBasePreview(state.base);
    persistLab();
    closeModal({ restoreFocus: false });
    window.setTimeout(() => {
      const labSection = document.getElementById("lab");
      if (labSection) labSection.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
    }, 80);
    showToast(`已载入 ${data.year} ${data.zh}配色，可直接微调`);
  }

  function loadSavedToLab(item) {
    if (!item) return;
    state.base = item.base && normalizeHex(item.base) ? normalizeHex(item.base) : item.colors[0].hex;
    state.rule = item.rule && HARMONY[item.rule] ? item.rule : state.rule;
    state.palette = item.colors.map((color) => normalizeHex(color.hex) || "#A47864");
    state.locks = [false, false, false, false, false];
    state.seed = 0;
    state.source = { kind: "saved", label: "SAVED PALETTE" };
    paintLab({ animate: true });
    paintBasePreview(state.base);
    persistLab();
    const labSection = document.getElementById("lab");
    if (labSection) labSection.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
    showToast("已载入这组配色，继续调整吧");
  }

  function removeSaved(id) {
    const index = state.saved.findIndex((item) => item.id === id);
    if (index < 0) return;
    const item = state.saved[index];
    state.saved.splice(index, 1);
    writeStorage(SAVED_KEY, state.saved);
    updateAllFavoriteUI();
    renderLibrary();
    updateSavedCounts();
    updateFilterCounts();
    if (state.activeFilter === "saved") applyFilter("saved");
    showToast(`已从我的色谱移除「${item.title}」`);
  }

  /* -------------------------------------------------------
     CSS / PNG export
     ------------------------------------------------------- */
  function buildCss(colors, label) {
    const seen = new Set();
    const declarations = colors.map((color, index) => {
      const baseName = color.name || color.role || `color-${index + 1}`;
      let key = slugify(baseName) || `color-${index + 1}`;
      let suffix = 2;
      while (seen.has(key)) {
        key = `${slugify(baseName) || `color-${index + 1}`}-${suffix}`;
        suffix += 1;
      }
      seen.add(key);
      const name = color.zh || color.role || baseName;
      return `  --${key}: ${(normalizeHex(color.hex) || "#000000").toUpperCase()}; /* ${name} */`;
    });
    return `/* ${label} · 色历 CHROMATIC ALMANAC */\n:root {\n${declarations.join("\n")}\n}\n`;
  }

  function copyPaletteCss(colors, label) {
    return copyText(buildCss(colors, label), "CSS 变量已复制");
  }

  function getCurrentCustomColors() {
    return state.palette.map((hex, index) => ({
      hex,
      name: CUSTOM_ROLES[index].en,
      zh: CUSTOM_ROLES[index].zh,
      role: CUSTOM_ROLES[index].zh,
      ratio: CUSTOM_ROLES[index].ratio
    }));
  }

  async function exportPalettePng() {
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const study = getStudyTitle();
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas not supported");

      const bg = "#14120F";
      const cream = "#F3EFE6";
      const muted = "rgba(243, 239, 230, 0.46)";
      const dim = "rgba(243, 239, 230, 0.22)";
      const accent = "#E1542D";

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = dim;
      ctx.lineWidth = 1;
      ctx.strokeRect(48.5, 48.5, 1503, 903);

      ctx.fillStyle = cream;
      ctx.font = '400 15px "DM Mono", monospace';
      ctx.textBaseline = "alphabetic";
      ctx.fillText("色历 / CHROMATIC ALMANAC", 72, 91);

      ctx.textAlign = "right";
      ctx.fillStyle = muted;
      ctx.fillText("FIVE-COLOR STUDY · 2027", 1528, 91);
      ctx.textAlign = "left";

      ctx.strokeStyle = dim;
      ctx.beginPath();
      ctx.moveTo(72, 111.5);
      ctx.lineTo(1528, 111.5);
      ctx.stroke();

      ctx.fillStyle = cream;
      ctx.font = '400 84px "Instrument Serif", serif';
      ctx.fillText(study.title, 72, 213);

      ctx.fillStyle = muted;
      ctx.font = '400 16px "DM Sans", sans-serif';
      ctx.fillText(`${study.titleCn}  ·  BASE ${state.base}  ·  ${HARMONY[state.rule].en}`, 74, 248);

      const blocks = {
        x: 72,
        y: 292,
        width: 1456,
        height: 470,
        gap: 5
      };
      const totalGap = blocks.gap * (state.palette.length - 1);
      const available = blocks.width - totalGap;
      const totalRatio = CUSTOM_ROLES.reduce((sum, role) => sum + role.ratio, 0);
      let x = blocks.x;

      state.palette.forEach((hex, index) => {
        const ratio = CUSTOM_ROLES[index].ratio;
        const width = (available * ratio) / totalRatio;
        ctx.fillStyle = hex;
        ctx.fillRect(x, blocks.y, width, blocks.height);

        const ink = bestInk(hex);
        ctx.fillStyle = ink;
        ctx.font = '400 12px "DM Mono", monospace';
        ctx.fillText(`0${index + 1}`, x + 18, blocks.y + 36);
        ctx.textAlign = "right";
        ctx.fillText(`${ratio}%`, x + width - 18, blocks.y + 36);
        ctx.textAlign = "left";

        ctx.fillStyle = ink;
        ctx.font = '400 18px "Noto Sans SC", sans-serif';
        ctx.fillText(CUSTOM_ROLES[index].zh, x + 18, blocks.y + blocks.height - 54);

        ctx.fillStyle = hex.toUpperCase() === "#F0EEE9" ? "rgba(23,21,18,.6)" : ink;
        ctx.globalAlpha = 0.66;
        ctx.font = '400 12px "DM Mono", monospace';
        ctx.fillText(hex.toUpperCase(), x + 18, blocks.y + blocks.height - 31);
        ctx.globalAlpha = 1;

        x += width + blocks.gap;
      });

      ctx.strokeStyle = dim;
      ctx.beginPath();
      ctx.moveTo(72, 809.5);
      ctx.lineTo(1528, 809.5);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(79, 847, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = cream;
      ctx.font = '400 18px "Noto Sans SC", sans-serif';
      ctx.fillText("把灵感，调成一套色。", 96, 853);

      ctx.fillStyle = muted;
      ctx.font = '400 13px "DM Sans", sans-serif';
      ctx.fillText("GENERATED IN THE COLOR LAB · 所有颜色均在浏览器本地生成", 96, 878);

      ctx.textAlign = "right";
      ctx.fillStyle = muted;
      ctx.font = '400 12px "DM Mono", monospace';
      ctx.fillText(`#${state.base.replace("#", "")} · ${formatDate(new Date())}`, 1528, 853);
      ctx.fillText("CHROMATIC ALMANAC / COLOR LAB / 2027", 1528, 877);
      ctx.textAlign = "left";

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("PNG encoding failed");
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `color-study-${state.base.replace("#", "").toLowerCase()}-${new Date().toISOString().slice(0, 10)}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      showToast("PNG 已导出");
    } catch (error) {
      console.error(error);
      showToast("导出失败，请稍后再试");
    }
  }

  /* -------------------------------------------------------
     Palette detail dialog
     ------------------------------------------------------- */
  function getContrastPairs(palette) {
    const sorted = [...palette].sort((a, b) => luminance(a.hex) - luminance(b.hex));
    const darkest = sorted[0];
    const lightest = sorted[sorted.length - 1];

    const pairLabel = (background, foreground) =>
      `${background.zh || background.name}底 · ${foreground.zh || foreground.name}字`;
    const usedPairs = new Set([
      `${lightest.hex}|${darkest.hex}`,
      `${darkest.hex}|${lightest.hex}`
    ]);

    let thirdPair = null;
    for (let i = 0; i < palette.length; i += 1) {
      for (let j = 0; j < palette.length; j += 1) {
        if (i === j) continue;
        const background = palette[i];
        const foreground = palette[j];
        const key = `${background.hex}|${foreground.hex}`;
        if (usedPairs.has(key)) continue;
        const ratio = contrastRatio(background.hex, foreground.hex);
        if (!thirdPair || ratio > thirdPair.ratio) {
          thirdPair = { background, foreground, ratio };
        }
      }
    }

    const pairs = [
      {
        label: pairLabel(lightest, darkest),
        meta: `${lightest.hex} / ${darkest.hex}`,
        bg: lightest.hex,
        fg: darkest.hex
      },
      {
        label: pairLabel(darkest, lightest),
        meta: `${darkest.hex} / ${lightest.hex}`,
        bg: darkest.hex,
        fg: lightest.hex
      }
    ];

    if (thirdPair) {
      pairs.push({
        label: pairLabel(thirdPair.background, thirdPair.foreground),
        meta: `${thirdPair.background.hex} / ${thirdPair.foreground.hex}`,
        bg: thirdPair.background.hex,
        fg: thirdPair.foreground.hex
      });
    } else {
      pairs.push({
        label: `${palette[0].zh || palette[0].name} · 推荐叠加文字`,
        meta: `${palette[0].hex} / ${bestInk(palette[0].hex)}`,
        bg: palette[0].hex,
        fg: bestInk(palette[0].hex)
      });
    }

    return pairs.map((pair) => {
      const ratio = contrastRatio(pair.bg, pair.fg);
      return { ...pair, ratio, grade: contrastGrade(ratio) };
    });
  }

  function renderModal(id) {
    const data = YEAR_COLORS.find((item) => item.id === id);
    if (!data || !els.modalContent) return;
    state.modalId = id;

    const index = YEAR_COLORS.findIndex((item) => item.id === id);
    const previous = YEAR_COLORS[(index - 1 + YEAR_COLORS.length) % YEAR_COLORS.length];
    const next = YEAR_COLORS[(index + 1) % YEAR_COLORS.length];
    const saved = state.saved.some((item) => item.id === `annual-${data.id}`);
    const pairs = getContrastPairs(data.palette);

    const swatches = data.palette
      .map(
        (color, colorIndex) => `
          <button class="modal-swatch" type="button" data-copy-hex="${color.hex}" style="--c:${color.hex};--swatch-ink:${bestInk(color.hex)}" aria-label="复制 ${color.name} ${color.hex}">
            <span class="modal-swatch-top"><span>${pad2(colorIndex + 1)}</span><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
            <span class="modal-swatch-bottom">
              <span class="modal-swatch-name">${escapeHtml(color.name)}</span>
              <span class="modal-swatch-hex">${color.hex}</span>
              <span class="modal-swatch-role">${escapeHtml(color.zh)} / ${escapeHtml(color.role)}</span>
            </span>
          </button>`
      )
      .join("");

    const ratioBar = data.palette
      .map((color) => `<span style="background:${color.hex};flex-grow:${color.ratio}"></span>`)
      .join("");

    const ratioLegend = data.palette
      .map(
        (color) => `
          <div class="ratio-item">
            <strong>${escapeHtml(color.role)} ${color.ratio}%</strong>
            <span>${color.hex}</span>
          </div>`
      )
      .join("");

    const contrastRows = pairs
      .map(
        (pair) => `
          <div class="contrast-row">
            <span class="contrast-preview" style="background:${pair.bg};color:${pair.fg}">Aa</span>
            <span class="contrast-meta">
              <strong>${escapeHtml(pair.label)}</strong>
              <span>${pair.meta}</span>
            </span>
            <span class="contrast-value">${pair.ratio.toFixed(1)}:1 <span class="grade ${pair.grade.className}">${pair.grade.label}</span></span>
          </div>`
      )
      .join("");

    els.modalContent.innerHTML = `
      <header class="modal-head">
        <div class="modal-eyebrow">
          <strong>${data.year}</strong>
          <span>${escapeHtml(data.pantone)}</span>
          <span>/</span>
          <span>${getCategoryLabel(data.category)}</span>
        </div>
        <div class="modal-head-grid">
          <h2 class="modal-title" id="modalTitle">${escapeHtml(data.name)}<span>${escapeHtml(data.zh)} · ${escapeHtml(data.title)} / ${escapeHtml(data.titleEn)}</span></h2>
          <p class="modal-concept">“${escapeHtml(data.concept)}”</p>
        </div>
      </header>
      <div class="modal-swatches">${swatches}</div>
      <div class="modal-body">
        <div class="modal-left">
          <div class="modal-label">COLOR RATIO / 色彩配比</div>
          <div class="ratio-bar">${ratioBar}</div>
          <div class="ratio-legend">${ratioLegend}</div>
          <div class="modal-usage">
            <div class="modal-label">IN PRACTICE / 使用建议</div>
            <p>${escapeHtml(data.usage)}</p>
            <div class="modal-tags">${data.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          </div>
        </div>
        <div class="modal-right">
          <div class="modal-label">TEXT PAIRING / 文字对比</div>
          <div class="contrast-list">${contrastRows}</div>
          <div class="modal-actions">
            <button class="btn btn-lab" type="button" data-modal-action="lab">在实验室调整<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></button>
            <button class="btn btn-ghost" type="button" data-modal-action="copy-all"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg>全部 HEX</button>
            <button class="btn btn-ghost" type="button" data-modal-action="copy-css">复制 CSS</button>
            <button class="btn btn-fav" type="button" data-modal-fav aria-pressed="${saved}"><svg class="icon" aria-hidden="true"><use href="#i-bookmark"></use></svg>${saved ? "已收藏" : "收藏配色"}</button>
          </div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="modal-nav-btn" type="button" data-goto="${previous.id}">
          <svg class="icon" aria-hidden="true"><use href="#i-chevron-left"></use></svg>
          <span>${previous.year} ${escapeHtml(previous.name)}</span>
        </button>
        <div class="modal-nav-info"><strong>${pad2(index + 1)} / ${pad2(YEAR_COLORS.length)}</strong>${data.year} · ${escapeHtml(data.zh)}</div>
        <button class="modal-nav-btn next" type="button" data-goto="${next.id}">
          <span>${next.year} ${escapeHtml(next.name)}</span>
          <svg class="icon" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
        </button>
      </div>`;
  }

  function openModal(id, trigger) {
    const data = YEAR_COLORS.find((item) => item.id === id);
    if (!data || !els.paletteDialog) return;

    lastFocus = trigger || document.activeElement;

    if (!els.paletteDialog.open) {
      if (els.toast && els.toast.parentElement !== els.paletteDialog) {
        lastToastParent = els.toast.parentElement;
        els.paletteDialog.appendChild(els.toast);
      }
      renderModal(id);
      els.paletteDialog.showModal();
      document.body.classList.add("modal-open");
      if (els.modalInner) els.modalInner.scrollTop = 0;
      window.setTimeout(() => {
        if (els.modalClose) els.modalClose.focus({ preventScroll: true });
      }, 30);
    } else {
      renderModal(id);
      if (els.modalInner) els.modalInner.scrollTop = 0;
    }
    updateYearRailActive(id);
  }

  function closeModal({ restoreFocus = true } = {}) {
    if (!els.paletteDialog || !els.paletteDialog.open) return;
    skipFocusRestore = !restoreFocus;
    els.paletteDialog.close();
    document.body.classList.remove("modal-open");
    if (els.toast && els.toast.parentElement === els.paletteDialog) {
      (lastToastParent || document.body).appendChild(els.toast);
    }
  }

  function navigateModal(id) {
    if (!els.paletteDialog || !els.paletteDialog.open) return;
    renderModal(id);
    if (els.modalInner) els.modalInner.scrollTop = 0;
    updateYearRailActive(id);
    if (els.modalClose) els.modalClose.focus({ preventScroll: true });
  }

  /* -------------------------------------------------------
     Scrolling, reveal, filters
     ------------------------------------------------------- */
  function updateScrollUi() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (els.header) els.header.classList.toggle("is-scrolled", scrollTop > 42);
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? clamp((scrollTop / docHeight) * 100, 0, 100) : 0;
    if (els.scrollProgress) els.scrollProgress.style.width = `${progress}%`;
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateScrollUi();
      scrollTicking = false;
    });
  }

  function setupRevealObserver() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-inview"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    elements.forEach((element) => {
      if (!element.classList.contains("is-inview")) revealObserver.observe(element);
    });
  }

  function observeReveals() {
    setupRevealObserver();
  }

  function scrollToCard(id) {
    updateYearRailActive(id);
    if (state.activeFilter !== "all") {
      const card = els.paletteGrid.querySelector(`.palette-card[data-id="${id}"]`);
      const isVisible =
        card &&
        (state.activeFilter === "saved"
          ? state.saved.some((item) => item.id === `annual-${id}`)
          : card.dataset.category === state.activeFilter);
      if (!isVisible) setFilter("all");
    }

    window.setTimeout(() => {
      const card = els.paletteGrid.querySelector(`.palette-card[data-id="${id}"]`);
      if (!card) return;
      card.hidden = false;
      card.classList.add("is-inview", "is-target");
      card.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
      window.setTimeout(() => card.classList.remove("is-target"), 1700);
    }, 20);
  }

  /* -------------------------------------------------------
     Event wiring
     ------------------------------------------------------- */
  function bindEvents() {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollUi);

    if (els.yearRail) {
      els.yearRail.addEventListener("click", (event) => {
        const button = event.target.closest(".year-chip");
        if (!button) return;
        scrollToCard(button.dataset.year);
      });
    }

    document.querySelectorAll(".filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        setFilter(button.dataset.filter);
        window.requestAnimationFrame(() => {
          if (els.archiveEmpty && !els.archiveEmpty.hidden) {
            els.archiveEmpty.scrollIntoView({ behavior: smoothBehavior(), block: "center" });
          }
        });
      });
    });

    if (els.emptyShowAll) {
      els.emptyShowAll.addEventListener("click", () => {
        setFilter("all");
        const toolbar = document.getElementById("archiveToolbar");
        if (toolbar) toolbar.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
      });
    }

    if (els.paletteGrid) {
      els.paletteGrid.addEventListener("click", (event) => {
        const favButton = event.target.closest("[data-fav-id]");
        if (favButton) {
          toggleAnnualSave(favButton.dataset.favId);
          return;
        }
        const card = event.target.closest(".palette-card");
        if (!card) return;
        if (window.getSelection && window.getSelection().toString().trim()) return;
        openModal(card.dataset.id, event.target.closest("button") || card.querySelector(".detail-btn"));
      });

      els.paletteGrid.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const rail = event.target.closest(".palette-rail");
        if (!rail) return;
        event.preventDefault();
        const card = rail.closest(".palette-card");
        if (card) openModal(card.dataset.id, rail);
      });
    }

    if (els.baseColorInput) {
      els.baseColorInput.addEventListener("input", (event) => {
        paintBasePreview(normalizeHex(event.target.value) || state.base);
      });
      els.baseColorInput.addEventListener("change", (event) => {
        setBaseHex(event.target.value, { regenerate: true, unlockMain: true });
      });
    }

    if (els.baseHexInput) {
      els.baseHexInput.addEventListener("input", (event) => {
        const cleaned = event.target.value.replace(/[^0-9a-f]/gi, "").slice(0, 6).toUpperCase();
        if (event.target.value !== cleaned) event.target.value = cleaned;
        window.clearTimeout(baseHexTimer);
        if (cleaned.length === 6) {
          baseHexTimer = window.setTimeout(() => {
            setBaseHex(cleaned, { regenerate: true, unlockMain: true });
          }, 420);
        }
      });
      els.baseHexInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          window.clearTimeout(baseHexTimer);
          if (setBaseHex(els.baseHexInput.value, { regenerate: true, unlockMain: true })) {
            els.baseHexInput.blur();
          }
        }
      });
      els.baseHexInput.addEventListener("blur", () => {
        window.clearTimeout(baseHexTimer);
        if (els.baseHexInput.value.length === 6) {
          setBaseHex(els.baseHexInput.value, { regenerate: true, unlockMain: true });
        } else {
          paintBasePreview(state.base);
        }
      });
      els.baseHexInput.addEventListener("focus", () => {
        els.baseHexInput.select();
      });
    }

    if (els.randomBase) {
      els.randomBase.addEventListener("click", randomizeBase);
    }

    if (els.annualPresets) {
      els.annualPresets.addEventListener("click", (event) => {
        const button = event.target.closest("[data-preset-hex]");
        if (!button) return;
        setBaseHex(button.dataset.presetHex, { regenerate: true, unlockMain: true });
      });
    }

    if (els.harmonyGroup) {
      els.harmonyGroup.addEventListener("change", (event) => {
        if (event.target.name === "harmony") setHarmony(event.target.value);
      });
    }

    if (els.generateBtn) {
      els.generateBtn.addEventListener("click", () => {
        state.seed += 1;
        generateUnlocked({ animate: true });
      });
    }

    if (els.savePaletteBtn) {
      els.savePaletteBtn.addEventListener("click", saveCurrentPalette);
    }

    if (els.labPalette) {
      els.labPalette.addEventListener("click", (event) => {
        const lockButton = event.target.closest("[data-lock-index]");
        if (lockButton) {
          toggleLock(Number(lockButton.dataset.lockIndex));
          return;
        }
        const copyButton = event.target.closest("[data-copy-index]");
        if (copyButton) {
          const index = Number(copyButton.dataset.copyIndex);
          copyText(state.palette[index], `${state.palette[index]} 已复制`);
        }
      });

      els.labPalette.addEventListener("change", (event) => {
        if (!event.target.classList.contains("swatch-color")) return;
        const swatch = event.target.closest(".lab-swatch");
        if (!swatch) return;
        applySwatchColor(Number(swatch.dataset.index), event.target.value);
      });
    }

    if (els.copyCssBtn) {
      els.copyCssBtn.addEventListener("click", () => {
        copyPaletteCss(getCurrentCustomColors(), `${getStudyTitle().title} / ${HARMONY[state.rule].label}`);
      });
    }

    if (els.exportPngBtn) {
      els.exportPngBtn.addEventListener("click", exportPalettePng);
    }

    if (els.libraryGrid) {
      els.libraryGrid.addEventListener("click", (event) => {
        const actionButton = event.target.closest("[data-library-action]");
        const card = event.target.closest(".library-card");
        if (!actionButton || !card) return;
        const item = state.saved.find((saved) => saved.id === card.dataset.saveId);
        if (!item) return;
        const action = actionButton.dataset.libraryAction;

        if (action === "open") {
          if (item.kind === "annual") {
            openModal(item.id.replace("annual-", ""), actionButton);
          } else {
            loadSavedToLab(item);
          }
          return;
        }

        if (action === "copy") {
          copyPaletteCss(item.colors, `${item.title} / ${item.meta}`);
          return;
        }

        if (action === "remove") {
          removeSaved(item.id);
        }
      });
    }

    if (els.paletteDialog) {
      els.paletteDialog.addEventListener("click", (event) => {
        if (event.target === els.paletteDialog) {
          closeModal();
          return;
        }
        const swatch = event.target.closest("[data-copy-hex]");
        if (swatch) {
          copyText(swatch.dataset.copyHex, `${swatch.dataset.copyHex} 已复制`);
          return;
        }

        const gotoButton = event.target.closest("[data-goto]");
        if (gotoButton) {
          navigateModal(gotoButton.dataset.goto);
          return;
        }

        const actionButton = event.target.closest("[data-modal-action]");
        if (!actionButton) return;
        const data = YEAR_COLORS.find((item) => item.id === state.modalId);
        if (!data) return;
        const action = actionButton.dataset.modalAction;

        if (action === "lab") {
          loadAnnualToLab(data.id);
          return;
        }

        if (action === "copy-all") {
          copyText(data.palette.map((color) => color.hex).join(", "), "5 个 HEX 已复制");
          return;
        }

        if (action === "copy-css") {
          copyPaletteCss(data.palette, `${data.year} ${data.name} / ${data.title}`);
          return;
        }
      });

      els.paletteDialog.addEventListener("close", () => {
        document.body.classList.remove("modal-open");
        if (els.toast && els.toast.parentElement === els.paletteDialog) {
          (lastToastParent || document.body).appendChild(els.toast);
        }
        state.modalId = null;
        if (!skipFocusRestore && lastFocus && typeof lastFocus.focus === "function" && document.contains(lastFocus)) {
          lastFocus.focus({ preventScroll: true });
        }
        skipFocusRestore = false;
      });
    }

    if (els.modalClose) {
      els.modalClose.addEventListener("click", () => closeModal());
    }

    // Modal favorite button is re-rendered per palette, so delegate from content.
    if (els.modalContent) {
      els.modalContent.addEventListener("click", (event) => {
        const fav = event.target.closest("[data-modal-fav]");
        if (!fav || !state.modalId) return;
        toggleAnnualSave(state.modalId);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (!els.paletteDialog || !els.paletteDialog.open) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        if (event.target.closest("input, textarea, [contenteditable]")) return;
        const index = YEAR_COLORS.findIndex((item) => item.id === state.modalId);
        if (index < 0) return;
        const delta = event.key === "ArrowLeft" ? -1 : 1;
        const nextIndex = (index + delta + YEAR_COLORS.length) % YEAR_COLORS.length;
        navigateModal(YEAR_COLORS[nextIndex].id);
      }
    });
  }

  /* -------------------------------------------------------
     Initialisation
     ------------------------------------------------------- */
  function init() {
    cacheElements();

    const storedSaved = readStorage(SAVED_KEY, []);
    if (Array.isArray(storedSaved)) {
      state.saved = storedSaved.filter(
        (item) =>
          item &&
          typeof item === "object" &&
          typeof item.id === "string" &&
          Array.isArray(item.colors) &&
          item.colors.length === 5 &&
          item.colors.every((color) => color && normalizeHex(color.hex))
      );
    }

    restoreLab();
    renderHeroPalette();
    renderYearRail();
    renderFooterSpectrum();
    buildLab();
    renderArchive();
    renderLibrary();
    updateSavedCounts();
    updateFilterCounts();
    paintLab({ animate: false });
    bindEvents();
    updateScrollUi();
    updateYearRailActive(YEAR_COLORS[0].id);

    if (els.toast) lastToastParent = els.toast.parentElement;

    window.requestAnimationFrame(() => {
      document.body.classList.add("is-ready");
      setupRevealObserver();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
