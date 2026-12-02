import { regionalVisitGuides } from './regional-visit-guides';
import type { NearbyPlace } from './nearby';
import type { AppLocale } from './site';

type GuideCopy = {
  title?: string;
  facts?: readonly string[];
  route: readonly string[];
  notes: string;
  services: string;
  access: string;
  fees: string;
  stay: string;
  faq: readonly (readonly [string, string])[];
};

type Guide = Record<AppLocale, GuideCopy> & { source?: string };

export type RegionalGuide = Guide;

const featuredVisitGuides: Readonly<Partial<Record<string, Guide>>> = {
  "hverfjall": {
    "source": "https://www.visitmyvatn.is/static/files/kortMyvatn/visitmyvatnbordkort2024a3.pdf#page=2",
    "en": {
      "title": "Hverfjall Volcano Trail",
      "facts": [
        "North car park, east of Lake Mývatn",
        "500 m uphill, about 80 m of ascent",
        "3.3 km around the rim",
        "Exposed gravel and loose tephra"
      ],
      "route": [
        "Start at the north car park and follow the signed gravel path uphill.",
        "At the rim, first look into the crater. If the rim path is open and visibility and footing are good, continue around the loop.",
        "Return via the north path. The south approach is steeper and looser, so leave it for a separate hike if you have planned for it."
      ],
      "notes": "Stay on marked trails. Strong wind, ice or poor visibility can make the rim unsuitable for a walk. Turn back if you cannot stand or walk steadily.",
      "services": "Refill water and buy food in Reykjahlíð before the hike. Check signs at the car park for current access and any parking charge.",
      "faq": [
        [
          "Can I see the crater without walking the full loop?",
          "Yes. The north approach reaches the rim, where you can look into the crater and return the same way."
        ],
        [
          "Where should I go if the rim is too windy?",
          "Consider a short marked loop at Dimmuborgir if it is open and conditions there are suitable."
        ]
      ],
      "access": "Daylight, when the signed north trail is open",
      "fees": "Check current parking terms at the north trailhead.",
      "stay": "Stay in Reykjahlíð for a shorter drive to the north trailhead and a flexible start around the wind forecast."
    },
    "zh": {
      "title": "惠尔山火山口步道（Hverfjall）",
      "facts": [
        "米湖东侧北面停车场",
        "上坡 500 米，爬升约 80 米",
        "环火山口一圈 3.3 公里",
        "开阔碎石坡与松散火山碎屑"
      ],
      "route": [
        "从北面停车场出发，沿有标识的碎石路上坡。",
        "抵达口缘后先俯瞰火山口。环线开放、能见度和路面状况良好时，再继续绕行。",
        "沿北坡原路返回。南坡更陡，路面更松散，可留给另有准备的徒步行程。"
      ],
      "notes": "沿标识步道行走。大风、结冰或能见度差时，火山口边缘可能不适合步行。如果站立或行走不稳，就原路返回。",
      "services": "徒步前可在雷恰利兹补水、买食物。到停车场查看当日通行和收费提示。",
      "faq": [
        [
          "一定要走完整个环线才能看到火山口吗？",
          "不用。走北坡到达口缘后就能俯瞰火山口，可以原路下山。"
        ],
        [
          "口缘风太大怎么办？",
          "如果黑暗城堡熔岩区开放且当地路况合适，可以改走那里有标识的短环线。"
        ]
      ],
      "access": "白天游览，北坡步道须开放",
      "fees": "在北面登山口查看当日停车收费。",
      "stay": "想缩短到北面登山口的车程，可以住雷恰利兹，按风力预报灵活安排出发时间。"
    }
  },
  "dimmuborgir": {
    "source": "https://www.visitmyvatn.is/static/files/kortMyvatn/visitmyvatnbordkort2024a3.pdf#page=2",
    "en": {
      "title": "Dimmuborgir lava field",
      "facts": [
        "East shore of Lake Mývatn",
        "Small loop 570 m",
        "Kirkjan loop 2.6 km",
        "Uneven or steep sections on some trails"
      ],
      "route": [
        "At the main gate, check the trail map and choose a loop before setting out.",
        "Take the 570 m small loop for a short visit among the lava formations. If paths are clear and you want a longer walk, follow the Kirkjan loop for the church-shaped opening.",
        "Follow the marked junctions back to the main gate. Check the map before adding another loop."
      ],
      "notes": "Stay on the paths and leave the lava walls and arches undisturbed. Ice can make even the short loop slippery.",
      "services": "Start with the main visitor car park. Carry water, and plan food or fuel stops in the Mývatn area before taking the longer loop.",
      "faq": [
        [
          "Which trail reaches the church-shaped opening?",
          "Follow the signed Kirkjan loop from the entrance map. The regional trail map lists it at 2.6 km."
        ],
        [
          "What works for a quick visit with children?",
          "Start with the 570 m loop if it is open and the surface is suitable. Keep children with you on uneven sections."
        ]
      ],
      "access": "In daylight, subject to marked trail closures",
      "fees": "Check the current parking and facility terms at the main entrance.",
      "stay": "Stay around Reykjahlíð for an east-shore itinerary or near Skútustaðir if you also plan to visit the south shore."
    },
    "zh": {
      "title": "黑暗城堡熔岩区（Dimmuborgir）",
      "facts": [
        "米湖东岸",
        "小环线 570 米",
        "Kirkjan 环线 2.6 公里",
        "部分路段不平或较陡"
      ],
      "route": [
        "从主入口看现场路线图，先选好环线。",
        "短停可走 570 米小环线，在熔岩岩柱间穿行。步道畅通且想多走一段时，可选 Kirkjan 环线看教堂形洞口。",
        "沿有标识的岔路返回主入口。想加走一圈，先核对路线图。"
      ],
      "notes": "沿步道观赏，别攀爬熔岩岩壁和拱门。结冰时短环线也可能打滑。",
      "services": "从主入口游客停车场开始游览。走长环线前带好饮水，并在米湖一带安排餐食或加油。",
      "faq": [
        [
          "哪条路能看到教堂形洞口？",
          "按入口地图走有标识的 Kirkjan 环线。米湖地区步道地图标注全程 2.6 公里。"
        ],
        [
          "带孩子短停怎么选路线？",
          "如果开放且路面状况合适，可以从 570 米小环线开始。经过不平路段时让孩子走在身边。"
        ]
      ],
      "access": "白天游览，遵守步道封闭标识",
      "fees": "到主入口查看当日停车和设施收费。",
      "stay": "主玩米湖东岸可住雷恰利兹。如果还要走南岸，可选 Skútustaðir 一带。"
    }
  },
  "grjotagja": {
    "source": "https://www.visitmyvatn.is/en/news/blog/we-know-its-tempting-to-bath-in-grjotagja-cave-but",
    "en": {
      "title": "Grjótagjá lava cave",
      "facts": [
        "Near Reykjahlíð, on Lake Mývatn’s east side",
        "Rocky opening with uneven footing",
        "Bathing is prohibited",
        "Private land, follow signs"
      ],
      "route": [
        "Use the Grjótagjá map pin and check the signs on arrival.",
        "If the signed approach is open and footing is stable, see the fissure and look towards the pool from the permitted area.",
        "Return the same way. If the opening is icy or closed, continue the Mývatn itinerary without trying another entrance."
      ],
      "notes": "Keep out of the geothermal water. The uneven opening can be slick even when nearby ground is dry.",
      "services": "Treat this as a short stop. Plan toilets, water and food in Reykjahlíð before continuing to Hverfjall or Dimmuborgir.",
      "faq": [
        [
          "Can I visit without scrambling over boulders?",
          "You can look at the surface fissure from the permitted approach. The pool may be hard to see if you stay outside."
        ],
        [
          "What can I combine it with?",
          "Hverfjall and Dimmuborgir fit the same east-shore itinerary. They have separate entrances and can be visited independently."
        ]
      ],
      "access": "In daylight, subject to the landowners’ access signs",
      "fees": "Check signs at the parking area for current charges.",
      "stay": "Base yourself in Reykjahlíð if you want to combine the fissure with other east-shore stops."
    },
    "zh": {
      "title": "格尔乔塔焦熔岩洞（Grjótagjá）",
      "facts": [
        "米湖东侧，雷恰利兹附近",
        "洞口有高低不平的岩块",
        "禁止入水泡澡",
        "私人土地，请遵守现场标识"
      ],
      "route": [
        "按 Grjótagjá 专属地图导航，抵达后看现场标识。",
        "如果标识指引的通道开放、脚下稳固，可在允许通行的位置看裂隙和洞内水池。",
        "沿原路返回。如果洞口结冰或关闭，直接继续米湖行程。"
      ],
      "notes": "请勿进入地热水。即使附近地面干燥，凹凸不平的洞口仍可能湿滑。",
      "services": "这里适合短停。可先在雷恰利兹安排如厕、饮水和餐食，再去惠尔山或黑暗城堡熔岩区。",
      "faq": [
        [
          "不爬岩块也能看吗？",
          "可以在允许通行的入口附近观察地表裂隙。留在洞外时可能看不到水池。"
        ],
        [
          "适合和哪些景点一起游览？",
          "惠尔山与黑暗城堡熔岩区都可排进米湖东岸行程。各有入口，可以独立游览。"
        ]
      ],
      "access": "白天游览，以土地所有者的通行告示为准",
      "fees": "抵达后看停车区标识，了解当日收费。",
      "stay": "想把裂隙和其他米湖东岸景点串起来，可住雷恰利兹。"
    }
  },
  "loftsalahellir": {
    "source": "https://www.katlageopark.com/geosites/geology-culture/dyrholaos-and-loftsalahellir/",
    "en": {
      "title": "Loftsalahellir Cave",
      "facts": [
        "Geitafjall, near Vík in South Iceland",
        "Approach via Road 218",
        "Short uphill approach",
        "Loose or muddy footing after rain"
      ],
      "route": [
        "From Route 1, take Road 218 towards Dyrhólaey and use the cave’s own map pin.",
        "Park only where permitted and check the path at the foot of Geitafjall. If it is open and firm, follow it uphill towards the cave opening.",
        "Return down the same way. Continue towards Dyrhólaey only if its access roads and viewpoints are open."
      ],
      "notes": "If the slope is muddy or icy, view the hillside from below. Give birds and the vegetation space.",
      "services": "Use Vík as a base for meals, toilets and fuel. Follow any access signs at the cave.",
      "faq": [
        [
          "Is this on the Reynisfjara beach?",
          "It sits inland on Geitafjall by the Dyrhólaey road. Hálsanefshellir is the cave on Reynisfjara."
        ],
        [
          "Why did local farmers meet here?",
          "Katla Geopark describes the cave as a local assembly place for Mýrdalur farmers."
        ],
        [
          "Which itinerary fits this stop?",
          "Include it in a South Coast day around Vík and Dyrhólaey."
        ]
      ],
      "access": "Visit in daylight and follow local access signs",
      "fees": "Use the permitted roadside parking and follow any posted charges.",
      "stay": "Vík works as a base for the cave and Dyrhólaey. It also gives you more flexibility if rain makes the slope unsuitable."
    },
    "zh": {
      "title": "洛夫特萨拉洞穴（Loftsalahellir）",
      "facts": [
        "冰岛南部 Vík 附近的 Geitafjall 山",
        "经 218 号公路抵达",
        "短距离上坡",
        "雨后路面可能泥泞松滑"
      ],
      "route": [
        "从 1 号公路转入通往 Dyrhólaey 的 218 号公路，使用洞穴专属地图定位。",
        "在允许停车的位置停好车，到 Geitafjall 山脚查看步道。开放且路面稳固时，沿路上坡接近洞口。",
        "沿原路下坡返回。确认 Dyrhólaey 的道路和观景台开放后，再考虑前往。"
      ],
      "notes": "坡面泥泞或结冰时，可以在山脚看山体。与鸟类保持距离，避开植被。",
      "services": "可在 Vík 安排用餐、如厕和加油，并遵守洞穴现场的通行标识。",
      "faq": [
        [
          "洞穴在雷尼斯黑沙滩上吗？",
          "它位于通往 Dyrhólaey 的道路旁，坐落在内陆的 Geitafjall 山上。黑沙滩上的洞穴是 Hálsanefshellir。"
        ],
        [
          "这个洞穴过去有什么用途？",
          "卡特拉地质公园记载，米尔达鲁尔一带的农民曾在洞中集会。"
        ],
        [
          "适合排进哪段行程？",
          "适合排进 Vík 和 Dyrhólaey 一带的冰岛南岸一日行程。"
        ]
      ],
      "access": "白天游览，遵守现场通行标识",
      "fees": "在允许停车的位置停靠，按现场标牌收费。",
      "stay": "可以住在 Vík，把洞穴和 Dyrhólaey 排在一起。遇到雨后坡滑，也方便调整行程。"
    }
  },
  "halsanefshellir": {
    "source": "https://safetravel.is/travel-conditions/blackbeach-safety/",
    "en": {
      "title": "Hálsanefshellir Cave",
      "facts": [
        "Reynisfjara, near Vík in South Iceland",
        "Access via the signed Reynisfjara entrance",
        "Use designated viewing areas",
        "Do not enter the cave"
      ],
      "route": [
        "Check Safetravel before leaving Vík and read the warning lights and signs at the Reynisfjara entrance.",
        "Use the designated viewpoint whenever beach access is restricted. Follow staff instructions and stay outside any closed zone.",
        "Look for the columnar basalt and sea stacks from a permitted viewpoint. Leave the cave and the cliff base alone."
      ],
      "notes": "Sneaker waves can surge far up the beach without warning, and rocks can fall near the cliff. Do not enter the cave or approach the surf.",
      "services": "Plan meals, toilets and fuel in Vík. If the beach is closed, use the designated viewpoint only if it remains open.",
      "faq": [
        [
          "Can I go inside at low tide?",
          "Stay out of the cave. Low tide does not remove the risk of sudden waves or falling rock."
        ],
        [
          "Where can I check access before driving?",
          "Read the Safetravel Black Beach notice linked below and follow the signs and warning lights at the entrance."
        ],
        [
          "Can I see this on the Mývatn day trip?",
          "Plan it for a South Coast day near Vík. The Hverir geothermal area is in northeast Iceland."
        ]
      ],
      "access": "Viewpoint access changes with surf and erosion. Follow Safetravel and staff directions.",
      "fees": "The Reynisfjara car park is listed by Parka as paid parking. Check the rate before paying.",
      "stay": "Stay in Vík for a short drive to the Reynisfjara approach and an easy change of plans if the coast closes."
    },
    "zh": {
      "title": "哈尔萨内夫斯洞穴（Hálsanefshellir）",
      "facts": [
        "冰岛南部 Vík 附近的雷尼斯黑沙滩",
        "从有标识的黑沙滩入口抵达",
        "使用指定观景区",
        "请勿进入洞内"
      ],
      "route": [
        "从 Vík 出发前查看 Safetravel，抵达黑沙滩入口后再看警示灯和现场标识。",
        "沙滩限制通行时，只在指定观景台停留。听从现场人员指引，别越过封闭线。",
        "在允许停留的位置观察玄武岩柱和海蚀柱，远离洞穴及崖壁底部。"
      ],
      "notes": "突袭浪会毫无预兆地冲上沙滩，崖壁附近也有落石风险。请勿进洞或靠近海浪。",
      "services": "可在 Vík 安排用餐、如厕和加油。沙滩关闭时，如果指定观景台仍开放，可在那里观景。",
      "faq": [
        [
          "退潮时可以进洞吗？",
          "不要进入洞内。退潮时仍有突袭浪和落石风险。"
        ],
        [
          "自驾出发前去哪看通行信息？",
          "查看下方链接的 Safetravel 黑沙滩公告，抵达后按入口标识和警示灯行动。"
        ],
        [
          "可以排进米湖一日游吗？",
          "建议安排在 Vík 附近的南岸行程。赫维尔地热区位于冰岛东北部。"
        ]
      ],
      "access": "观景区通行会随海浪和海岸侵蚀变化。遵守 Safetravel 公告和现场人员指示。",
      "fees": "Parka 将雷尼斯黑沙滩停车场列为收费停车区，付款前核对当日费率。",
      "stay": "住在 Vík 可缩短去黑沙滩入口的车程，海岸封闭时也方便改排行程。"
    }
  }
};

