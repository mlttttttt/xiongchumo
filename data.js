// 组织活动数据
const organizationsData = [
  {
    id: 'five_person_dungeon',
    name: '互帮互助五人本',
    description: '百业成员互帮互助，齐心协力，共同拿下五人本！',
    host: '任何百业成员',
    time: '任何时间',
    location: '任何地点',
    image: 'https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758524660686_qdqqd_1yad00.jpg'
  },
  {
    id: 'ten_person_dungeon',
    name: '互帮互助十人本',
    description: '百业成员互帮互助，齐心协力，共同拿下双十人本！',
    host: '任何百业成员',
    time: '一般周一',
    location: '任何地点',
    image: 'https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758524664491_qdqqd_8gl1jv.jpg'
  },
  {
    id: 'ten_person_dungeon',
    name: '刀房大乱斗',
    description: '2v2、3v3、5v5供你选择！今天你乱斗了吗！',
    host: '任何百业成员',
    time: '任何时间',
    location: '任何地点',
    image: 'https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758524416091_qdqqd_lhbvjs.jpg'
  }
];

// 演示视频数据
const demoVideos = [
  {
    id: '1',
    name: '抖音混剪视频',
    // 大屏幕(1200px及以上)使用iframe嵌入
    iframeUrl: 'https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758524761324_qdqqd_cz9hzx.jpg',
    // 小屏幕(1199px及以下)使用video标签，将视频缩小分辨率后，上传到图床得到的链接
    url: 'https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758524761324_qdqqd_cz9hzx.jpg',
    // 强制在所有分辨率下都使用video标签（优先级高于iframe）true是强制，flase 不强制
    forceUseVideo: false
  }
];

