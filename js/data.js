/* ============================================================
   JNX EBIKE — 产品数据库 & 公司信息 (真实数据)
   两轮车: 来源 南京珏能行电动车产品手册.pdf
   三轮车: 来源 珏能行三轮电动车产品册.pptx
   ============================================================ */

// ---------- 公司信息 (来自营业执照，真实) ----------
const COMPANY = {
  nameZh: "南京珏能行新能源科技有限公司",
  nameEn: "Nanjing Juenengxing New Energy Technology Co., Ltd.",
  brand: "JNX EBIKE",
  founded: "2026",
  capital: "RMB 2,000,000",
  creditCode: "91320106MAKADA2Q5J",
  phone: "+852 5964 2358",
  phoneCN: "85259642358",
  whatsapp: "https://wa.me/85259642358",
  wechat: "+86 159 5102 2288",
  address: "南京市鼓楼区胜棋里9号国科军通凤凰城A座6437室",
  addressEn: "Room 6437, Block A, Guoke JunTong Phoenix City, No.9 Shengqi Lane, Gulou District, Nanjing, Jiangsu, China",
  legalRep: "邸晓君",
  businessScope: "新兴能源技术研发；电动自行车销售；摩托车及零配件批发零售；货物进出口；技术进出口；进出口代理；电池制造销售；充电桩销售等"
};

