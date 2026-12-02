import type { RegionalGuide } from './nearby-guides';

export const regionalVisitGuides: Readonly<Record<string, RegionalGuide>> = {
  "skutustadagigar": {
    source: "https://www.visitmyvatn.is/is/afthreying/arstidir/hiking-routes",
    en: {
      access: "Daylight on open crater trails",
      fees: "Read parking signs at the visitor approach.",
      stay: "Stay near Skútustaðir for an early walk on the south shore.",
      route: [
        "Start at the Skútustaðir trail map.",
        "Follow a signed loop past the low crater rims and pause where the pond and crater line overlap.",
        "Return along the signed path before driving to the east shore.",
      ],
      notes: "Stay on paths around nesting birds and soft crater slopes.",
      services: "Plan a toilet and food stop in Skútustaðir before continuing.",
      faq: [
        ["Why are some craters grass-covered?","Vegetation makes the low rims easier to pick out against the shores and ponds."],
        ["What if I only have a short stop?","Choose the shortest open loop from the entrance map."],
      ],
    },
    zh: {
      access: "白天沿开放的火山口步道游览",
      fees: "在入口查看停车提示。",
      stay: "住在 Skútustaðir，早晨可先走米湖南岸。",
      route: [
        "从 Skútustaðir 入口的步道图开始。",
        "沿标识环线经过低矮的火山口，在水塘与火山口连成一线的地方停看。",
        "沿有标识的步道返回，再开车去米湖东岸。",
      ],
      notes: "沿步道走，避开筑巢鸟类和松软边坡。",
      services: "继续行程前，可在 Skútustaðir 安排如厕和餐食。",
      faq: [
        ["为什么有些火山口长着草？","草皮让低矮的口缘更容易从湖岸和水塘间辨认出来。"],
        ["只有短暂停留怎么选？","在入口地图上选最短的开放环线。"],
      ],
    },
  },
  "hofdi": {
    source: "https://www.visitmyvatn.is/static/files/kortMyvatn/visitmyvatnbordkort2024a3.pdf#page=2",
    en: {
      access: "Daylight on open woodland paths",
      fees: "Follow signs at the Höfði visitor parking area.",
      stay: "Stay on Mývatn’s east side if you also plan to visit Dimmuborgir.",
      route: [
        "Set out from the signed Höfði entrance.",
        "Follow the woodland path to a permitted lakeside outlook and look for lava rising from the water.",
        "Return to the junction before deciding whether to add Kálfaströnd.",
      ],
      notes: "Keep off slippery rocks by the lake and give waterbirds room.",
      services: "Fill your water bottle before leaving Reykjahlíð.",
      faq: [
        ["Is Kálfaströnd part of the same short stop?","It can be a separate extension, so check the route and return options at the junction."],
        ["Where are the best landscape details?","Look across the shore for lava formations against the open water."],
      ],
    },
    zh: {
      access: "白天沿开放的林地步道游览",
      fees: "在 Höfði 停车区遵守标识。",
      stay: "还打算去 Dimmuborgir，可住米湖东岸。",
      route: [
        "从有标识的 Höfði 入口出发。",
        "沿林间步道走到可停留的湖边观景处，看水面上突起的熔岩。",
        "返回岔路口，再决定要不要加走 Kálfaströnd。",
      ],
      notes: "避开湖边湿滑的岩石，与水鸟保持距离。",
      services: "离开雷恰利兹前带足饮水。",
      faq: [
        ["Kálfaströnd 也算同一个短停点吗？","可作延伸路线，在岔路口先看路线和返程方式。"],
        ["哪里看地貌细节最清楚？","沿岸找一个开阔角度，看湖水衬托下的熔岩。"],
      ],
    },
  },
  "storagja": {
    en: {
      access: "Make a daylight surface visit when the approach is open",
      fees: "Use signed village parking.",
      stay: "Stay in Reykjahlíð for a short walk from the village.",
      route: [
        "Start in Reykjahlíð and find the signed approach.",
        "Look along the surface crack from firm ground and notice how narrow the walls are.",
        "Return to the village or continue on a separately planned, marked route.",
      ],
      notes: "Keep away from the edge and out of the water.",
      services: "Use the village for food and toilets before walking.",
      faq: [
        ["What can I see from above?","The long surface crack and steep walls are visible without a descent."],
        ["Can I combine it with Grjótagjá?","Yes. Check the marked connection before deciding between walking and driving."],
      ],
    },
    zh: {
      access: "白天从开放的地表通道游览",
      fees: "使用村内有标识的停车位。",
      stay: "住在雷恰利兹，方便从村里步行。",
      route: [
        "从雷恰利兹找有标识的入口。",
        "在稳固的地面看地表裂缝，留意两侧岩壁相距多近。",
        "返回村内，或沿事先查好的标记步道继续。",
      ],
      notes: "远离裂隙边缘，不要下水。",
      services: "步行前可在村里安排餐食和如厕。",
      faq: [
        ["留在地面能看到什么？","不用下去也能看见细长的地表裂缝和陡峭岩壁。"],
        ["可以顺路去 Grjótagjá 吗？","可以。先核对标记步道，再决定步行还是开车。"],
      ],
    },
  },
  "reykjahlid-church": {
    en: {
      access: "View the exterior in daylight and follow church notices for interior access",
      fees: "Use existing village parking and respect service notices.",
      stay: "Stay in Reykjahlíð if the church is the first stop of your Mývatn day.",
      route: [
        "Approach from the village on public paths.",
        "Look at the church and the surrounding terrain from outside the churchyard paths.",
        "Continue to the village before starting the lake itinerary.",
      ],
      notes: "Keep voices low near graves and give services priority.",
      services: "Arrange food and toilets in the village.",
      faq: [
        ["Where should I start if I want to understand the lava story?","Look across the church grounds towards the surrounding lava terrain, then read any on-site interpretation."],
        ["Can I take interior photos?","If the church is open, ask or follow the posted photography guidance."],
      ],
    },
    zh: {
      access: "白天看教堂外观，内部开放以教堂公告为准",
      fees: "使用村内现有停车位，留意礼拜告示。",
      stay: "想把教堂排作米湖行程第一站，可住雷恰利兹。",
      route: [
        "从村内沿公共通道步行前往。",
        "在院内通道观察教堂与周围地势。",
        "先回村内，再开始米湖行程。",
      ],
      notes: "在墓地附近保持安静，礼拜活动优先。",
      services: "可在村里安排餐食和如厕。",
      faq: [
        ["想了解熔岩故事，从哪里开始看？","从教堂周边望向熔岩地形，再看现场解说。"],
        ["可以拍内部吗？","如教堂开放，先询问或看现场摄影提示。"],
      ],
    },
  },
  "sigurgeir-bird-museum": {
    source: "https://www.northiceland.is/en/service/birds-museum-sigurgeir",
    en: {
      access: "Check the museum’s seasonal opening before leaving",
      fees: "Ask the museum for the current admission price.",
      stay: "Stay around Reykjahlíð or the northern lakeshore for easy access to Ytri-Neslönd.",
      route: [
        "Drive to Ytri-Neslönd and start at the museum reception.",
        "Compare waterbirds and eggs, then look for the separate fishing-tool display.",
        "Use what you learned to identify birds from a permitted shore viewpoint.",
      ],
      notes: "Use binoculars by the lake and keep clear of nesting areas.",
      services: "Combine the visit with a food stop in Reykjahlíð.",
      faq: [
        ["Is this mainly a birdwatching hide?","Start indoors with the collection, then use public viewpoints for live birdwatching."],
        ["What should children look for first?","Compare the shape of bills, feet and eggs before looking for those features outdoors."],
      ],
    },
    zh: {
      access: "从住宿地出发前先确认博物馆季节开放时间",
      fees: "向博物馆查询当期票价。",
      stay: "住在雷恰利兹或米湖北岸，前往 Ytri-Neslönd 比较方便。",
      route: [
        "开车到 Ytri-Neslönd，从博物馆接待处开始。",
        "先对比水鸟和鸟蛋，再去看单独展出的捕鱼工具。",
        "到允许停留的湖岸观景点，用刚学到的特征辨认鸟类。",
      ],
      notes: "用望远镜观察，避开鸟类繁殖地。",
      services: "可把这站和雷恰利兹用餐安排在一起。",
      faq: [
        ["这里主要是观鸟棚吗？","先看室内收藏，再到公共观景点观察野生鸟类。"],
        ["带孩子先看什么？","先比较鸟喙、脚和蛋的形状，再到户外找这些特征。"],
      ],
    },
  },
  "earth-lagoon": {
    en: {
      access: "Confirm the operating schedule and available entry slots with the baths",
      fees: "Paid admission. Check booking categories and inclusions on the operator’s site.",
      stay: "Stay in Reykjahlíð to keep the return journey short after an evening soak.",
      route: [
        "Arrive for the slot on your booking and check in at reception.",
        "Use the changing and shower areas as directed, then make your way to the pools.",
        "Leave time to change before heading back to the lake or your accommodation.",
      ],
      notes: "Follow the baths’ rules and take a break if you feel too warm.",
      services: "Check whether your booking includes a towel or bring one.",
      faq: [
        ["Should I book before driving over?","Check available times first, especially if you want to fit bathing between two other stops."],
        ["What should I pack?","Bring swimwear and check the operator’s towel and locker information."],
      ],
    },
    zh: {
      access: "先向浴场确认营业时间和可预约时段",
      fees: "需购票；票种和包含项目以运营方预约页为准。",
      stay: "想在傍晚泡浴后少开一段车，可住雷恰利兹。",
      route: [
        "按预约时段抵达并在接待处报到。",
        "按场内指引更衣淋浴，再前往浴池。",
        "预留更衣时间，再返回湖边或住宿点。",
      ],
      notes: "遵守浴场规则，感觉太热时先离池休息。",
      services: "确认订单是否含毛巾，或自己带一条。",
      faq: [
        ["要先预约再开车过去吗？","先查可用时段，尤其是想把泡浴夹在两站之间时。"],
        ["要带什么？","带泳衣，并先查看浴场的毛巾和储物柜说明。"],
      ],
    },
  },
  "lofthellir": {
    en: {
      access: "Access is arranged through a guided tour",
      fees: "Tour fees and meeting instructions come from the booked operator.",
      stay: "Stay near the meeting point named in your booking, commonly in the Mývatn area.",
      route: [
        "Meet the guide at the location on your booking.",
        "Follow the guided transfer and approach across the lava terrain.",
        "Enter and leave with the guide and respect photography restrictions.",
      ],
      notes: "Ask the operator about mobility, age limits and equipment for cold, confined ground.",
      services: "Arrange food, toilets and water before meeting the guide.",
      faq: [
        ["Where should I drive on the morning of my tour?","Use the meeting instructions in the booking rather than the cave pin."],
        ["Will regular trainers be enough?","Ask your booked operator for footwear requirements and what equipment it supplies."],
      ],
    },
    zh: {
      access: "通过预约向导团安排游览",
      fees: "团费和集合指引以所订运营方的通知为准。",
      stay: "住在订单标明的集合点附近，一般可从米湖一带安排。",
      route: [
        "按订单地址和向导集合。",
        "随向导乘车，再沿指定路线穿过熔岩地。",
        "跟随向导进出洞穴，并遵守摄影限制。",
      ],
      notes: "出发前向运营方确认行动能力、年龄与寒冷狭窄环境所需装备。",
      services: "与向导集合前先安排餐食、如厕和饮水。",
      faq: [
        ["参团当天应该开车去哪里？","按订单上的集合指引走，洞穴地图定位用来了解地理位置。"],
        ["普通运动鞋够用吗？","向所订运营方确认鞋子要求和会发放的装备。"],
      ],
    },
  },
  "stora-viti": {
    en: {
      access: "Daylight when the Krafla road and marked crater approach are open",
      fees: "Check any parking terms at the crater lot.",
      stay: "Base yourself in Reykjahlíð for the Krafla access road.",
      route: [
        "Approach via the Krafla road and look for the Víti car park.",
        "Use the permitted viewpoint above the lake. Continue around the rim only where open and safe.",
        "Return to the same lot before driving to Leirhnjúkur’s separate trailhead.",
      ],
      notes: "Stay back from the rim in wind, snow or poor visibility.",
      services: "Refill water and check the roads before leaving Reykjahlíð.",
      faq: [
        ["Can I see the lake without circling the crater?","The signed viewing area is a shorter option when it is open."],
        ["Which Víti should I search for?","Search for Stóra-Víti at Krafla to distinguish it from the crater at Askja."],
      ],
    },
    zh: {
      access: "克拉夫拉道路和标记步道开放时，在白天前往",
      fees: "在火山口停车区查看收费提示。",
      stay: "住雷恰利兹可方便上克拉夫拉进山道路。",
      route: [
        "沿克拉夫拉道路寻找 Víti 停车区。",
        "在允许到达的观景点俯瞰湖面，只有口缘步道开放且路况合适时才继续。",
        "原路回到停车区，再驾车前往独立的 Leirhnjúkur 登山口。",
      ],
      notes: "大风、积雪或能见度差时远离口缘。",
      services: "从雷恰利兹出发前补水并查看道路信息。",
      faq: [
        ["可以不绕火山口就看到湖吗？","观景区开放时，可走到有标识的观景区短停。"],
        ["地图上该搜哪个 Víti？","搜索克拉夫拉的 Stóra-Víti，可与 Askja 的同名火山口区分。"],
      ],
    },
  },
  "leirhnjukur": {
    en: {
      access: "Use open marked paths in daylight",
      fees: "Check terms at the Leirhnjúkur lot.",
      stay: "Stay in Reykjahlíð for a flexible start to Krafla.",
      route: [
        "Start at the signed Leirhnjúkur lot.",
        "Follow the marked route to the first geothermal views, then assess the signed continuation across lava.",
        "Return along the marked route if fog or steam masks the trail.",
      ],
      notes: "Never step on steaming ground or shortcut across lava.",
      services: "Bring water and spare layers from Reykjahlíð.",
      faq: [
        ["Can I walk straight to a colourful vent?","Stay on the marked route and use zoom from a permitted point."],
        ["What makes this stop different from Hverir?","The Krafla lava flows add broad, dark surfaces alongside the geothermal features."],
      ],
    },
    zh: {
      access: "白天沿开放的标记步道游览",
      fees: "在 Leirhnjúkur 停车区查看现场收费提示。",
      stay: "住雷恰利兹可按天气灵活安排克拉夫拉行程。",
      route: [
        "从有标识的 Leirhnjúkur 停车区出发。",
        "沿标记线路抵达第一处地热观景处，再判断要不要继续沿标识穿过熔岩区。",
        "如果雾或蒸汽遮住步道，沿标记线路返回。",
      ],
      notes: "别踩冒蒸汽的地面，也别从熔岩上抄近道。",
      services: "从雷恰利兹带足饮水和备用衣物。",
      faq: [
        ["看到彩色喷口可以直接走过去吗？","留在标记步道内，在允许停留的位置用长焦拍摄。"],
        ["它和赫维尔有什么不同？","除了地热现象，这里还有克拉夫拉留下的大片深色熔岩。"],
      ],
    },
  },
  "krafla-visitor-centre": {
    source: "https://www.landsvirkjun.com/visit",
    en: {
      access: "Landsvirkjun lists the centre as closed for winter 2026–27",
      fees: "Check the operator’s visitor page for admission arrangements after reopening.",
      stay: "Stay near Reykjahlíð for other Krafla stops while the exhibition is closed.",
      route: [
        "Check Landsvirkjun’s notice before driving to the power station.",
        "When the exhibition is open, follow the visitor signs and start with the geothermal displays.",
        "If the centre is closed, visit only the public outdoor routes that are open.",
      ],
      notes: "Industrial roads and facilities can have separate access restrictions.",
      services: "Use Reykjahlíð for meals and toilets if the centre is closed.",
      faq: [
        ["Can I enter the station itself?","Follow the signs for the public exhibition. Industrial areas have their own restrictions."],
        ["What can I still see when the centre is closed?","Check separate road and trail notices for Víti and Leirhnjúkur."],
      ],
    },
    zh: {
      access: "Landsvirkjun 公告显示，游客中心在 2026 至 2027 年冬季关闭",
      fees: "重新开放后的入场安排以运营方游客页面为准。",
      stay: "展览关闭期间，可住雷恰利兹，安排其他克拉夫拉景点。",
      route: [
        "前往电站前先查 Landsvirkjun 公告。",
        "展览开放时，按游客标识进入，先看地热主题展陈。",
        "中心关闭时，只去当天开放的公共户外步道。",
      ],
      notes: "工业道路与设施可能另有通行限制。",
      services: "中心关闭时，在雷恰利兹安排餐食和如厕。",
      faq: [
        ["可以进入电站内部吗？","按公共展览的标识参观，工业区域有独立限制。"],
        ["中心关闭还有什么可看？","分别查看 Víti 和 Leirhnjúkur 的道路与步道公告。"],
      ],
    },
  },
  "dettifoss": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Daylight and an open approach road",
      fees: "Use the parking signed for your chosen bank.",
      stay: "Stay near Mývatn or Ásbyrgi depending on the rest of your canyon itinerary.",
      route: [
        "Choose the west or east bank before departure. Check the road and trail on that side.",
        "Walk from that bank’s car park to its signed viewpoints.",
        "Return by the same trail or add Selfoss from the same bank if the connecting path is open.",
      ],
      notes: "Use shoes with grip. Keep away from cliff edges and wet rock.",
      services: "Carry water and check current facilities on your chosen side.",
      faq: [
        ["Can I cross the river here?","There is no crossing at the falls. Make the bank decision before you drive in."],
        ["What changes when the wind picks up?","Spray can reduce visibility and make viewing paths wet, so give yourself room to turn back."],
      ],
    },
    zh: {
      access: "白天前往，进山道路须开放",
      fees: "使用所选河岸有标识的停车场。",
      stay: "住米湖还是 Ásbyrgi，可按其余峡谷行程来定。",
      route: [
        "出发前选西岸或东岸，核对该侧道路和步道。",
        "从同一岸的停车场步行到标记观景点。",
        "沿原路返回；同岸连接步道开放时，可加走 Selfoss。",
      ],
      notes: "穿防滑鞋，远离崖边和湿岩。",
      services: "带足饮水，提前查所选河岸当日设施。",
      faq: [
        ["这里可以跨河吗？","瀑布处没有跨河通道，开进峡谷前先选定河岸。"],
        ["起风时有什么变化？","水雾可能降低能见度、打湿观景步道，要留出原路返回的余地。"],
      ],
    },
  },
  "selfoss-waterfall": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Daylight on the open same-bank path upstream of Dettifoss",
      fees: "Park at the relevant Dettifoss trailhead.",
      stay: "Stay in Mývatn or Ásbyrgi based on the bank and other stops you choose.",
      route: [
        "Start at a Dettifoss car park and find signed Selfoss directions on the same bank.",
        "Walk upstream to the permitted overlook and scan the line of smaller cascades.",
        "Return via the marked path. Allow time for both falls and the walk back.",
      ],
      notes: "Give the river lip and loose wet stones plenty of space.",
      services: "Plan toilets and water before the walk.",
      faq: [
        ["Is this the town of Selfoss?","Search for Selfoss waterfall in Jökulsárgljúfur, upstream of Dettifoss."],
        ["How does it look different from Dettifoss?","Its cascades spread across several ledges, so a wider frame shows the shape better."],
      ],
    },
    zh: {
      access: "白天沿黛提瀑布上游开放的同岸步道前往",
      fees: "在对应河岸的 Dettifoss 登山口停车。",
      stay: "按所选河岸及其他行程，住米湖或 Ásbyrgi。",
      route: [
        "从黛提瀑布停车场出发，在同一岸找 Selfoss 指路牌。",
        "沿上游走到允许停留的观景点，观察一长列分段跌水。",
        "沿标记步道返回，为两座瀑布和返程都留出时间。",
      ],
      notes: "远离河岸边缘和松动或湿滑的岩石。",
      services: "步行前安排好如厕和饮水。",
      faq: [
        ["这是冰岛南部的 Selfoss 镇吗？","请搜索黛提瀑布上游、Jökulsárgljúfur 峡谷里的 Selfoss 瀑布。"],
        ["它与黛提瀑布看起来有什么区别？","这里的跌水散布在多段岩沿上，用广角更容易看清整体形状。"],
      ],
    },
  },
  "hafragilsfoss": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Use open signed viewpoints in daylight",
      fees: "Park at the signed viewpoint for your chosen approach.",
      stay: "Stay near the canyon’s north entrance if continuing to Ásbyrgi.",
      route: [
        "Check the national park’s route information before choosing an approach.",
        "From a signed overlook, look first at the waterfall, then downstream along the canyon walls.",
        "Return to the car park without attempting an unmarked descent.",
      ],
      notes: "Avoid steep trails and unstable cliff edges in poor conditions.",
      services: "Carry water from your previous service stop.",
      faq: [
        ["Can I see the canyon without going down to the river?","Yes. Use a signed high viewpoint when the route is open."],
        ["Should I use the same parking as Dettifoss?","Check the park map for your chosen approach. The waterfall overlooks are separate destinations."],
      ],
    },
    zh: {
      access: "白天前往开放且有标识的观景点",
      fees: "按所选进路停在有标识的观景停车区。",
      stay: "还要去 Ásbyrgi，可住峡谷北入口附近。",
      route: [
        "先查国家公园线路，再决定从哪一侧抵达。",
        "从标记观景点先看瀑布，再顺着下游观察峡谷岩壁。",
        "原路返回停车场，避免尝试没有标识的下切线路。",
      ],
      notes: "天气不佳时避开陡径和不稳的崖边。",
      services: "在上一处有设施的停靠点备好饮水。",
      faq: [
        ["可以不下到河边就看到峡谷吗？","可以，路线开放时可用有标识的高处观景点。"],
        ["该用黛提瀑布的停车场吗？","先查公园地图并选好进路。两处的瀑布观景点各有位置。"],
      ],
    },
  },
  "asbyrgi": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Check park advisories and use open trails in daylight",
      fees: "Park at the trailhead for your chosen canyon walk.",
      stay: "Stay near Ásbyrgi for an early start or in Húsavík for a wider choice of services.",
      route: [
        "Start at Gljúfrastofa for the park map.",
        "Choose the low walk to Botnstjörn or a separately planned longer trail. Look up at the walls from the canyon floor.",
        "Return to the matching trailhead and leave the rim walks for suitable conditions.",
      ],
      notes: "Stick to the paths and avoid the base of cliffs where rock can fall.",
      services: "Check the visitor centre’s operating hours if you need facilities.",
      faq: [
        ["Where can I start with children?","The signed route to Botnstjörn is a short floor-level option when open."],
        ["Where should I look for the canyon’s shape?","The map shows the full horseshoe. From the floor, look along the wall rather than trying to see the whole shape at once."],
      ],
    },
    zh: {
      access: "先看公园公告，白天走开放步道",
      fees: "停在所选峡谷路线的登山口。",
      stay: "想早出发可住 Ásbyrgi 附近，想有更多设施可住胡萨维克。",
      route: [
        "先到 Gljúfrastofa 看公园地图。",
        "可选去 Botnstjörn 的峡谷底步道，长线路另行计划。走在谷底时抬头看崖壁。",
        "回到对应的步道入口，等天气和路况合适再走峡谷边缘。",
      ],
      notes: "沿标记步道走，避开可能落石的崖脚。",
      services: "需要设施时，提前查游客中心开放时间。",
      faq: [
        ["带孩子怎么起步？","开放时可走到 Botnstjörn 的峡谷底短步道。"],
        ["哪里看得出峡谷的形状？","地图能看出完整马蹄形，在谷底则沿整道崖壁观察轮廓。"],
      ],
    },
  },
  "botnstjorn": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Daylight on the signed Á1 path when open",
      fees: "Use the inner Ásbyrgi parking for the pond walk if the access road is open.",
      stay: "Ásbyrgi is convenient for the pond and other northern canyon walks.",
      route: [
        "Find the Á1 trail sign at the inner parking area.",
        "Walk through the woodland to the pond outlook and watch for reflections or waterbirds.",
        "Use the marked return to the same lot.",
      ],
      notes: "Stay on the trail and give the pond shore and birds space.",
      services: "Check Gljúfrastofa’s opening before relying on visitor facilities.",
      faq: [
        ["How far is the park’s Á1 walk?","The park lists the walk at about 1 km."],
        ["Is this the same as the rim walk?","The pond walk stays on the canyon floor."],
      ],
    },
    zh: {
      access: "Á1 开放时，在白天沿标识游览",
      fees: "进路开放时，使用 Ásbyrgi 峡谷内侧的水塘步道停车场。",
      stay: "住 Ásbyrgi 方便安排水塘与峡谷北部步道。",
      route: [
        "在内侧停车场找 Á1 步道标识。",
        "穿过林地走到水塘观景处，留意倒影和水鸟。",
        "沿指示返回同一停车场。",
      ],
      notes: "沿步道走，给水塘岸边和鸟类留出空间。",
      services: "需要使用设施时，先查 Gljúfrastofa 开放时间。",
      faq: [
        ["国家公园的 Á1 路线有多长？","公园标示约 1 公里。"],
        ["和峡谷口缘步道是同一条吗？","水塘步道沿峡谷底部行走。"],
      ],
    },
  },
  "hljodaklettar": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Use open Vesturdalur paths in daylight",
      fees: "Use the Vesturdalur trailhead parking.",
      stay: "Stay near Ásbyrgi or plan Vesturdalur as a day trip from Húsavík.",
      route: [
        "At Vesturdalur find the V2 trail signs.",
        "Follow the marked path and compare the changing angles of the basalt columns near the Trollið formation.",
        "Return to the trailhead unless you planned the longer signed extension.",
      ],
      notes: "Avoid climbing columns and watch for loose rocks.",
      services: "Bring water before taking the drive into Vesturdalur.",
      faq: [
        ["Which route should I pick for the Echo Rocks?","Look for V2 at the Vesturdalur trailhead."],
        ["What should I photograph besides the full cliffs?","From the path, use a tighter frame for the curved or radiating column patterns."],
      ],
    },
    zh: {
      access: "白天走 Vesturdalur 开放步道",
      fees: "使用 Vesturdalur 登山口停车区。",
      stay: "可住 Ásbyrgi 附近，或从胡萨维克安排一日游。",
      route: [
        "在 Vesturdalur 找 V2 步道标识。",
        "沿标记线路前进，在 Trollið 岩体附近比较不同角度的玄武岩柱。",
        "返回登山口，只有事先安排好才继续走较长的标记线路。",
      ],
      notes: "别攀爬岩柱，留意松动岩石。",
      services: "开车进入 Vesturdalur 前带好饮水。",
      faq: [
        ["想看回声岩该走哪条？","在 Vesturdalur 登山口找 V2。"],
        ["除了整道崖壁，还能拍什么？","在步道上用紧凑构图取弧形或放射状岩柱。"],
      ],
    },
  },
  "raudholar": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Daylight when the exposed V4 route is open",
      fees: "Park at the signed Vesturdalur trailhead.",
      stay: "Base yourself near Ásbyrgi for more flexibility around weather.",
      route: [
        "Use the Vesturdalur trail map to find V4.",
        "Follow the marked circuit to the red deposits and viewpoints. Pause where dark basalt makes the colour contrast clear.",
        "Follow the signed return rather than making a shortcut across loose slopes.",
      ],
      notes: "The hill is exposed. Turn back if wind or footing makes it hard to stay on the path.",
      services: "Carry water and weatherproof layers from your last service stop.",
      faq: [
        ["Is this the red hill near Reykjavík?","Search for Rauðhólar in Vesturdalur, Jökulsárgljúfur."],
        ["What if I want a shorter outing?","Use the separate marked Echo Rocks route if it is open."],
      ],
    },
    zh: {
      access: "开阔的 V4 步道开放时，在白天游览",
      fees: "停在 Vesturdalur 有标识的步道入口。",
      stay: "住 Ásbyrgi 附近，方便按天气调整。",
      route: [
        "从 Vesturdalur 步道地图找 V4。",
        "沿标识环线走到红色地层和观景处，留意深色玄武岩衬托出的颜色反差。",
        "沿指示返回，不从松散坡面抄近路。",
      ],
      notes: "山坡开阔，风大或脚下不稳时就原路折返。",
      services: "在上一个有设施的地方准备饮水和防风雨衣物。",
      faq: [
        ["这是雷克雅未克旁的红山吗？","请搜 Jökulsárgljúfur 峡谷 Vesturdalur 的 Rauðhólar。"],
        ["想走短一些怎么办？","如果开放，可选独立的回声岩标记步道。"],
      ],
    },
  },
  "karl-og-kerling": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Daylight on the open V5 approach",
      fees: "Use parking indicated on the Vesturdalur trail map.",
      stay: "Stay near the north canyon if visiting Vesturdalur and Ásbyrgi on separate days.",
      route: [
        "Locate V5 on the park map before you start.",
        "Follow the designated trail to the viewpoint and pick out both rock figures against the canyon.",
        "Return along the marked approach and leave time for the drive out.",
      ],
      notes: "Stay behind cliff-edge boundaries and keep to signed paths.",
      services: "Pack water and use facilities before taking the canyon roads.",
      faq: [
        ["How long should I allow for the walk?","The park lists V5 at about one hour, with distance depending on the approach."],
        ["Do I need to climb the rocks?","Both silhouettes are best identified from a signed viewpoint."],
      ],
    },
    zh: {
      access: "白天走开放的 V5 进路",
      fees: "按 Vesturdalur 步道图指示停车。",
      stay: "想分两天游览 Vesturdalur 和 Ásbyrgi，可住峡谷北部。",
      route: [
        "出发前在公园地图上找到 V5。",
        "沿指定步道到观景点，对着峡谷背景找出两座人形岩柱。",
        "沿标识返回，为驾车离开峡谷留出时间。",
      ],
      notes: "别越过崖缘边界，沿标志步道走。",
      services: "走峡谷道路前先带水并使用设施。",
      faq: [
        ["步行要留多少时间？","国家公园标示 V5 约 1 小时，距离随选用的进路略有差异。"],
        ["需要攀岩才能看到吗？","从标记观景点最容易辨认两座岩柱的轮廓。"],
      ],
    },
  },
  "holmatungur": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Walk the open H1 route in daylight",
      fees: "Use the signed Hólmatungur trailhead parking.",
      stay: "Stay around Ásbyrgi or Mývatn according to your next drive.",
      route: [
        "Find H1 at the Hólmatungur trailhead.",
        "Follow the circuit and pause at marked views of the vegetation and streams.",
        "Return via the signed loop and decide separately whether to add Katlar.",
      ],
      notes: "Keep away from wet banks and use marked stream crossings.",
      services: "Bring water and food from your last service stop.",
      faq: [
        ["How long is the H1 circuit?","The park lists it at about 4.5 km."],
        ["Do I need to add the Katlar trail?","H1 works on its own. Katlar is a separate and more demanding branch."],
      ],
    },
    zh: {
      access: "白天走开放的 H1 线路",
      fees: "使用 Hólmatungur 有标识的步道停车区。",
      stay: "按下一段车程，选择住 Ásbyrgi 或米湖一带。",
      route: [
        "在 Hólmatungur 登山口找 H1。",
        "沿环线前进，在标记观景处看植被和溪流。",
        "循环线标识返回，再单独决定要不要去 Katlar。",
      ],
      notes: "远离湿滑岸边，在有标识的过溪处通行。",
      services: "在上一个有设施的停靠点准备水和食物。",
      faq: [
        ["H1 环线多长？","国家公园标示约 4.5 公里。"],
        ["必须加走 Katlar 吗？","H1 本身就能走成一圈，Katlar 是另一段较难的支线。"],
      ],
    },
  },
  "katlar": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Use the open H2 route only when footing and visibility are suitable",
      fees: "Start from the signed Hólmatungur parking area.",
      stay: "Stay near Ásbyrgi if combining short routes in the northern canyon.",
      route: [
        "At Hólmatungur, confirm H2 is open and read the route grading.",
        "Follow the marked branch to a permitted lookout over the narrowing river.",
        "Return along the same path before deciding whether to walk H1.",
      ],
      notes: "The park grades H2 challenging. Stay off wet river ledges and turn back if the path is in poor condition.",
      services: "Carry water and use facilities before driving into the area.",
      faq: [
        ["How far is H2?","The park lists it at about 2 km and grades it challenging."],
        ["What should I choose if I want gentler terrain?","Consider the separate H1 Hólmatungur circuit if it is open."],
      ],
    },
    zh: {
      access: "H2 开放且脚下路况、能见度合适时再走",
      fees: "从有标识的 Hólmatungur 停车区出发。",
      stay: "还会串走峡谷北部短步道，可住 Ásbyrgi 附近。",
      route: [
        "在 Hólmatungur 确认 H2 开放并看难度标识。",
        "沿标记支线走到允许停留的观景点，看河道如何收窄。",
        "原路返回，再决定是否加走 H1。",
      ],
      notes: "公园将 H2 列为较难线路。避开湿滑河沿，路面不佳就折返。",
      services: "进山前准备饮水并使用设施。",
      faq: [
        ["H2 有多长？","国家公园标示约 2 公里，难度较高。"],
        ["想走平缓一些怎么选？","开放时可考虑独立的 H1 Hólmatungur 环线。"],
      ],
    },
  },
  "gljufrastofa": {
    source: "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur",
    en: {
      access: "Check national park seasonal visitor-centre hours",
      fees: "Ask the park about current charges for any separately booked activities.",
      stay: "Stay at Ásbyrgi for early walks or in Húsavík for town services.",
      route: [
        "Stop at the visitor centre before starting your canyon walk.",
        "Ask staff about road access, trail conditions and which walks fit your time.",
        "Use the map to drive or walk to the actual trailhead for the chosen route.",
      ],
      notes: "Trail and road conditions can change after the centre closes. Check the park notices too.",
      services: "Use the centre as an orientation stop before heading to remote trailheads.",
      faq: [
        ["Can I just go straight to the pond?","Use the inner trail parking for Botnstjörn when open. Gljúfrastofa is useful for maps and current advice."],
        ["What should I ask the staff?","Ask about your intended road, the walk’s surface and how to return to your chosen car park."],
      ],
    },
    zh: {
      access: "查看国家公园公布的游客中心季节开放时间",
      fees: "另行预约的活动如需付费，向公园问当期收费。",
      stay: "想早走步道可住 Ásbyrgi，需要城镇服务可住胡萨维克。",
      route: [
        "开始峡谷行程前先停游客中心。",
        "向工作人员问道路、步道状况和时间合适的路线。",
        "照地图驾车或步行到所选步道的实际入口。",
      ],
      notes: "中心关门后道路和步道状况仍可能变化，也要看公园公告。",
      services: "前往偏远登山口前，可在中心先弄清方向。",
      faq: [
        ["可以直接去水塘吗？","开放时可用 Botnstjörn 的内侧步道停车场。Gljúfrastofa 可提供地图和当日建议。"],
        ["到中心该问些什么？","问所选道路、步道路面，以及怎么回到计划使用的停车场。"],
      ],
    },
  },
  "husavik-whale-museum": {
    source: "https://www.hvalasafn.is/en/opnunartimi/",
    en: {
      access: "Check the museum’s date-specific opening schedule",
      fees: "Paid admission. Check current ticket categories on the museum website.",
      stay: "Stay near Húsavík harbour if you are pairing the museum with a boat trip.",
      route: [
        "Walk from the harbour to the museum entrance.",
        "Start with the skeleton displays and compare scale, then look at material about local whale watching.",
        "Return to the harbour with enough time for any booked departure.",
      ],
      notes: "Follow display barriers and photography rules.",
      services: "Allow time for food and a toilet stop in the harbour area before boarding a boat.",
      faq: [
        ["Is the museum a weather backup?","Yes, when open. It is an indoor visit with its own schedule."],
        ["What is a good detail to show children?","Compare the length and shape of the skeletons in the main displays."],
      ],
    },
    zh: {
      access: "查看博物馆按日期公布的开放时间",
      fees: "需购票，票种以博物馆网站为准。",
      stay: "要把博物馆和船游排在一起，可住胡萨维克港附近。",
      route: [
        "从港口步行到博物馆入口。",
        "先对比展出骨架的大小，再看本地观鲸相关展陈。",
        "返回港口，为已订船班留好报到时间。",
      ],
      notes: "遵守展品隔离和摄影规定。",
      services: "登船前可在港区安排用餐和如厕。",
      faq: [
        ["天气不好可以改来这里吗？","开放时可以，这是有独立开放时间的室内景点。"],
        ["带孩子重点看什么？","先对比主要展品中骨架的长度和形状。"],
      ],
    },
  },
  "geosea": {
    en: {
      access: "Check GeoSea’s operating hours and open booking times",
      fees: "Paid geothermal baths. Use the operator’s booking page for current rates.",
      stay: "Stay in Húsavík if you want an easy return after an evening session.",
      route: [
        "Use the Vitaslóð entrance and check in for your booked slot.",
        "Follow changing and shower instructions, then head to a pool with a bay view.",
        "Allow time to change before continuing to a meal or other harbour stops.",
      ],
      notes: "Take care on wet floors and respect the facility’s phone and photography rules.",
      services: "Bring swimwear and check towel rental before leaving town.",
      faq: [
        ["Is there a view without an evening slot?","The pools face the bay throughout the day. Visibility depends on weather."],
        ["Can I fit this in after whale watching?","Yes. Leave time between the boat’s expected return and the bath check-in."],
      ],
    },
    zh: {
      access: "查看 GeoSea 营业时间和可预约时段",
      fees: "地热海浴需购票，以运营方预约页的当期价格为准。",
      stay: "傍晚泡浴后想轻松返回，可住在胡萨维克。",
      route: [
        "从 Vitaslóð 入口抵达，按预约时段报到。",
        "按指引更衣淋浴，再到能看海湾的浴池。",
        "预留更衣时间，再去用餐或继续港区行程。",
      ],
      notes: "湿地板易滑，遵守场内手机和摄影规则。",
      services: "带泳衣，出发前查看毛巾租用方式。",
      faq: [
        ["不是傍晚时段也能看海吗？","浴池全天朝向海湾，视野随天气而变。"],
        ["观鲸后还能安排来这里吗？","可以，在预计靠岸时间与浴场报到之间留出余地。"],
      ],
    },
  },
  "husavik-church": {
    en: {
      access: "View the exterior in daylight. Follow parish notices for interior visits.",
      fees: "Use signed town parking and follow any admission rules for special events.",
      stay: "Stay near Húsavík harbour to walk between the church and museums.",
      route: [
        "Approach from the town centre on public sidewalks.",
        "Step back to compare the timber façades and the height of the tower.",
        "Follow the public streets downhill towards the harbour.",
      ],
      notes: "Give worshippers room and follow parish requests about interior photography.",
      services: "Plan food and toilets in the town centre.",
      faq: [
        ["Where is an easy exterior photo?","Use a public sidewalk with enough room to frame both the tower and the façade."],
        ["Can I plan around a service?","Check the parish calendar and arrange sightseeing outside services or private events."],
      ],
    },
    zh: {
      access: "白天看外观，内部参观以堂区公告为准",
      fees: "使用城镇有标识的停车位，特别活动按其入场规定。",
      stay: "住在胡萨维克港区，方便走访教堂和博物馆。",
      route: [
        "从镇中心沿公共人行道靠近教堂。",
        "往后退一些，对比木构立面和塔楼的高度。",
        "沿公共街道下坡走向港口。",
      ],
      notes: "给礼拜者留出空间，室内摄影遵从堂区安排。",
      services: "在镇中心安排餐食和如厕。",
      faq: [
        ["哪里容易拍好外观？","在人行道上找空间足够的地方，把塔楼和立面一起纳入。"],
        ["如何避开礼拜时间？","先看堂区日程，把参观排在礼拜或私人活动以外。"],
      ],
    },
  },
  "grenjadarstadur": {
    en: {
      access: "Check the museum’s seasonal opening",
      fees: "Check current museum admission and group arrangements.",
      stay: "Stay near Laugar or Húsavík if visiting several Aðaldalur stops.",
      route: [
        "Go to the museum reception before entering the turf farm.",
        "Compare the connected rooms and look at the wall and roof construction from permitted areas.",
        "Return outside to see how the entrances and rooflines fit the hillside.",
      ],
      notes: "Watch for low thresholds and leave turf roofs undisturbed.",
      services: "Check on-site facilities when planning a longer inland drive.",
      faq: [
        ["What makes the turf construction easy to spot?","Outside, look at the grass-covered roof and the contrasting timber fronts."],
        ["Can I view the rooms outside museum hours?","Plan interior viewing for a published opening or a confirmed group arrangement."],
      ],
    },
    zh: {
      access: "先查博物馆季节开放时间",
      fees: "查询当期入场票价和团队参观安排。",
      stay: "会走访 Aðaldalur 多处景点，可住 Laugar 或胡萨维克附近。",
      route: [
        "进草皮农舍前，先到博物馆接待处。",
        "比较相连的房间，并在允许停留的位置观察墙体与屋顶构造。",
        "回到室外看入口和屋顶线条怎样顺着山坡展开。",
      ],
      notes: "留心低矮门槛，不要踩上草皮屋顶。",
      services: "安排较长的内陆车程时，先查现场设施。",
      faq: [
        ["草皮结构最容易从哪里看出来？","在室外看覆草屋顶与木制正面的对比。"],
        ["闭馆后能看室内吗？","把室内参观安排在公布的开放时间，或事先确认的团队时段。"],
      ],
    },
  },
  "aldeyjarfoss": {
    source: "https://umferdin.is/en",
    en: {
      access: "Travel in daylight only when the access road and vehicle permissions allow",
      fees: "Use the signed parking area if you can legally reach it.",
      stay: "Stay near Goðafoss or Laugar for an early start in Bárðardalur.",
      route: [
        "Check the roads along Bárðardalur and the restrictions on the final highland approach.",
        "Use the permitted signed approach from the parking area to view the falls and basalt walls.",
        "Return by the same approved route before continuing your valley itinerary.",
      ],
      notes: "Stay away from the cliff edge and turn back if roads, rental terms or weather rule out access.",
      services: "Refuel and carry food and water before entering the upper valley.",
      faq: [
        ["Is this a quick detour from Goðafoss?","Budget separately for the valley drive, roadway conditions and the return."],
        ["What if my rental cannot take the last road?","Stop or change plans before the restricted section."],
      ],
    },
    zh: {
      access: "只在白天、道路开放且车型获准时前往",
      fees: "符合通行条件才开到有标识的停车区。",
      stay: "想早点进入 Bárðardalur，可住众神瀑布或 Laugar 附近。",
      route: [
        "先查谷地道路及最后一段高地道路的限制。",
        "从停车区沿允许通行的标识路线看瀑布与玄武岩壁。",
        "沿同一条获准路线返回，再继续山谷行程。",
      ],
      notes: "远离崖边。道路、租约或天气不允许时折返。",
      services: "开进上游山谷前先加油，带齐食物和饮水。",
      faq: [
        ["从众神瀑布绕过来很快吗？","为谷地道路、路况和回程单独预留时间。"],
        ["租车不能走最后一段怎么办？","在受限制路段前停下或调整行程。"],
      ],
    },
  },
  "vaglaskogur": {
    en: {
      access: "Visit in daylight when the forest approach is open",
      fees: "Follow the signs for your chosen forest access or campground.",
      stay: "Stay in Fnjóskadalur or near Akureyri if you want a woodland detour on the way west.",
      route: [
        "Start at an official forest entrance and read the local trail map.",
        "Choose a woodland path and, if connected by a public path, add a river or bridge view.",
        "Return to your original entrance or follow a signed loop.",
      ],
      notes: "Keep to established paths, especially on wet riverbanks.",
      services: "Check seasonal campground facilities before relying on them.",
      faq: [
        ["Where can I see the stone bridge?","Use the public approaches near the forest’s northern edge and stay off the carriageway."],
        ["What route works after rain?","Use an open, firm forest path and skip muddy riverbank sections."],
      ],
    },
    zh: {
      access: "林地入口开放时在白天游览",
      fees: "按所选林地入口或营地标识停车。",
      stay: "向西行程想加一段森林游览，可住 Fnjóskadalur 或阿克雷里附近。",
      route: [
        "从林地正式入口出发，先看现场步道图。",
        "选一条林间路线；如有公共通道相连，可加看河流或石桥。",
        "原路回入口，或按标识完成环线。",
      ],
      notes: "沿现有步道走，潮湿的河岸尤其要留意。",
      services: "依赖营地设施前先核对当季开放。",
      faq: [
        ["哪里能看到石桥？","走林地北缘附近的公共通道，别站在机动车道上。"],
        ["雨后适合走什么路线？","选开放且路面结实的林间步道，略过泥泞河岸。"],
      ],
    },
  },
};