export const visitGuides: Readonly<Partial<Record<string, Guide>>> = { ...regionalVisitGuides, ...featuredVisitGuides };

export function isFeaturedGuide(slug: string) {
  return Object.hasOwn(featuredVisitGuides, slug);
}

export const guidePhotos: Readonly<Partial<Record<string, NonNullable<NearbyPlace['photos']>>>> = {
  "halsanefshellir": [
    {
      "src": "/nearby/halsanefshellir.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:H%C3%A1lsanefshellir_Cave_at_Reynisfjara_Beach.jpg",
      "author": "Strwiki2017",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "width": 960,
      "height": 640,
      "alt": {
        "en": "The basalt cave and columns at Reynisfjara",
        "zh": "雷尼斯黑沙滩的玄武岩洞穴与岩柱"
      }
    }
  ],
  "hverfjall": [
    {
      "src": "/nearby/hverfjall.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Hverfjall.jpg",
      "author": "Ericoides",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/File:Hverfjall.jpg#Licensing",
      "width": 635,
      "height": 476,
      "alt": {
        "en": "The Hverfjall crater from the south",
        "zh": "从南面望向惠尔山火山口"
      }
    }
  ],
  "dimmuborgir": [
    {
      "src": "/nearby/dimmuborgir.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Dimmuborgir_kirkjan_2009.jpg",
      "author": "JD554",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "width": 960,
      "height": 720,
      "alt": {
        "en": "The Kirkjan lava formation at Dimmuborgir",
        "zh": "黑暗城堡熔岩区的 Kirkjan 教堂形岩洞"
      }
    }
  ],
  "grjotagja": [
    {
      "src": "/nearby/grjotagja.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Grj%C3%B3tagj%C3%A1_-_Hot_Water_Cave_(14449860521).jpg",
      "author": "Rob Oo",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "width": 960,
      "height": 540,
      "alt": {
        "en": "Geothermal water beneath the Grjótagjá cave walls",
        "zh": "格尔乔塔焦洞穴岩壁下的地热水"
      }
    }
  ],
  "loftsalahellir": [
    {
      "src": "/nearby/loftsalahellir.jpg",
      "source": "https://www.pexels.com/photo/anonymous-couple-standing-inside-natural-cave-with-amazing-view-4530069/",
      "author": "ArtHouse Studio",
      "license": "Pexels License",
      "licenseUrl": "https://www.pexels.com/license/",
      "width": 960,
      "height": 1439,
      "alt": {
        "en": "The landscape framed by the opening of Loftsalahellir Cave",
        "zh": "从洛夫特萨拉洞穴洞口望出去的冰岛南岸景色"
      }
    }
  ]
};

