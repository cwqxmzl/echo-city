/* ---------- 世界特色产物池（箱庭探索 · 随机掉落） ---------- */
/* kind: gold 金币 / item 道具 / skill 技能 / fate 命运点 / echo 回响碎片 */
const WORLD_TREASURE = {
  sky:[
    {n:'风鸣石', kind:'gold', min:8, max:16},
    {n:'风羽护符', kind:'item', id:'windfeather'},
    {n:'风刃残篇', kind:'skill', id:'blade'},
    {n:'云海回响', kind:'echo', min:1, max:2}
  ],
  wuxia:[
    {n:'黑市银票', kind:'gold', min:10, max:20},
    {n:'玄铁重剑', kind:'item', id:'darksteel'},
    {n:'秘制金疮药', kind:'item', id:'potion'},
    {n:'武林人脉', kind:'fate', min:1, max:1}
  ],
  xianxia:[
    {n:'下品灵石', kind:'gold', min:10, max:20},
    {n:'千年灵根', kind:'item', id:'spiritroot'},
    {n:'御剑残卷', kind:'skill', id:'swordarts'},
    {n:'剑意共鸣', kind:'echo', min:1, max:2}
  ],
  ocean:[
    {n:'沉船金币', kind:'gold', min:12, max:22},
    {n:'珊瑚鳞甲', kind:'item', id:'coral_armor'},
    {n:'潮汐斩谱', kind:'skill', id:'tide'},
    {n:'深海明珠', kind:'fate', min:1, max:1}
  ],
  apoc:[
    {n:'军用罐头', kind:'gold', min:12, max:20},
    {n:'能量核心', kind:'item', id:'mpotion'},
    {n:'能量爆发', kind:'skill', id:'energy'},
    {n:'幸存者标记', kind:'echo', min:1, max:2}
  ],
  fantasy:[
    {n:'龙巢财宝', kind:'gold', min:14, max:24},
    {n:'龙鳞甲', kind:'item', id:'dragon_scale'},
    {n:'龙血药剂', kind:'item', id:'potion'},
    {n:'龙威祝福', kind:'fate', min:1, max:1}
  ],
  sci:[
    {n:'星尘合金', kind:'gold', min:14, max:22},
    {n:'外骨骼装甲', kind:'item', id:'exo'},
    {n:'黑客协议', kind:'skill', id:'hack'},
    {n:'深空回响', kind:'echo', min:1, max:2}
  ],
  inf:[
    {n:'副本结算币', kind:'gold', min:16, max:26},
    {n:'核心残片', kind:'item', id:'core_shard'},
    {n:'副本秘钥', kind:'fate', min:1, max:2},
    {n:'多元回响', kind:'echo', min:1, max:3}
  ],
  zelda:[
    {n:'卢比', kind:'gold', min:12, max:24},
    {n:'驱魔之剑', kind:'item', id:'mastersword'},
    {n:'勇者之心', kind:'fate', min:1, max:1},
    {n:'神庙回响', kind:'echo', min:1, max:2}
  ],
  hollow:[
    {n:'圣巢古币', kind:'gold', min:12, max:22},
    {n:'虚空碎片', kind:'item', id:'mpotion'},
    {n:'苍白之爪', kind:'skill', id:'pale'},
    {n:'虫巢回响', kind:'echo', min:1, max:2}
  ],
  elden:[
    {n:'卢恩', kind:'gold', min:16, max:28},
    {n:'黄金律法印', kind:'item', id:'golden_seal'},
    {n:'赐福回响', kind:'echo', min:1, max:2},
    {n:'玛丽卡祝福', kind:'fate', min:1, max:1}
  ],
  pet:[
    {n:'精灵金币', kind:'gold', min:10, max:20},
    {n:'精灵晶球', kind:'item', id:'mpotion'},
    {n:'收服之心', kind:'skill', id:'catch'},
    {n:'精灵祝福', kind:'fate', min:1, max:1}
  ],
  sekiro:[
    {n:'苇名金', kind:'gold', min:12, max:24},
    {n:'苇名村正', kind:'item', id:'kusanagi'},
    {n:'忍具暗器', kind:'item', id:'potion'},
    {n:'不死残响', kind:'echo', min:1, max:2}
  ],
  hades:[
    {n:'冥币', kind:'gold', min:14, max:26},
    {n:'冥河冲刺', kind:'skill', id:'blitz'},
    {n:'冥界药剂', kind:'item', id:'potion'},
    {n:'亡者回响', kind:'echo', min:1, max:2}
  ],
  guoyun:[
    {n:'国运国库', kind:'gold', min:16, max:28},
    {n:'国运加护', kind:'skill', id:'guoyun'},
    {n:'国运玉玺', kind:'fate', min:1, max:2},
    {n:'龙脉回响', kind:'echo', min:1, max:2}
  ],
  wanzu:[
    {n:'万族战利品', kind:'gold', min:18, max:30},
    {n:'人族气运印', kind:'item', id:'wanzu_seal'},
    {n:'先烈愿力', kind:'echo', min:1, max:3},
    {n:'万族荣光', kind:'fate', min:1, max:1}
  ],
  guimi:[
    {n:'旧城银币', kind:'gold', min:12, max:22},
    {n:'塔罗占卜', kind:'skill', id:'tarot'},
    {n:'神秘药剂', kind:'item', id:'potion'},
    {n:'占卜灵感', kind:'fate', min:1, max:1}
  ],
  honghuang:[
    {n:'洪荒灵石', kind:'gold', min:18, max:30},
    {n:'混沌灵宝', kind:'item', id:'honghuang_ling'},
    {n:'开天遗韵', kind:'echo', min:1, max:3},
    {n:'圣人讲道', kind:'fate', min:1, max:2}
  ],
  zhutian:[
    {n:'万界碎金', kind:'gold', min:14, max:26},
    {n:'诸天穿梭', kind:'skill', id:'zhutian'},
    {n:'界门秘钥', kind:'echo', min:1, max:2},
    {n:'穿梭灵感', kind:'fate', min:1, max:1}
  ],
  genshin:[
    {n:'摩拉', kind:'gold', min:16, max:26},
    {n:'神之眼', kind:'item', id:'vision'},
    {n:'圣遗物', kind:'item', id:'artifacts'},
    {n:'元素结晶', kind:'echo', min:1, max:2}
  ]
};
function worldTreasure(w){ return WORLD_TREASURE[w.id] || []; }
function drawTreasure(w){
  const pool = worldTreasure(w);
  if(!pool.length) return {n:'一枚残响', kind:'gold', min:5, max:12};
  return pool[rand(pool.length)];
}
function grantTreasure(t, w){
  /* 按特色产物类型发奖，已拥有则折算金币 */
  const wName = w? '（'+w.name+'）' : '';
  if(t.kind==='gold'){ let g = t.min + rand(t.max-t.min+1); if(tagSetActive().includes('wealth')) g = Math.round(g*1.25); S.gold += g; return `获得 ${t.n}${wName} —— 金币 +${g}`; }
  if(t.kind==='fate'){ const f = t.min + rand((t.max||t.min)-(t.min)+1); S.fate += f; return `获得 ${t.n}${wName} —— 命运点 +${f}`; }
  if(t.kind==='echo'){ const e = t.min + rand((t.max||t.min)-(t.min)+1); S.echoes += e; return `获得 ${t.n}${wName} —— 回响碎片 +${e}`; }
  if(t.kind==='item'){
    const it = itemById(t.id);
    if(S.items.includes(t.id)){ const g = 12 + rand(8); S.gold += g; return `「${it? it.name : t.n}」已拥有，折换金币 +${g}`; }
    S.items.push(t.id); return `获得 ${t.n}${wName} —— 「${it? it.name : t.n}」已收入背包`;
  }
  if(t.kind==='skill'){
    const sk = skillById(t.id);
    if(S.skillPool.includes(t.id) || S.skills.includes(t.id)){ const g = 14 + rand(10); S.gold += g; return `「${sk? sk.name : t.n}」已习得，折换金币 +${g}`; }
    S.skillPool.push(t.id); return `获得 ${t.n}${wName} —— 习得技能「${sk? sk.name : t.n}」（可在角色面板更换携带）`;
  }
  const g = t.min + rand((t.max||t.min)-t.min+1); S.gold += g; return `获得 ${t.n} —— 金币 +${g}`;
}

/* ---------- 跨世界搜打撤行动 · 箱庭探索 ---------- */