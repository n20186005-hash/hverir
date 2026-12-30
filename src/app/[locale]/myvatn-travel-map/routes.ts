export const stops = [
  {
    "slug": "reykjahlid-church",
    "name": "Reykjahlíðarkirkja",
    "zh": "雷恰利兹教堂",
    "time": "10–15",
    "note": {
      "en": "Morning · View the church from the village street. Leave the entrance clear during services. No booking for the exterior.",
      "zh": "上午从村道看教堂外观，无需预约。礼拜时让出入口。"
    }
  },
  {
    "slug": "sigurgeir-bird-museum",
    "name": "Sigurgeir’s Bird Museum",
    "zh": "西古尔盖尔鸟类博物馆",
    "time": "45–60",
    "note": {
      "en": "During opening hours · Pick two ducks from the collection to recognise on the water. Paid entry, check seasonal hours.",
      "zh": "开馆时段挑两种鸭类标本记住特征，再到湖边辨认。需购票，先核季节开放时间。"
    }
  },
  {
    "slug": "grenjadarstadur",
    "name": "Grenjaðarstaður",
    "zh": "草皮屋博物馆",
    "time": "45–60",
    "note": {
      "en": "Early afternoon · Look for lava insulation and driftwood panelling in the former parsonage. Seasonal museum ticket required.",
      "zh": "午后看旧牧师住宅的熔岩保温层和漂流木护墙板。季节性开馆，入内需购票。"
    }
  },
  {
    "slug": "dimmuborgir",
    "name": "Dimmuborgir",
    "zh": "黑暗城堡熔岩区",
    "time": "35–50",
    "note": {
      "en": "Morning · Take the short signed loop to see birch growing between lava walls. Self-guided, check parking signs.",
      "zh": "上午选有标识的短环线，看熔岩壁之间的桦树。可自助，先看停车收费牌。"
    }
  },
  {
    "slug": "hofdi",
    "name": "Höfði",
    "zh": "霍夫迪岬角",
    "time": "30–45",
    "note": {
      "en": "In daylight · Follow the woodland path to a lake view framed by lava pillars. No tour needed. Turn back on ice.",
      "zh": "白天沿林间小径看湖中熔岩柱。无需跟团，遇结冰折返。"
    }
  },
  {
    "slug": "skutustadagigar",
    "name": "Skútustaðagígar",
    "zh": "斯库图库假火山口群",
    "time": "30–45",
    "note": {
      "en": "In low side light · Trace the grassy rings from the open path above the pond. No tour needed. Respect nesting closures.",
      "zh": "斜光下从小湖上方已开放的步道看草坡环丘。无需跟团，避开繁殖期封闭路段。"
    }
  },
  {
    "slug": "husavik-church",
    "name": "Húsavíkurkirkja",
    "zh": "胡萨维克教堂",
    "time": "10–20",
    "note": {
      "en": "Daylight · Find the wooden church uphill from the harbour. Exterior only, no reservation. Keep voices low.",
      "zh": "白天在港口上方看木教堂外观，无需预约，轻声经过。"
    }
  },
  {
    "slug": "husavik-whale-museum",
    "name": "Húsavík Whale Museum",
    "zh": "胡萨维克鲸鱼博物馆",
    "time": "60–90",
    "note": {
      "en": "Late morning · Compare the lengths of the skeletons before lunch. Admission ticket required, check holiday hours.",
      "zh": "近午在馆内比较不同鲸骨的长度，之后再午餐。需购票，节假日先看开放时间。"
    }
  },
  {
    "slug": "geosea",
    "name": "GeoSea",
    "zh": "GeoSea 海水浴场",
    "time": "75–105",
    "note": {
      "en": "Afternoon · Allow time to change and shower. Book a paid slot only after checking the supervision rules.",
      "zh": "下午预留换衣和淋浴时间。核对儿童陪同规则后再订付费入场时段。"
    }
  }
];

export const routes = [
  {
    "color": "#824295",
    "name": {
      "en": "Culture",
      "zh": "人文"
    },
    "hours": "4–5",
    "ids": [
      0,
      1,
      2
    ],
    "legs": [
      "0–5",
      "10–20",
      "35–50"
    ],
    "tip": {
      "en": "For history lovers, start with a village landmark and end inside an old farmhouse. Check both museums first. Allow 45–60 min back from Grenjaðarstaður.",
      "zh": "喜欢地方史可从村中地标走到老农庄室内。先核两馆开放日，从草皮屋回村留 45–60 分钟。"
    }
  },
  {
    "color": "#126849",
    "name": {
      "en": "Ecology",
      "zh": "生态"
    },
    "hours": "3–4",
    "ids": [
      3,
      4,
      5
    ],
    "legs": [
      "10–15",
      "5–10",
      "10–15"
    ],
    "tip": {
      "en": "Follow road 848 south for lava habitats and nesting birds. Bring binoculars and stay on paths. No guided walk required. Return in 20–30 min.",
      "zh": "沿 848 号路向南看熔岩生境和水鸟。带望远镜，留在步道上即可自助观察。回村留 20–30 分钟。"
    }
  },
  {
    "color": "#185ca5",
    "name": {
      "en": "Lake views",
      "zh": "湖景"
    },
    "hours": "3–4",
    "ids": [
      1,
      5,
      4
    ],
    "legs": [
      "10–20",
      "20–35",
      "10–15"
    ],
    "tip": {
      "en": "Photographers can circle the west shore after the museum, then shoot east-shore pillars across the water. Check museum hours or skip indoors. Allow 15–25 min back.",
      "zh": "摄影爱好者可出馆后沿西岸绕到南岸，再去东岸隔水拍熔岩柱。先查开馆时间，也可略过室内。回村留 15–25 分钟。"
    }
  },
  {
    "color": "#a63742",
    "name": {
      "en": "Family",
      "zh": "亲子"
    },
    "hours": "5–7",
    "ids": [
      6,
      7,
      8
    ],
    "legs": [
      "50–70",
      "5–10",
      "5–10"
    ],
    "tip": {
      "en": "A separate Húsavík day for families. Walk downhill to the museum, pause for lunch, then drive to the baths. Skip the swim if supervision is difficult. Return in 50–70 min.",
      "zh": "亲子家庭单留一天去胡萨维克。下坡步行去鲸鱼馆，午餐后驾车去浴场。照看人手不足就取消泡浴。回村留 50–70 分钟。"
    }
  },
  {
    "color": "#915307",
    "name": {
      "en": "Countryside",
      "zh": "乡野"
    },
    "hours": "4–6",
    "ids": [
      5,
      2,
      6
    ],
    "legs": [
      "20–30",
      "40–60",
      "25–40"
    ],
    "tip": {
      "en": "For a slow drive, leave the south shore via the west side of the lake and head into Aðaldalur. Confirm turf house entry before the detour. Finish in Húsavík and allow 50–70 min back.",
      "zh": "喜欢慢游可从南岸经湖西向 Aðaldalur 山谷行驶。绕行前确认草皮屋开放，最后到胡萨维克，回村留 50–70 分钟。"
    }
  }
];
