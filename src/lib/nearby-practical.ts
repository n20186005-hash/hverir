import type { AppLocale } from './site';

type PracticalCopy = {
  kind: string;
  start: string;
  distance: string;
  terrain: string;
  tip: string;
};

type PublishedDetails = Partial<Record<AppLocale, { hours?: string; price?: string }>> & {
  hoursUrl?: string;
  priceUrl?: string;
};

export const practicalInfo: Readonly<Partial<Record<string, Record<AppLocale, PracticalCopy>>>> = {
  "hverfjall": {
    "en": {
      "kind": "Volcanic crater and rim trail",
      "start": "North car park, east of Lake Mývatn",
      "distance": "500 m uphill and about 80 m of ascent. The rim circuit adds 3.3 km.",
      "terrain": "Loose tephra and an exposed rim.",
      "tip": "On a windy day, choose the north approach as an out-and-back and decide at the rim whether to continue."
    },
    "zh": {
      "kind": "火山口与环口步道",
      "start": "米湖东侧的北面停车场",
      "distance": "北坡上行 500 米，爬升约 80 米。绕口缘另走 3.3 公里。",
      "terrain": "松散火山碎屑，口缘无遮蔽。",
      "tip": "起风时先按北坡原路往返来安排，到口缘再决定要不要绕行。"
    }
  },
  "dimmuborgir": {
    "en": {
      "kind": "Lava pillars and loop trails",
      "start": "Main Dimmuborgir gate, east of Lake Mývatn",
      "distance": "570 m small loop or 2.6 km Kirkjan loop.",
      "terrain": "Some uneven and steep sections.",
      "tip": "Choose your loop at the entrance map. The short loop gives you time to look closely without committing to the longer walk."
    },
    "zh": {
      "kind": "熔岩柱群与环形步道",
      "start": "米湖东侧 Dimmuborgir 主入口",
      "distance": "小环线 570 米，Kirkjan 环线 2.6 公里。",
      "terrain": "部分路段不平或较陡。",
      "tip": "到入口先看地图选路线。短环线也能近看熔岩柱，适合赶路时停一站。"
    }
  },
  "grjotagja": {
    "en": {
      "kind": "Geothermal lava fissure and cave",
      "start": "Signed Grjótagjá approach, near Reykjahlíð",
      "distance": "Short stop at the fissure and permitted viewing area.",
      "terrain": "Uneven boulders at the opening. Keep out of the water.",
      "tip": "Start above ground. The surface fissure is the clearest way to see how the cave sits in the lava."
    },
    "zh": {
      "kind": "地热熔岩裂隙与洞穴",
      "start": "雷恰利兹附近 Grjótagjá 的标记入口",
      "distance": "短停看地表裂隙及允许游览的区域。",
      "terrain": "洞口岩块高低不平，禁止入水。",
      "tip": "先看地表。顺着裂隙望过去，更容易理解洞穴在熔岩中的位置。"
    }
  },
  "loftsalahellir": {
    "en": {
      "kind": "Tuff cave and historic assembly site",
      "start": "Road 218, on the approach to Dyrhólaey",
      "distance": "Short uphill approach from permitted parking.",
      "terrain": "The slope can be muddy or icy.",
      "tip": "Pair it with Dyrhólaey on a Vík day. Leave the uphill walk for a dry, stable approach."
    },
    "zh": {
      "kind": "凝灰岩洞穴与古集会遗址",
      "start": "通往 Dyrhólaey 的 218 号公路旁",
      "distance": "从允许停车的位置短距离上坡。",
      "terrain": "坡面雨后泥泞，冬季容易结冰。",
      "tip": "把它和 Dyrhólaey 排在同一天。等坡面干燥、脚下稳固时再上坡。"
    }
  },
  "halsanefshellir": {
    "en": {
      "kind": "Basalt sea cave and coastal viewpoint",
      "start": "Signed Reynisfjara visitor entrance, near Vík",
      "distance": "View from the designated area. Keep out of the cave.",
      "terrain": "Dangerous surf and falling rock at the cliff.",
      "tip": "Check Safetravel before driving and read the access signs at the entrance. Use the viewpoint for photographs."
    },
    "zh": {
      "kind": "玄武岩海蚀洞与海岸观景点",
      "start": "Vík 附近雷尼斯黑沙滩的游客入口",
      "distance": "在指定区域观赏，禁止进入洞内。",
      "terrain": "海浪危险，崖脚有落石风险。",
      "tip": "开车前查 Safetravel，到入口再读通行标识。把观景台作为拍照点。"
    }
  },
  "skutustadagigar": {
    "en": {
      "kind": "Pseudocrater wetland",
      "start": "Signed trail map at Skútustaðir, south shore",
      "distance": "Choose an open loop at the entrance map.",
      "terrain": "Low grassy rims and ponds beside the path.",
      "tip": "Start with the pond-side stretch. Between the water and grass you can see the crater rims stand apart."
    },
    "zh": {
      "kind": "假火山口湿地",
      "start": "米湖南岸 Skútustaðir 步道图旁",
      "distance": "从入口地图选一条开放环线。",
      "terrain": "沿路是低矮覆草口缘和水塘。",
      "tip": "先走水塘边的一段，从水面和草地之间辨认一个个火山口。"
    }
  },
  "hofdi": {
    "en": {
      "kind": "Wooded lava headland",
      "start": "Signed Höfði entrance on the east side of Mývatn",
      "distance": "Short woodland walk, with a separate Kálfaströnd extension.",
      "terrain": "Tree-lined path and rocky lakeshore.",
      "tip": "Keep the first walk to the woodland and lake outlook. Add Kálfaströnd after checking the junction map."
    },
    "zh": {
      "kind": "林地熔岩半岛",
      "start": "米湖东侧 Höfði 标记入口",
      "distance": "可走林间短线，也可另加 Kálfaströnd。",
      "terrain": "林间小径与岩石湖岸。",
      "tip": "先走树林和湖边观景点，看过岔路地图再决定要不要延伸到 Kálfaströnd。"
    }
  },
  "storagja": {
    "en": {
      "kind": "Volcanic fissure",
      "start": "Signed surface approach from Reykjahlíð",
      "distance": "Short village walk to view the fissure from above.",
      "terrain": "Narrow rock walls and uneven ground. Keep out of the water.",
      "tip": "See the surface crack first, then use the village as your starting point for the rest of the east-shore itinerary."
    },
    "zh": {
      "kind": "火山裂隙",
      "start": "从雷恰利兹进入有标识的地表通道",
      "distance": "从村里短步行，在地面看裂隙。",
      "terrain": "岩壁狭窄，地面不平，别下水。",
      "tip": "先看地表裂缝，再从村里出发接着走米湖东岸。"
    }
  },
  "reykjahlid-church": {
    "en": {
      "kind": "Village church and churchyard",
      "start": "Reykjahlíð village, Lake Mývatn",
      "distance": "Brief exterior stop on public paths.",
      "terrain": "Respect services and the churchyard.",
      "tip": "Look out over the surrounding terrain before walking back into the village."
    },
    "zh": {
      "kind": "村庄教堂与墓园",
      "start": "米湖雷恰利兹村内",
      "distance": "沿公共通道短停看外观。",
      "terrain": "尊重礼拜活动和墓园秩序。",
      "tip": "回村前从教堂外向四周望一圈，把教堂和地势一起看。"
    }
  },
  "sigurgeir-bird-museum": {
    "en": {
      "kind": "Natural history museum",
      "start": "Ytri-Neslönd, 660 Mývatn",
      "distance": "Indoor bird, egg and fishing-tool exhibits.",
      "terrain": "Start at reception. Pair with an outdoor birdwatching stop.",
      "tip": "Pick a few bird features to remember, then try to spot them from a public lakeside viewpoint."
    },
    "zh": {
      "kind": "自然历史博物馆",
      "start": "Ytri-Neslönd，660 Mývatn",
      "distance": "室内鸟类、鸟蛋和捕鱼工具展。",
      "terrain": "从接待处入馆，可搭配湖边观鸟。",
      "tip": "先记住几种鸟的特征，走到公共湖岸观景点再试着辨认。"
    }
  },
  "earth-lagoon": {
    "en": {
      "kind": "Geothermal bathing complex",
      "start": "Jarðbaðshólar, 660 Mývatn",
      "distance": "Reserve a bathing slot and allow time to change.",
      "terrain": "Managed pools, showers and changing rooms.",
      "tip": "Visit after an outdoor walk, and leave enough time to change before returning to Reykjahlíð."
    },
    "zh": {
      "kind": "地热浴场",
      "start": "Jarðbaðshólar，660 Mývatn",
      "distance": "预约入场时段并预留更衣时间。",
      "terrain": "有管理的浴池、淋浴及更衣设施。",
      "tip": "把泡浴排在户外步行之后，回雷恰利兹前留够更衣时间。"
    }
  },
  "lofthellir": {
    "en": {
      "kind": "Guided lava cave with ice formations",
      "start": "Use the meeting point on your booking in the Mývatn area",
      "distance": "Operator-led transfer, surface walk and cave visit.",
      "terrain": "Cold, confined terrain. Check the operator’s equipment list.",
      "tip": "Save your booking directions before setting off. They lead to your guide, the first stop of the tour."
    },
    "zh": {
      "kind": "向导带领参观的熔岩冰洞",
      "start": "米湖地区，以订单所列集合点为起点",
      "distance": "随团乘车、地表步行和洞穴参观。",
      "terrain": "洞内寒冷狭窄，按运营方清单准备装备。",
      "tip": "提前保存订单里的集合路线。行程第一站是与向导会合。"
    }
  },
  "stora-viti": {
    "en": {
      "kind": "Explosion crater and crater lake",
      "start": "Víti car park on the Krafla road",
      "distance": "Short viewpoint stop, with a longer signed rim option.",
      "terrain": "Exposed rim. Stay on open paths.",
      "tip": "Start with the lake view, then decide at the signed junction whether the rim walk suits the conditions."
    },
    "zh": {
      "kind": "爆炸火山口与火山口湖",
      "start": "克拉夫拉公路旁 Víti 停车场",
      "distance": "可短停观景，也可加走标识环口路线。",
      "terrain": "口缘开阔无遮蔽，仅走开放步道。",
      "tip": "先看湖，再到标记岔路判断脚下和风势，决定要不要走口缘。"
    }
  },
  "leirhnjukur": {
    "en": {
      "kind": "Geothermal field and recent lava flows",
      "start": "Signed Leirhnjúkur car park, Krafla",
      "distance": "First geothermal viewpoints plus a longer marked lava walk.",
      "terrain": "Steaming ground and exposed lava terrain.",
      "tip": "Give yourself time at the first viewpoint before extending the walk across the lava."
    },
    "zh": {
      "kind": "地热区与近代熔岩流",
      "start": "克拉夫拉 Leirhnjúkur 标记停车区",
      "distance": "先到地热观景点，再选是否走较长熔岩线。",
      "terrain": "地面有蒸汽，熔岩区无遮蔽。",
      "tip": "先在第一处观景点慢慢看，再决定要不要继续走进熔岩区。"
    }
  },
  "krafla-visitor-centre": {
    "en": {
      "kind": "Geothermal power exhibition",
      "start": "Krafla Geothermal Station visitor entrance",
      "distance": "Indoor exhibit during published opening periods.",
      "terrain": "Public exhibition access follows the station’s signs.",
      "tip": "Use the exhibition to make sense of the geothermal pipes, vents and lava fields you see around Krafla."
    },
    "zh": {
      "kind": "地热发电展览",
      "start": "克拉夫拉地热电站游客入口",
      "distance": "展览开放期间室内游览。",
      "terrain": "按电站标识前往公共展区。",
      "tip": "先看展览，再看克拉夫拉的管道、喷口和熔岩，比较地热资源怎样用来发电。"
    }
  },
  "dettifoss": {
    "en": {
      "kind": "Glacial river waterfall",
      "start": "Choose the signed Dettifoss car park on your selected riverbank",
      "distance": "Allow time for the walk from your bank’s trailhead and the return.",
      "terrain": "Water spray, uneven stone and cliff edges.",
      "tip": "Plan your bank before setting off. Add Selfoss upstream from the same side if the connecting trail is open."
    },
    "zh": {
      "kind": "冰川河瀑布",
      "start": "所选河岸的 Dettifoss 标记停车场",
      "distance": "为同岸停车场往返观景点留时间。",
      "terrain": "水雾、凹凸岩面和峡谷崖缘。",
      "tip": "出发前先选河岸。同岸连接步道开放时，可加走上游的 Selfoss。"
    }
  },
  "selfoss-waterfall": {
    "en": {
      "kind": "Multi-ledge glacial waterfall",
      "start": "Signed upstream path from the chosen Dettifoss car park",
      "distance": "Walk out and back on the same bank.",
      "terrain": "River ledges and wet stones near the viewpoint.",
      "tip": "Visit after Dettifoss on the same bank. Choose a wide frame to see how the cascades spread across the river."
    },
    "zh": {
      "kind": "多级冰川河瀑布",
      "start": "所选黛提瀑布停车场的上游标记步道",
      "distance": "沿同一岸往返。",
      "terrain": "观景处附近有河岸岩沿和湿石。",
      "tip": "看完黛提瀑布后沿同一岸前往。用广角看清多级跌水怎样沿河面铺开。"
    }
  },
  "hafragilsfoss": {
    "en": {
      "kind": "Waterfall and canyon overlook",
      "start": "Signed Hafragilsfoss viewpoint for your selected approach",
      "distance": "High viewpoint stop. Allow extra time for any marked hike.",
      "terrain": "Cliff edges and steep terrain.",
      "tip": "Start with the high outlook. It shows both the falls and the sweep of the canyon downstream."
    },
    "zh": {
      "kind": "瀑布与峡谷观景点",
      "start": "所选进路的 Hafragilsfoss 标记观景点",
      "distance": "可在高处短停，另走步道需多留时间。",
      "terrain": "有崖缘与陡坡。",
      "tip": "先到高处俯瞰，一次看清瀑布和下游峡谷的弯曲。"
    }
  },
  "asbyrgi": {
    "en": {
      "kind": "Horseshoe canyon and woodland",
      "start": "Gljúfrastofa for orientation, then your chosen trailhead",
      "distance": "Short floor-level walk or separate longer routes.",
      "terrain": "Woodland below high cliffs. Rim trails are a different outing.",
      "tip": "Walk the canyon floor on a first visit, then use the trail map to choose a rim route for another outing."
    },
    "zh": {
      "kind": "马蹄形峡谷与林地",
      "start": "先到 Gljúfrastofa 看地图，再到所选步道入口",
      "distance": "可在谷底短走，长线单独安排。",
      "terrain": "高崖下是林地，崖缘步道另行安排。",
      "tip": "第一次先走谷底。想看崖缘时，再按地图单独挑路线。"
    }
  },
  "botnstjorn": {
    "en": {
      "kind": "Canyon-floor pond",
      "start": "Inner Ásbyrgi car park, Á1 trail",
      "distance": "About 1 km on the national park’s Á1 route.",
      "terrain": "Short woodland walk to the pond outlook.",
      "tip": "Pause at the outlook for reflections and keep the water’s edge clear for birds."
    },
    "zh": {
      "kind": "谷底水塘",
      "start": "Ásbyrgi 峡谷内侧停车场，Á1 步道",
      "distance": "国家公园标注 Á1 约 1 公里。",
      "terrain": "穿过林地到水塘观景处的短步道。",
      "tip": "在观景处停一会儿看倒影，把塘边留给水鸟。"
    }
  },
  "hljodaklettar": {
    "en": {
      "kind": "Basalt formations and Echo Rocks",
      "start": "Vesturdalur trailhead, V2 signs",
      "distance": "Marked V2 walk past rock formations.",
      "terrain": "Uneven volcanic ground and loose rock.",
      "tip": "Pause at more than one marked angle. The columns look different as you turn around the formations."
    },
    "zh": {
      "kind": "玄武岩地貌与回声岩",
      "start": "Vesturdalur 步道入口的 V2 标识",
      "distance": "沿 V2 标记线路看岩柱地貌。",
      "terrain": "火山地面不平，部分岩石松动。",
      "tip": "在几个标记位置分别停一停。转到不同角度，岩柱的走向也变了。"
    }
  },
  "raudholar": {
    "en": {
      "kind": "Red volcanic hills",
      "start": "Vesturdalur car park and V4 route",
      "distance": "Follow the signed V4 circuit.",
      "terrain": "Exposed terrain with loose slopes.",
      "tip": "Give the red deposits room in your frame by lining them up with the darker basalt."
    },
    "zh": {
      "kind": "红色火山丘",
      "start": "Vesturdalur 停车场与 V4 路线",
      "distance": "沿 V4 标记环线行走。",
      "terrain": "坡面开阔，部分地面松散。",
      "tip": "拍红色地层时，把暗色玄武岩一起构图，色差更显眼。"
    }
  },
  "karl-og-kerling": {
    "en": {
      "kind": "Two canyon rock figures",
      "start": "Vesturdalur trailhead, V5 route",
      "distance": "The national park lists about 2–3 km and one hour.",
      "terrain": "Use the marked viewpoint above the canyon.",
      "tip": "Find both silhouettes from the viewpoint before trying a closer crop for the individual shapes."
    },
    "zh": {
      "kind": "峡谷人形岩柱",
      "start": "Vesturdalur 登山口，V5 路线",
      "distance": "国家公园标示约 2 至 3 公里、约 1 小时。",
      "terrain": "在峡谷上方的标记观景处观看。",
      "tip": "先从观景点找出两个完整轮廓，再取单座岩柱的近景。"
    }
  },
  "holmatungur": {
    "en": {
      "kind": "River canyon, springs and walking circuit",
      "start": "Hólmatungur car park, H1 route",
      "distance": "About 4.5 km, with 1½–2 hours listed by the park.",
      "terrain": "Streamside paths and wet banks.",
      "tip": "Give H1 priority if you want green banks and cascades. Budget for H2 separately if adding Katlar."
    },
    "zh": {
      "kind": "河流峡谷、泉水与环线",
      "start": "Hólmatungur 停车场，H1 路线",
      "distance": "约 4.5 公里，公园标示约 1.5 至 2 小时。",
      "terrain": "溪边步道，岸边潮湿。",
      "tip": "想看绿岸和跌水，先走 H1。加走 Katlar 时，另给 H2 留时间。"
    }
  },
  "katlar": {
    "en": {
      "kind": "Narrow river gorge with whirlpools",
      "start": "Hólmatungur car park, signed H2 branch",
      "distance": "About 2 km. The park lists 30–60 minutes and grades it challenging.",
      "terrain": "Stay on the marked path above the river.",
      "tip": "When the trail is open, use the signed lookout to see the glacial river tighten into the rock channel."
    },
    "zh": {
      "kind": "窄河峡与漩涡",
      "start": "Hólmatungur 停车场的 H2 支线",
      "distance": "约 2 公里，公园标示约 30 至 60 分钟，难度较高。",
      "terrain": "留在河流上方的标记步道。",
      "tip": "步道开放时到标记观景处，看冰川河怎样收窄成岩石河道。"
    }
  },
  "gljufrastofa": {
    "en": {
      "kind": "National park visitor centre and canyon exhibition",
      "start": "At the entrance to Ásbyrgi, near Route 85",
      "distance": "Indoor orientation stop before a canyon walk.",
      "terrain": "Toilets during opening hours and EV charging in front.",
      "tip": "Bring your planned trail name to the desk. Ask which road and parking area serve that walk today."
    },
    "zh": {
      "kind": "国家公园游客中心与峡谷展览",
      "start": "Ásbyrgi 入口，85 号公路附近",
      "distance": "峡谷徒步前的室内信息站。",
      "terrain": "开放时可用厕所，门前停车区可充电。",
      "tip": "带着准备走的步道名称去服务台，问清当天从哪条路开、停在哪个入口。"
    }
  },
  "husavik-whale-museum": {
    "en": {
      "kind": "Whale and maritime museum",
      "start": "Hafnarstétt 1, 640 Húsavík",
      "distance": "Indoor museum visit beside the harbour.",
      "terrain": "Can be paired with a separate whale-watching departure.",
      "tip": "Walk the skeleton gallery before boarding time so you can look at the displays without rushing."
    },
    "zh": {
      "kind": "鲸鱼与海洋博物馆",
      "start": "Hafnarstétt 1，640 Húsavík",
      "distance": "港区室内参观。",
      "terrain": "可与另订的观鲸船班搭配。",
      "tip": "登船前给骨架展厅留些时间，慢慢看完再返回码头。"
    }
  },
  "geosea": {
    "en": {
      "kind": "Geothermal seawater baths",
      "start": "Vitaslóð 1, 640 Húsavík",
      "distance": "Booked bathing session with shower and changing time.",
      "terrain": "Wet poolside surfaces and an exposed bay view.",
      "tip": "Leave a buffer after a boat trip. Once in the pool, turn towards the mountains across Skjálfandi."
    },
    "zh": {
      "kind": "地热海水浴场",
      "start": "Vitaslóð 1，640 Húsavík",
      "distance": "按预约时段泡浴，预留淋浴及更衣时间。",
      "terrain": "池边潮湿，海湾视野开阔。",
      "tip": "观鲸船返港后留出余量再约泡浴。入池后转向 Skjálfandi 海湾对岸的山脉。"
    }
  },
  "husavik-church": {
    "en": {
      "kind": "Timber church in the town centre",
      "start": "Húsavíkurkirkja, central Húsavík",
      "distance": "Brief exterior stop with a walk downhill to the harbour.",
      "terrain": "Interior visits follow parish notices and services.",
      "tip": "Look up at the tower from a public sidewalk, then walk down to the harbour past the town buildings."
    },
    "zh": {
      "kind": "镇中心木构教堂",
      "start": "胡萨维克镇中心 Húsavíkurkirkja",
      "distance": "短停看外观，再下坡步行去港口。",
      "terrain": "内部参观按堂区公告和礼拜安排。",
      "tip": "先在人行道上抬头看塔楼，再沿沿街建筑一路走下坡去港口。"
    }
  },
  "grenjadarstadur": {
    "en": {
      "kind": "Turf house and folk museum",
      "start": "Grenjaðarstaður, Aðaldalur. Reception in the former barn.",
      "distance": "Outdoor roofline and connected indoor rooms.",
      "terrain": "Uneven thresholds and low interior passages.",
      "tip": "Take a look from outside first, then find the timber-lined rooms and compare them with the old kitchen."
    },
    "zh": {
      "kind": "草皮屋与民俗博物馆",
      "start": "Aðaldalur 的 Grenjaðarstaður，旧谷仓内接待处",
      "distance": "先看室外屋顶，再走相连的室内房间。",
      "terrain": "门槛不平，室内部分通道较低。",
      "tip": "先看外面的屋顶和立面，再进屋比较木衬墙房间和老厨房。"
    }
  },
  "aldeyjarfoss": {
    "en": {
      "kind": "Waterfall surrounded by basalt columns",
      "start": "Upper Bárðardalur, signed parking on the approved approach",
      "distance": "Short lookout walk after a separate valley drive.",
      "terrain": "Highland road access and exposed cliff edges.",
      "tip": "Set aside a separate drive window for this stop. Check the final road before heading up the valley."
    },
    "zh": {
      "kind": "玄武岩柱围绕的瀑布",
      "start": "Bárðardalur 上游，获准进路的标记停车区",
      "distance": "走一段谷地车程后短步行到观景点。",
      "terrain": "涉及高地道路，瀑布旁有开阔崖边。",
      "tip": "单独给这站留出车程。开进谷地前，先查最后一段路。"
    }
  },
  "vaglaskogur": {
    "en": {
      "kind": "Birch woodland and river valley",
      "start": "Signed forest entrance in Fnjóskadalur",
      "distance": "Choose a forest loop and add the stone bridge if connected by a public path.",
      "terrain": "Woodland paths and slippery riverbank sections after rain.",
      "tip": "Start under the birches and save the riverbank for firm footing. Use dry paths around the forest if it has rained."
    },
    "zh": {
      "kind": "桦树林与河谷",
      "start": "Fnjóskadalur 有标识的林地入口",
      "distance": "选一条森林环线，有公共通道相连时再加看石桥。",
      "terrain": "林地小径，雨后部分河岸湿滑。",
      "tip": "先走桦树林，脚下稳固时再去河岸。雨后可选较干的林间小径。"
    }
  }
};