export const southCoastPlaces: readonly NearbyPlace[] = [
  {
    "slug": "loftsalahellir",
    "name": "Loftsalahellir Cave",
    "mapRegion": "Geitafjall, Dyrhólaey, Mýrdalshreppur",
    "area": "south",
    "source": "https://www.katlageopark.com/geosites/geology-culture/dyrholaos-and-loftsalahellir/",
    "en": {
      "title": "Loftsalahellir Cave",
      "description": "A hillside tuff cave near Dyrhólaey and a former gathering place for Mýrdalur farmers.",
      "history": "Katla Geopark records that farmers from Mýrdalur assembled in this tuff cave on Geitafjall. The nearby Dyrhólaós estuary has mudflats used by migratory birds.",
      "highlights": "Look for the contrast between the tuff opening and the basalt formations and vegetation around it.",
      "photo": "From stable ground, frame the cave opening with the surrounding hillside without stepping onto vegetation.",
      "walk": "",
      "faq": [
        "Is this on the Reynisfjara beach?",
        "It sits inland on Geitafjall by the Dyrhólaey road. Hálsanefshellir is the cave on Reynisfjara."
      ]
    },
    "zh": {
      "title": "洛夫特萨拉洞穴（Loftsalahellir）",
      "description": "Dyrhólaey 附近的山坡凝灰岩洞穴，曾是米尔达鲁尔农民的集会地点。",
      "history": "卡特拉地质公园记载，米尔达鲁尔的农民曾在 Geitafjall 山上这座凝灰岩洞内集会。附近 Dyrhólaós 河口的潮滩是候鸟栖息地。",
      "highlights": "留意凝灰岩洞口、周围玄武岩地貌和山坡植被的对比。",
      "photo": "在稳固地面上把洞口和周边山坡一起纳入画面，避开植被。",
      "walk": "",
      "faq": [
        "洞穴在雷尼斯黑沙滩上吗？",
        "它位于通往 Dyrhólaey 的道路旁，坐落在内陆的 Geitafjall 山上。黑沙滩上的洞穴是 Hálsanefshellir。"
      ]
    },
    "manager": {
      "en": "Mýrdalshreppur lists the cave as the protected Loftsalir assembly site in its municipal planning documents. Katla UNESCO Global Geopark presents the cave and the nearby Dyrhólaós estuary as a geosite.",
      "zh": "米尔达鲁尔市镇（Mýrdalshreppur）在规划中将洞穴列入受保护的 Loftsalir 古集会遗址。卡特拉联合国教科文组织世界地质公园将洞穴和附近的 Dyrhólaós 河口纳入地质遗址导览。",
      "source": "https://www.vik.is/static/files/Skipulag-og_byggingarfulltrui/Skipulag_i_kynningu/sa1902_myrd_greinargerd-tillaga-juni-2023_.pdf#page=122"
    }
  },
  {
    "slug": "halsanefshellir",
    "name": "Hálsanefshellir Cave",
    "mapRegion": "Reynisfjara, Vík í Mýrdal",
    "area": "south",
    "source": "https://www.south.is/en/destinations/nature/nature/reynisfjara-reynisfjall-og-reynisdrangar",
    "en": {
      "title": "Hálsanefshellir Cave",
      "description": "See the basalt formations at Reynisfjara from permitted viewpoints near Vík. Check beach access before setting out.",
      "history": "This cave sits beneath the basalt cliffs at the east end of Reynisfjara. Visit South Iceland links the cliffs and the Reynisdrangar sea stacks to the geology of Reynisfjall.",
      "highlights": "From a permitted viewpoint, look for the straight basalt columns, the darker recess beneath the cliff and the offshore sea stacks.",
      "photo": "Use a zoom lens from a designated viewpoint for the columns and sea stacks. Keep away from the cliff, the cave and the waterline.",
      "walk": "",
      "faq": [
        "Can I go inside at low tide?",
        "Stay out of the cave. Low tide does not remove the risk of sudden waves or falling rock."
      ]
    },
    "zh": {
      "title": "哈尔萨内夫斯洞穴（Hálsanefshellir）",
      "description": "在 Vík 附近，从允许停留的观景区看雷尼斯黑沙滩的玄武岩地貌。出发前先查沙滩通行状况。",
      "history": "洞穴位于雷尼斯黑沙滩东端的玄武岩崖下。冰岛南部旅游局将崖壁和外海的 Reynisdrangar 海蚀柱归入同一片 Reynisfjall 地质地貌。",
      "highlights": "从允许停留的观景区观察笔直的玄武岩柱、崖下深色洞口和海中的海蚀柱。",
      "photo": "用长焦镜头从指定观景台拍摄岩柱与海蚀柱。远离崖壁、洞穴和水线。",
      "walk": "",
      "faq": [
        "退潮时可以进洞吗？",
        "不要进入洞内。退潮时仍有突袭浪和落石风险。"
      ]
    },
    "manager": {
      "en": "Reynisfjara’s landowners maintain visitor infrastructure around the beach, including the viewing facilities. Safetravel publishes beach access and surf advisories.",
      "zh": "雷尼斯黑沙滩的土地所有者负责维护观景设施等游客基础设施。Safetravel 发布沙滩通行和海浪警报。",
      "source": "https://www.ferdamalastofa.is/en/news/reynisfjara-recent-changes-due-to-coastal-erosion"
    }
  }
];