// 角色数据管理
const characterData = [
  {
    name: "氿湄",
    title: "社长",
    desc: " ",
    tags: ["全流派无我"],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535848913_qdqqd_46gajn.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758517861412_qdqqd_c19bua.jpg",
    ]
  },
  {
    name: "乖趴",
    title: "副社长",
    desc: "",
    tags: ["熊二"],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536059379_qdqqd_m8xi11.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758517839768_qdqqd_ev4ebo.jpg",
    ]
  },
  {
    name: "史泰农",
    title: "指挥",
    desc: "",
    tags: ["牛叔"],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar16.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758517854697_qdqqd_sabitq.jpg",
    ]
  },
  {
    name: "陳怡曦",
    title: "指挥",
    desc: "",
    tags: ["陈叔"],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536214278_qdqqd_dod1nk.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758517845578_qdqqd_7r7bu9.jpg"]
  },
  {
    id: '',
    name: "陌冉笙歌",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar41.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535408660_qdqqd_fcfkfr.jpg",
    ]
  },
  {
    id: '',
    name: "腾羊天下",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535616654_qdqqd_d9762g.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535769700_qdqqd_qr6r1w.jpg",
    ]
  },
  {
    id: '',
    name: "恋猫时雨",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar2.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535416708_qdqqd_1o92p0.jpg",
    ]
  },
  {
    id: '',
    name: "晴色入青山丶",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536347695_qdqqd_zv1v0x.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535420055_qdqqd_0qb3ch.jpg",
    ]
  },
  {
    id: '',
    name: "江凭扇",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar37.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535421777_qdqqd_cvc7xy.jpg",
    ]
  },
  {
    id: '',
    name: "白越魁",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535874807_qdqqd_zh8al8.jpg",
    art: ["https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1757397842303_qdqqd_decdsj.avif"]
  },
  {
    id: '',
    name: "白色灰烬",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536717777_qdqqd_psorz0.jpg",
    art: ["https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536722012_qdqqd_4qyjbf.jpg"]
  },
  {
    id: '',
    name: "袅袅烟",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536914328_qdqqd_eq3g1y.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536918319_qdqqd_29zppw.jpg",
    ]
  },
  {
    id: '',
    name: "遇暄柳",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar83.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537049392_qdqqd_oygmv5.jpg",
    ]
  },
  {
    id: '',
    name: "兰粟",
    title: "",
    desc: "",
    tags: ["大师姐"],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar41.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537147881_qdqqd_q8jzi6.jpg",
    ]
  },
  {
    id: '',
    name: "林奉爻",
    title: "",
    desc: "",
    tags: [""],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537265943_qdqqd_zwmlgm.jpg",
    art: ["https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537269393_qdqqd_jgtyse.jpg"]
  },
  {
    id: '',
    name: "宿梧笙",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537417584_qdqqd_5u6jsj.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537421423_qdqqd_p9exym.jpg",
    ]
  },
  {
    id: '',
    name: "真的好想睡觉",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar49.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537517076_qdqqd_wf83v3.jpg",
    ]
  },
  {
    id: '',
    name: "吉光你抓不住",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537589830_qdqqd_2tllk8.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537594302_qdqqd_rby4wi.jpg",
    ]
  },
  {
    id: '',
    name: "镜梦泽",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar81.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537733458_qdqqd_0eorz9.jpg",
    ]
  },
  {
    id: '',
    name: "戒川的阿房",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar66.avif",
    art: ["https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537898920_qdqqd_xa08hj.jpg"]
  },
  {
    id: '',
    name: "尹墨染啊",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538045403_qdqqd_u4twyz.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538050852_qdqqd_dqj8cg.jpg"
    ]
  },
  {
    id: '',
    name: "我叫霁云",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar29.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538222901_qdqqd_jce66q.jpg"
    ]
  },
  {
    id: '',
    name: "肖明筠",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538323255_qdqqd_n1k85j.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538327819_qdqqd_cmi6jd.jpg",
    ]
  },
  {
    id: '',
    name: "陳梓尘丶",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537417584_qdqqd_5u6jsj.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538442246_qdqqd_yaz5eo.jpg",
    ]
  },
  {
    id: ' ',
    name: "那刻夏夏夏",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538601201_qdqqd_9yjioc.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538607686_qdqqd_sij209.jpg",
    ]
  },
  {
    id: ' ',
    name: "云归仪",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538816374_qdqqd_bszs0o.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538819567_qdqqd_bkvkcd.jpg",
    ]
  },
  {
    id: ' ',
    name: "庆伊苏",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758537265943_qdqqd_zwmlgm.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538824584_qdqqd_dcuhxx.jpg",
    ]
  },
  {
    id: ' ',
    name: "周刃川",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538982821_qdqqd_910etr.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538985396_qdqqd_thzzsk.jpg",
    ]
  },
  {
    id: ' ',
    name: "游星仪",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539102519_qdqqd_3ly8nr.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539106366_qdqqd_z6i0pv.jpg",
    ]
  },
   {
    id: '',
    name: "儡嘞",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar45.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758526493155_qdqqd_ii6gvs.jpg",
    ]
  },
 {
    id: ' ',
    name: "竑霖",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar78.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539233284_qdqqd_bezr3s.jpg",
    ]
  },
  {
    id: ' ',
    name: "涛涛一号",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539321044_qdqqd_segoo7.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539327796_qdqqd_l0a0a7.jpg",
    ]
  },
  {
    id: ' ',
    name: "是面包树呀",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538816374_qdqqd_bszs0o.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539432393_qdqqd_iq7rhn.jpg",
    ]
  },
  {
    id: ' ',
    name: "棠团鱼",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539573205_qdqqd_r99z4h.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539575986_qdqqd_ft3oii.jpg",
    ]
  },
{
    id: ' ',
    name: "余棠晚",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539767556_qdqqd_9gohqo.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539774582_qdqqd_kpcjkv.jpg",
    ]
  },
  {
    id: ' ',
    name: "小葵睡不捉",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536214278_qdqqd_dod1nk.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539900420_qdqqd_zndc9p.jpg",
    ]
  },
  {
    id: ' ',
    name: "奈斯兔咪头柚",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535858396_qdqqd_4qt1mb.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540020545_qdqqd_q28e4p.jpg",
    ]
  },
  {
    id: ' ',
    name: "朱雬",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540151239_qdqqd_olcwtt.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540154665_qdqqd_4612uj.jpg",
    ]
  },
  {
    id: ' ',
    name: "陪捏蓝许个愿",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar25.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540272640_qdqqd_ybccoi.jpg",
    ]
  },
  {
    id: ' ',
    name: "有辣味甜椒咖",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538601201_qdqqd_9yjioc.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540364578_qdqqd_otzxlj.jpg",
    ]
  },
  {
    id: '',
    name: "裴颂南",
    title: "",
    desc: "",
    tags: [],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540419177_qdqqd_7apwin.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758525720601_qdqqd_nfuq5v.jpg",
    ]
  },
  {
    id: ' ',
    name: "斯胭",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535854214_qdqqd_i1e22d.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540514493_qdqqd_0n3i2g.jpg",
    ]
  },{
    id: ' ',
    name: "吕宜仙",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758536717777_qdqqd_psorz0.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540604838_qdqqd_tgq7od.jpg",
    ]
  },
  {
    id: ' ',
    name: "沈云谨",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540716732_qdqqd_kn58uq.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540722718_qdqqd_6l0lyi.jpg",
    ]
  },
  {
    id: ' ',
    name: "如煌",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539767556_qdqqd_9gohqo.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540848095_qdqqd_lg918z.jpg",
    ]
  },
  {
    id: ' ',
    name: "封鱼修丶",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539573205_qdqqd_r99z4h.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540942991_qdqqd_xwkytd.jpg",
    ]
  },
  
  {
    id: ' ',
    name: "怆怀",
    title: "",
    desc: "  ",
    tags: [ "小师姐"  ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar29.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541023773_qdqqd_r7ivq4.jpg",
    ]
  },
  {
    id: ' ',
    name: "叶夙之",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar77.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541108409_qdqqd_gicfef.jpg",
    ]
  },
  {
    id: ' ',
    name: "早睡好",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758538045403_qdqqd_u4twyz.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541197147_qdqqd_m4akzu.jpg",
    ]
  },
  {
    id: ' ',
    name: "喝可乐的鸡翅",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535848913_qdqqd_46gajn.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541310286_qdqqd_sbc6g2.jpg",
    ]
  },{
    id: ' ',
    name: "甜糕碗",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540716732_qdqqd_kn58uq.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541460050_qdqqd_ujz9nr.jpg",
    ]
  },
  {
    id: ' ',
    name: "映芙霖",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar1.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541534459_qdqqd_ul1l3n.jpg",
    ]
  },
  {
    id: ' ',
    name: "齐姝礼",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541669356_qdqqd_g7avsr.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541680120_qdqqd_93omu3.jpg",
    ]
  },
  {
    id: ' ',
    name: "泠庭叶",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar49.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541767560_qdqqd_nt53ml.jpg",
    ]
  },
  
  {
    id: ' ',
    name: "亓官南絮",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758539767556_qdqqd_9gohqo.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541847898_qdqqd_7qw3nf.jpg",
    ]
  },
  {
    id: ' ',
    name: "蕤宴",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar21.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758541958188_qdqqd_17ql1v.jpg",
    ]
  },
  {
    id: ' ',
    name: "步俦楚",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758535848913_qdqqd_46gajn.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758542071338_qdqqd_nb7lti.jpg",
    ]
  },
  {
    id: ' ',
    name: "皎然然",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758542181940_qdqqd_iulkym.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758542187612_qdqqd_4i3xyo.jpg",
    ]
  },{
    id: ' ',
    name: "杨文若云",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758540419177_qdqqd_7apwin.jpg",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758542352804_qdqqd_br4laf.jpg",
    ]
  },
  {
    id: ' ',
    name: "陌浅夜心",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar15.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758542493783_qdqqd_rzhr0s.jpg",
    ]
  },
  {
    id: ' ',
    name: "山荷华",
    title: "",
    desc: "  ",
    tags: [   ],
    avatar: "https://gitee.com/tx-feng/FengHuaWuQue/raw/Vue/Static/player/avatar/avatar51.avif",
    art: [
      "https://s3plus.meituan.net/opapisdk/op_ticket_885190757_1758542499295_qdqqd_xtqr35.jpg",
    ]
  },
]

// 工具函数
function getOrganizationById(id) {
  return organizationsData.find(org => org.id === id);
}

function getCharacterById(id) {
  return characterData.find(char => char.id === id);
}