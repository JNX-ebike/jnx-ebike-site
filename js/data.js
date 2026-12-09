/* ============================================================
   JNX EBIKE — 产品数据库 & 公司信息 (真实数据)
   两轮车: 来源 南京珏能行电动车产品手册.pdf
   三轮车: 来源 珏能行三轮电动车产品册.pptx
   ============================================================ */

// ---------- 工厂拆装视频：播放器配置 ----------
// youtubeId 填入 11 位 YouTube 视频 ID 后，首页视频板块自动切换为嵌入式播放器；
// 留空则继续播放网站自带的 mp4（当前状态）。
// 例：youtubeId: "dQw4w9WgXcQ"
window.FACTORY_VIDEO = {
  youtubeId: "",
  localSrc: "https://cdn.jsdelivr.net/gh/JNX-ebike/jnx-ebike-site@main/videos/assembly-teardown.mp4",
  localFallback: "videos/assembly-teardown.mp4",
  poster: "images/video-poster.jpg"
};

// ---------- 公司信息 (来自营业执照，真实) ----------
const COMPANY = {
  nameZh: "南京珏能行新能源科技有限公司",
  nameEn: "Nanjing Juenengxing New Energy Technology Co., Ltd.",
  brand: "JNX EBIKE",
  founded: "2026",
  capital: "RMB 2,000,000",
  creditCode: "91320106MAKADA2Q5J",
  phone: "+86 159 5102 2288",
  phoneCN: "15951022288",
  whatsapp: "https://wa.me/8615951022288",
  address: "南京市鼓楼区胜棋里9号国科军通凤凰城A座6437室",
  addressEn: "Room 6437, Block A, Guoke JunTong Phoenix City, No.9 Shengqi Lane, Gulou District, Nanjing, Jiangsu, China",
  legalRep: "邸晓君",
  businessScope: "新兴能源技术研发；电动自行车销售；摩托车及零配件批发零售；货物进出口；技术进出口；进出口代理；电池制造销售；充电桩销售等"
};