export const publishedDetails: Readonly<Partial<Record<string, PublishedDetails>>> = {
  "sigurgeir-bird-museum": {
    "hoursUrl": "https://www.fuglasafn.is/?lang=en",
    "priceUrl": "https://www.fuglasafn.is/?lang=en",
    "en": {
      "hours": "The museum is closed from 1 November 2026 until after New Year. For a visit during this break, call +354 846 7245. Published summer hours are 09:00–18:00 daily from 1 June to 24 August and 12:00–17:00 daily from 25 August to 31 October.",
      "price": "Adults 1,500 ISK. Ages 7–14 and seniors 800 ISK. Children aged 0–6 enter free."
    },
    "zh": {
      "hours": "馆方自 2026 年 11 月 1 日起闭馆至新年后。闭馆期间如需安排参观，可致电 +354 846 7245。公布的夏季时段为 6 月 1 日至 8 月 24 日每日 09:00–18:00，8 月 25 日至 10 月 31 日每日 12:00–17:00。",
      "price": "成人 1,500 冰岛克朗，7 至 14 岁儿童和长者 800 冰岛克朗，0 至 6 岁儿童免费。"
    }
  },
  "earth-lagoon": {
    "hoursUrl": "https://www.earthlagoon.is/faq?lang=en",
    "priceUrl": "https://www.earthlagoon.is/",
    "en": {
      "hours": "The operator lists 12:00–22:00 daily. On 24, 25 and 31 December the lagoon closes at 16:00. It is closed on 1 January."
    },
    "zh": {
      "hours": "运营方公布的常规时段为每日 12:00–22:00。12 月 24 日、25 日和 31 日营业至 16:00，1 月 1 日关闭。"
    }
  },
  "geosea": {
    "hoursUrl": "https://www.geosea.is/en/about-us/geosea",
    "priceUrl": "https://www.geosea.is/en/prices",
    "en": {
      "hours": "December to February: 16:00–22:00 Monday to Thursday and 12:00–22:00 Friday to Sunday. June to August: 10:00–00:00 daily.",
      "price": "Adults 7,490 ISK. Ages 6–16 pay 3,990 ISK and ages 0–5 enter free. Towel and swimwear rental are separate."
    },
    "zh": {
      "hours": "12 月至次年 2 月，周一至周四 16:00–22:00，周五至周日 12:00–22:00。6 至 8 月每日 10:00–次日 00:00。",
      "price": "成人 7,490 冰岛克朗，6 至 16 岁 3,990 冰岛克朗，0 至 5 岁免费。毛巾和泳衣另行租用。"
    }
  },
  "gljufrastofa": {
    "hoursUrl": "https://www.vatnajokulsthjodgardur.is/en/areas/jokulsargljufur/gljufrastofa",
    "en": {
      "hours": "From 2 January to 30 April and from 1 November to 20 December, open weekdays 11:00–15:00. May, September and October: 10:00–17:00 daily. June to August: 09:00–18:00 daily."
    },
    "zh": {
      "hours": "1 月 2 日至 4 月 30 日及 11 月 1 日至 12 月 20 日，工作日 11:00–15:00。5 月、9 月和 10 月每日 10:00–17:00，6 至 8 月每日 09:00–18:00。"
    }
  },
  "husavik-whale-museum": {
    "hoursUrl": "https://www.hvalasafn.is/en/tickets/",
    "priceUrl": "https://www.hvalasafn.is/en/tickets/",
    "en": {
      "hours": "The museum’s ticket page lists 09:00–18:00 from May to September and 10:00–16:00 from October to April.",
      "price": "The ticket page lists standard adult admission at 2,650 ISK and free admission through age 16. It also displays the current online offer."
    },
    "zh": {
      "hours": "博物馆售票页列出的开放时间为 5 至 9 月 09:00–18:00，10 月至次年 4 月 10:00–16:00。",
      "price": "售票页列出的成人标准票为 2,650 冰岛克朗，16 岁及以下免费。在线优惠见售票页。"
    }
  },
  "grenjadarstadur": {
    "hoursUrl": "https://www.husmus.is/en/grenjadarstadur",
    "priceUrl": "https://www.husmus.is/en/grenjadarstadur",
    "en": {
      "hours": "1 June to 15 August, daily 11:00–17:00. Closed in winter. Groups can request a visit outside opening hours."
    },
    "zh": {
      "hours": "6 月 1 日至 8 月 15 日，每日 11:00–17:00。冬季闭馆，团体可预约非开放时段。"
    }
  }
};