// ---------- 两轮车产品 (真实车型 + 真实参数) ----------
// 顺序与PDF页面严格对应：图02=page2(Dangkang / 当康)...图21=page21(Dijiang / 帝江)
const BIKES_2W = [
{ model:"Dangkang", cn:"当康",            battery:"48V/60V/72V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_02.jpg" },
  { model:"Fuzhu", cn:"夫诸",           battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_03.jpg" },
  { model:"Bifang", cn:"毕方",      battery:"48V/60V/72V 20Ah", motor:"27H High-Efficiency", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"National Standard, USB, 3-Speed", type:"2w", img:"images/products/bike_2w_05.jpg" },
  { model:"Jiliang", cn:"吉量",     battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"National Standard, USB, 3-Speed", type:"2w", img:"images/products/bike_2w_06.jpg" },
  { model:"Xuangui", cn:"旋龟", battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_07.jpg" },
  { model:"Jiuwei", cn:"九尾",            battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_10.jpg" },
  { model:"Luwu", cn:"陆吾",        battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_11.jpg" },
  { model:"Zouwu", cn:"驺吾",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_14.jpg" },
  { model:"Chenghuang", cn:"乘黄",      battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_16.jpg" },
  { model:"Tiangou", cn:"天狗",      battery:"48V/60V 20Ah", motor:"27H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_17.jpg" },
  { model:"Qingniao", cn:"青鸟", battery:"48V/60V 20Ah", motor:"24H High-Efficiency", brake:"Front Disc", tire:"18x2.5 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2w", img:"images/products/bike_2w_19.jpg" },
  { model:"Yinglong", cn:"应龙",        battery:"60V/72V 30Ah", motor:"30H High-Efficiency", brake:"Front Disc", tire:"Wide Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2wmoto", img:"images/products/bike_2w_20.jpg" },
  { model:"Dijiang", cn:"帝江",   battery:"60V/72V 20Ah", motor:"30H High-Efficiency", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed", type:"2wmoto", img:"images/products/bike_2w_21.jpg" },
// ---------- 2026 PDF 全量补充（两轮车，来源：南京珏能行电动车产品手册.pdf 第 22-66 页）
// 命名取《山海经》异兽，参数取自手册中文原文
  { model:"Baize", cn:"白泽", battery:"48V/60V 20Ah", motor:"24H High-Efficiency", ctrl:"12-tube 25A", brake:"Front Disc", tire:"2.75-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p04.jpg" },
  { model:"Zhulong", cn:"烛龙", battery:"48V/60V 20Ah", motor:"24H High-Efficiency", ctrl:"12-tube 28A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p08.jpg" },
  { model:"Qilin", cn:"麒麟", battery:"48V/60V 20Ah", motor:"24H High-Efficiency", ctrl:"12-tube 28A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p09.jpg" },
  { model:"Xuanfeng", cn:"玄蜂", battery:"48V/60V 20Ah", motor:"27H High-Efficiency", ctrl:"12-tube 25A", brake:"Front Disc", tire:"Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p12.jpg" },
  { model:"Qiongqi", cn:"穷奇", battery:"48V/60V 20Ah", motor:"27H High-Efficiency", ctrl:"12-tube 25A", brake:"Front Disc", tire:"Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p13.jpg" },
  { model:"Taotie", cn:"饕餮", battery:"48V/60V 20Ah", motor:"27H High-Efficiency", ctrl:"12-tube 25A", brake:"Front Disc", tire:"Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p18.jpg" },
  { model:"Shangao", cn:"山膏", battery:"48V 20Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p22.jpg" },
  { model:"Taowu", cn:"梼杌", battery:"60V/72V 20Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p23.jpg" },
  { model:"Tianma", cn:"天马", battery:"60V/72V 20Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p24.jpg" },
  { model:"Tianwu", cn:"天吴", battery:"48V/60V/72V 20Ah", motor:"24H High-Efficiency", ctrl:"12-tube 30A", brake:"Front & Rear Disc", tire:"90/80-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p27.jpg" },
  { model:"Xiqu", cn:"犀渠", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 45A", brake:"Front & Rear Disc", tire:"120/70-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p28.jpg" },
  { model:"Qingluan", cn:"青鸾", battery:"60V/72V 30Ah", motor:"27H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"90/90-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p29.jpg" },
  { model:"Chongming", cn:"重明", battery:"60V/72V 30Ah", motor:"27H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"90/90-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p30.jpg" },
  { model:"Baihu", cn:"白虎", battery:"60V/72V 30Ah", motor:"27H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"90/90-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p31.jpg" },
  { model:"Tengshe", cn:"腾蛇", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 35A", brake:"Front & Rear Disc", tire:"90/90-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p32.jpg" },
  { model:"Si", cn:"兕", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p33.jpg" },
  { model:"Xingxing", cn:"狌狌", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 50A", brake:"Front & Rear Disc", tire:"120/70-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p34.jpg" },
  { model:"Bo", cn:"駮", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"90/90-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p35.jpg" },
  { model:"Zheng", cn:"狰", battery:"60V/72V 20Ah", motor:"30H High-Efficiency", ctrl:"12-tube 35A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p36.jpg" },
  { model:"Zhujian", cn:"诸犍", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 45A", brake:"Front & Rear Disc", tire:"110/70-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p37.jpg" },
  { model:"Zouyu", cn:"驺虞", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 35A", brake:"Front & Rear Disc", tire:"90/90-12 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p38.jpg" },
  { model:"Huan", cn:"讙", battery:"48V/60V/72V 20Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2w", img:"images/products/bike_2w_p39.jpg" },
  { model:"Qingwen", cn:"青鴍", battery:"60V/72V 30Ah", motor:"1500W 35H High-Speed", ctrl:"Dual 12-tube reinforced module", brake:"Front Linked Disc", tire:"3.00-10 Tubeless", extra:"USB charging, NFC unlock, Bluetooth speaker, aluminum wheels, LED lights", type:"2wmoto", img:"images/products/bike_2w_p40.jpg" },
  { model:"Shen", cn:"蜃", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 45A", brake:"Front & Rear Disc", tire:"110/70/12 Tubeless", extra:"Embossed and frosted seat cushion, one-click repair, reversing, dual flashing, cool LED color lights for the entire vehicle", type:"2wmoto", img:"images/products/bike_2w_p41.jpg" },
  { model:"Pixiu", cn:"貔貅", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p42.jpg" },
  { model:"Xuanbao", cn:"玄豹", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p43.jpg" },
  { model:"Pi", cn:"罴", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p44.jpg" },
  { model:"Kuangniao", cn:"狂鸟", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p45.jpg" },
  { model:"Zhu", cn:"鴸", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p46.jpg" },
  { model:"Huangwu", cn:"黄鷔", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p47.jpg" },
  { model:"Xuanniao", cn:"玄鸟", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p48.jpg" },
  { model:"Juru", cn:"狙如", battery:"60V/72V 20Ah", motor:"24H High-Efficiency", ctrl:"12-tube 30A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p49.jpg" },
  { model:"Liangqu", cn:"梁渠", battery:"60V/72V 20Ah", motor:"27H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p50.jpg" },
  { model:"Yonghe", cn:"雍和", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p51.jpg" },
  { model:"Fei", cn:"蜚", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p52.jpg" },
  { model:"Jiufeng", cn:"九凤", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p53.jpg" },
  { model:"Qiangliang", cn:"强良", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p54.jpg" },
  { model:"Shuhai", cn:"竖亥", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p55.jpg" },
  { model:"Wangxiang", cn:"罔象", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p56.jpg" },
  { model:"Yayu", cn:"猰貐", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p57.jpg" },
  { model:"Zaochi", cn:"凿齿", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p58.jpg" },
  { model:"Yu", cn:"蜮", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p59.jpg" },
  { model:"Suanyu", cn:"酸与", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p60.jpg" },
  { model:"Gudiao", cn:"蛊雕", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p61.jpg" },
  { model:"Qinyuan", cn:"钦原", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p62.jpg" },
  { model:"Huashe", cn:"化蛇", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p63.jpg" },
  { model:"Bashe", cn:"巴蛇", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p64.jpg" },
  { model:"Feiyi", cn:"肥遗", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p65.jpg" },
  { model:"Xiangliu", cn:"相柳", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB function, dual remote control alarm, three speed transmission, and optional bumper box", type:"2wmoto", img:"images/products/bike_2w_p66.jpg" },
];

// ---------- 两轮货运车（2026-12；名字取《山海经》异兽） ----------
const BIKES_2W_CARGO = [
  // 鹿蜀 —《南山经》「其状如马而白首，其文如虎而赤尾……佩之宜子孙」：宜子孙、旺生意，走量入门款
  { type:"2wcargo", model:"Lushu",    cn:"鹿蜀", battery:"48V/60V 20Ah", motor:"27H High-Efficiency", ctrl:"12-tube 25A", brake:"Front Disc", tire:"Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed",
    img:"images/products/bike_cargo_15.jpg",
    spec:"48V/60V 20Ah · 27H motor · 12-tube 25A · front disc · tubeless tires · USB, dual remote alarm, 3-speed" },
  // 夔牛 —《大荒东经》「状如牛，苍身而无角，一足……其光如日月，其声如雷」：雷神之牛，力大无穷，顶配载重款
  { type:"2wcargo", model:"Kuiniu",   cn:"夔牛", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front & Rear Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed",
    img:"images/products/bike_cargo_25.jpg",
    spec:"60V/72V 30Ah · 30H motor · 12-tube 33A · front & rear disc · 3.00-10 tubeless · USB, dual remote alarm, 3-speed" },
  // 英招 —《西山经》「马身而人面，虎文而鸟翼，徇于四海」：巡行四海，续航远行
  { type:"2wcargo", model:"Yingzhao", cn:"英招", battery:"60V/72V 30Ah", motor:"30H High-Efficiency", ctrl:"12-tube 33A", brake:"Front Disc", tire:"3.00-10 Tubeless", extra:"USB, Dual Remote Alarm, 3-Speed",
    img:"images/products/bike_cargo_26.jpg",
    spec:"60V/72V 30Ah · 30H motor · 12-tube 33A · front disc · 3.00-10 tubeless · USB, dual remote alarm, 3-speed" }
];

// ---------- 三轮车产品 (真实车型 + 真实参数) ----------
const BIKES_3W = [
  // ===== 客运三轮（全棚封闭式 / 敞篷观光出租车）=====
  { model:"TUKTUK B6-6",      size:"2700×1250×1750mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 130 / Rear 180 Drum", tire:"4.00-12", weight:"300 kg", type:"passenger", img:"images/products/tc_image7.jpg" },
  { model:"TUKTUK B6S2-Z26",  size:"2650×1260×1780mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12", weight:"315 kg", type:"passenger", img:"images/products/tc_image10.jpg" },
  { model:"TUKTUK B6S3-Z26",  size:"2650×1260×1780mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12 / 125/65-12", weight:"340 kg", type:"passenger", img:"images/products/tc_image8.jpg" },
  { model:"TUKTUK B9H2-L26",  size:"2980×1260×1820mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12", weight:"370 kg", type:"passenger", img:"images/products/tc_image6.jpg" },
  { model:"TUKTUK B9L2-L26",  size:"3300×1260×1820mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"4.00-12 / 125/65-12", weight:"370 kg", type:"passenger", img:"images/products/tc_image3.jpg" },
  { model:"TUKTUK C6S2-V",    size:"2600×1330×1900mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"125/65-12 Tubeless", weight:"350 kg", type:"passenger", img:"images/products/tc_image9.jpg" },
  { model:"TUKTUK C9S2-L26",  size:"3430×1350×1860mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front 180 / Rear 220 Oil Drum", tire:"135/65-12 Tubeless", weight:"370 kg", type:"passenger", img:"images/products/tc_image11.jpg" },
  { model:"Feike G9-X1",      size:"2980×1260×1760mm", motor:"72V / 1,500W / 2,000W / 3,000W", brake:"Front Disc 220 / Rear 220", tire:"4.00-12", weight:"350 kg", type:"passenger", img:"images/products/tc_image4.jpg" },
  { model:"Yake 02 Taxi",     size:"2850×1010×1890mm", motor:"1200W / 1500W", brake:"Front 130 / Rear 160 Drum", tire:"4.00-12", weight:"255 kg", type:"passenger", img:"images/products/tc_image16.jpg" },
  { model:"TUKTUK VIGO",      size:"3000×1050×1810mm", motor:"1500W / 1800W", brake:"Front Disc 220 / Rear Drum", tire:"4.00-12", weight:"255 kg", type:"passenger", img:"images/products/tc_image12.jpg" },
  // ===== 货运三轮（平板 / 栏板 / 篷布货箱，含封闭驾驶室款）=====
  { model:"VEWO Cargo",       size:"3430×1380×2190mm", motor:"1800W / 2000W", brake:"Front Disc 220 / Rear Drum 180", tire:"5.00-12", weight:"350 kg", type:"cargo", img:"images/products/tc_image19.jpg" },
  { model:"JX-01 Cargo",      size:"3200×1200×1430mm", motor:"60V/72V 1200W-1500W", brake:"Front 130 Hand / Rear 160 Drum", tire:"—", weight:"255 kg", type:"cargo", img:"images/products/tc_image17.jpg" },
  { model:"JX Cargo",         size:"3130×1280×2040mm", motor:"1500W / 1800W", brake:"Hydraulic & Drum", tire:"4.00-12", weight:"330 kg", type:"cargo", img:"images/products/tc_image21.jpg" },
  { model:"Yake 07L",         size:"3200×1045×1805mm", motor:"1200W / 1500W", brake:"Front 130 / Rear 160 Drum", tire:"4.00-12", weight:"268 kg", type:"cargo", img:"images/products/tc_image20.jpg" },
  { model:"Yake 07S",         size:"2480×1000×1860mm", motor:"1200W / 1500W", brake:"Front 130 / Rear 160 Drum", tire:"4.00-12", weight:"238 kg", type:"cargo", img:"images/products/tc_image23.jpg" },
  { model:"1.1 Small Flatbed",size:"2500×900×1104mm", motor:"60V 500W-600W", brake:"Front 110 / Rear 130 Drum", tire:"—", weight:"113 kg", type:"cargo", img:"images/products/tc_image24.jpg" },
  { model:"1.8 Wolf + Canopy",size:"3200×1400×1860mm", motor:"60V/72V 1800W-2000W", brake:"Front 180 Disc + Rear Disc", tire:"—", weight:"310 kg", type:"cargo", img:"images/products/tc_image15.jpg" },
  // ===== 自卸三轮（液压举升货箱）=====
  { model:"1.6 Warrior Dump", size:"3050×1180×1350mm", motor:"60V 1200W-1500W", brake:"Front 130 Hand / Rear 160 Drum", tire:"—", weight:"215 kg", type:"dump", img:"images/products/tc_image22.jpg" },
  { model:"1.8 Double Girder",size:"3250×1380×1430mm", motor:"60V/72V 1800W-2000W", brake:"Front 180 Disc + Rear Disc", tire:"—", weight:"300 kg", type:"dump", img:"images/products/tc_image14.jpg" }
];

// 三轮车产品图顺序（与 BIKES_3W 一一对应，保留供兼容）
const TRI_IMAGES = BIKES_3W.map(function(b){ return b.img; });


// ---------- 2026 特供系列 (来源: 珏能行产品图册（特供）.pptx，仅取规格参数，不含价格) ----------
const BIKES_SPECIAL = [
  { model:"JNX Speed 01", cn:"竞速 01", series:"speed", battery:"Customizable", motor:"215W single-line high-efficiency", brake:"Opposed-cylinder silent brake", tire:"3.00-10 tubeless", size:"1815×740×1040-1310mm", extra:"12T vector controller, LED dashboard, USB, cruise, P-gear", img:"images/products/special_01.jpg" },
  { model:"JNX Speed 02", cn:"竞速 02", series:"speed", battery:"60V/72V 20Ah", motor:"24H high-efficiency", brake:"Front disc", tire:"3.00-10 tubeless", size:"Customizable", extra:"12-tube 30A controller, hydraulic suspension, USB, dual alarm, 3-speed", img:"images/products/special_02.jpg" },
  { model:"JNX Speed 03", cn:"竞速 03", series:"speed", battery:"60V/72V 30Ah", motor:"30H high-efficiency", brake:"Front disc", tire:"3.00-10 tubeless", size:"Customizable", extra:"12-tube 33A controller, hydraulic suspension, USB, dual alarm, 3-speed", img:"images/products/special_03.jpg" },
  { model:"JNX Speed 04", cn:"竞速 04", series:"speed", battery:"72V/32Ah lead-acid", motor:"215W single-line high-efficiency", brake:"Front & rear disc", tire:"3.00-10 tubeless", size:"1785×790×1095-1310mm", extra:"6-inch LED dashboard, 12T vector controller, USB, reverse, cruise", img:"images/products/special_04.jpg" },
  { model:"JNX Speed 05", cn:"竞速 05", series:"speed", battery:"72V/32Ah", motor:"215W single-line high-efficiency", brake:"Front & rear disc", tire:"3.00-10 tubeless", size:"1810×780×1110-1315mm", extra:"8-inch NFC dashboard, 12T vector controller, USB, reverse, cruise", img:"images/products/special_05.jpg" },
  { model:"JNX Speed 06", cn:"竞速 06", series:"speed", battery:"60V/72V 30Ah", motor:"30H high-efficiency", brake:"Front & rear disc", tire:"3.00-10 tubeless", size:"Customizable", extra:"12-tube 33A controller, hydraulic suspension, USB, dual alarm, 3-speed", img:"images/products/special_06.jpg" },
  { model:"JNX Storm 07", cn:"飓风 07", series:"storm", battery:"60V-72V / 20-30Ah", motor:"Jemma 30H + 35A controller", brake:"Front 200 disc + rear 180 drum", tire:"BOSS 3.00-10 steel-belted", size:"Customizable", extra:"30-tube front fork, 32G dual rear shock, NFC card smart dashboard", img:"images/products/special_07.jpg" },
  { model:"JNX Storm 08", cn:"飓风 08", series:"storm", battery:"72V/32Ah lead-acid", motor:"1200W / 215 30H", brake:"Front 180 disc + rear 110 drum", tire:"3.00-10 tubeless", size:"1870×710×1060-1385mm", extra:"7-inch NFC dashboard, 12T vector controller, TCS, cruise, USB", img:"images/products/special_08.jpg" },
  { model:"JNX Storm 09", cn:"飓风 09", series:"storm", battery:"72V/32Ah", motor:"215-30H high-efficiency", brake:"Front 220 opposed disc + rear 180 disc", tire:"3.00-10 tubeless", size:"1780×720×1090-1285mm", extra:"8-inch NFC dashboard, 12T vector controller, USB, reverse, cruise", img:"images/products/special_09.jpg" },
  { model:"JNX Storm 10", cn:"飓风 10", series:"storm", battery:"60/72V / 20-32Ah lead-acid", motor:"1200W 215-30H", brake:"Front 265 opposed + rear 180 disc", tire:"Kenda 3.00-10", size:"1810×760×1110-1295mm", extra:"6.7-inch NFC dashboard, TCS, cruise, 3-speed, 30L storage", img:"images/products/special_10.jpg" },
  { model:"JNX Storm 11", cn:"飓风 11", series:"storm", battery:"60V-72V / 20-30Ah", motor:"Jemma 30H + 35A controller", brake:"Front 200 disc + rear 180 disc", tire:"Kenda 3.00-10 tubeless", size:"Customizable", extra:"NFC card + APP dashboard, Bluetooth audio, navigation voice", img:"images/products/special_11.jpg" },
  { model:"JNX Aurora 12", cn:"极光 12", series:"aurora", battery:"72V/32Ah lead-acid", motor:"Xinwei 12-inch 2000W", brake:"CBS linked 220 disc", tire:"Front 100/80-12 · rear 110/70-12", size:"1900×750×1170-1340mm", extra:"Navigation dashboard, NFC, Bluetooth, 12W audio, hill-hold, TCS", img:"images/products/special_12.jpg" },
  { model:"JNX Aurora 13", cn:"极光 13", series:"aurora", battery:"72V/32Ah", motor:"Xinwei 12-inch 2000W", brake:"Linked 220 disc + rear 6-piston", tire:"Front 100/80-12 · rear 110/70-12", size:"1940×740×1170-1390mm", extra:"Navigation dashboard, APP control, USB fast charge, 12W audio, cruise", img:"images/products/special_13.jpg" }
];

// ---------- 2026 特惠三轮车 (来源: 2026特惠三轮车.xlsx，价格列为空，故不上线价格) ----------
const BIKES_OFFER = [
  { model:"吉利110", config:"鸿润达500W电机 分体130变档 12管控制器 31内簧减震700 前300-12圆，后300-12圆轮胎 一脚三刹", note:"", img:"images/products/offer_02.jpg" },
  { model:"吉祥110", config:"鸿润达500W电机 分体130变档 12管控制器 31内簧减震700 前300-12圆，后300-12圆轮胎 一脚三刹", note:"", img:"images/products/offer_03.jpg" },
  { model:"爬坡王160", config:"800W电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 一脚三刹 钢板门芯钢板底", note:"可加装简易棚", img:"images/products/offer_06.jpg" },
  { model:"幻神160", config:"鸿润达800W40H电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.7吉祥门芯0.8钢板底", note:"可加装简易棚", img:"images/products/offer_09.jpg" },
  { model:"幻影160", config:"鸿润达800W40H电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.8平面门芯0.8钢板底", note:"可加装简易棚", img:"images/products/offer_12.jpg" },
  { model:"利剑150", config:"鸿润达800W40H电机 18管控制器 一体变档160 37外簧减震720 前375-12圆 后400-12圆轮胎 四道梁 一脚三刹0.8平面门芯0.8钢板底", note:"可加装简易棚", img:"images/products/offer_13.jpg" },
  { model:"战舰160", config:"鸿润达800W电机 18管控制器 一体变档160 37外簧减震 扭力前375-12 后400-12 一脚三刹", note:"", img:"images/products/offer_17.jpg" },
  { model:"战马160", config:"鸿润达1000W50H 双18管控制器 一体变档160全悬浮18齿 37外簧减震 前375-12 后400-12平轮胎 四道梁 一脚三刹", note:"", img:"images/products/offer_18.jpg" },
  { model:"战神二代160", config:"鸿润达1000W50H电机 巨嵩18管控制器 一体变档160全悬浮 37外簧减震 扭力前375-12 后400-12钢丝胎 一脚三刹 420钢板门芯钢板底 一体冲压车架", note:"", img:"images/products/offer_19.jpg" },
  { model:"战狼160自卸", config:"鸿润达1000W电机 巨嵩18管控制器 一体变档160全悬浮 37外簧减震 扭力前375-12 后400-12钢丝胎 一脚三刹 420钢板门芯钢板底", note:"450锰钢门芯加150    500锰钢门芯加180", img:"images/products/offer_20.jpg" },
  { model:"霸王龙160自卸", config:"鸿润达1000W50H电机 巨嵩双18管控制器 一体变档160全悬浮 37外簧减震 扭力前375-12 后400-12钢丝胎 一脚三刹 500锰钢门芯钢板底", note:"", img:"images/products/offer_21.jpg" },
  { model:"霸道180", config:"鸿润达1500W电机，24管控制器 一体变档180全悬浮 43外簧减震 扭力前400-12平顶钢丝 后450-12平顶钢丝 一脚三刹 钢板门芯钢板底三门同高", note:"", img:"images/products/offer_22.jpg" },
  { model:"威龙180", config:"鸿润达1500W电机，24管控制器 一体变档180全悬浮 43外簧减震 扭力前400-12平顶钢丝后450-12平顶钢丝 一脚三刹 钢板门芯钢板底三门同高", note:"", img:"images/products/offer_23.jpg" },
  { model:"威卡160", config:"鸿润达1000W电机 18管控制器 一体变档160 37外簧减震 前375-12 后400-12 一脚三刹 钢板门芯钢板底工程斗", note:"", img:"images/products/offer_24.jpg" }
];

// ---------- 2026 特惠三轮车配置多语言 (en/ru/ar/fr/fa/tr/he) ----------
// 24 款共用 20 组配置译文；中文原文保留在 BIKES_OFFER.config / note 中
const OFFER_CFG_KEY = {
  "吉利110一代":0, "吉利110":1, "吉祥110":1, "爬坡王130":2, "爬坡王150":3, "爬坡王160":4,
  "幻神130":5, "幻神150":6, "幻神160":7, "幻影130":8, "幻影150":9, "幻影160":10, "利剑150":10,
  "威龙150":11, "威龙160":11, "战舰150":12, "战舰160":12, "战马160":13, "战神二代160":14,
  "战狼160自卸":15, "霸王龙160自卸":16, "霸道180":17, "威龙180":18, "威卡160":19
};
const OFFER_L10N = {
  en: {
    cfg: [
      "Jusong 500W permanent-magnet motor; split-type 130 gearbox; 15-tube controller; 31mm internal-spring shock absorber (700mm); front and rear 300-12 round tyres; Dongyue steel-belted tyres; single-pedal triple brake",
      "HongrunDa 500W motor; split-type 130 geared transmission; 12-tube controller; 31mm internal-spring shock absorber (700mm); front and rear 300-12 round tyres; single-pedal triple brake",
      "HongrunDa 650W motor; 15-tube controller; split-type 130 gearbox; 31mm internal-spring shock absorber; front 300-12 and rear 350-12 round tyres; single-pedal triple brake; steel door core and steel floor",
      "HongrunDa 800W motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber; front 375-12 and rear 400-12 round tyres; single-pedal triple brake; steel door core and steel floor",
      "800W motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber (720mm); front 375-12 and rear 400-12 round tyres; single-pedal triple brake; steel door core and steel floor",
      "HongrunDa 650W 35H motor; 15-tube controller; split-type 130 gearbox; 31mm internal-spring shock absorber; front 300-12 and rear 350-12 round tyres; single-pedal triple brake; 0.7mm Jixiang door core and 0.8mm steel floor",
      "HongrunDa 800W 40H motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber; front 375-12 and rear 400-12 round tyres; four-beam frame; single-pedal triple brake; 0.7mm Jixiang door core and 0.8mm steel floor",
      "HongrunDa 800W 40H motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber (720mm); front 375-12 and rear 400-12 round tyres; four-beam frame; single-pedal triple brake; 0.7mm Jixiang door core and 0.8mm steel floor",
      "HongrunDa 650W 35H motor; 15-tube controller; split-type 130 gearbox; 31mm internal-spring shock absorber; front 300-12 and rear 350-12 round tyres; single-pedal triple brake; 0.8mm flat door core and 0.8mm steel floor",
      "HongrunDa 800W 40H motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber; front 375-12 and rear 400-12 round tyres; four-beam frame; single-pedal triple brake; 0.8mm flat door core and 0.8mm steel floor",
      "HongrunDa 800W 40H motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber (720mm); front 375-12 and rear 400-12 round tyres; four-beam frame; single-pedal triple brake; 0.8mm flat door core and 0.8mm steel floor",
      "HongrunDa 1000W motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber; front 375-12 and rear 400-12; single-pedal triple brake; heavy-duty cargo bed with steel door core and steel floor; large hand-crank windows",
      "HongrunDa 800W motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber; high-torque front 375-12 and rear 400-12; single-pedal triple brake",
      "HongrunDa 1000W 50H motor; dual 18-tube controllers; integrated 160 gearbox with full-floating 18-tooth drive; 37mm external-spring shock absorber; front 375-12 and rear 400-12 flat tyres; four-beam frame; single-pedal triple brake",
      "HongrunDa 1000W 50H motor; Jusong 18-tube controller; integrated 160 full-floating gearbox; 37mm external-spring shock absorber; high-torque front 375-12 and rear 400-12 steel-belted tyres; single-pedal triple brake; 420 steel door core and steel floor; one-piece stamped frame",
      "HongrunDa 1000W motor; Jusong 18-tube controller; integrated 160 full-floating gearbox; 37mm external-spring shock absorber; high-torque front 375-12 and rear 400-12 steel-belted tyres; single-pedal triple brake; 420 steel door core and steel floor",
      "HongrunDa 1000W 50H motor; Jusong dual 18-tube controllers; integrated 160 full-floating gearbox; 37mm external-spring shock absorber; high-torque front 375-12 and rear 400-12 steel-belted tyres; single-pedal triple brake; 500 steel door core and steel floor",
      "HongrunDa 1500W motor; 24-tube controller; integrated 180 full-floating gearbox; 43mm external-spring shock absorber; high-torque front 400-12 and rear 450-12 flat-top steel-belted tyres; single-pedal triple brake; steel door core and steel floor; three doors of equal height",
      "HongrunDa 1500W motor; 24-tube controller; integrated 180 full-floating gearbox; 43mm external-spring shock absorber; high-torque front 400-12 and rear 450-12 flat-top steel-belted tyres; single-pedal triple brake; steel door core and steel floor; three doors of equal height",
      "HongrunDa 1000W motor; 18-tube controller; integrated 160 gearbox; 37mm external-spring shock absorber; front 375-12 and rear 400-12; single-pedal triple brake; heavy-duty cargo bed with steel door core and steel floor"
    ],
    note: { "": "", "可加装简易棚": "Optional simple canopy available", "450锰钢门芯加150    500锰钢门芯加180": "450 manganese-steel door core: +150; 500 manganese-steel door core: +180" }
  },
  ru: {
    cfg: [
      "Двигатель Jusong 500 Вт с постоянными магнитами; коробка передач раздельного типа 130; 15-транзисторный контроллер; амортизатор 31 мм с внутренней пружиной (700 мм); круглые шины 300-12 спереди и сзади; шины Dongyue с металлическим кордом; тройной тормоз с одной педалью",
      "Двигатель HongrunDa 500 Вт; раздельная коробка передач 130; 12-транзисторный контроллер; амортизатор 31 мм с внутренней пружиной (700 мм); круглые шины 300-12 спереди и сзади; тройной тормоз с одной педалью",
      "Двигатель HongrunDa 650 Вт; 15-транзисторный контроллер; раздельная коробка передач 130; амортизатор 31 мм с внутренней пружиной; круглые шины 300-12 спереди и 350-12 сзади; тройной тормоз с одной педалью; стальная дверная панель и стальной пол",
      "Двигатель HongrunDa 800 Вт; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной; круглые шины 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; стальная дверная панель и стальной пол",
      "Двигатель 800 Вт; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной (720 мм); круглые шины 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; стальная дверная панель и стальной пол",
      "Двигатель HongrunDa 650 Вт 35H; 15-транзисторный контроллер; раздельная коробка 130; амортизатор 31 мм с внутренней пружиной; круглые шины 300-12 спереди и 350-12 сзади; тройной тормоз с одной педалью; дверная панель Jixiang 0,7 мм и стальной пол 0,8 мм",
      "Двигатель HongrunDa 800 Вт 40H; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной; круглые шины 375-12 спереди и 400-12 сзади; рама из четырёх балок; тройной тормоз с одной педалью; дверная панель Jixiang 0,7 мм и стальной пол 0,8 мм",
      "Двигатель HongrunDa 800 Вт 40H; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной (720 мм); круглые шины 375-12 спереди и 400-12 сзади; рама из четырёх балок; тройной тормоз с одной педалью; дверная панель Jixiang 0,7 мм и стальной пол 0,8 мм",
      "Двигатель HongrunDa 650 Вт 35H; 15-транзисторный контроллер; раздельная коробка 130; амортизатор 31 мм с внутренней пружиной; круглые шины 300-12 спереди и 350-12 сзади; тройной тормоз с одной педалью; плоская дверная панель 0,8 мм и стальной пол 0,8 мм",
      "Двигатель HongrunDa 800 Вт 40H; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной; круглые шины 375-12 спереди и 400-12 сзади; рама из четырёх балок; тройной тормоз с одной педалью; плоская дверная панель 0,8 мм и стальной пол 0,8 мм",
      "Двигатель HongrunDa 800 Вт 40H; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной (720 мм); круглые шины 375-12 спереди и 400-12 сзади; рама из четырёх балок; тройной тормоз с одной педалью; плоская дверная панель 0,8 мм и стальной пол 0,8 мм",
      "Двигатель HongrunDa 1000 Вт; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной; шины 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; усиленный грузовой кузов со стальной дверной панелью и стальным полом; большие окна с ручным подъёмом",
      "Двигатель HongrunDa 800 Вт; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной; шины с повышенным крутящим моментом 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью",
      "Двигатель HongrunDa 1000 Вт 50H; два 18-транзисторных контроллера; интегрированная коробка 160 с полностью разгруженной 18-зубой передачей; амортизатор 37 мм с внешней пружиной; плоские шины 375-12 спереди и 400-12 сзади; рама из четырёх балок; тройной тормоз с одной педалью",
      "Двигатель HongrunDa 1000 Вт 50H; 18-транзисторный контроллер Jusong; интегрированная полностью разгруженная коробка 160; амортизатор 37 мм с внешней пружиной; шины с металлическим кордом и повышенным крутящим моментом 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; дверная панель и пол из стали 420; цельноштампованная рама",
      "Двигатель HongrunDa 1000 Вт; 18-транзисторный контроллер Jusong; интегрированная полностью разгруженная коробка 160; амортизатор 37 мм с внешней пружиной; шины с металлическим кордом и повышенным крутящим моментом 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; дверная панель и пол из стали 420",
      "Двигатель HongrunDa 1000 Вт 50H; два 18-транзисторных контроллера Jusong; интегрированная полностью разгруженная коробка 160; амортизатор 37 мм с внешней пружиной; шины с металлическим кордом и повышенным крутящим моментом 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; дверная панель и пол из стали 500",
      "Двигатель HongrunDa 1500 Вт; 24-транзисторный контроллер; интегрированная полностью разгруженная коробка 180; амортизатор 43 мм с внешней пружиной; шины с плоским протектором и металлическим кордом 400-12 спереди и 450-12 сзади, повышенный крутящий момент; тройной тормоз с одной педалью; стальная дверная панель и стальной пол; три двери одинаковой высоты",
      "Двигатель HongrunDa 1500 Вт; 24-транзисторный контроллер; интегрированная полностью разгруженная коробка 180; амортизатор 43 мм с внешней пружиной; шины с плоским протектором и металлическим кордом 400-12 спереди и 450-12 сзади, повышенный крутящий момент; тройной тормоз с одной педалью; стальная дверная панель и стальной пол; три двери одинаковой высоты",
      "Двигатель HongrunDa 1000 Вт; 18-транзисторный контроллер; интегрированная коробка 160; амортизатор 37 мм с внешней пружиной; шины 375-12 спереди и 400-12 сзади; тройной тормоз с одной педалью; усиленный грузовой кузов со стальной дверной панелью и стальным полом"
    ],
    note: { "": "", "可加装简易棚": "Возможна установка простого тента", "450锰钢门芯加150    500锰钢门芯加180": "Дверная панель из марганцовистой стали 450: доплата 150; 500: доплата 180" }
  },
  ar: {
    cfg: [
      "محرك Jusong 500 واط مغناطيس دائم؛ علبة تروس منفصلة 130؛ وحدة تحكم 15 ترانزستور؛ مساعد صدمات 31 مم بنوابض داخلية (700 مم)؛ إطارات دائرية 300-12 أمامية وخلفية؛ إطارات Dongyue بسلك فولاذي؛ فرامل ثلاثية بدواسة واحدة",
      "محرك HongrunDa 500 واط؛ علبة تروس منفصلة 130؛ وحدة تحكم 12 ترانزستور؛ مساعد صدمات 31 مم بنوابض داخلية (700 مم)؛ إطارات دائرية 300-12 أمامية وخلفية؛ فرامل ثلاثية بدواسة واحدة",
      "محرك HongrunDa 650 واط؛ وحدة تحكم 15 ترانزستور؛ علبة تروس منفصلة 130؛ مساعد صدمات 31 مم بنوابض داخلية؛ إطارات دائرية 300-12 أمامية و350-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب فولاذي وأرضية فولاذية",
      "محرك HongrunDa 800 واط؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات دائرية 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب فولاذي وأرضية فولاذية",
      "محرك 800 واط؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية (720 مم)؛ إطارات دائرية 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب فولاذي وأرضية فولاذية",
      "محرك HongrunDa 650 واط 35H؛ وحدة تحكم 15 ترانزستور؛ علبة تروس منفصلة 130؛ مساعد صدمات 31 مم بنوابض داخلية؛ إطارات دائرية 300-12 أمامية و350-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب Jixiang بسماكة 0.7 مم وأرضية فولاذية 0.8 مم",
      "محرك HongrunDa 800 واط 40H؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات دائرية 375-12 أمامية و400-12 خلفية؛ هيكل بأربع عوارض؛ فرامل ثلاثية بدواسة واحدة؛ باب Jixiang بسماكة 0.7 مم وأرضية فولاذية 0.8 مم",
      "محرك HongrunDa 800 واط 40H؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية (720 مم)؛ إطارات دائرية 375-12 أمامية و400-12 خلفية؛ هيكل بأربع عوارض؛ فرامل ثلاثية بدواسة واحدة؛ باب Jixiang بسماكة 0.7 مم وأرضية فولاذية 0.8 مم",
      "محرك HongrunDa 650 واط 35H؛ وحدة تحكم 15 ترانزستور؛ علبة تروس منفصلة 130؛ مساعد صدمات 31 مم بنوابض داخلية؛ إطارات دائرية 300-12 أمامية و350-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب مسطح 0.8 مم وأرضية فولاذية 0.8 مم",
      "محرك HongrunDa 800 واط 40H؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات دائرية 375-12 أمامية و400-12 خلفية؛ هيكل بأربع عوارض؛ فرامل ثلاثية بدواسة واحدة؛ باب مسطح 0.8 مم وأرضية فولاذية 0.8 مم",
      "محرك HongrunDa 800 واط 40H؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية (720 مم)؛ إطارات دائرية 375-12 أمامية و400-12 خلفية؛ هيكل بأربع عوارض؛ فرامل ثلاثية بدواسة واحدة؛ باب مسطح 0.8 مم وأرضية فولاذية 0.8 مم",
      "محرك HongrunDa 1000 واط؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ صندوق شحن معزز بباب فولاذي وأرضية فولاذية؛ نوافذ كبيرة بذراع يدوي",
      "محرك HongrunDa 800 واط؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات عزم دوران مرتفع 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة",
      "محرك HongrunDa 1000 واط 50H؛ وحدتا تحكم 18 ترانزستور؛ علبة تروس 160 بتعليق كامل و18 سنًا؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات مسطحة 375-12 أمامية و400-12 خلفية؛ هيكل بأربع عوارض؛ فرامل ثلاثية بدواسة واحدة",
      "محرك HongrunDa 1000 واط 50H؛ وحدة تحكم Jusong 18 ترانزستور؛ علبة تروس 160 بتعليق كامل؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات بسلك فولاذي وعزم دوران مرتفع 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب وأرضية من فولاذ 420؛ هيكل مختوم قطعة واحدة",
      "محرك HongrunDa 1000 واط؛ وحدة تحكم Jusong 18 ترانزستور؛ علبة تروس 160 بتعليق كامل؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات بسلك فولاذي وعزم دوران مرتفع 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب وأرضية من فولاذ 420",
      "محرك HongrunDa 1000 واط 50H؛ وحدتا تحكم Jusong 18 ترانزستور؛ علبة تروس 160 بتعليق كامل؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات بسلك فولاذي وعزم دوران مرتفع 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب وأرضية من فولاذ 500",
      "محرك HongrunDa 1500 واط؛ وحدة تحكم 24 ترانزستور؛ علبة تروس 180 بتعليق كامل؛ مساعد صدمات 43 مم بنوابض خارجية؛ إطارات بسلك فولاذي وسطح مسطح وعزم دوران مرتفع 400-12 أمامية و450-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب فولاذي وأرضية فولاذية؛ ثلاثة أبواب بنفس الارتفاع",
      "محرك HongrunDa 1500 واط؛ وحدة تحكم 24 ترانزستور؛ علبة تروس 180 بتعليق كامل؛ مساعد صدمات 43 مم بنوابض خارجية؛ إطارات بسلك فولاذي وسطح مسطح وعزم دوران مرتفع 400-12 أمامية و450-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ باب فولاذي وأرضية فولاذية؛ ثلاثة أبواب بنفس الارتفاع",
      "محرك HongrunDa 1000 واط؛ وحدة تحكم 18 ترانزستور؛ علبة تروس مدمجة 160؛ مساعد صدمات 37 مم بنوابض خارجية؛ إطارات 375-12 أمامية و400-12 خلفية؛ فرامل ثلاثية بدواسة واحدة؛ صندوق شحن معزز بباب فولاذي وأرضية فولاذية"
    ],
    note: { "": "", "可加装简易棚": "يتوفر مظلة بسيطة اختيارية", "450锰钢门芯加150    500锰钢门芯加180": "باب فولاذ المنغنيز 450: +150؛ باب فولاذ المنغنيز 500: +180" }
  },
  fr: {
    cfg: [
      "Moteur Jusong 500 W à aimants permanents; boîte de vitesses séparée 130; contrôleur 15 transistors; amortisseur 31 mm à ressort interne (700 mm); pneus ronds 300-12 avant et arrière; pneus ceinturés acier Dongyue; triple frein à une pédale",
      "Moteur HongrunDa 500 W; boîte de vitesses séparée 130; contrôleur 12 transistors; amortisseur 31 mm à ressort interne (700 mm); pneus ronds 300-12 avant et arrière; triple frein à une pédale",
      "Moteur HongrunDa 650 W; contrôleur 15 transistors; boîte de vitesses séparée 130; amortisseur 31 mm à ressort interne; pneus ronds 300-12 avant et 350-12 arrière; triple frein à une pédale; porte acier et plancher acier",
      "Moteur HongrunDa 800 W; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe; pneus ronds 375-12 avant et 400-12 arrière; triple frein à une pédale; porte acier et plancher acier",
      "Moteur 800 W; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe (720 mm); pneus ronds 375-12 avant et 400-12 arrière; triple frein à une pédale; porte acier et plancher acier",
      "Moteur HongrunDa 650 W 35H; contrôleur 15 transistors; boîte séparée 130; amortisseur 31 mm à ressort interne; pneus ronds 300-12 avant et 350-12 arrière; triple frein à une pédale; porte Jixiang 0,7 mm et plancher acier 0,8 mm",
      "Moteur HongrunDa 800 W 40H; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe; pneus ronds 375-12 avant et 400-12 arrière; châssis à quatre longerons; triple frein à une pédale; porte Jixiang 0,7 mm et plancher acier 0,8 mm",
      "Moteur HongrunDa 800 W 40H; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe (720 mm); pneus ronds 375-12 avant et 400-12 arrière; châssis à quatre longerons; triple frein à une pédale; porte Jixiang 0,7 mm et plancher acier 0,8 mm",
      "Moteur HongrunDa 650 W 35H; contrôleur 15 transistors; boîte séparée 130; amortisseur 31 mm à ressort interne; pneus ronds 300-12 avant et 350-12 arrière; triple frein à une pédale; porte plate 0,8 mm et plancher acier 0,8 mm",
      "Moteur HongrunDa 800 W 40H; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe; pneus ronds 375-12 avant et 400-12 arrière; châssis à quatre longerons; triple frein à une pédale; porte plate 0,8 mm et plancher acier 0,8 mm",
      "Moteur HongrunDa 800 W 40H; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe (720 mm); pneus ronds 375-12 avant et 400-12 arrière; châssis à quatre longerons; triple frein à une pédale; porte plate 0,8 mm et plancher acier 0,8 mm",
      "Moteur HongrunDa 1000 W; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe; pneus 375-12 avant et 400-12 arrière; triple frein à une pédale; benne renforcée avec porte acier et plancher acier; vitres à manivelle de grande taille",
      "Moteur HongrunDa 800 W; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe; pneus 375-12 avant et 400-12 arrière à couple élevé; triple frein à une pédale",
      "Moteur HongrunDa 1000 W 50H; doubles contrôleurs 18 transistors; boîte 160 à transmission flottante intégrale 18 dents; amortisseur 37 mm à ressort externe; pneus plats 375-12 avant et 400-12 arrière; châssis à quatre longerons; triple frein à une pédale",
      "Moteur HongrunDa 1000 W 50H; contrôleur Jusong 18 transistors; boîte 160 intégrale flottante; amortisseur 37 mm à ressort externe; pneus ceinturés acier à couple élevé 375-12 avant et 400-12 arrière; triple frein à une pédale; porte et plancher en acier 420; châssis embouti d'une seule pièce",
      "Moteur HongrunDa 1000 W; contrôleur Jusong 18 transistors; boîte 160 intégrale flottante; amortisseur 37 mm à ressort externe; pneus ceinturés acier à couple élevé 375-12 avant et 400-12 arrière; triple frein à une pédale; porte et plancher en acier 420",
      "Moteur HongrunDa 1000 W 50H; doubles contrôleurs Jusong 18 transistors; boîte 160 intégrale flottante; amortisseur 37 mm à ressort externe; pneus ceinturés acier à couple élevé 375-12 avant et 400-12 arrière; triple frein à une pédale; porte et plancher en acier 500",
      "Moteur HongrunDa 1500 W; contrôleur 24 transistors; boîte 180 intégrale flottante; amortisseur 43 mm à ressort externe; pneus ceinturés acier à surface plate et couple élevé 400-12 avant et 450-12 arrière; triple frein à une pédale; porte acier et plancher acier; trois portes de même hauteur",
      "Moteur HongrunDa 1500 W; contrôleur 24 transistors; boîte 180 intégrale flottante; amortisseur 43 mm à ressort externe; pneus ceinturés acier à surface plate et couple élevé 400-12 avant et 450-12 arrière; triple frein à une pédale; porte acier et plancher acier; trois portes de même hauteur",
      "Moteur HongrunDa 1000 W; contrôleur 18 transistors; boîte intégrée 160; amortisseur 37 mm à ressort externe; pneus 375-12 avant et 400-12 arrière; triple frein à une pédale; benne renforcée avec porte acier et plancher acier"
    ],
    note: { "": "", "可加装简易棚": "Auvent simple en option", "450锰钢门芯加150    500锰钢门芯加180": "Porte en acier au manganèse 450 : +150; porte en acier au manganèse 500 : +180" }
  },
  fa: {
    cfg: [
      "موتور آهنربای دائمی Jusong 500 وات؛ گیربکس 130 از نوع جداگانه؛ کنترلر 15 ترانزیستور؛ کمک‌فنر 31 میلی‌متری فنر داخلی (700 میلی‌متر)؛ لاستیک گرد 300-12 جلو و عقب؛ لاستیک‌های سیمی Dongyue؛ ترمز سه‌گانه با یک پدال",
      "موتور HongrunDa 500 وات؛ گیربکس دنده‌ای 130 از نوع جداگانه؛ کنترلر 12 ترانزیستور؛ کمک‌فنر 31 میلی‌متری فنر داخلی (700 میلی‌متر)؛ لاستیک گرد 300-12 جلو و عقب؛ ترمز سه‌گانه با یک پدال",
      "موتور HongrunDa 650 وات؛ کنترلر 15 ترانزیستور؛ گیربکس 130 از نوع جداگانه؛ کمک‌فنر 31 میلی‌متری فنر داخلی؛ لاستیک گرد 300-12 جلو و 350-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی",
      "موتور HongrunDa 800 وات؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک گرد 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی",
      "موتور 800 وات؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی (720 میلی‌متر)؛ لاستیک گرد 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی",
      "موتور HongrunDa 650 وات 35H؛ کنترلر 15 ترانزیستور؛ گیربکس 130 از نوع جداگانه؛ کمک‌فنر 31 میلی‌متری فنر داخلی؛ لاستیک گرد 300-12 جلو و 350-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب 0.7 میلی‌متری Jixiang و کفی فولادی 0.8 میلی‌متری",
      "موتور HongrunDa 800 وات 40H؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک گرد 375-12 جلو و 400-12 عقب؛ شاسی چهار تیر؛ ترمز سه‌گانه با یک پدال؛ درب 0.7 میلی‌متری Jixiang و کفی فولادی 0.8 میلی‌متری",
      "موتور HongrunDa 800 وات 40H؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی (720 میلی‌متر)؛ لاستیک گرد 375-12 جلو و 400-12 عقب؛ شاسی چهار تیر؛ ترمز سه‌گانه با یک پدال؛ درب 0.7 میلی‌متری Jixiang و کفی فولادی 0.8 میلی‌متری",
      "موتور HongrunDa 650 وات 35H؛ کنترلر 15 ترانزیستور؛ گیربکس 130 از نوع جداگانه؛ کمک‌فنر 31 میلی‌متری فنر داخلی؛ لاستیک گرد 300-12 جلو و 350-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب تخت 0.8 میلی‌متری و کفی فولادی 0.8 میلی‌متری",
      "موتور HongrunDa 800 وات 40H؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک گرد 375-12 جلو و 400-12 عقب؛ شاسی چهار تیر؛ ترمز سه‌گانه با یک پدال؛ درب تخت 0.8 میلی‌متری و کفی فولادی 0.8 میلی‌متری",
      "موتور HongrunDa 800 وات 40H؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی (720 میلی‌متر)؛ لاستیک گرد 375-12 جلو و 400-12 عقب؛ شاسی چهار تیر؛ ترمز سه‌گانه با یک پدال؛ درب تخت 0.8 میلی‌متری و کفی فولادی 0.8 میلی‌متری",
      "موتور HongrunDa 1000 وات؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ کفی باربری سنگین با درب و کفی فولادی؛ پنجره‌های بزرگ دستی",
      "موتور HongrunDa 800 وات؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ گشتاور بالا 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال",
      "موتور HongrunDa 1000 وات 50H؛ دو کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160 با انتقال کاملاً شناور 18 دندانه؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک تخت 375-12 جلو و 400-12 عقب؛ شاسی چهار تیر؛ ترمز سه‌گانه با یک پدال",
      "موتور HongrunDa 1000 وات 50H؛ کنترلر 18 ترانزیستور Jusong؛ گیربکس یکپارچه 160 کاملاً شناور؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک سیمی با گشتاور بالا 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی 420؛ شاسی یک‌تکه پرس‌شده",
      "موتور HongrunDa 1000 وات؛ کنترلر 18 ترانزیستور Jusong؛ گیربکس یکپارچه 160 کاملاً شناور؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک سیمی با گشتاور بالا 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی 420",
      "موتور HongrunDa 1000 وات 50H؛ دو کنترلر 18 ترانزیستور Jusong؛ گیربکس یکپارچه 160 کاملاً شناور؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک سیمی با گشتاور بالا 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی 500",
      "موتور HongrunDa 1500 وات؛ کنترلر 24 ترانزیستور؛ گیربکس یکپارچه 180 کاملاً شناور؛ کمک‌فنر 43 میلی‌متری فنر خارجی؛ لاستیک سیمی با گشتاور بالا و سطح صاف 400-12 جلو و 450-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی؛ سه درب با ارتفاع برابر",
      "موتور HongrunDa 1500 وات؛ کنترلر 24 ترانزیستور؛ گیربکس یکپارچه 180 کاملاً شناور؛ کمک‌فنر 43 میلی‌متری فنر خارجی؛ لاستیک سیمی با گشتاور بالا و سطح صاف 400-12 جلو و 450-12 عقب؛ ترمز سه‌گانه با یک پدال؛ درب و کفی فولادی؛ سه درب با ارتفاع برابر",
      "موتور HongrunDa 1000 وات؛ کنترلر 18 ترانزیستور؛ گیربکس یکپارچه 160؛ کمک‌فنر 37 میلی‌متری فنر خارجی؛ لاستیک 375-12 جلو و 400-12 عقب؛ ترمز سه‌گانه با یک پدال؛ کفی باربری سنگین با درب و کفی فولادی"
    ],
    note: { "": "", "可加装简易棚": "سایبان ساده به صورت اختیاری قابل نصب است", "450锰钢门芯加150    500锰钢门芯加180": "درب فولاد منگنزی 450: +150؛ درب فولاد منگنزی 500: +180" }
  },
  tr: {
    cfg: [
      "Jusong 500W daimi mıknatıslı motor; ayrık tip 130 şanzıman; 15 tüplü kontrolör; 31 mm iç yaylı amortisör (700 mm); ön ve arka 300-12 yuvarlak lastikler; Dongyue çelik kuşaklı lastikler; tek pedallı üçlü fren",
      "HongrunDa 500W motor; ayrık tip 130 dişli şanzıman; 12 tüplü kontrolör; 31 mm iç yaylı amortisör (700 mm); ön ve arka 300-12 yuvarlak lastikler; tek pedallı üçlü fren",
      "HongrunDa 650W motor; 15 tüplü kontrolör; ayrık tip 130 şanzıman; 31 mm iç yaylı amortisör; ön 300-12 ve arka 350-12 yuvarlak lastikler; tek pedallı üçlü fren; çelik kapı içi ve çelik zemin",
      "HongrunDa 800W motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör; ön 375-12 ve arka 400-12 yuvarlak lastikler; tek pedallı üçlü fren; çelik kapı içi ve çelik zemin",
      "800W motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör (720 mm); ön 375-12 ve arka 400-12 yuvarlak lastikler; tek pedallı üçlü fren; çelik kapı içi ve çelik zemin",
      "HongrunDa 650W 35H motor; 15 tüplü kontrolör; ayrık tip 130 şanzıman; 31 mm iç yaylı amortisör; ön 300-12 ve arka 350-12 yuvarlak lastikler; tek pedallı üçlü fren; 0,7 mm Jixiang kapı içi ve 0,8 mm çelik zemin",
      "HongrunDa 800W 40H motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör; ön 375-12 ve arka 400-12 yuvarlak lastikler; dört kirişli şasi; tek pedallı üçlü fren; 0,7 mm Jixiang kapı içi ve 0,8 mm çelik zemin",
      "HongrunDa 800W 40H motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör (720 mm); ön 375-12 ve arka 400-12 yuvarlak lastikler; dört kirişli şasi; tek pedallı üçlü fren; 0,7 mm Jixiang kapı içi ve 0,8 mm çelik zemin",
      "HongrunDa 650W 35H motor; 15 tüplü kontrolör; ayrık tip 130 şanzıman; 31 mm iç yaylı amortisör; ön 300-12 ve arka 350-12 yuvarlak lastikler; tek pedallı üçlü fren; 0,8 mm düz kapı içi ve 0,8 mm çelik zemin",
      "HongrunDa 800W 40H motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör; ön 375-12 ve arka 400-12 yuvarlak lastikler; dört kirişli şasi; tek pedallı üçlü fren; 0,8 mm düz kapı içi ve 0,8 mm çelik zemin",
      "HongrunDa 800W 40H motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör (720 mm); ön 375-12 ve arka 400-12 yuvarlak lastikler; dört kirişli şasi; tek pedallı üçlü fren; 0,8 mm düz kapı içi ve 0,8 mm çelik zemin",
      "HongrunDa 1000W motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör; ön 375-12 ve arka 400-12; tek pedallı üçlü fren; çelik kapı içli ve çelik zeminli ağır hizmet kasa; büyük elle açılan pencereler",
      "HongrunDa 800W motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör; yüksek torklu ön 375-12 ve arka 400-12; tek pedallı üçlü fren",
      "HongrunDa 1000W 50H motor; çift 18 tüplü kontrolör; tam yüzer 18 dişli tahrikli entegre 160 şanzıman; 37 mm dış yaylı amortisör; ön 375-12 ve arka 400-12 düz lastikler; dört kirişli şasi; tek pedallı üçlü fren",
      "HongrunDa 1000W 50H motor; Jusong 18 tüplü kontrolör; tam yüzer entegre 160 şanzıman; 37 mm dış yaylı amortisör; yüksek torklu ön 375-12 ve arka 400-12 çelik kuşaklı lastikler; tek pedallı üçlü fren; 420 çelik kapı içi ve çelik zemin; tek parça presli şasi",
      "HongrunDa 1000W motor; Jusong 18 tüplü kontrolör; tam yüzer entegre 160 şanzıman; 37 mm dış yaylı amortisör; yüksek torklu ön 375-12 ve arka 400-12 çelik kuşaklı lastikler; tek pedallı üçlü fren; 420 çelik kapı içi ve çelik zemin",
      "HongrunDa 1000W 50H motor; Jusong çift 18 tüplü kontrolör; tam yüzer entegre 160 şanzıman; 37 mm dış yaylı amortisör; yüksek torklu ön 375-12 ve arka 400-12 çelik kuşaklı lastikler; tek pedallı üçlü fren; 500 çelik kapı içi ve çelik zemin",
      "HongrunDa 1500W motor; 24 tüplü kontrolör; tam yüzer entegre 180 şanzıman; 43 mm dış yaylı amortisör; yüksek torklu ön 400-12 ve arka 450-12 düz tepeli çelik kuşaklı lastikler; tek pedallı üçlü fren; çelik kapı içi ve çelik zemin; eşit yükseklikte üç kapı",
      "HongrunDa 1500W motor; 24 tüplü kontrolör; tam yüzer entegre 180 şanzıman; 43 mm dış yaylı amortisör; yüksek torklu ön 400-12 ve arka 450-12 düz tepeli çelik kuşaklı lastikler; tek pedallı üçlü fren; çelik kapı içi ve çelik zemin; eşit yükseklikte üç kapı",
      "HongrunDa 1000W motor; 18 tüplü kontrolör; entegre 160 şanzıman; 37 mm dış yaylı amortisör; ön 375-12 ve arka 400-12; tek pedallı üçlü fren; çelik kapı içli ve çelik zeminli ağır hizmet kasa"
    ],
    note: { "": "", "可加装简易棚": "Opsiyonel basit tente eklenebilir", "450锰钢门芯加150    500锰钢门芯加180": "450 manganez çelik kapı içi: +150; 500 manganez çelik kapı içi: +180" }
  },
  he: {
    cfg: [
      "מנוע מגנט קבוע Jusong 500W; תיבת הילוכים נפרדת 130; בקר 15 טרנזיסטורים; בולם זעזועים 31 מ\"מ עם קפיץ פנימי (700 מ\"מ); צמיגים עגולים 300-12 קדמי ואחורי; צמיגי Dongyue עם חגורת פלדה; בלם משולש בדוושה אחת",
      "מנוע HongrunDa 500W; תיבת הילוכים נפרדת 130; בקר 12 טרנזיסטורים; בולם זעזועים 31 מ\"מ עם קפיץ פנימי (700 מ\"מ); צמיגים עגולים 300-12 קדמי ואחורי; בלם משולש בדוושה אחת",
      "מנוע HongrunDa 650W; בקר 15 טרנזיסטורים; תיבת הילוכים נפרדת 130; בולם זעזועים 31 מ\"מ עם קפיץ פנימי; צמיגים עגולים 300-12 קדמי ו-350-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה",
      "מנוע HongrunDa 800W; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגים עגולים 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה",
      "מנוע 800W; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני (720 מ\"מ); צמיגים עגולים 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה",
      "מנוע HongrunDa 650W 35H; בקר 15 טרנזיסטורים; תיבת הילוכים נפרדת 130; בולם זעזועים 31 מ\"מ עם קפיץ פנימי; צמיגים עגולים 300-12 קדמי ו-350-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת Jixiang 0.7 מ\"מ וקרקעית פלדה 0.8 מ\"מ",
      "מנוע HongrunDa 800W 40H; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגים עגולים 375-12 קדמי ו-400-12 אחורי; שלדת ארבע קורות; בלם משולש בדוושה אחת; ליבת דלת Jixiang 0.7 מ\"מ וקרקעית פלדה 0.8 מ\"מ",
      "מנוע HongrunDa 800W 40H; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני (720 מ\"מ); צמיגים עגולים 375-12 קדמי ו-400-12 אחורי; שלדת ארבע קורות; בלם משולש בדוושה אחת; ליבת דלת Jixiang 0.7 מ\"מ וקרקעית פלדה 0.8 מ\"מ",
      "מנוע HongrunDa 650W 35H; בקר 15 טרנזיסטורים; תיבת הילוכים נפרדת 130; בולם זעזועים 31 מ\"מ עם קפיץ פנימי; צמיגים עגולים 300-12 קדמי ו-350-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת שטוחה 0.8 מ\"מ וקרקעית פלדה 0.8 מ\"מ",
      "מנוע HongrunDa 800W 40H; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגים עגולים 375-12 קדמי ו-400-12 אחורי; שלדת ארבע קורות; בלם משולש בדוושה אחת; ליבת דלת שטוחה 0.8 מ\"מ וקרקעית פלדה 0.8 מ\"מ",
      "מנוע HongrunDa 800W 40H; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני (720 מ\"מ); צמיגים עגולים 375-12 קדמי ו-400-12 אחורי; שלדת ארבע קורות; בלם משולש בדוושה אחת; ליבת דלת שטוחה 0.8 מ\"מ וקרקעית פלדה 0.8 מ\"מ",
      "מנוע HongrunDa 1000W; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגים 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ארגז מטען כבד עם ליבת דלת וקרקעית פלדה; חלונות גדולים להפעלה ידנית",
      "מנוע HongrunDa 800W; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; מומנט גבוה 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת",
      "מנוע HongrunDa 1000W 50H; שני בקרים 18 טרנזיסטורים; תיבת הילוכים משולבת 160 עם הנעה צפה מלאה 18 שיניים; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגים שטוחים 375-12 קדמי ו-400-12 אחורי; שלדת ארבע קורות; בלם משולש בדוושה אחת",
      "מנוע HongrunDa 1000W 50H; בקר Jusong 18 טרנזיסטורים; תיבת הילוכים משולבת 160 צפה מלאה; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגי פלדה במומנט גבוה 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה 420; שלדה יצוקה בקשה אחת",
      "מנוע HongrunDa 1000W; בקר Jusong 18 טרנזיסטורים; תיבת הילוכים משולבת 160 צפה מלאה; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגי פלדה במומנט גבוה 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה 420",
      "מנוע HongrunDa 1000W 50H; שני בקרי Jusong 18 טרנזיסטורים; תיבת הילוכים משולבת 160 צפה מלאה; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגי פלדה במומנט גבוה 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה 500",
      "מנוע HongrunDa 1500W; בקר 24 טרנזיסטורים; תיבת הילוכים משולבת 180 צפה מלאה; בולם זעזועים 43 מ\"מ עם קפיץ חיצוני; צמיגי פלדה שטוחי ראש במומנט גבוה 400-12 קדמי ו-450-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה; שלוש דלתות בגובה שווה",
      "מנוע HongrunDa 1500W; בקר 24 טרנזיסטורים; תיבת הילוכים משולבת 180 צפה מלאה; בולם זעזועים 43 מ\"מ עם קפיץ חיצוני; צמיגי פלדה שטוחי ראש במומנט גבוה 400-12 קדמי ו-450-12 אחורי; בלם משולש בדוושה אחת; ליבת דלת וקרקעית פלדה; שלוש דלתות בגובה שווה",
      "מנוע HongrunDa 1000W; בקר 18 טרנזיסטורים; תיבת הילוכים משולבת 160; בולם זעזועים 37 מ\"מ עם קפיץ חיצוני; צמיגים 375-12 קדמי ו-400-12 אחורי; בלם משולש בדוושה אחת; ארגז מטען כבד עם ליבת דלת וקרקעית פלדה"
    ],
    note: { "": "", "可加装简易棚": "סככה פשוטה זמינה כאופציה", "450锰钢门芯加150    500锰钢门芯加180": "ליבת דלת פלדת מנגן 450: +150; ליבת דלת פלדת מנגן 500: +180" }
  }
};
const OFFER_I18N = {};
if (typeof BIKES_OFFER !== 'undefined') {
  Object.keys(OFFER_L10N).forEach(lang => {
    OFFER_I18N[lang] = {};
    BIKES_OFFER.forEach(p => {
      const key = OFFER_CFG_KEY[p.model];
      const cfgList = OFFER_L10N[lang].cfg;
      const noteMap = OFFER_L10N[lang].note || {};
      OFFER_I18N[lang][p.model] = {
        config: (key !== undefined && cfgList[key]) ? cfgList[key] : p.config,
        note: Object.prototype.hasOwnProperty.call(noteMap, p.note) ? noteMap[p.note] : p.note
      };
    });
  });
}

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
  "72V / 1,500W / 2,000W / 3,000W": "72V / 1,500W / 2,000W / 3,000W",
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

// ---------- 特惠三轮车中文型号 → 拉丁型号（非中文界面显示） ----------
const OFFER_NAME_LATIN = {
  "吉利110一代":"Jili 110 Gen 1", "吉利110":"Jili 110", "吉祥110":"Jixiang 110",
  "爬坡王130":"Hill King 130", "爬坡王150":"Hill King 150", "爬坡王160":"Hill King 160",
  "幻神130":"Phantom 130", "幻神150":"Phantom 150", "幻神160":"Phantom 160",
  "幻影130":"Shadow 130", "幻影150":"Shadow 150", "幻影160":"Shadow 160",
  "利剑150":"Sword 150", "威龙150":"Dragon 150", "威龙160":"Dragon 160",
  "战舰150":"Warship 150", "战舰160":"Warship 160", "战马160":"Warhorse 160",
  "战神二代160":"War God II 160", "战狼160自卸":"Wolf 160 Tipper",
  "霸王龙160自卸":"Tyranno 160 Tipper", "霸道180":"Badao 180",
  "威龙180":"Dragon 180", "威卡160":"Weika 160"
};
function offerName(model, lang) {
  // 两轮车（含货运）：中文界面显示中文名，其他语言显示拼音/拉丁名
  const pools = [];
  if (typeof BIKES_2W !== 'undefined') pools.push(BIKES_2W);
  if (typeof BIKES_2W_CARGO !== 'undefined') pools.push(BIKES_2W_CARGO);
  for (let i = 0; i < pools.length; i++) {
    const hit = pools[i].find(x => x.model === model);
    if (hit) return (lang === 'zh' && hit.cn) ? hit.cn : hit.model;
  }
  if (!lang || lang === 'zh') return model;
  return OFFER_NAME_LATIN[model] || model;
}