// ---------- 两轮车产品 (真实车型 + 真实参数) ----------
// 顺序与PDF页面严格对应：图02=page2(H8)...图21=page21(Yellow Bike)
const BIKES_2W = [
  { model:"H8",            battery:"48V/60V/72V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"GM8",           battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"GM6",           battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"Xiao Jiu",      battery:"48V/60V/72V 20Ah", motor:"27H High-Efficiency", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"National Standard, USB, 3-Speed" },
  { model:"Cangqiong",     battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"National Standard, USB, 3-Speed" },
  { model:"Divine Turtle", battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"Sun Turtle",    battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"V6",            battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"V1",            battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"Kunlun",        battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-01",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-02",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-03",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-04",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-05",      battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-06",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"JNX S-07",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"Little Whirlwind", battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"18x2.5 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"Harley",        battery:"60V/72V 30Ah", motor:"30H High-Efficiency", brake:"Front Disc", tire:"Wide Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" },
  { model:"Yellow Bike",   battery:"60V/72V 20Ah", motor:"30H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed" }
];

// ---------- 三轮车产品 (真实车型 + 真实参数) ----------
const BIKES_3W = [
  { model:"TUKTUK B6-6",     size:"2700×1250×1750mm", motor:"72V / 2000W-3000W", brake:"Front 130 / Rear 180 Drum", tire:"4.00-12", weight:"300 kg", type:"passenger" },
  { model:"TUKTUK B6S2-Z26", size:"2650×1260×1780mm", motor:"72V / 2000W-3000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12", weight:"315 kg", type:"passenger" },
  { model:"TUKTUK B6S3-Z26", size:"2650×1260×1780mm", motor:"72V / 2000W-3000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12 / 125/65-12", weight:"340 kg", type:"passenger" },
  { model:"TUKTUK B9H2-L26", size:"2980×1260×1820mm", motor:"72V / 2500W-3000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12", weight:"370 kg", type:"passenger" },
  { model:"TUKTUK B9L2-L26", size:"3300×1260×1820mm", motor:"72V / 2500W-3000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12 / 125/65-12", weight:"370 kg", type:"passenger" },
  { model:"TUKTUK C6S2-V",   size:"2600×1330×1900mm", motor:"72V / 2000W-3000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"125/65-12 Tubeless", weight:"350 kg", type:"passenger" },
  { model:"TUKTUK C9S2-L26", size:"3430×1350×1860mm", motor:"72V / 2500W-3000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"135/65-12 Tubeless", weight:"370 kg", type:"passenger" },
  { model:"TUKTUK VIGO",     size:"3000×1050×1810mm", motor:"1500W / 1800W", brake:"Front Disc 220 / Rear Drum", tire:"4.00-12", weight:"255 kg", type:"passenger" },
  { model:"Feike G9-X1",     size:"2980×1260×1760mm", motor:"72V / 2500W-3000W", brake:"Front Disc 220 / Rear 220", tire:"4.00-12", weight:"350 kg", type:"passenger" },
  { model:"VEWO Cargo",      size:"3430×1380×2190mm", motor:"1800W / 2000W", brake:"Front Disc 220 / Rear Drum 180", tire:"5.00-12", weight:"350 kg", type:"cargo" },
  { model:"JX-01 Cargo",     size:"3200×1200×1430mm", motor:"60V/72V 1200W-1500W", brake:"Front 130 Hand / Rear 160 Drum", tire:"—", weight:"255 kg", type:"cargo" },
  { model:"Yake 02 Taxi",    size:"2850×1010×1890mm", motor:"1200W / 1500W", brake:"Front 130 / Rear 160 Drum", tire:"4.00-12", weight:"255 kg", type:"passenger" },
  { model:"JX Cargo",        size:"3130×1280×2040mm", motor:"1500W / 1800W", brake:"Hydraulic & Drum", tire:"4.00-12", weight:"330 kg", type:"cargo" },
  { model:"Yake 07L",        size:"3200×1045×1805mm", motor:"1200W / 1500W", brake:"Front 130 / Rear 160 Drum", tire:"4.00-12", weight:"268 kg", type:"cargo" },
  { model:"Yake 07S",        size:"2480×1000×1860mm", motor:"1200W / 1500W", brake:"Front 130 / Rear 160 Drum", tire:"4.00-12", weight:"238 kg", type:"cargo" },
  { model:"1.1 Small Flatbed",size:"2500×900×1104mm", motor:"60V 500W-600W", brake:"Front 110 / Rear 130 Drum", tire:"—", weight:"113 kg", type:"cargo" },
  { model:"1.6 Warrior Dump", size:"3050×1180×1350mm", motor:"60V 1200W-1500W", brake:"Front 130 Hand / Rear 160 Drum", tire:"—", weight:"215 kg", type:"cargo" },
  { model:"1.8 Double Girder",size:"3250×1380×1430mm", motor:"60V/72V 1800W-2000W", brake:"Front 180 Disc + Rear Disc", tire:"—", weight:"300 kg", type:"cargo" },
  { model:"1.8 Wolf + Canopy",size:"3200×1400×1860mm", motor:"60V/72V 1800W-2000W", brake:"Front 180 Disc + Rear Disc", tire:"—", weight:"310 kg", type:"cargo" }
];

// 三轮车产品图映射 (裁剪后的干净产品图)
const TRI_IMAGES = [
  "images/products/tc_image7.jpg", "images/products/tc_image10.jpg", "images/products/tc_image8.jpg",
  "images/products/tc_image6.jpg", "images/products/tc_image3.jpg", "images/products/tc_image9.jpg",
  "images/products/tc_image11.jpg", "images/products/tc_image15.jpg", "images/products/tc_image16.jpg",
  "images/products/tc_image19.jpg", "images/products/tc_image17.jpg", "images/products/tc_image20.jpg",
  "images/products/tc_image21.jpg", "images/products/tc_image22.jpg", "images/products/tc_image23.jpg",
  "images/products/tc_image24.jpg", "images/products/tc_image4.jpg", "images/products/tc_image14.jpg",
  "images/products/tc_image12.jpg"
];

// ---------- 2026 特供系列 (来源: 珏能行产品图册（特供）.pptx，仅取规格参数，不含价格) ----------
const BIKES_SPECIAL = [
  { model:"JNX Special 01", battery:"Customizable", motor:"215W single-line high-efficiency", brake:"Opposed-cylinder silent brake", tire:"3.00-10 tubeless", size:"1815×740×1040-1310mm", extra:"12T vector controller, LED dashboard, USB, cruise, P-gear", img:"images/products/special_01.jpg" },
  { model:"JNX Special 02", battery:"60V/72V 20Ah", motor:"24H high-efficiency", brake:"Front disc", tire:"3.00-10 tubeless", size:"Customizable", extra:"12-tube 30A controller, hydraulic suspension, USB, dual alarm, 3-speed", img:"images/products/special_02.jpg" },
  { model:"JNX Special 03", battery:"60V/72V 30Ah", motor:"30H high-efficiency", brake:"Front disc", tire:"3.00-10 tubeless", size:"Customizable", extra:"12-tube 33A controller, hydraulic suspension, USB, dual alarm, 3-speed", img:"images/products/special_03.jpg" },
  { model:"JNX Special 04", battery:"72V/32Ah lead-acid", motor:"215W single-line high-efficiency", brake:"Front & rear disc", tire:"3.00-10 tubeless", size:"1785×790×1095-1310mm", extra:"6-inch LED dashboard, 12T vector controller, USB, reverse, cruise", img:"images/products/special_04.jpg" },
  { model:"JNX Special 05", battery:"72V/32Ah", motor:"215W single-line high-efficiency", brake:"Front & rear disc", tire:"3.00-10 tubeless", size:"1810×780×1110-1315mm", extra:"8-inch NFC dashboard, 12T vector controller, USB, reverse, cruise", img:"images/products/special_05.jpg" },
  { model:"JNX Special 06", battery:"60V/72V 30Ah", motor:"30H high-efficiency", brake:"Front & rear disc", tire:"3.00-10 tubeless", size:"Customizable", extra:"12-tube 33A controller, hydraulic suspension, USB, dual alarm, 3-speed", img:"images/products/special_06.jpg" },
  { model:"JNX Special 07", battery:"60V-72V / 20-30Ah", motor:"Jemma 30H + 35A controller", brake:"Front 200 disc + rear 180 drum", tire:"BOSS 3.00-10 steel-belted", size:"Customizable", extra:"30-tube front fork, 32G dual rear shock, NFC card smart dashboard", img:"images/products/special_07.jpg" },
  { model:"JNX Special 08", battery:"72V/32Ah lead-acid", motor:"1200W / 215 30H", brake:"Front 180 disc + rear 110 drum", tire:"3.00-10 tubeless", size:"1870×710×1060-1385mm", extra:"7-inch NFC dashboard, 12T vector controller, TCS, cruise, USB", img:"images/products/special_08.jpg" },
  { model:"JNX Special 09", battery:"72V/32Ah", motor:"215-30H high-efficiency", brake:"Front 220 opposed disc + rear 180 disc", tire:"3.00-10 tubeless", size:"1780×720×1090-1285mm", extra:"8-inch NFC dashboard, 12T vector controller, USB, reverse, cruise", img:"images/products/special_09.jpg" },
  { model:"JNX Special 10", battery:"60/72V / 20-32Ah lead-acid", motor:"1200W 215-30H", brake:"Front 265 opposed + rear 180 disc", tire:"Kenda 3.00-10", size:"1810×760×1110-1295mm", extra:"6.7-inch NFC dashboard, TCS, cruise, 3-speed, 30L storage", img:"images/products/special_10.jpg" },
  { model:"JNX Special 11", battery:"60V-72V / 20-30Ah", motor:"Jemma 30H + 35A controller", brake:"Front 200 disc + rear 180 disc", tire:"Kenda 3.00-10 tubeless", size:"Customizable", extra:"NFC card + APP dashboard, Bluetooth audio, navigation voice", img:"images/products/special_11.jpg" },
  { model:"JNX Special 12", battery:"72V/32Ah lead-acid", motor:"Xinwei 12-inch 2000W", brake:"CBS linked 220 disc", tire:"Front 100/80-12 · rear 110/70-12", size:"1900×750×1170-1340mm", extra:"Navigation dashboard, NFC, Bluetooth, 12W audio, hill-hold, TCS", img:"images/products/special_12.jpg" },
  { model:"JNX Special 13", battery:"72V/32Ah", motor:"Xinwei 12-inch 2000W", brake:"Linked 220 disc + rear 6-piston", tire:"Front 100/80-12 · rear 110/70-12", size:"1940×740×1170-1390mm", extra:"Navigation dashboard, APP control, USB fast charge, 12W audio, cruise", img:"images/products/special_13.jpg" }
];

// ---------- 2026 特惠三轮车 (来源: 2026特惠三轮车.xlsx，价格列为空，故不上线价格) ----------
const BIKES_OFFER = [
  { model:"吉利110一代", config:"巨嵩500W永磁电机 分体130 15管控制器 31内簧减震700 前300-12圆，后300-12圆 东岳钢丝轮胎 一脚三刹", note:"", img:"images/products/offer_01.jpg" },
  { model:"吉利110", config:"鸿润达500W电机 分体130变档 12管控制器 31内簧减震700 前300-12圆，后300-12圆轮胎 一脚三刹", note:"", img:"images/products/offer_02.jpg" },
  { model:"吉祥110", config:"鸿润达500W电机 分体130变档 12管控制器 31内簧减震700 前300-12圆，后300-12圆轮胎 一脚三刹", note:"", img:"images/products/offer_03.jpg" },
  { model:"爬坡王130", config:"鸿润达650W 15管控制器 分体变档130 31内簧减震 前300-12圆 后350-12圆轮胎 一脚三刹 钢板门芯钢板底", note:"可加简易棚", img:"images/products/offer_04.jpg" },
  { model:"爬坡王150", config:"鸿润达800W 18管控制器 一体变档160 37外簧减震 前375-12圆 后400-12圆轮胎 一脚三刹 钢板门芯钢板底", note:"可加简易棚", img:"images/products/offer_05.jpg" },
  { model:"爬坡王160", config:"800W电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 一脚三刹 钢板门芯钢板底", note:"可加简易棚", img:"images/products/offer_06.jpg" },
  { model:"幻神130", config:"鸿润达650W35H 15管控制器 分体变档130 31内簧减震 前300-12圆 后350-12圆轮胎 一脚三刹 0.7吉祥门芯0.8钢板底", note:"简易棚加300", img:"images/products/offer_07.jpg" },
  { model:"幻神150", config:"鸿润达800W40H 18管控制器 一体变档160 37外簧减震 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.7吉祥门芯0.8钢板底", note:"可加简易棚", img:"images/products/offer_08.jpg" },
  { model:"幻神160", config:"鸿润达800W40H电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.7吉祥门芯0.8钢板底", note:"可加简易棚", img:"images/products/offer_09.jpg" },
  { model:"幻影130", config:"鸿润达650W35H 15管控制器 分体变档130 31内簧减震 前300-12圆 后350-12圆轮胎 一脚三刹 0.8平面门芯0.8钢板底", note:"可加简易棚", img:"images/products/offer_10.jpg" },
  { model:"幻影150", config:"鸿润达800W40H 18管控制器 一体变档160 37外簧减震 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.8平面门芯0.8钢板底", note:"可加简易棚", img:"images/products/offer_11.jpg" },
  { model:"幻影160", config:"鸿润达800W40H电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.8平面门芯0.8钢板底", note:"可加简易棚", img:"images/products/offer_12.jpg" },
  { model:"利剑150", config:"鸿润达800W40H电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.8平面门芯0.8钢板底", note:"可加简易棚", img:"images/products/offer_13.jpg" },
  { model:"威龙150", config:"鸿润达1000W电机 18管控制器 一体变档160 37外簧减震 前375-12 后400-12 一脚三刹 钢板门芯钢板底工程斗 大手摇玻璃", note:"", img:"images/products/offer_14.jpg" },
  { model:"威龙160", config:"鸿润达1000W电机 18管控制器 一体变档160 37外簧减震 前375-12 后400-12 一脚三刹 钢板门芯钢板底工程斗 大手摇玻璃", note:"", img:"images/products/offer_15.jpg" },
  { model:"战舰150", config:"鸿润达800W电机 18管控制器 一体变档160 37外簧减震 扭力前375-12 后400-12 一脚三刹", note:"", img:"images/products/offer_16.jpg" },
  { model:"战舰160", config:"鸿润达800W电机 18管控制器 一体变档160 37外簧减震 扭力前375-12 后400-12 一脚三刹", note:"", img:"images/products/offer_17.jpg" },
  { model:"战马160", config:"鸿润达1000W50H 双18管控制器 一体变档160全悬浮18齿 37外簧减震 前375-12 后400-12平轮胎 四道梁 一脚三刹", note:"", img:"images/products/offer_18.jpg" },
  { model:"战神二代160", config:"鸿润达1000W50H电机 巨嵩18管控制器 一体变档160全悬浮 37外簧减震 扭力前375-12 后400-12钢丝胎 一脚三刹 420钢板门芯钢板底 一体冲压车架", note:"", img:"images/products/offer_19.jpg" },
  { model:"战狼160自卸", config:"鸿润达1000W电机 巨嵩18管控制器 一体变档160全悬浮 37外簧减震 扭力前375-12 后400-12钢丝胎 一脚三刹 420钢板门芯钢板底", note:"450锰钢门芯加150    500锰钢门芯加180", img:"images/products/offer_20.jpg" },
  { model:"霸王龙160自卸", config:"鸿润达1000W50H电机 巨嵩双18管控制器 一体变档160全悬浮 37外簧减震 扭力前375-12 后400-12钢丝胎 一脚三刹 500锰钢门芯钢板底", note:"", img:"images/products/offer_21.jpg" },
  { model:"霸道180", config:"鸿润达1500W电机，24管控制器 一体变档180全悬浮 43外簧减震 扭力前400-12平顶钢丝 后450-12平顶钢丝 一脚三刹 钢板门芯钢板底三门同高", note:"", img:"images/products/offer_22.jpg" },
  { model:"威龙180", config:"鸿润达1500W电机，24管控制器 一体变档180全悬浮 43外簧减震 扭力前400-12平顶钢丝后450-12平顶钢丝 一脚三刹 钢板门芯钢板底三门同高", note:"", img:"images/products/offer_23.jpg" },
  { model:"威卡160", config:"鸿润达1000W电机 18管控制器 一体变档160 37外簧减震 前375-12 后400-12 一脚三刹 钢板门芯钢板底工程斗", note:"", img:"images/products/offer_24.jpg" }
];

// ---------- 中文规格翻译字典 (zh 界面专用) ----------
const SPEC_ZH = {
  "1200W / 1500W": "1200W / 1500W",
  "1200W / 215 30H": "1200W / 215 30H",
  "1200W 215-30H": "1200W 215-30H",
  "1500W / 1800W": "1500W / 1800W",
  "1780×720×1090-1285mm": "1780×720×1090-1285mm",
  "1785×790×1095-1310mm": "1785×790×1095-1310mm",
  "1800W / 2000W": "1800W / 2000W",
  "1810×760×1110-1295mm": "1810×760×1110-1295mm",
  "1810×780×1110-1315mm": "1810×780×1110-1315mm",
  "1815×740×1040-1310mm": "1815×740×1040-1310mm",
  "1870×710×1060-1385mm": "1870×710×1060-1385mm",
  "1900×750×1170-1340mm": "1900×750×1170-1340mm",
  "1940×740×1170-1390mm": "1940×740×1170-1390mm",
  "2480×1000×1860mm": "2480×1000×1860mm",
  "2500×900×1104mm": "2500×900×1104mm",
  "2600×1330×1900mm": "2600×1330×1900mm",
  "2650×1260×1780mm": "2650×1260×1780mm",
  "2700×1250×1750mm": "2700×1250×1750mm",
  "2850×1010×1890mm": "2850×1010×1890mm",
  "2980×1260×1760mm": "2980×1260×1760mm",
  "2980×1260×1820mm": "2980×1260×1820mm",
  "3000×1050×1810mm": "3000×1050×1810mm",
  "3050×1180×1350mm": "3050×1180×1350mm",
  "3130×1280×2040mm": "3130×1280×2040mm",
  "3200×1045×1805mm": "3200×1045×1805mm",
  "3200×1200×1430mm": "3200×1200×1430mm",
  "3200×1400×1860mm": "3200×1400×1860mm",
  "3250×1380×1430mm": "3250×1380×1430mm",
  "3300×1260×1820mm": "3300×1260×1820mm",
  "3430×1350×1860mm": "3430×1350×1860mm",
  "3430×1380×2190mm": "3430×1380×2190mm",
  "48V/60V 20Ah": "48V/60V 20Ah",
  "48V/60V/72V 20Ah": "48V/60V/72V 20Ah",
  "60V 1200W-1500W": "60V 1200W-1500W",
  "60V 500W-600W": "60V 500W-600W",
  "60V-72V / 20-30Ah": "60V-72V / 20-30Ah",
  "60V/72V 1200W-1500W": "60V/72V 1200W-1500W",
  "60V/72V 1800W-2000W": "60V/72V 1800W-2000W",
  "60V/72V 20Ah": "60V/72V 20Ah",
  "60V/72V 30Ah": "60V/72V 30Ah",
  "72V / 2000W-3000W": "72V / 2000W-3000W",
  "72V / 2500W-3000W": "72V / 2500W-3000W",
  "72V/32Ah": "72V/32Ah",
  "12-tube 30A controller, hydraulic suspension, USB, dual alarm, 3-speed": "12 管 30A 控制器、液压减震、USB、双遥控报警、三档变速",
  "12-tube 33A controller, hydraulic suspension, USB, dual alarm, 3-speed": "12 管 33A 控制器、液压减震、USB、双遥控报警、三档变速",
  "125/65-12 Tubeless": "125/65-12 真空胎",
  "12T vector controller, LED dashboard, USB, cruise, P-gear": "12T 矢量控制器、LED 仪表、USB、定速巡航、P 档",
  "135/65-12 Tubeless": "135/65-12 真空胎",
  "18x2.5 Tubeless": "18x2.5 真空胎",
  "2.75-10 Tubeless": "2.75-10 真空胎",
  "215-30H high-efficiency": "215-30H 高效电机",
  "215W single-line high-efficiency": "215W 单线高效电机",
  "24H High-Efficiency": "24H 高效电机",
  "24H high-efficiency": "24H 高效电机",
  "27H High-Efficiency": "27H 高效电机",
  "3.00-10 Tubeless": "3.00-10 真空胎",
  "3.00-10 tubeless": "3.00-10 真空胎",
  "30-tube front fork, 32G dual rear shock, NFC card smart dashboard": "30 管前叉、32G 双后减震、NFC 卡片智能仪表",
  "30H High-Efficiency": "30H 高效电机",
  "30H high-efficiency": "30H 高效电机",
  "6-inch LED dashboard, 12T vector controller, USB, reverse, cruise": "6 寸 LED 仪表、12T 矢量控制器、USB、倒车、定速巡航",
  "6.7-inch NFC dashboard, TCS, cruise, 3-speed, 30L storage": "6.7 寸 NFC 仪表、TCS、定速巡航、三档变速、30L 座桶",
  "60/72V / 20-32Ah lead-acid": "60/72V / 20-32Ah 铅酸电池",
  "7-inch NFC dashboard, 12T vector controller, TCS, cruise, USB": "7 寸 NFC 仪表、12T 矢量控制器、TCS、定速巡航、USB",
  "72V/32Ah lead-acid": "72V/32Ah 铅酸电池",
  "8-inch NFC dashboard, 12T vector controller, USB, reverse, cruise": "8 寸 NFC 仪表、12T 矢量控制器、USB、倒车、定速巡航",
  "BOSS 3.00-10 steel-belted": "BOSS 3.00-10 钢丝胎",
  "CBS linked 220 disc": "CBS 联动 220 碟刹",
  "Customizable": "可定制",
  "Front & Rear Disc": "前后碟刹",
  "Front & rear disc": "前后碟刹",
  "Front 100/80-12 · rear 110/70-12": "前 100/80-12 · 后 110/70-12",
  "Front 110 / Rear 130 Drum": "前 110 / 后 130 鼓刹",
  "Front 130 / Rear 160 Drum": "前 130 / 后 160 鼓刹",
  "Front 130 / Rear 180 Drum": "前 130 / 后 180 鼓刹",
  "Front 130 Hand / Rear 160 Drum": "前 130 手刹 / 后 160 鼓刹",
  "Front 180 / Rear 220 Oil Drum": "前 180 / 后 220 油刹",
  "Front 180 Disc + Rear Disc": "前 180 碟刹 + 后碟刹",
  "Front 180 disc + rear 110 drum": "前 180 碟刹 + 后 110 鼓刹",
  "Front 200 disc + rear 180 disc": "前 200 碟刹 + 后 180 碟刹",
  "Front 200 disc + rear 180 drum": "前 200 碟刹 + 后 180 鼓刹",
  "Front 220 opposed disc + rear 180 disc": "前 220 对置碟刹 + 后 180 碟刹",
  "Front 265 opposed + rear 180 disc": "前 265 对置碟刹 + 后 180 碟刹",
  "Front Disc": "前碟刹",
  "Front Disc 220 / Rear 220": "前碟刹 220 / 后 220",
  "Front Disc 220 / Rear Drum": "前碟刹 220 / 后鼓刹",
  "Front Disc 220 / Rear Drum 180": "前碟刹 220 / 后鼓刹 180",
  "Front disc": "前碟刹",
  "Hydraulic & Drum": "液压刹 + 鼓刹",
  "Jemma 30H + 35A controller": "杰玛 30H + 35A 控制器",
  "Kenda 3.00-10": "建大 3.00-10",
  "Kenda 3.00-10 tubeless": "建大 3.00-10 真空胎",
  "Linked 220 disc + rear 6-piston": "联动 220 碟刹 + 后六活塞",
  "NFC card + APP dashboard, Bluetooth audio, navigation voice": "NFC 卡片 + APP 仪表、蓝牙音响、导航播报",
  "National Standard, USB, 3-Speed": "国标、USB、三档变速",
  "Navigation dashboard, APP control, USB fast charge, 12W audio, cruise": "导航仪表、APP 控车、USB 快充、12W 音响、定速巡航",
  "Navigation dashboard, NFC, Bluetooth, 12W audio, hill-hold, TCS": "导航仪表、NFC、蓝牙、12W 音响、坡道驻车、TCS",
  "Opposed-cylinder silent brake": "对置缸静音刹车",
  "Tubeless": "真空胎",
  "USB, Dual Remote Alarm, 3-Speed": "USB、双遥控报警、三档变速",
  "Wide Tubeless": "加宽真空胎",
  "Xinwei 12-inch 2000W": "新伟 12 寸 2000W",
};
