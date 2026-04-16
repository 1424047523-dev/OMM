const featuredStream = [
  {
    category: "热点追踪",
    articleTitle: "完整专辑再次回到热点中心",
    dek: "新专辑发布正在重新强调整张作品的气息与结构。",
    label: "Hot Now",
    meta: ["News Stream", "更新于今日"],
    footerTitle: "编辑关注",
    footerText: "专辑发布 / 热点新闻",
    spine: "Hot Screen 01",
    album: {
      title: "Windswept Adan",
      artist: "Ichiko Aoba",
      note: "Lead Release",
    },
    overlayStats: ["New Album", "Ambient Folk", "Japan"],
  },
  {
    category: "新专辑发布",
    articleTitle: "城市感和松弛编排继续推进",
    dek: "让新作的信息层更轻，把注意力还给封面与声音气质。",
    label: "New Album",
    meta: ["华语", "Album Drop"],
    footerTitle: "今日上新",
    footerText: "适合首页头条位",
    spine: "Hot Screen 02",
    album: {
      title: "Cassa Nova",
      artist: "Sunset Rollercoaster",
      note: "New Release",
    },
    overlayStats: ["Featured Drop", "City Pop", "Taipei"],
  },
  {
    category: "场景更新",
    articleTitle: "独立现场重新升温",
    dek: "用一张封面和一个关键词概括本周场景变化。",
    label: "Scene Watch",
    meta: ["Asia", "Live Update"],
    footerTitle: "趋势观察",
    footerText: "热点现场 / 城市动态",
    spine: "Hot Screen 03",
    album: {
      title: "23",
      artist: "HYUKOH",
      note: "Scene File",
    },
    overlayStats: ["Live Circuit", "Indie Rock", "Seoul"],
  },
  {
    category: "编辑速写",
    articleTitle: "克制的专辑开场更值得反复听",
    dek: "像 Apple Music 的内容卡一样，用封面作为情绪入口。",
    label: "Editors' Note",
    meta: ["Listening", "This Week"],
    footerTitle: "本周推荐",
    footerText: "慢听 / 深读",
    spine: "Hot Screen 04",
    album: {
      title: "For Lovers",
      artist: "Lamp",
      note: "Editors' Pick",
    },
    overlayStats: ["Editors' Pick", "Soft Pop", "Tokyo"],
  },
];

const reviewEntries = [
  {
    category: "Album Review",
    headline: "青叶市子《Windswept Adan》",
    dek: "它不靠堆叠氛围取胜，而是把每一种声响都放在恰到好处的空气里，像一幅有潮汐感的水墨。",
    score: "9.1",
    filter: "J-Pop / J-Rock",
    accentClass: "",
    album: {
      title: "Windswept Adan",
      artist: "Ichiko Aoba",
    },
  },
  {
    category: "Album Review",
    headline: "落日飞车《Cassa Nova》",
    dek: "最迷人的地方不只是松弛，而是每一个声部都知道何时后退半寸，把空间让给整张专辑的呼吸。",
    score: "8.4",
    filter: "华语",
    accentClass: "alternate",
    album: {
      title: "Cassa Nova",
      artist: "Sunset Rollercoaster",
    },
  },
  {
    category: "EP Review",
    headline: "HYUKOH《23》",
    dek: "这张作品的情绪推进像行草里的提按转换，不靠暴烈反差，而靠连续的力度变化慢慢成立。",
    score: "8.2",
    filter: "K-Indie",
    accentClass: "third",
    album: {
      title: "23",
      artist: "HYUKOH",
    },
  },
  {
    category: "Album Review",
    headline: "Lamp《For Lovers》",
    dek: "它的柔和从来不是背景音乐式的无害，而是一种把细节压到很低、却始终精确的写法。",
    score: "8.8",
    filter: "J-Pop / J-Rock",
    accentClass: "",
    album: {
      title: "For Lovers",
      artist: "Lamp",
    },
  },
  {
    category: "Electronic Review",
    headline: "tofubeats《REFLECTION》",
    dek: "从节拍设计到音色选择都带着一种清澈的都市感，像玻璃幕墙上被风擦亮过的倒影。",
    score: "7.8",
    filter: "Electronic",
    accentClass: "alternate",
    album: {
      title: "REFLECTION",
      artist: "tofubeats",
    },
  },
  {
    category: "Album Review",
    headline: "deca joins《Go Slow》",
    dek: "它的魅力在于不急着证明自己，每个段落都像散步时的停顿，慢慢把情绪带到更深的地方。",
    score: "8.5",
    filter: "华语",
    accentClass: "third",
    album: {
      title: "Go Slow",
      artist: "deca joins",
    },
  },
];

const bestNewMusic = [
  { artist: "Ichiko Aoba", title: "Windswept Adan" },
  { artist: "Sunset Rollercoaster", title: "Cassa Nova" },
  { artist: "Lamp", title: "For Lovers" },
  { artist: "HYUKOH", title: "23" },
  { artist: "tofubeats", title: "REFLECTION" },
];

const editorialFeed = {
  featuredStream,
  reviews: reviewEntries,
  bestNewMusic,
};
