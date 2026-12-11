
"use strict";


/* ============================================================
   赢赢赢，骰子中间窜窜窜之文游大冒险 —— 数据层
   ============================================================ */

/* ---------- 品级 ---------- */
const GRADE = {
  D:{name:'劣品',color:'#8a93a6'},
  C:{name:'凡品',color:'#cfd6e6'},
  B:{name:'良品',color:'#5aa7e8'},
  A:{name:'精品',color:'#b78df0'},
  S:{name:'绝品',color:'#f0a04c'},
  SS:{name:'史诗',color:'#ff8a6b'},
  SSS:{name:'神话',color:'#ffd54a'}
};
const GRADE_WEIGHT = [['SSS',1],['SS',2],['S',4],['A',7],['B',10],['C',8],['D',5]];

/* ---------- 天赋库（网游文金手指 × 肉鸽构筑） ---------- */
const TALENTS = [
  {id:'mem',grade:'C',type:'记忆型',name:'过目不忘',
   desc:'你的记忆如同一座永不落灰的档案馆。探索与抉择时，额外揭示 1 条隐藏情报。',
   flavor:'“这扇门，我上一次轮回也见过。”',
   mod:{reveal:1}},
  {id:'wit',grade:'B',type:'悟性型',name:'天生悟性',
   desc:'万法皆可学，万事皆可悟。所有战斗判定 +10，战斗技能等级视为 +1。',
   flavor:'别人苦修十年，你只看了三眼。',
   mod:{combat:10}},
  {id:'body',grade:'A',type:'体质型',name:'纯阳之体',
   desc:'阳气冲霄，百邪不侵。每场战斗结束后恢复 8 点生命；深渊系判定 +15。',
   flavor:'那些阴魂不散的东西，最怕你这样的人。',
   mod:{heal:8,abyss:15}},
  {id:'dragon',grade:'S',type:'血脉型',name:'龙裔血脉',
   desc:'沉睡在灵魂深处的龙血开始沸腾。力量 +8，生命上限 +40，每次战斗胜利再回 5 点血——可随轮回次数进化。',
   flavor:'血脉觉醒之日，万物俯首。',
   mod:{str:8,maxhp:40}},
  {id:'panel',grade:'B',type:'系统型',name:'任务面板',
   desc:'一个只有你能看见的面板。每次轮回额外触发 1 个支线任务，支线奖励翻倍。',
   flavor:'【叮—— 支线任务已刷新。】',
   mod:{quest:1}},
  {id:'eye',grade:'A',type:'信息型',name:'数据之眼',
   desc:'你可以看见世界的底层代码。战斗中显示敌人弱点（伤害 +10），所有判定 +14。',
   flavor:'在你眼中，万物都是参数。',
   mod:{check:10,weak:6}},
  {id:'feast',grade:'SS',type:'斩杀型',name:'致命盛宴',
   desc:'对生命低于 30% 的目标直接斩杀——无视一切防御与闪避。',
   flavor:'盛宴开始，无人离席。',
   mod:{execute:.30}},
  {id:'blink',grade:'S',type:'刺杀型',name:'十步一杀',
   desc:'战斗首回合必定先手暴击；暴击伤害提升至 +80%，前两回合闪避需求 +8。',
   flavor:'十步之内，人尽敌国。',
   mod:{first:1,crit:.30,critdmg:1.5}},
  {id:'fate',grade:'SSS',type:'欧皇型',name:'天命之子',
   desc:'命运站在你这一边。大成功区间扩为 1-12；大失败（98+）自动重掷一次；开局额外 +1 命运点。',
   flavor:'当你的骰子落下的那一刻，神就已经输了。',
   mod:{crit1:10,reluck:1}},
  {id:'bag',grade:'D',type:'道具型',name:'百宝袋',
   desc:'不知从何而来的次元口袋。开局额外获得 2 件随机道具。',
   flavor:'你永远不知道袋子里还有什么。',
   mod:{items:2}},
  {id:'echo_mem',grade:'SS',type:'重生型',name:'前尘回响',
   desc:'你是少数记得上一次轮回的人。开局预知 1 个关键事件走向，判定 +15。',
   flavor:'这一次，我不会再犯同样的错了。',
   mod:{check:15,foresight:1}},
  {id:'grandpa',grade:'S',type:'寄宿型',name:'老爷爷寄宿',
   desc:'你的灵魂深处寄宿着一位神秘老者的残识。每场战斗可抵挡一次致命伤害。',
   flavor:'“小子，把这条命，交给老夫。”',
   mod:{guard:1}},
  {id:'growth',grade:'A',type:'成长型',name:'无限成长',
   desc:'你的成长没有上限。每场战斗胜利后，随机属性 +1（可突破常规上限）。',
   flavor:'他今天不是昨天的他，明天也不是今天的他。',
   mod:{grow:1}},
  {id:'charm',grade:'B',type:'社交型',name:'魅惑之躯',
   desc:'谈笑间，人心自倾。社交判定 +30，NPC 初始好感 +1。',
   flavor:'不需要动手，只需一句话。',
   mod:{social:30,favor:1}},
  {id:'iron',grade:'A',type:'防御型',name:'铁壁之躯',
   desc:'肉身如铁，不动如山。受到的所有伤害 -30%。',
   flavor:'刀枪剑戟，于我如挠痒。',
   mod:{mit:0.30}},
  {id:'eternal',grade:'SSS',type:'防御型',name:'永恒防御',
   desc:'自身所掌握的一切防御技能，品质自动晋升为金色——钢铁之躯（受击-50%）、反甲（受击反弹）、狂徒（每回合回复 8% 生命）、无敌（致命伤害 40% 免疫）。',
   flavor:'“防御，就是最好的进攻。”',
   mod:{mit:0.50}}
];

/* ---------- 职业（角色系统） ---------- */
const CLASSES = [
  {id:'sword', name:'剑客', role:'近战 · 攻守兼备',
   desc:'一柄旧日长剑，斩开数据洪流。力量优先，攻守兼备，适合正面突破。',
   str:3,agi:1,int:0,cha:0,con:1,per:0,maxHp:10,
   weapon:'iron_sword', armor:'cloth',
   skills:['slash','pierce','shield'],
   pool:['slash','pierce','shield','warscry','cleave','bloodslash']},
  {id:'mage', name:'术师', role:'法术 · 毁灭爆发',
   desc:'以智力驾驭数据本源，火与雷随念而生。身板脆弱，但出手即是毁天灭地。',
   str:0,agi:0,int:4,cha:1,con:0,per:1,maxHp:2,
   weapon:'arcane_staff', armor:'robe',
   skills:['fireball','frost','heal'],
   pool:['fireball','frost','thunder','heal','holy','aim']},
  {id:'assassin', name:'刺客', role:'敏捷 · 一击致命',
   desc:'行走于阴影之中，高暴击高闪避。先手制敌，来去如风。',
   str:1,agi:4,int:0,cha:0,con:0,per:1,maxHp:4,
   weapon:'steel_dagger', armor:'leather',
   skills:['cleave','bloodslash','haste'],
   pool:['cleave','bloodslash','haste','aim','slash','taunt']},
  {id:'medic', name:'医修', role:'辅助 · 治疗续航',
   desc:'悬壶济世，以符箓之术撑起整支队伍的生机。耐打，且能让敌人打到怀疑人生。',
   str:0,agi:0,int:1,cha:3,con:2,per:0,maxHp:8,
   weapon:'jade_talisman', armor:'robe',
   skills:['heal','holy','shield'],
   pool:['heal','holy','shield','taunt','frost','warscry']},
{id:'tide', name:'潮汐海盗', role:'近战 · 吸血续航（海洋世界）',
   desc:'从深渊海沟爬出来的浪里白条，刀口舔血、血里回血。潮汐会记住每一个敢闯深海的疯子。',
   str:2,agi:1,int:0,cha:0,con:1,per:0,maxHp:6,
   weapon:'steel_dagger', armor:'leather',
   skills:['tide','slash','sonar'],
   pool:['tide','slash','sonar','cleave','bloodslash','haste']},
  {id:'paladin', name:'圣骑士', role:'防御 · 龙威圣焰（西幻世界）',
   desc:'从巨龙巢穴归来的守誓者，一手举盾一手燃着圣焰。队友倒下之前，他不会先倒。',
   str:2,agi:0,int:0,cha:0,con:2,per:0,maxHp:8,
   weapon:'iron_sword', armor:'cloth',
   skills:['pierce','shield','roar'],
   pool:['pierce','shield','roar','holyfire','warscry','rage']},
  {id:'hunter', name:'逐风猎手', role:'敏捷 · 陷阱连发（旷野神域）',
   desc:'旷野上追着灾厄跑了一百年的猎人，弓、刀、陷阱三件套。风是他的朋友，猎物是他下顿饭。',
   str:0,agi:3,int:0,cha:0,con:0,per:1,maxHp:4,
   weapon:'steel_dagger', armor:'leather',
   skills:['aim','blade','trap'],
   pool:['aim','blade','trap','cleave','catch','haste']},
  {id:'warlock', name:'死灵术士', role:'法术 · 冥界爆破（冥界）',
   desc:'与冥河做过交易的男人。以亡灵之姿行走人间，出手即是三界最阴间的法术。',
   str:0,agi:0,int:3,cha:0,con:0,per:1,maxHp:3,
   weapon:'arcane_staff', armor:'robe',
   skills:['blitz','frost','steam'],
   pool:['blitz','frost','steam','pale','heal','aim']},
  {id:'tamer', name:'驯兽师', role:'辅助 · 收服万灵（精灵大陆）',
   desc:'精灵大陆上最受欢迎的驯兽师，万物皆可收服。打不过的敌人？先收服，再让它打别人。',
   str:0,agi:0,int:0,cha:3,con:1,per:0,maxHp:6,
   weapon:'jade_talisman', armor:'robe',
   skills:['catch','heal','shield'],
   pool:['catch','heal','shield','aim','taunt','frost']},
  {id:'rider', name:'诸天行者', role:'混合 · 万界穿梭（诸天）',
   desc:'在诸天万界之间串门成瘾的旅行者。每个世界偷一手绝活，串成自己的看家本领。',
   str:0,agi:2,int:1,cha:0,con:0,per:1,maxHp:5,
   weapon:'iron_sword', armor:'leather',
   skills:['zhutian','bladedance','cleave'],
   pool:['zhutian','bladedance','cleave','haste','aim','fireball']},
];

/* ---------- 技能库（三技能槽构筑） ---------- */
const SKILLS = {
  slash:{name:'横斩',type:'atk',mp:8,power:1.4,desc:'基础斩击，造成 1.4 倍力量伤害——新手之友，胜在便宜'},
  pierce:{name:'破甲击',type:'atk',mp:12,power:1.3,arm:true,desc:'无视防御的重击，伤害 1.3 倍'},
  cleave:{name:'连斩',type:'atk',mp:14,power:0.8,hits:2,desc:'连续斩击两次，每次 0.8 倍伤害'},
  bloodslash:{name:'吸血斩',type:'atk',mp:16,power:1.4,steal:.5,desc:'1.4 倍伤害，并回复伤害的一半'},
  warscry:{name:'战吼',type:'buff',mp:10,atkup:true,desc:'攻击力 +50%，持续 2 回合'},
  fireball:{name:'火球术',type:'atk',mp:16,power:2.0,int:true,desc:'2.0 倍智力法术伤害'},
  frost:{name:'寒冰箭',type:'atk',mp:12,power:1.4,int:true,freeze:true,desc:'1.4 倍法术伤害，30% 冻结敌人一回合'},
  thunder:{name:'雷霆万钧',type:'atk',mp:22,power:2.6,int:true,desc:'2.6 倍智力的毁灭性法术'},
  elemental:{name:'元素反应',type:'atk',mp:18,power:2.4,int:true,desc:'2.4 倍智力伤害——水火蒸发、冰火融化，元素反应的极致输出'},
  heal:{name:'回春术',type:'heal',mp:14,heal:.35,int:true,desc:'回复 35% 生命上限'},
  holy:{name:'圣愈术',type:'heal',mp:20,heal:.6,int:true,desc:'回复 60% 生命上限'},
  shield:{name:'铁壁',type:'def',mp:10,guard:true,desc:'获得护盾，接下来两回合减伤 60%'},
  haste:{name:'疾风步',type:'buff',mp:10,haste:true,desc:'本回合先手，闪避 +30'},
  aim:{name:'瞄准',type:'buff',mp:8,aim:true,desc:'下一次攻击必定命中'},
  taunt:{name:'嘲讽',type:'buff',mp:8,taunt:true,desc:'吸引火力，下回合受击伤害 -40%'},
  rage:{name:'狂暴',type:'buff',mp:12,rage:true,desc:'暴击率 +50%，持续 2 回合'},
  /* —— 跨世界搜打撤 · 世界专属技能 —— */
  blade:{name:'风刃剑诀',type:'atk',mp:18,power:1.2,hits:3,desc:'三连风刃，每次 1.2 倍伤害（空岛）'},
  tide:{name:'潮汐斩',type:'atk',mp:14,power:1.6,steal:.4,desc:'1.6 倍伤害并吸血 40%（海洋）'},
  swordarts:{name:'御剑术',type:'atk',mp:20,power:2.2,int:true,desc:'飞剑贯穿，2.2 倍智力伤害（仙侠）'},
  energy:{name:'能量爆发',type:'atk',mp:18,power:1.8,rage:true,desc:'1.8 倍伤害并进入狂暴（末世）'},
  hack:{name:'黑客协议',type:'atk',mp:16,power:1.5,arm:true,int:true,desc:'无视防御的 1.5 倍伤害（科幻）'},
  pale:{name:'苍白之爪',type:'atk',mp:16,power:1.8,desc:'虚空残响凝成的利爪，1.8 倍伤害（圣巢）'},
  catch:{name:'收服之心',type:'buff',mp:10,aim:true,desc:'下一次攻击必定命中（精灵大陆）'},
  blitz:{name:'冥河冲刺',type:'atk',mp:15,power:1.5,hits:2,desc:'连刺两次，每次 1.5 倍伤害（冥界）'},
  guoyun:{name:'国运加护',type:'buff',mp:12,rage:true,desc:'举国气运入体，暴击率 +50%，持续 2 回合（国运）'},
  tarot:{name:'塔罗占卜',type:'heal',mp:14,heal:.3,int:true,desc:'窥探命运回响，回复 30% 生命（诡秘）'},
  zhutian:{name:'诸天穿梭',type:'buff',mp:12,haste:true,desc:'穿梭诸天，本回合先手且闪避 +30（诸天）'},
  /* —— 第三十五轮：更多世界专属技能 —— */
  sonar:{name:'声呐脉冲',type:'atk',mp:14,power:1.5,int:true,freeze:true,desc:'1.5 倍法术伤害，30% 冻结一回合（海洋）'},
  roar:{name:'龙吼',type:'buff',mp:14,atkup:true,taunt:true,desc:'龙威震慑：攻击力 +50% 且下回合受击 -40%（西幻）'},
  holyfire:{name:'圣焰',type:'heal',mp:18,heal:.5,int:true,desc:'圣焰护体，回复 50% 生命上限（西幻）'},
  steam:{name:'蒸汽爆破',type:'atk',mp:18,power:1.9,int:true,desc:'1.9 倍智力伤害，高压蒸汽炸裂（末世）'},
  trap:{name:'陷阱术',type:'atk',mp:12,power:1.2,arm:true,desc:'无视防御的 1.2 倍伤害（旷野神域）'},
  bladedance:{name:'剑舞',type:'atk',mp:16,power:0.7,hits:4,desc:'四段剑舞，每次 0.7 倍伤害（仙侠）'}
};

/* ---------- 道具 ---------- */
const ITEMS = [
  {id:'potion',name:'回响药剂',type:'consumable',desc:'使用后恢复 25 点生命。',use:'heal',val:25},
  {id:'mpotion',name:'灵气药剂',type:'consumable',desc:'使用后恢复 30 点法力。',use:'mp',val:30},
  {id:'memcard',name:'记忆卡',type:'consumable',desc:'战斗外使用，立即揭示一个隐藏选项。',use:'reveal',val:1},
  {id:'coin',name:'命运币',type:'consumable',desc:'使用后命运点 +1。',use:'fate',val:1},
  {id:'dagger',name:'数据匕首',type:'trinket',desc:'战斗攻击判定 +8（被动）。',use:'passive',val:8,equip:{}},
  {id:'vision',name:'神之眼',type:'trinket',desc:'提瓦特元素之力凝成的凭证：战斗攻击判定 +8（被动）。',use:'passive',val:8,equip:{}},
  {id:'artifacts',name:'圣遗物',type:'trinket',desc:'古老神明遗落的圣物：受到的伤害 -5%（被动）。',use:'passive',val:5,equip:{}},
  {id:'mark',name:'灰袍印记',type:'key',desc:'灰袍商人留下的信物，或许能换来一个真相。',use:'flag',val:'merchant_mark'},
  /* 武器 */
  {id:'iron_sword',name:'旧日长剑',type:'weapon',desc:'力量 +3',equip:{str:3}},
  {id:'arcane_staff',name:'奥术法杖',type:'weapon',desc:'智力 +3',equip:{int:3}},
  {id:'steel_dagger',name:'淬毒匕首',type:'weapon',desc:'敏捷 +3',equip:{agi:3}},
  {id:'jade_talisman',name:'青玉符箓',type:'weapon',desc:'智力 +2 体质 +1',equip:{int:2,con:1}},
  {id:'darksteel',name:'玄铁重剑',type:'weapon',desc:'力量 +4（武侠世界掉落）',equip:{str:4},set:'wuxia'},
  /* 防具 */
  {id:'cloth',name:'旧式工装',type:'armor',desc:'体质 +1',equip:{con:1}},
  {id:'leather',name:'皮制护甲',type:'armor',desc:'敏捷 +1 体质 +1',equip:{agi:1,con:1}},
  {id:'robe',name:'符文长袍',type:'armor',desc:'智力 +1 体质 +1',equip:{int:1,con:1}},
  {id:'coral_armor',name:'珊瑚鳞甲',type:'armor',desc:'体质 +3，受伤 -10%（海洋世界掉落）',equip:{con:3},mit:.10,set:'wuxia'},
  {id:'dragon_scale',name:'龙鳞甲',type:'armor',desc:'体质 +3，受伤 -15%（西幻世界掉落）',equip:{con:3},mit:.15,set:'fantasy'},
  {id:'exo',name:'外骨骼装甲',type:'armor',desc:'力量 +2 体质 +2（科幻世界掉落）',equip:{str:2,con:2}},
  /* 饰品 */
  {id:'windfeather',name:'风羽护符',type:'trinket',desc:'敏捷 +3（空岛世界掉落）',equip:{agi:3}},
  {id:'spiritroot',name:'千年灵根',type:'trinket',desc:'智力 +3（仙侠世界掉落）',equip:{int:3}},
  {id:'core_shard',name:'核心残片',type:'trinket',desc:'全属性 +1（无限流世界掉落）',equip:{str:1,agi:1,int:1,cha:1,con:1,per:1}},
  {id:'mastersword',name:'驱魔之剑',type:'weapon',desc:'力量 +5，攻击判定 +10（旷野神域掉落）',equip:{str:5},atk:10,set:'fantasy'},
  {id:'kusanagi',name:'苇名村正',type:'weapon',desc:'敏捷 +4，攻击判定 +6（苇名国掉落）',equip:{agi:4},atk:6},
  {id:'golden_seal',name:'黄金律法印',type:'trinket',desc:'全属性 +1，受伤 -8%（交界之地掉落）',equip:{str:1,agi:1,int:1,cha:1,con:1,per:1},mit:.08},
  {id:'wanzu_seal',name:'人族气运印',type:'trinket',desc:'全属性 +1，受伤 -10%（万族战场掉落）',equip:{str:1,agi:1,int:1,cha:1,con:1,per:1},mit:.10},
  {id:'honghuang_ling',name:'混沌灵宝',type:'trinket',desc:'智力 +3，攻击判定 +8（洪荒古界掉落）',equip:{int:3},atk:8}
];

/* ---------- 敌人 ---------- */
const ENEMIES = {
  ghost:{name:'回响幽灵',hp:26,atk:8,dc:42,spd:10,gold:8,xp:30,
    desc:'半透明的旧日残影，一遍遍重复着生前的动作。它们并不想伤害你，只是……忘不掉。',
    reward:'击败后获得情报：它临死前指着中城区的高塔。'},
  fiend:{name:'数据腐化者',hp:32,atk:10,dc:46,spd:9,gold:10,xp:36,
    desc:'被异常数据侵蚀的游荡者，眼球里滚动着乱码。它们从“回响”中诞生，只为吞噬“清醒者”。'},
  keeper:{name:'归档者·K',hp:50,atk:13,dc:58,spd:12,gold:20,xp:55,
    desc:'中枢塔的守护者，一台自称“档案管理员”的旧式AI。它认为你是不该存在的“乱码”。',
    reward:'击败后获得【记忆卡】与中枢塔通行权限。'},
  thug:{name:'黑塔帮暴徒',hp:38,atk:11,dc:50,spd:10,gold:14,xp:40,
    desc:'黑塔帮的打手，崇尚丛林法则。他们想把你“格式化”成他们的人。'},
  warder:{name:'守望者巡卫',hp:42,atk:12,dc:52,spd:11,gold:16,xp:46,
    desc:'守望者联盟的巡逻者，认为“稳定高于一切”，包括你的自由。'},
  gaze:{name:'深渊凝视者',hp:44,atk:12,dc:56,spd:10,gold:18,xp:50,
    desc:'从回响之核剥离出的意志碎片。直视它，就是在直视深渊。',
    reward:'击败后，你更接近真相。'},
  core:{name:'回响之核·审判形态',hp:82,atk:15,dc:66,spd:13,gold:40,xp:90,
    desc:'回响之核的最终姿态。整座城市的“回响”都汇聚于此，它要以审判者的身份，决定你的去留。'},
  /* —— 跨世界搜打撤 · 小说世界敌人 —— */
  w_sky:{name:'云端守卫',hp:40,atk:11,dc:52,spd:12,gold:18,xp:55,
    desc:'悬浮在云海之上的石像守卫，长矛上缠绕着细碎的雷光。它守卫着浮空城的“数据残响”。'},
  w_ocean:{name:'深渊海妖',hp:44,atk:12,dc:54,spd:10,gold:20,xp:58,
    desc:'海沟最深处的歌者。它的歌声能让人忘记呼吸，直到沉入海底。'},
  w_xianxia:{name:'噬魂邪修',hp:42,atk:12,dc:53,spd:11,gold:20,xp:58,
    desc:'坠入魔道的剑修，周身缠绕着黑红色的怨气。剑未出鞘，杀意已至。'},
  w_wuxia:{name:'魔教护法',hp:46,atk:12,dc:55,spd:11,gold:22,xp:62,
    desc:'快活林地下势力的头目，刀法又快又狠。他盯着你的钱包和命。'},
  w_apoc:{name:'变异感染者',hp:48,atk:13,dc:56,spd:9,gold:24,xp:64,
    desc:'辐射废墟中的变异体，力量远超常人。它已经没有“人”的意识了。'},
  w_fantasy:{name:'地底恶龙',hp:52,atk:14,dc:58,spd:10,gold:28,xp:70,
    desc:'盘踞在巢穴深处的幼龙，吐息灼热，鳞甲如铁。它把“残响”当成自己的财宝。'},
  w_sci:{name:'失控异形',hp:50,atk:13,dc:57,spd:13,gold:26,xp:68,
    desc:'深空站实验舱逃出的生物兵器。外壳覆盖着纳米装甲，行动快如鬼魅。'},
  w_inf:{name:'副本仲裁者',hp:58,atk:15,dc:62,spd:12,gold:34,xp:80,
    desc:'无限流副本中枢的守卫，融合了所有世界的残响。它是所有“故事”的看门人。'},
  /* —— 跨世界搜打撤 · 知名游戏世界（致敬编撰） —— */
  w_wild:{name:'灾厄之影',hp:56,atk:14,dc:60,spd:12,gold:30,xp:74,
    desc:'旷野神域的灾厄化身，由瘴气与废墟凝成。它吞噬过无数试图拔起圣剑的勇者。'},
  w_void:{name:'虚空幻影',hp:54,atk:14,dc:59,spd:13,gold:30,xp:73,
    desc:'圣巢深渊的虚空造物，模仿闯入者的动作。它的复眼里，倒映着你自己的影子。'},
  w_elden:{name:'褪色骑士',hp:62,atk:15,dc:63,spd:13,gold:36,xp:86,
    desc:'交界之地被黄金律法抛弃的骑士，为收集卢恩而战。他的长枪，从不落空。'},
  w_pet:{name:'传说精灵',hp:54,atk:13,dc:58,spd:12,gold:26,xp:68,
    desc:'精灵大陆传说中的守护精灵，平时温顺，一旦被激怒，能掀起沙暴与雷雨。'},
  w_sekiro:{name:'苇名影武者',hp:58,atk:14,dc:61,spd:15,gold:32,xp:78,
    desc:'苇名国最后的影武者，剑术快如残影。他侍奉的主人已死，唯有忠义不灭。'},
  w_hades:{name:'冥河三首犬',hp:66,atk:16,dc:65,spd:13,gold:40,xp:92,
    desc:'冥界的看门犬，三个头分别代表过去、现在与未来。想逃离冥界？先过它这一关。'},
  /* —— 跨世界搜打撤 · 小说世界（国运 / 万族 / 诡秘 / 洪荒 / 诸天） —— */
  w_guoyun:{name:'敌国天骄',hp:64,atk:15,dc:64,spd:14,gold:38,xp:88,
    desc:'国运战场上的敌国顶尖选手，背负一国之运。他输了，整个国家都要遭殃。'},
  w_wanzu:{name:'万族战神',hp:68,atk:16,dc:66,spd:13,gold:42,xp:94,
    desc:'万族战场上的异族战神，踏着无数人族的骸骨登上王座。它视人族为蝼蚁。'},
  w_guimi:{name:'深渊注视者',hp:60,atk:14,dc:61,spd:12,gold:32,xp:78,
    desc:'诡秘之都里不可名状的存在。被它注视久了，你会开始怀疑自己是不是真的。'},
  w_honghuang:{name:'巫族战将',hp:70,atk:16,dc:67,spd:12,gold:44,xp:96,
    desc:'洪荒古界的巫族勇士，肉身成圣，拳裂山河。它不屑于用兵器。'},
  w_zhutian:{name:'万界守卫',hp:62,atk:15,dc:63,spd:14,gold:34,xp:82,
    desc:'诸天万界的看门人，守着一扇扇通往不同故事的门。它不允许任何“外来者”乱窜。'},
  w_genshin:{name:'愚人众·先遣队',hp:66,atk:17,dc:66,spd:16,gold:38,xp:88,
    desc:'至冬国愚人众的精锐：雷锤轰鸣、火铳灼红。元素护盾让它几乎无懈可击——但破盾之后，它只是纸老虎。'}
};

/* ---------- 跨世界搜打撤 · 小说世界 ---------- */
const WORLD_STORIES = {
 "sky": {
  "name": "浮空群岛",
  "src": "空岛仙侠风",
  "steps": [
   {
    "t": "青铜城门",
    "text": "风雷在石柱间低语。你站在悬空的青铜城门前，城门另一侧传来古老机关转动的闷响。一个披着风羽的老人浮在空中：「外来者，想进浮空城，先过风之回廊。」",
    "opts": [
     {
      "text": "强闯城门，一剑劈开风幕",
      "tag": "莽",
      "check": {
       "stat": "str",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          30
         ],
         [
          "xp",
          15
         ]
        ],
        "log": "风幕被你劈开一道口子，石像守卫来不及合拢。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ],
         [
          "gold",
          8
         ]
        ],
        "log": "风刃刮过，你被弹了回来，狼狈地捡了几枚风羽护符。"
       }
      }
     },
     {
      "text": "沿风滑翔，绕开回廊",
      "tag": "巧",
      "check": {
       "stat": "agi",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          45
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你踩着气流斜掠而过，顺手捞走一段风刃残篇。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -6
         ],
         [
          "xp",
          10
         ]
        ],
        "log": "气流紊乱，你一头栽进雷池，电得外焦里嫩。"
       }
      }
     },
     {
      "text": "与风语者交易情报",
      "tag": "善",
      "fx": [
       [
        "gold",
        -10
       ],
       [
        "fate",
        1
       ]
      ],
      "log": "你用 10 金币换来一条秘辛：风之核心藏在雷池之底。",
      "next": 1
     }
    ]
   },
   {
    "t": "雷池之底",
    "text": "顺着密道下潜，雷光在头顶炸裂。池底静静躺着一枚旋转的风之核心，四周盘踞着苏醒的石像守卫——它们认得每一个擅闯者。",
    "opts": [
     {
      "text": "正面对决，抢走核心",
      "tag": "战",
      "fx": [
       [
        "gold",
        25
       ],
       [
        "xp",
        20
       ]
      ],
      "log": "你击碎三具石像守卫，抓起核心就跑。",
      "next": 2
     },
     {
      "text": "布下风羽诱饵引开守卫",
      "tag": "谋",
      "check": {
       "stat": "int",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "守卫扑向诱饵，你趁乱取走核心。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -8
         ],
         [
          "gold",
          15
         ]
        ],
        "log": "诱饵被识破，你挨了一矛才脱身。"
       }
      }
     }
    ]
   },
   {
    "t": "风语者王座",
    "text": "风之核心在手，王座上的风语者缓缓睁眼：「很好。你不贪心，也够胆量——这枚「风翎之契」归你。」他指尖一点，你的身法轻了一分。",
    "opts": [
     {
      "text": "接过风翎之契，完成历练",
      "tag": "完",
      "done": "你获得浮空群岛的认可，风羽随行，身轻如燕。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "风与归途",
    "text": "你让风语者留下最后一座岛给云海中的流民，风把每一片羽毛都吹成灯塔。多年后有人问起浮空城的传说，只说——风会记住每一个路过的人。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "破空之翼",
    "text": "你挟风之核心冲上九霄，一剑劈开封锁千年的云层。阳光倾泻而下，浮空城第一次看见天空真正的颜色。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "风之棋局",
    "text": "你没有拿走核心，而是借它布下一盘百年棋局，让三座浮空城在风雷中重新握手。风语者叹道：你比风更会借力。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "与雷共舞",
    "text": "你把风之核心吞了下去，雷光在体内炸开。从此你就是浮空城新的风暴眼——风雷听你的，也缠着你。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "wuxia": {
  "name": "快活林黑市",
  "src": "武侠江湖",
  "steps": [
   {
    "t": "黑市门口",
    "text": "刀光剑影间，快活林黑市像一条盘踞的毒蛇。门前把门的独眼汉子拦住你：「懂规矩不？要么交钱，要么亮真章。」",
    "opts": [
     {
      "text": "递上一枚金币",
      "tag": "通",
      "fx": [
       [
        "gold",
        -10
       ]
      ],
      "log": "独眼汉子咧嘴放行。",
      "next": 1
     },
     {
      "text": "扬言要见快活王",
      "tag": "狂",
      "check": {
       "stat": "cha",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "fate",
          1
         ],
         [
          "gold",
          10
         ]
        ],
        "log": "你气势压人，独眼汉子竟恭敬地引你进门。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -8
         ]
        ],
        "log": "他冷笑一声，一拳捶在你胸口。"
       }
      }
     }
    ]
   },
   {
    "t": "赌坊深巷",
    "text": "黑市最深处，赌坊的骰子在暗处滚动。传闻快活王藏着一本《黑市总账》，记录着整座江湖的把柄。",
    "opts": [
     {
      "text": "下注赌局，赢取线索",
      "tag": "赌",
      "check": {
       "stat": "agi",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "xp",
          15
         ]
        ],
        "log": "你偷梁换柱，赢下总账下落。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -20
         ]
        ],
        "log": "庄家识破你的手法，你输了个底朝天。"
       }
      }
     },
     {
      "text": "跟踪送账本的伙计",
      "tag": "偷",
      "check": {
       "stat": "agi",
       "dc": 28,
       "ok": {
        "fx": [
         [
          "fate",
          1
         ],
         [
          "gold",
          30
         ]
        ],
        "log": "你跟到密室，抄了一份总账副本。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -6
         ],
         [
          "gold",
          -10
         ]
        ],
        "log": "伙计早有防备，你被暗卫追了三里地。"
       }
      }
     }
    ]
   },
   {
    "t": "快活王的宝座",
    "text": "总账翻开，快活王却笑了：「偷账本的人多了，能走到我面前的没几个。看你有胆——这本「江湖秘辛」送你，交个朋友。」",
    "opts": [
     {
      "text": "收下秘辛，名动黑市",
      "tag": "完",
      "done": "你在快活林留下了名号，江湖路从此多一条暗线。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "黑市灯火",
    "text": "你没有交出总账，而是当众烧了它——江湖人欠的债，江湖人自己还。快活王敬你一杯酒：这条道，你走对了。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "一诺千金",
    "text": "你带着总账杀出黑市，一路护着赌坊里那个可怜人。快活王追到巷口却停了手：江湖欠你的，我记下了。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "翻手为云",
    "text": "你拿总账换了一个天大人情——快活王欠你一条命，整个黑市欠你一份忌惮。这江湖的水，从此你说了算一半。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "黑吃黑",
    "text": "你抢了总账不算，还把快活王的地盘一并吞了。赌坊新挂的牌匾写着你的名字——江湖人谈起你，又敬又怕。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "xianxia": {
  "name": "青云剑宗遗迹",
  "src": "修仙仙侠",
  "steps": [
   {
    "t": "剑冢",
    "text": "青云剑宗覆灭千年，唯有剑冢仍在吞吐剑气。万剑插在云海之间，剑鸣如潮，像是在等一个能听懂它们的人。",
    "opts": [
     {
      "text": "握住最古的那柄剑",
      "tag": "拔",
      "check": {
       "stat": "str",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "剑身一颤，认你为主。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ]
        ],
        "log": "剑气反噬，你虎口崩裂。"
       }
      }
     },
     {
      "text": "参悟问剑碑上的残字",
      "tag": "悟",
      "check": {
       "stat": "int",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          30
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "残字化作剑意灌入识海。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -15
         ]
        ],
        "log": "碑文晦涩，你强行参悟耗尽了法力。"
       }
      }
     }
    ]
   },
   {
    "t": "守剑魂",
    "text": "剑冢深处，一缕守剑魂浮现：「闯剑冢者，要么带走传承，要么被剑噬心。你选。」",
    "opts": [
     {
      "text": "对剑魂起誓继承宗门",
      "tag": "义",
      "check": {
       "stat": "cha",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "剑魂颔首，将青云剑意托付给你。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -15
         ]
        ],
        "log": "剑魂冷笑，拂袖散去一截传承。"
       }
      }
     },
     {
      "text": "夺剑，杀出重围",
      "tag": "狠",
      "fx": [
       [
        "gold",
        35
       ],
       [
        "xp",
        25
       ]
      ],
      "log": "你硬撼万剑之阵，抢下核心传承。",
      "next": 2
     }
    ]
   },
   {
    "t": "剑心传承",
    "text": "一缕青色剑意没入眉心，你耳边响起千年余韵：「剑心既成，诸邪辟易。」青云剑宗最后一代传承，落到了你手里。",
    "opts": [
     {
      "text": "受剑意，成剑心",
      "tag": "完",
      "done": "你成为青云剑宗最后的传人，剑气纵横。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "剑心归尘",
    "text": "你没有带走传承，而是将万剑重新插回剑冢，让它们守着青云最后一口剑气。千年剑鸣，第一次安静下来。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "一剑开天",
    "text": "你以传承之剑劈开云海，剑冢万剑齐鸣相送。青云剑宗的名字，重新刻上了这片天。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "以剑悟道",
    "text": "你没有急着取传承，而是枯坐三日听懂了每一把剑的剑鸣。守剑魂感慨：你比当年宗主，更懂剑。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "剑噬我心",
    "text": "你贪多嚼不烂，将万剑剑气尽数纳入己身。剑意在血脉里暴走——你成了剑，也快疯了。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "ocean": {
  "name": "深渊海沟",
  "src": "海洋克苏鲁",
  "steps": [
   {
    "t": "深海裂隙",
    "text": "终年不见天日的海沟深处，一道裂隙正渗出幽蓝的光。水压让每一口呼吸都像被巨手攥住，远处的低语顺着洋流传来。",
    "opts": [
     {
      "text": "游向裂隙，探查光源",
      "tag": "探",
      "check": {
       "stat": "per",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          45
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你窥见裂隙中的深渊结晶，悄然摘走一块。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ],
         [
          "mp",
          -10
         ]
        ],
        "log": "低语灌入脑海，你神智恍惚地挣扎回来。"
       }
      }
     },
     {
      "text": "循声寻找发光的珍珠贝",
      "tag": "寻",
      "check": {
       "stat": "agi",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          15
         ]
        ],
        "log": "你捞起一捧深海珍珠。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -10
         ]
        ],
        "log": "贝群受惊合拢，你空手而归。"
       }
      }
     }
    ]
   },
   {
    "t": "沉船祭坛",
    "text": "一艘古船静静沉在沟底，甲板上摆着一座被藤壶覆盖的祭坛。祭坛中央的「海骨」散发着不祥的气息。",
    "opts": [
     {
      "text": "取走海骨",
      "tag": "取",
      "check": {
       "stat": "con",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "海骨入手，一股寒意直冲天灵盖。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -15
         ]
        ],
        "log": "海骨灼烧你的灵魂，你差点没游上来。"
       }
      }
     },
     {
      "text": "用海骨向深渊献祭",
      "tag": "祭",
      "fx": [
       [
        "fate",
        1
       ],
       [
        "echo",
        1
       ]
      ],
      "log": "祭坛低语回应，你窥见了一丝深渊的秘密。",
      "next": 2
     }
    ]
   },
   {
    "t": "深渊之眼",
    "text": "海沟最深处，一只巨大的深渊之眼缓缓睁开，凝视着你。但它没有攻击——只是看着，像是在等你做出最后的回答。",
    "opts": [
     {
      "text": "向深渊之眼致敬后离开",
      "tag": "完",
      "done": "深渊记住了你的胆识，海族从此与你为善。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "海骨归乡",
    "text": "你没有取走海骨，而是把它放回祭坛，向深渊之眼深深一躬。那道注视，第一次温和下来。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "直面深渊",
    "text": "你与深渊之眼对视到底，不闪不避——它缓缓闭合，让出一条通路。你带着海骨的祝福浮上水面，满身是伤，却赢了。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "读懂低语",
    "text": "你闭上眼，任低语灌入脑海，终于听懂了——那不是诅咒，是深海文明最后的遗言。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "成为深渊",
    "text": "你吞下海骨，让低语占领心智。从此海沟深处多了一只新的深渊之眼——它在等下一个闯入者。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "apoc": {
  "name": "辐射废墟",
  "src": "末世废土",
  "steps": [
   {
    "t": "废土边缘",
    "text": "焦土与报废车骸之间，一个戴着防毒面具的老头朝你招手：「喂，新来的？前面辐射井里埋着旧纪元的东西，敢不敢下？」",
    "opts": [
     {
      "text": "换上拾荒者的防护服",
      "tag": "稳",
      "fx": [
       [
        "gold",
        -8
       ]
      ],
      "log": "防护服旧了点，但聊胜于无。",
      "next": 1
     },
     {
      "text": "靠体质硬扛辐射",
      "tag": "莽",
      "check": {
       "stat": "con",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你硬扛辐射潜到井底，捞出一块辐射核心。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -18
         ]
        ],
        "log": "辐射入体，你皮肤灼痛地爬了上来。"
       }
      }
     }
    ]
   },
   {
    "t": "辐射井底",
    "text": "井底堆满报废机械。一具「旧纪元守护者」的残骸仍闪着红光，胸口嵌着一颗完好的能量核心。",
    "opts": [
     {
      "text": "拆解残骸取核心",
      "tag": "拆",
      "check": {
       "stat": "int",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "你熟练地拆下核心，顺手修复了它的识别芯片。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ]
        ],
        "log": "残骸忽然放电，你被电得直哆嗦。"
       }
      }
     },
     {
      "text": "把它交给拾荒者换钱",
      "tag": "换",
      "check": {
       "stat": "cha",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          65
         ]
        ],
        "log": "拾荒者出价豪爽。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          20
         ]
        ],
        "log": "他压价狠，你只拿到一丁点。"
       }
      }
     }
    ]
   },
   {
    "t": "旧纪元核心",
    "text": "核心里的全息影像亮起：「旧纪元已逝，愿你的文明，不再重蹈覆辙。」废墟上，一缕清风吹过焦土。",
    "opts": [
     {
      "text": "封存核心，继续前行",
      "tag": "完",
      "done": "你在废土留下了一个文明守望者的传说。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "新纪元之光",
    "text": "你把能量核心交给了幸存者营地，让他们重新点亮第一盏灯。废土之上，第一次有了「家」的形状。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "文明火种",
    "text": "你带着核心杀穿感染者群，把旧纪元的全息记录护送到人族避难所——哪怕你倒下，火种还在。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "废墟棋局",
    "text": "你没有急着取核心，先探清辐射井的构造，用机械残骸布下机关——核心到手，陷阱留给了后来者。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "窃火者",
    "text": "你把核心按进胸口，让旧纪元的余烬在体内燃烧。你是废土上最亮的光，也是最危险的雷。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "fantasy": {
  "name": "巨龙巢穴",
  "src": "西幻龙族",
  "steps": [
   {
    "t": "龙穴入口",
    "text": "黑暗森林深处，龙穴前的龙骨堆成小山。金色的龙瞳在洞内一闪而过——你要进去，还是先摸清它的底细？",
    "opts": [
     {
      "text": "偷一颗龙蛋带走",
      "tag": "盗",
      "check": {
       "stat": "agi",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你趁古龙沉睡，偷出一颗温热的龙蛋。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -15
         ]
        ],
        "log": "龙尾横扫，你被拍出洞外。"
       }
      }
     },
     {
      "text": "在洞口摆下龙血香",
      "tag": "诱",
      "check": {
       "stat": "int",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "xp",
          15
         ]
        ],
        "log": "古龙闻香出洞，你潜入巢穴搜刮。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -15
         ]
        ],
        "log": "香火没吸引龙，倒招来一群狼。"
       }
      }
     }
    ]
   },
   {
    "t": "龙之巢心",
    "text": "巢心铺满金币与龙鳞。古龙缓缓起身，金色的瞳孔锁定你：「人类，你要的是财宝，还是我的承认？」",
    "opts": [
     {
      "text": "直面古龙，以武会龙",
      "tag": "战",
      "check": {
       "stat": "str",
       "dc": 42,
       "ok": {
        "fx": [
         [
          "gold",
          80
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你与古龙缠斗三个回合，赢得它的尊重。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -20
         ]
        ],
        "log": "龙息扑面，你烧焦了半边衣角。"
       }
      }
     },
     {
      "text": "以龙血沐浴",
      "tag": "炼",
      "check": {
       "stat": "con",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "xp",
          30
         ]
        ],
        "log": "龙血淬体，你感到力量涌动。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -15
         ]
        ],
        "log": "龙血灼烧经脉，你疼得满地打滚。"
       }
      }
     }
    ]
   },
   {
    "t": "龙之契约",
    "text": "古龙垂下头，龙鳞泛起微光：「你的勇气配得上它。这枚龙鳞，替我守着北方的风雪。」",
    "opts": [
     {
      "text": "接下龙鳞，缔结契约",
      "tag": "完",
      "done": "你获得古龙的祝福，龙威加身。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "龙之守望",
    "text": "你没有要财宝，而是替古龙守了一夜北方的风雪。古龙把龙鳞覆在你肩上：从今往后，北境的雪认识你。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "屠龙之姿",
    "text": "你拔出武器直面古龙，龙息与剑气对撞——古龙却收了爪：你配做我的对手，也配做我的盟友。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "龙之契约",
    "text": "你与古龙立下契约：不取财宝，只借龙威。从此凡龙族之地，你通行无阻。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "骑龙入云",
    "text": "你趁古龙不备翻上龙背，一把抓住它的角——古龙怒吼着冲入云层，最终却认了你这个疯子骑手。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "sci": {
  "name": "深空站",
  "src": "科幻星域",
  "steps": [
   {
    "t": "失重闸门",
    "text": "深空站孤寂运行，舷窗外星光静止。一道陌生的电磁讯号正在破译舱内反复回荡，AI 的声音带着电流杂音：「进入者，报出来意。」",
    "opts": [
     {
      "text": "报出真实目的",
      "tag": "诚",
      "check": {
       "stat": "cha",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "AI 判定你无害，开放了核心舱权限。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -10
         ]
        ],
        "log": "AI 将你标记为可疑目标，封锁了通道。"
       }
      }
     },
     {
      "text": "绕过 AI，潜入维修舱",
      "tag": "潜",
      "check": {
       "stat": "agi",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          18
         ]
        ],
        "log": "你在失重中贴墙滑行，避开所有探头。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ]
        ],
        "log": "你撞上自动炮塔，被电流麻痹。"
       }
      }
     }
    ]
   },
   {
    "t": "外星信号源",
    "text": "信号源来自休眠舱深处——一具外星遗骸前，漂浮着一枚完好的「星核芯片」。",
    "opts": [
     {
      "text": "解析芯片",
      "tag": "析",
      "check": {
       "stat": "int",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "芯片里藏着深空航图，价值连城。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -15
         ]
        ],
        "log": "芯片反噬，你的脑仁一阵刺痛。"
       }
      }
     },
     {
      "text": "撬开燃料舱偷燃料",
      "tag": "偷",
      "check": {
       "stat": "str",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ]
        ],
        "log": "你搬空三罐反物质燃料。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -8
         ]
        ],
        "log": "燃料舱泄漏，你被辐射灼伤。"
       }
      }
     }
    ]
   },
   {
    "t": "深空站之心",
    "text": "站心控制室的屏幕上，一行字缓缓浮现：「我在这里等了一百年，等一个能带它回家的人。」星核芯片在你手中微微发烫。",
    "opts": [
     {
      "text": "带走星核，继承星图",
      "tag": "完",
      "done": "深空站为你亮起最后的灯，星图刻入你的记忆。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "带它回家",
    "text": "你答应外星遗骸的请求，把星核芯片带出深空站，向它来的星域发射——一百年的等待，终于有了归途。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "深空之光",
    "text": "你带着芯片杀穿失控异形群，把深空站的警报灯一盏盏点亮——人类在宇宙里，第一次这么亮。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "破译星语",
    "text": "你没有急着拿芯片，先破译了那段电磁讯号——那是一个文明最后的求救，你记下了坐标。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "吞噬星核",
    "text": "你把星核芯片接入身体，让另一个文明的意识在脑海苏醒——你成了深空站新的「它」。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "inf": {
  "name": "副本中枢",
  "src": "无限流",
  "steps": [
   {
    "t": "副本之门",
    "text": "所有副本在此交汇，能量乱流撕扯着空间。一个戴眼镜的轮回者拦住你：「新手？进错门可是会死的。前方三扇门——恐怖、仙侠、规则。」",
    "opts": [
     {
      "text": "进恐怖副本",
      "tag": "恐",
      "check": {
       "stat": "per",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "你识破鬼蜮幻象，安然通关。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -15
         ]
        ],
        "log": "你被厉鬼追了三层楼。"
       }
      }
     },
     {
      "text": "进规则副本",
      "tag": "规",
      "check": {
       "stat": "int",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          65
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你读懂了规则的漏洞，反客为主。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -20
         ]
        ],
        "log": "你踩中规则陷阱，被罚光筹码。"
       }
      }
     }
    ]
   },
   {
    "t": "副本核心区",
    "text": "一路杀穿小副本，你抵达中枢核心区。这里的「副本令牌」正等着新的持有者——但每一枚都标着血淋淋的代价。",
    "opts": [
     {
      "text": "强夺最亮的令牌",
      "tag": "夺",
      "check": {
       "stat": "str",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          80
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你击退守护者，夺得SS级令牌。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -18
         ]
        ],
        "log": "守护者一爪拍飞你，令牌逃回虚空。"
       }
      }
     },
     {
      "text": "以残响碎片兑换",
      "tag": "换",
      "fx": [
       [
        "echo",
        -1
       ],
       [
        "gold",
        50
       ]
      ],
      "log": "你用一枚回响碎片换来一块中级令牌。",
      "next": 2
     }
    ]
   },
   {
    "t": "中枢之眼",
    "text": "中枢核心的声音响起：「副本循环不灭，你只是又一颗投进洪流的石子。但——石子也能激起涟漪。」",
    "opts": [
     {
      "text": "接过令牌，踏入新的循环",
      "tag": "完",
      "done": "你在副本中枢留下了自己的印记，轮回者们记住了你的名字。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "破环之人",
    "text": "你没有夺令牌，而是用副本碎片补上中枢核心的裂口。中枢之声响起：循环不会停止，但因为你，它第一次有了缺口。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "闯穿万门",
    "text": "你一枚枚夺下副本令牌，杀穿所有副本——中枢核心在你面前低头：你是第一个让洪流改道的人。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "看破规则",
    "text": "你发现副本的规则漏洞，用令牌反制中枢——你成了唯一能在副本里「作弊」的轮回者。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "吞下中枢",
    "text": "你把所有令牌融进身体，让副本的力量在体内暴走——你是新的中枢核心，也是新的循环本身。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "zelda": {
  "name": "旷野神域",
  "src": "致敬《塞尔达传说：旷野之息》",
  "steps": [
   {
    "t": "复苏神庙",
    "text": "瘴气笼罩的旷野上，一座古老神庙的门缓缓打开。墙上的壁画描绘着百年前的勇者与神兽——而你，是新的被选者。",
    "opts": [
     {
      "text": "参悟神庙符文",
      "tag": "悟",
      "check": {
       "stat": "int",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          45
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你解开了希卡符文，获得一件试炼凭证。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -15
         ]
        ],
        "log": "符文反噬，你被弹出门外。"
       }
      }
     },
     {
      "text": "强闯神兽试炼",
      "tag": "闯",
      "check": {
       "stat": "agi",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你闪避机关，一路突入神兽核心。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -15
         ]
        ],
        "log": "神兽的激光扫过，你灰头土脸。"
       }
      }
     }
    ]
   },
   {
    "t": "英杰残响",
    "text": "神兽舱室内，一缕英杰的残响浮现：「百年了，终于等到新的勇者。拿着我的祝福，去完成我们没做完的事。」",
    "opts": [
     {
      "text": "接受英杰祝福",
      "tag": "承",
      "fx": [
       [
        "fate",
        2
       ],
       [
        "gold",
        30
       ]
      ],
      "log": "英杰之力入体，你感到前所未有的轻快。",
      "next": 2
     },
     {
      "text": "与残响对话，探听真相",
      "tag": "谈",
      "check": {
       "stat": "cha",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "echo",
          1
         ]
        ],
        "log": "英杰道出盖侬的弱点，你记下关键情报。"
       },
       "bad": {
        "fx": [
         [
          "xp",
          10
         ]
        ],
        "log": "残响若即若离，你只听到零星片段。"
       }
      }
     }
    ]
   },
   {
    "t": "旷野之心",
    "text": "神兽重新睁眼，喷出清亮的号角。旷野上的瘴气散开一角——英杰的意志已经认可了你。",
    "opts": [
     {
      "text": "解放神兽，继承英杰之名",
      "tag": "完",
      "done": "你解放了旷野神域的神兽，英杰之力常伴左右。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "英杰之愿",
    "text": "你没有独占祝福，而是把英杰的意志带回复苏神庙，让后人也听见那声号角。旷野的瘴气，又散开了一角。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "神兽之怒",
    "text": "你驾驭神兽冲垮瘴气源头，英杰残响在身后为你断后——百年前的账，你替他们清了。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "破译壁画",
    "text": "你读懂壁画上被抹去的真相——百年前的勇者不是战败，是被背叛。你带着这份真相，走向王座。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "篡夺神兽",
    "text": "你强行驾驭神兽，不顾它的意志，让瘴气与神力在体内对冲——你是新的勇者，也是新的威胁。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "hollow": {
  "name": "圣巢深渊",
  "src": "致敬《空洞骑士》",
  "steps": [
   {
    "t": "地底虫巢",
    "text": "圣巢的虫族王国在地底寂静蔓延。一柄骨钉插在废巢中央，护符的低鸣在长廊里回荡。死亡在这里不是终点，只是另一条路。",
    "opts": [
     {
      "text": "拔出骨钉，修整装备",
      "tag": "钉",
      "check": {
       "stat": "str",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "骨钉嗡鸣，你获得它的一段记忆。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ]
        ],
        "log": "骨钉内封印的怨念咬了你一口。"
       }
      }
     },
     {
      "text": "参悟护符共鸣",
      "tag": "符",
      "check": {
       "stat": "int",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "两枚护符共鸣，你摸到了「国王之魂」的线索。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -15
         ]
        ],
        "log": "共鸣过载，你的灵魂被抽走一截。"
       }
      }
     }
    ]
   },
   {
    "t": "白后残响",
    "text": "一只苍白的残响骑士拦在路中央，它举着骨钉，动作和你一模一样——这是圣巢留给你最后的考验。",
    "opts": [
     {
      "text": "迎战残响骑士",
      "tag": "战",
      "check": {
       "stat": "agi",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你以镜像对镜像，终于击碎它的躯壳。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -20
         ],
         [
          "gold",
          -15
         ]
        ],
        "log": "它刺穿你，你的一部分魂坠落深渊。"
       }
      }
     },
     {
      "text": "以魂相唤，与它和解",
      "tag": "和",
      "check": {
       "stat": "cha",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "echo",
          1
         ]
        ],
        "log": "残响骑士低鸣一声，化作一缕白光融入你的剑。"
       },
       "bad": {
        "fx": [
         [
          "xp",
          10
         ]
        ],
        "log": "它不理会你，转身消失在黑暗中。"
       }
      }
     }
    ]
   },
   {
    "t": "深渊回响",
    "text": "圣巢的最深处，回响如潮。你握着骨钉站在虚空边缘——深渊没有吞噬你，反而在等你接管它。",
    "opts": [
     {
      "text": "直面深渊，承接圣巢意志",
      "tag": "完",
      "done": "你成为圣巢的新任守望者，骨钉永随。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "填平深渊",
    "text": "你没有接管深渊，而是用骨钉在虚空边缘立下屏障——圣巢的回响，第一次没有吞噬任何人。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "深渊之主",
    "text": "你握住骨钉跳下虚空，在回响的潮水中杀出一条路——深渊承认了你这个新主人。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "重订契约",
    "text": "你读懂护符的低鸣，找到深渊与虫巢的契约根源——你没有毁掉它，而是重新签下了契约。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "成为回响",
    "text": "你让深渊的回响灌满身体，放弃了自己的意识——圣巢多了一个徘徊的残响，而它的动作，和你一模一样。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "elden": {
  "name": "交界之地",
  "src": "致敬《艾尔登法环》",
  "steps": [
   {
    "t": "黄金树影",
    "text": "巨大的黄金树在远方燃烧。交界之地破碎战争的余波仍在，褪色者、半神与大卢恩的传说，像风一样刮过荒原。",
    "opts": [
     {
      "text": "参悟大卢恩碎片",
      "tag": "悟",
      "check": {
       "stat": "int",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "大卢恩的力量灌入体内，你触摸到律法的一角。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -20
         ]
        ],
        "log": "卢恩过载，你被黄金光芒灼伤。"
       }
      }
     },
     {
      "text": "召来流浪骨灰",
      "tag": "召",
      "check": {
       "stat": "fate",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "xp",
          18
         ]
        ],
        "log": "一具无名战士的骨灰与你共鸣，愿为你而战。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -8
         ]
        ],
        "log": "骨灰反噬，一缕怨魂扑向你。"
       }
      }
     }
    ]
   },
   {
    "t": "赐福指引",
    "text": "一道金色的赐福指引在前方亮起。半神「碎星」的传说就在尽头——所有褪色者都曾在它的重力领域下低头。",
    "opts": [
     {
      "text": "循赐福，直面碎星残影",
      "tag": "战",
      "check": {
       "stat": "str",
       "dc": 44,
       "ok": {
        "fx": [
         [
          "gold",
          85
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你劈开重力领域，斩落碎星残影的一角。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -25
         ]
        ],
        "log": "重力压顶，你被死死按在地上。"
       }
      }
     },
     {
      "text": "绕道，收集无主卢恩",
      "tag": "苟",
      "fx": [
       [
        "gold",
        45
       ],
       [
        "xp",
        15
       ]
      ],
      "log": "你避开强敌，捡起散落的卢恩。",
      "next": 2
     }
    ]
   },
   {
    "t": "交界之地之王",
    "text": "当你在赐福前坐下的那一刻，交界之地的法则认出了你——「褪色者，去修复法环，或者，开辟你的时代。」",
    "opts": [
     {
      "text": "接下拉环之约",
      "tag": "完",
      "done": "交界之地记住了你的名字，黄金树的辉光为你亮起。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "修复法环",
    "text": "你选择修复破碎的法环，让交界之地重归秩序——但你知道，黄金树的影子还会落下，只是你愿意担着。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "以王之名",
    "text": "你举起大卢恩，向半神发起挑战，以王者的方式终结破碎战争——交界之地，第一次有了统一的王。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "改写律法",
    "text": "你看穿黄金律法的谎言，没有修复也没有破坏，而是改写了一条律法——交界之地的法则，从此有了例外。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "燃烧律法",
    "text": "你点燃黄金树，让交界之地的一切归于灰烬——重开一个没有律法的时代，哪怕代价是万物凋零。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "pet": {
  "name": "精灵大陆",
  "src": "致敬《宝可梦》",
  "steps": [
   {
    "t": "精灵学院",
    "text": "训练师们以精灵对战为荣，学院前的草地上，一只圆滚滚的精灵正对你投来好奇的目光。远处传来欢呼：「就决定是你了！」",
    "opts": [
     {
      "text": "掷出精灵球收服它",
      "tag": "收",
      "check": {
       "stat": "agi",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "精灵球晃了三下，你收服了第一只伙伴。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -10
         ]
        ],
        "log": "它挣脱精灵球，跑得无影无踪。"
       }
      }
     },
     {
      "text": "向学院馆主发起挑战",
      "tag": "战",
      "check": {
       "stat": "str",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "你赢下徽章，全场欢呼。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ]
        ],
        "log": "馆主的精灵更强，你败下阵来。"
       }
      }
     }
    ]
   },
   {
    "t": "传说精灵森林",
    "text": "森林深处，一道传说精灵的幻影闪过。它守护着大陆最古老的「共鸣之果」，但只有心灵纯净的训练师才能靠近。",
    "opts": [
     {
      "text": "以诚心接近传说精灵",
      "tag": "诚",
      "check": {
       "stat": "cha",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "传说精灵垂下头，赠你一枚共鸣之果。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ]
        ],
        "log": "它释放威压，你被震退三步。"
       }
      }
     },
     {
      "text": "布下陷阱捕捉",
      "tag": "猎",
      "check": {
       "stat": "int",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你成功捕获，但精灵眼中带着倔强。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -20
         ]
        ],
        "log": "陷阱被识破，你被藤蔓吊了半小时。"
       }
      }
     }
    ]
   },
   {
    "t": "精灵王座",
    "text": "大陆最强的训练师在精灵王座等你：「你的精灵们信任你——这就够了。收下这枚大师球，去成为你想成为的训练师。」",
    "opts": [
     {
      "text": "接大师球，踏上旅途",
      "tag": "完",
      "done": "精灵大陆记住了你，御兽之道从此为你敞开。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "放归传说",
    "text": "你没有收服传说精灵，而是把它放回森林——它在你掌心留下共鸣之果的印记，承认你是心灵纯净的训练师。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "并肩一战",
    "text": "你与精灵们并肩对抗森林的暴徒，直到最后一只倒下也不曾放弃——传说精灵终于愿意同行。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "读懂共鸣",
    "text": "你参透共鸣之果的秘密，让学院与森林立下新的誓约——训练师与精灵，从此是同伴而不是工具。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "掠夺共鸣",
    "text": "你强行夺走共鸣之果，让精灵们在痛苦中臣服——你成了最强的训练师，也成了最孤独的人。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "sekiro": {
  "name": "苇名国",
  "src": "致敬《只狼：影逝二度》",
  "steps": [
   {
    "t": "苇名城下",
    "text": "樱花与残月下，苇名国的战火燃了百年。忍者们潜伏在屋顶，佛雕师的义手炉火噼啪作响——你握紧了手中的刀。",
    "opts": [
     {
      "text": "向佛雕师讨一件义手",
      "tag": "装",
      "check": {
       "stat": "int",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "义手装上，你多了一样杀招。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -15
         ]
        ],
        "log": "义手调试失败，你摔了一跤。"
       }
      }
     },
     {
      "text": "潜行上屋顶，暗杀岗哨",
      "tag": "潜",
      "check": {
       "stat": "agi",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "你自阴影现身，一刀封喉。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ]
        ],
        "log": "弓手发现你，你被迫硬闯。"
       }
      }
     }
    ]
   },
   {
    "t": "少主之托",
    "text": "一位少年皇子被苇名武士困在阁楼：「帮帮我。夺回这座城——不是为了复仇，是为了活着的人。」",
    "opts": [
     {
      "text": "正面突破，救出皇子",
      "tag": "救",
      "check": {
       "stat": "str",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          22
         ]
        ],
        "log": "你一路拼杀，将皇子带出险境。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -18
         ]
        ],
        "log": "武士众合围，你负伤而退。"
       }
      }
     },
     {
      "text": "声东击西，潜行救援",
      "tag": "谋",
      "check": {
       "stat": "agi",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          80
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你引开守卫，悄无声息地救走皇子。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ]
        ],
        "log": "暗门机关触发，你被夹在墙缝里。"
       }
      }
     }
    ]
   },
   {
    "t": "剑圣试炼",
    "text": "苇名剑圣站在城头，刀锋映着月光：「忍者的路只有一条——要么死，要么赢。拔刀吧。」",
    "opts": [
     {
      "text": "拔刀，对决剑圣",
      "tag": "战",
      "check": {
       "stat": "agi",
       "dc": 46,
       "ok": {
        "fx": [
         [
          "gold",
          90
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你以拼刀对拼刀，终于崩开剑圣的架势。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -25
         ],
         [
          "gold",
          -20
         ]
        ],
        "log": "剑圣的刀太快，你被斩落城下。"
       }
      }
     },
     {
      "text": "承认败北，向其学刀",
      "tag": "谦",
      "check": {
       "stat": "cha",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          30
         ]
        ],
        "log": "剑圣颔首，传你一式「苇名流」。"
       },
       "bad": {
        "fx": [
         [
          "xp",
          10
         ]
        ],
        "log": "剑圣摇头，只留下一句「心不诚」。"
       }
      }
     }
    ]
   },
   {
    "t": "苇名的残月",
    "text": "城头的樱花落尽，剑圣收刀入鞘：「忍者的时代结束了，但你的刀，会记住这座城。」",
    "opts": [
     {
      "text": "记住苇名，继续前行",
      "tag": "完",
      "done": "苇名国与你结下宿缘，忍义之道常伴。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "少主归位",
    "text": "你没有夺城，而是把少主护送到安全之地，让苇名免于一场屠城——残月之下，樱花开得格外安静。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "剑圣之路",
    "text": "你在城头与剑圣决出胜负，用刀背点到为止——剑圣收刀：忍者时代的最后一课，你学到了。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "忍者之谋",
    "text": "你没有硬闯，而是潜行、易容、借刀杀人，让苇名武士自己内斗——少主安全，你也全身而退。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "弑君夺城",
    "text": "你杀穿武士与忍者的层层防线，亲手斩落城主——苇名的残月下，多了一个新的统治者。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "hades": {
  "name": "冥界试炼",
  "src": "致敬《哈迪斯》",
  "steps": [
   {
    "t": "冥河渡口",
    "text": "冥王的地府审判一切亡魂。冥河渡口上，摆渡人卡戎冷冷开口：「想过河？要么交钱，要么打一架——这里不养闲魂。」",
    "opts": [
     {
      "text": "付船资渡河",
      "tag": "付",
      "fx": [
       [
        "gold",
        -15
       ]
      ],
      "log": "卡戎收钱放行，一桨把你推过冥河。",
      "next": 1
     },
     {
      "text": "夺桨强渡",
      "tag": "强",
      "check": {
       "stat": "str",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          40
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你抢过船桨，卡戎竟对你另眼相看。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ]
        ],
        "log": "卡戎一桨拍翻你，你喝了两口冥河水。"
       }
      }
     }
    ]
   },
   {
    "t": "诸神恩赐",
    "text": "奥林匹斯诸神在云端俯视：宙斯的雷、雅典娜的盾、波塞冬的潮。他们愿意赐你一份力量，但只给「配得上的人」。",
    "opts": [
     {
      "text": "接受宙斯的雷霆",
      "tag": "雷",
      "check": {
       "stat": "per",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "雷霆缠上你的手臂，你感觉自己强了一截。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -15
         ]
        ],
        "log": "雷霆失控，你被电得浑身发麻。"
       }
      }
     },
     {
      "text": "接受雅典娜的盾",
      "tag": "盾",
      "check": {
       "stat": "con",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "盾影护体，你心中一片澄明。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -8
         ]
        ],
        "log": "盾影碎裂，你被余波掀翻。"
       }
      }
     }
    ]
   },
   {
    "t": "死神赌约",
    "text": "死神塔纳托斯抱着镰刀出现：「我们来赌一场——谁先斩落十道亡魂，谁就赢。输的人，要替对方下地狱跑一趟。」",
    "opts": [
     {
      "text": "迎战死神之赌",
      "tag": "赌",
      "check": {
       "stat": "agi",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          85
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你抢先斩落十魂，死神竟露出笑意。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -25
         ],
         [
          "hp",
          -15
         ]
        ],
        "log": "死神的镰刀更快，你输得一败涂地。"
       }
      }
     },
     {
      "text": "以冥界宝物换平安",
      "tag": "换",
      "fx": [
       [
        "echo",
        -1
       ],
       [
        "fate",
        1
       ]
      ],
      "log": "死神收下你的献礼，放你通行。",
      "next": 3
     }
    ]
   },
   {
    "t": "逃出冥界",
    "text": "冥界大门在望，身后的审判者追兵如潮。只要再推开那扇门，你就能带着这份「冥界之证」重见天日。",
    "opts": [
     {
      "text": "推开冥界大门",
      "tag": "完",
      "done": "你带着冥界的试炼之证归来，诸神为你侧目。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "渡魂之舟",
    "text": "你没有逃出冥界，而是留在渡口帮卡戎渡魂——你成了冥河上最温柔的摆渡人，亡魂们称你为「引路人」。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "破门而出",
    "text": "你硬生生推开冥界大门，杀出审判者追兵的包围——你带着冥界之证，第一次见到了阳光。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "赌赢死神",
    "text": "你与塔纳托斯的赌局以平手收场，却赢得一份冥界的友谊——死神欠你一个人情，这比任何神恩都值钱。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "盗取神火",
    "text": "你偷走奥林匹斯诸神的恩赐，把它打进自己的身体——你是凡人里第一个「窃神者」，众神都记住了你。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "guoyun": {
  "name": "国运战场",
  "src": "国运流",
  "steps": [
   {
    "t": "国运祭坛",
    "text": "两国气运在此对撞，山河为之变色。你被选为人族的「气运之子」——每赢下一局，人族的气运就厚一分；每输一局，就会有万人替你承担代价。",
    "opts": [
     {
      "text": "落子文明棋局",
      "tag": "棋",
      "check": {
       "stat": "int",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你以千年文明为棋，赢下一城。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -20
         ]
        ],
        "log": "棋差一着，人族气运折损一毫。"
       }
      }
     },
     {
      "text": "登武神擂台",
      "tag": "武",
      "check": {
       "stat": "str",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你连胜三场，武神之名响彻两界。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -18
         ]
        ],
        "log": "对手更强，你被人抬下擂台。"
       }
      }
     }
    ]
   },
   {
    "t": "气运抽卡",
    "text": "祭坛中央，一张巨大的人族卡牌缓缓翻面——每一道光芒，都是一次举国运气的豪赌。",
    "opts": [
     {
      "text": "抽取气运卡牌",
      "tag": "赌",
      "check": {
       "stat": "fate",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          85
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你抽中「人族大兴」，气运滚滚而来。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -25
         ]
        ],
        "log": "卡牌翻出「天灾」，你的气运被吸走一截。"
       }
      }
     },
     {
      "text": "稳扎稳打，不赌气运",
      "tag": "稳",
      "fx": [
       [
        "gold",
        40
       ],
       [
        "xp",
        15
       ]
      ],
      "log": "你避开赌局，稳步收割战场收益。",
      "next": 2
     }
    ]
   },
   {
    "t": "国运之终",
    "text": "当最后一座城头插上人族的旗帜，祭坛上的气运冲天而起。你听到亿万人的欢呼——你为人族，赢回了这一局。",
    "opts": [
     {
      "text": "举旗，为人族加冕",
      "tag": "完",
      "done": "人族气运因你而兴，国运战场留下你的传说。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "泽被苍生",
    "text": "你没有独享气运，而是把它分给边境的百姓——人族的根基，比一时的胜利更厚。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "气运加身",
    "text": "你连赢三局，让气运如龙冲天——城头插上人族旗帜的那一刻，亿万人为你欢呼。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "以运养运",
    "text": "你看穿气运的规则，用一次故意示弱换来更大的反扑——人族的气运，被你经营成一条不竭的河。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "窃国气运",
    "text": "你把国运全部引向自己，让人族的气运为你一人所驱——你是最强的气运之子，也是人族的隐忧。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "wanzu": {
  "name": "万族战场",
  "src": "万族流",
  "steps": [
   {
    "t": "万族烽火",
    "text": "诸天万族林立，人族在夹缝中求存。战场上，异族的战旗与人类的战旗迎风对撞，每一声号角都意味着成片的牺牲。",
    "opts": [
     {
      "text": "驰援正面战场",
      "tag": "战",
      "check": {
       "stat": "str",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你冲垮异族一翼，战局逆转。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -20
         ]
        ],
        "log": "异族反扑，你被逼退三里。"
       }
      }
     },
     {
      "text": "联络人族联盟",
      "tag": "联",
      "check": {
       "stat": "cha",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你说动三座大城结盟，战线稳固。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -15
         ]
        ],
        "log": "联盟各怀鬼胎，你碰了一鼻子灰。"
       }
      }
     }
    ]
   },
   {
    "t": "异族使节",
    "text": "一位异族王子在阵前停下：「人族，你们的文明很有意思。做个交易——你们的知识，换我们的血肉之力。」",
    "opts": [
     {
      "text": "接受交易",
      "tag": "易",
      "check": {
       "stat": "int",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          80
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "交易达成，你获知异族战纹的奥秘。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -25
         ]
        ],
        "log": "交易有诈，你差点被暗算。"
       }
      }
     },
     {
      "text": "拒绝，坚守人族的骄傲",
      "tag": "傲",
      "fx": [
       [
        "fate",
        1
       ],
       [
        "xp",
        20
       ]
      ],
      "log": "异族王子大笑离去，战场上却多了一分敬意。",
      "next": 2
     }
    ]
   },
   {
    "t": "万族之劫",
    "text": "大战落幕，万族战场的烟尘渐散。你站在人族新筑的城墙上——这座城，是用无数人的性命垒起来的。",
    "opts": [
     {
      "text": "守护这座城",
      "tag": "完",
      "done": "万族记住了人族之名，你成为人族新一任守望者。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "止战之约",
    "text": "你没有答应异族王子的交易，而是用一场谈判换来三族停战——城墙内外的血，第一次停流。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "以血换城",
    "text": "你率人族硬抗异族大军，用血肉筑起新城墙——这座城，每一块砖都刻着牺牲者的名字。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "交换智慧",
    "text": "你与异族王子完成交易，换来血肉之力，却没有出卖人族的根——你学会了两族的智慧，只忠于自己的族。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "吞噬万族",
    "text": "你吞噬异族的血肉之力，又吸收人族的血脉——你成了第一个「万族混血」，也是所有种族忌惮的存在。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "guimi": {
  "name": "诡秘之都",
  "src": "致敬《诡秘之主》",
  "steps": [
   {
    "t": "雾都旧城",
    "text": "雾都旧城蒸汽与煤烟交织，非凡者的秘密藏在每一盏煤气灯后。一个穿风衣的神秘人递给你一张名片：「想看见真实的世界吗？喝下这瓶魔药。」",
    "opts": [
     {
      "text": "喝下占卜家魔药",
      "tag": "药",
      "check": {
       "stat": "int",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "灵视开启，你看见雾里那些「不该存在」的东西。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ],
         [
          "mp",
          -15
         ]
        ],
        "log": "魔药失控，你差点当场失控。"
       }
      }
     },
     {
      "text": "拒绝魔药，保持清醒",
      "tag": "醒",
      "fx": [
       [
        "fate",
        1
       ],
       [
        "xp",
        15
       ]
      ],
      "log": "你推开魔药，神秘人若有所思地点头。",
      "next": 1
     }
    ]
   },
   {
    "t": "非凡序列",
    "text": "你循着名片找到一家隐秘的非凡者俱乐部。墙上挂着22条神之途径的图谱——占卜家、阅读者、药师、黑夜……每一条都通向疯狂。",
    "opts": [
     {
      "text": "参悟「愚者」途径图谱",
      "tag": "愚",
      "check": {
       "stat": "int",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          75
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你窥见愚者途径的奥秘，指尖泛起灰雾。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -20
         ]
        ],
        "log": "图谱反噬，你看见不该看的低语。"
       }
      }
     },
     {
      "text": "向老非凡者请教扮演法",
      "tag": "演",
      "check": {
       "stat": "cha",
       "dc": 32,
       "ok": {
        "fx": [
         [
          "gold",
          55
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你学会「扮演」，消化了魔药的躁动。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -10
         ]
        ],
        "log": "对方半真半假，你被坑了一笔。"
       }
      }
     }
    ]
   },
   {
    "t": "愚者低语",
    "text": "俱乐部最深处的密室里，一张愚者牌在桌面上微微旋转。一个苍老的声音响起：「这世界的真相，往往比疯狂更疯狂。你，要翻开这张牌吗？」",
    "opts": [
     {
      "text": "翻开愚者牌",
      "tag": "完",
      "done": "你窥见诡秘之都的一角真相，愚者记住了你。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "合上牌面",
    "text": "你最终没有翻开愚者牌，而是把名片还给神秘人——清醒地活着，也是一种非凡。神秘人微笑：你做了一个明智的选择。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "直面疯狂",
    "text": "你翻开愚者牌，直面世界的真相，哪怕代价是理智的裂缝——你成了非凡者里最清醒的疯子。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "识破途径",
    "text": "你参透 22 条神之途径的规律，没有盲从任何一条——你走出了自己的第三条路，连诡秘都为你侧目。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "饮下魔药",
    "text": "你把所有魔药混在一起灌下，让非凡力量在体内失控——你成了雾都新的传说，也是新的禁忌。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "honghuang": {
  "name": "洪荒古界",
  "src": "洪荒流",
  "steps": [
   {
    "t": "混沌初开",
    "text": "开天辟地之初，洪荒古界混沌未定。一道紫气自东而来，先天灵宝的辉光在天地间流转——量劫未至，机缘已现。",
    "opts": [
     {
      "text": "争夺先天灵宝",
      "tag": "宝",
      "check": {
       "stat": "fate",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你抢得一件先天灵宝，气运加身。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -25
         ],
         [
          "hp",
          -10
         ]
        ],
        "log": "灵宝反噬，你被卷入一场小劫。"
       }
      }
     },
     {
      "text": "参悟天地法则",
      "tag": "悟",
      "check": {
       "stat": "int",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "xp",
          30
         ]
        ],
        "log": "你触摸到一丝大道之机。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -20
         ]
        ],
        "log": "法则浩渺，你险些走火入魔。"
       }
      }
     }
    ]
   },
   {
    "t": "量劫因果",
    "text": "凶兽量劫的余波滚滚而来。一只混沌凶兽盯上了你——它身上的因果，缠着无数陨落的先天生灵。",
    "opts": [
     {
      "text": "正面应劫",
      "tag": "劫",
      "check": {
       "stat": "str",
       "dc": 42,
       "ok": {
        "fx": [
         [
          "gold",
          85
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你斩落凶兽，了结一段因果。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -22
         ]
        ],
        "log": "凶兽的爪痕留在你身上，因果更重了。"
       }
      }
     },
     {
      "text": "借量劫余波遁走",
      "tag": "遁",
      "check": {
       "stat": "agi",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          45
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "你借劫波脱身，顺走一块凶兽鳞片。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -15
         ]
        ],
        "log": "遁术失灵，你被劫雷劈中。"
       }
      }
     }
    ]
   },
   {
    "t": "问道圣人",
    "text": "紫霄宫前，一道虚影盘坐：「大道三千，条条可证混元。你这一世，想证什么道？」",
    "opts": [
     {
      "text": "叩首问道",
      "tag": "道",
      "done": "洪荒古界记住你这一问，道心初定。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "泽被万物",
    "text": "你没有证杀伐之道，而是选择守护之道——你以自身道行温养天地，洪荒生灵称你为「慈悲客」。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "以力证道",
    "text": "你直面混沌凶兽，以力证道，杀出一条混元之路——紫霄宫前，你的名字被刻在了道碑上。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "参透因果",
    "text": "你看破量劫因果的流转，没有硬抗而是顺势而为——你成了洪荒最会「避劫」的智者。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "吞噬量劫",
    "text": "你试图吞噬量劫之力，让因果在体内炸开——你成了新的量劫本身，天地都为你震颤。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "zhutian": {
  "name": "诸天万界",
  "src": "诸天流",
  "steps": [
   {
    "t": "万界枢纽",
    "text": "无数世界在这里交汇成一道光的洪流。轮回者们来来往往，有的满身是宝，有的满身是伤——而你，刚拿到穿越的资格。",
    "opts": [
     {
      "text": "随机跳转一个子世界",
      "tag": "跳",
      "check": {
       "stat": "fate",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          60
         ],
         [
          "fate",
          1
         ]
        ],
        "log": "你落到一个宝地，捡到一件好东西。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -12
         ]
        ],
        "log": "你落进一个凶地，狼狈逃回。"
       }
      }
     },
     {
      "text": "加入轮回者公会接任务",
      "tag": "公",
      "check": {
       "stat": "cha",
       "dc": 30,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "公会赏识你，给你派了个肥差。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -10
         ]
        ],
        "log": "公会老油条坑了你一笔。"
       }
      }
     }
    ]
   },
   {
    "t": "域外天魔",
    "text": "一道裂缝撕开，域外天魔的气息涌来。轮回者们都变了脸色——「这是万界级别的灾祸，跑！」",
    "opts": [
     {
      "text": "挺身而出",
      "tag": "战",
      "check": {
       "stat": "str",
       "dc": 42,
       "ok": {
        "fx": [
         [
          "gold",
          85
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你挡下天魔一击，诸天为之侧目。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -22
         ]
        ],
        "log": "天魔一爪拍飞你，你差点陨落。"
       }
      }
     },
     {
      "text": "趁乱搜刮破碎世界",
      "tag": "捞",
      "check": {
       "stat": "agi",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          75
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你在裂缝边缘捞到不少世界本源。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -20
         ]
        ],
        "log": "裂缝闭合，你被卡在夹缝里。"
       }
      }
     }
    ]
   },
   {
    "t": "诸天之主",
    "text": "当你在万界枢纽最高处回望，无数世界的灯火如星辰。你终于明白——诸天万界不是终点，而是你的起点。",
    "opts": [
     {
      "text": "执掌万界，启程",
      "tag": "完",
      "done": "诸天万界向你敞开，你的传说开始流转。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "万界灯火",
    "text": "你救助了每一个在枢纽倒下的轮回者——万界的灯火里，有一盏是你点亮的人心。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "斩落天魔",
    "text": "你独自迎战域外天魔，硬生生堵住那道裂缝——轮回者们都记住了你挡在前面的背影。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "布局万界",
    "text": "你没有急着变强，而是在各世界埋下后手——当万界风暴来临时，你早已算到每一手。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "吞并诸天",
    "text": "你开始吞噬各世界的气运本源，让自己无限变强——你是万界公敌，也是万界之主。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 },
 "genshin": {
  "name": "提瓦特大陆",
  "src": "致敬《原神》元素七国",
  "steps": [
   {
    "t": "蒙德风起地",
    "text": "风起地的风带来了苹果与自由的气息。远处，风魔龙的低吼掠过龙脊雪山——而元素七国，正等着你点亮第一颗神之眼。",
    "opts": [
     {
      "text": "参悟风神像",
      "tag": "风",
      "check": {
       "stat": "per",
       "dc": 34,
       "ok": {
        "fx": [
         [
          "gold",
          50
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          20
         ]
        ],
        "log": "风元素与你共鸣，你获得一缕风之眷顾。"
       },
       "bad": {
        "fx": [
         [
          "mp",
          -15
         ]
        ],
        "log": "风元素失衡，你被吹了个趔趄。"
       }
      }
     },
     {
      "text": "挑战愚人众先遣队",
      "tag": "战",
      "check": {
       "stat": "str",
       "dc": 38,
       "ok": {
        "fx": [
         [
          "gold",
          65
         ],
         [
          "xp",
          25
         ]
        ],
        "log": "你击退愚人众，缴获一枚徽记。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -16
         ]
        ],
        "log": "愚人众的冰铳手把你冻成了冰坨。"
       }
      }
     }
    ]
   },
   {
    "t": "深渊教团",
    "text": "深渊教团的使徒在遗迹下低语。他们试图颠覆七国的秩序，而你——握紧了神之眼，站到了他们面前。",
    "opts": [
     {
      "text": "阻止深渊使徒",
      "tag": "渊",
      "check": {
       "stat": "agi",
       "dc": 40,
       "ok": {
        "fx": [
         [
          "gold",
          80
         ],
         [
          "fate",
          2
         ]
        ],
        "log": "你打断仪式的关键一环，深渊的计划受挫。"
       },
       "bad": {
        "fx": [
         [
          "hp",
          -18
         ]
        ],
        "log": "使徒的传送术把你扔进了野猪窝。"
       }
      }
     },
     {
      "text": "借元素反应破局",
      "tag": "元",
      "check": {
       "stat": "int",
       "dc": 36,
       "ok": {
        "fx": [
         [
          "gold",
          70
         ],
         [
          "fate",
          1
         ],
         [
          "xp",
          22
         ]
        ],
        "log": "你引爆元素反应，遗迹轰然崩塌。"
       },
       "bad": {
        "fx": [
         [
          "gold",
          -15
         ]
        ],
        "log": "元素过载，你被炸了个灰头土脸。"
       }
      }
     }
    ]
   },
   {
    "t": "元素共鸣",
    "text": "当你集齐两国的元素印记，神之眼在掌心跳动。七元素的共鸣之声在提瓦特回荡——你，正式成为这个世界的旅行者。",
    "opts": [
     {
      "text": "点亮元素共鸣",
      "tag": "完",
      "done": "提瓦特大陆向你敞开，元素之力为你所用。"
     }
    ]
   }
  ],
  "endings": {
   "good": {
    "t": "以心换心",
    "text": "你没有与深渊使徒死战，而是试着听它说话——原来深渊教团也有一腔执念。你放下神之眼：有些战争，可以用理解化解。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      20
     ]
    ]
   },
   "brave": {
    "t": "七国共鸣",
    "text": "你以元素共鸣硬撼深渊使徒，让七国神之眼为你齐鸣——提瓦特记住了这个敢站出来的旅行者。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      30
     ]
    ]
   },
   "wise": {
    "t": "看破棋局",
    "text": "你发现深渊教团背后还有更大的执棋者——你没有贸然出手，而是先记下了棋局的走向。",
    "fx": [
     [
      "fate",
      1
     ],
     [
      "gold",
      30
     ]
    ]
   },
   "wild": {
    "t": "窃取元素",
    "text": "你强夺七国元素之力，让它们在体内暴走——你是提瓦特最强的不稳定因素，各国都在防着你。",
    "fx": [
     [
      "echo",
      1
     ],
     [
      "gold",
      25
     ]
    ]
   }
  }
 }
}
// —— 剧情结构：多结局（善/勇/谋/狂 四倾向）——
const WORLD_ENDINGS = {
 "sky": {
  "name": "浮空群岛",
  "endings": {
   "good": {
    "t": "风起之信",
    "text": "风语者将「风翎之契」郑重系在你腕上：「你守住了这片天空的温柔。」从此，浮空群岛的风记住了你的名字。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "破风之刃",
    "text": "你劈开风幕的传闻传遍群岛，石像守卫见了你都退避三舍。有人称你为「风斩者」。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "驭风之谋",
    "text": "你不费一刀一枪，借气流与雷池之密轻取核心。风语者抚掌：「聪明的旅人，连风都愿意听你的话。」",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "狂风过境",
    "text": "你一路横冲直撞、顺手牵羊，群岛对你又敬又怕。风语者摇头：「你这阵狂风，不知卷走了多少人的家当。」",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "wuxia": {
  "name": "快活林黑市",
  "endings": {
   "good": {
    "t": "江湖留义",
    "text": "快活林从此流传：一个过路的年轻人，替穷苦人出头，快活王都给了他三分薄面。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "刀镇黑市",
    "text": "你的拳头在黑市打出了名号，赌坊庄家见你绕道走，独眼汉子也学会了客气。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "算尽机关",
    "text": "总账在你手里翻了个底朝天，你却只取了该取的。快活王叹：「后生可畏，这江湖早晚是你的。」",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "黑市之狼",
    "text": "你赢了赌局又抢了暗卫，快活王亲自送你出城：「够狠，够贪，像我们这行的人。」",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "xianxia": {
  "name": "青云剑宗遗迹",
  "endings": {
   "good": {
    "t": "守心之剑",
    "text": "剑魂为你敛去锋芒：「剑不是用来炫耀的，是用来守护的。你懂了。」青云剑意归于平和。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "斩情之剑",
    "text": "你以力夺剑，万剑臣服。剑冢之巅，你的剑鸣压过千年余响——青云剑宗，由你重振。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "问心之剑",
    "text": "问剑碑上的残字被你一字字参透，剑心澄明。守剑魂颔首：「你有慧根，青云后继有人。」",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "嗜杀之剑",
    "text": "你强夺剑意，剑冢怨灵缠绕剑身。这柄剑，饮过太多不该饮的血。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "ocean": {
  "name": "深渊海沟",
  "endings": {
   "good": {
    "t": "海族之友",
    "text": "深渊之眼目送你远去，海族在你身后浮出水面，齐声鸣叫——像在道谢。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "镇海之威",
    "text": "你直面深渊之眼不退一步，海底的传说从此多了个「敢与深渊对视的人」。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "窥渊之智",
    "text": "你在低语中听出了真相的碎片，记下这条海沟最深的秘密——将来，它会值大价钱。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "深渊猎手",
    "text": "你卷走了海骨与珍珠，深渊在你身后缓缓合拢——它记住了你的贪婪，也记住了你的胆子。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "apoc": {
  "name": "辐射废墟",
  "endings": {
   "good": {
    "t": "文明余烬",
    "text": "你把旧纪元核心交给了拾荒者营地，废土上第一次亮起完整的灯。有人开始叫你「守望者」。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "废土硬汉",
    "text": "你硬扛辐射下井的壮举传遍营地，连最凶的拾荒者都朝你竖大拇指。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "旧纪元之脑",
    "text": "你修复了守护者残骸，让它成了你的哨兵。废土之上，知识就是活下去的本钱。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "焦土之狼",
    "text": "你卷走了核心又骗了拾荒者，等他们反应过来，你已经在下一个废墟的篝火边数钱了。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "fantasy": {
  "name": "巨龙巢穴",
  "endings": {
   "good": {
    "t": "龙之友人",
    "text": "古龙将龙鳞放在你掌心：「你从没想过驯服我，只想同行。」龙族记下了你的善意。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "屠龙者",
    "text": "你与古龙对拼三合不落下风，它低下龙头，把最亮的那片鳞给了你——这是王者的认可。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "龙穴智者",
    "text": "你用龙血香引开古龙，从容搬空巢穴还毫发无伤。古龙回来只叹了一声：「聪明的贼。」",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "盗龙之贼",
    "text": "你偷了龙蛋就跑，身后传来古龙震怒的咆哮——你的通缉令挂满了黑暗森林。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "sci": {
  "name": "深空站",
  "endings": {
   "good": {
    "t": "星图守望",
    "text": "你把星图芯片刻录给了空间站 AI，它为你打开最后一道舱门：「愿你的文明，走得更远。」",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "孤星硬闯",
    "text": "你从自动炮塔下活着穿过来，AI 沉默良久：「一百年了，你是第一个敢硬闯的。」",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "深空解码者",
    "text": "芯片在你手里化作完整航图，深空站的秘密从此为你所用。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "空间站海盗",
    "text": "你拆了燃料舱、撬了密码锁，临走还不忘拔走几根高能线缆。AI 在你背后疯狂报警。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "inf": {
  "name": "副本中枢",
  "endings": {
   "good": {
    "t": "引路者",
    "text": "你把副本攻略分享给轮回者新人，他们叫你「老好人」，但也因此多了一群肯替你拼命的兄弟。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "副本之王",
    "text": "你强夺SS令牌的消息传开，轮回者们见了你纷纷让路——副本中枢，你说了算。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "规则猎手",
    "text": "你读懂了副本的底层规则，把每个陷阱都变成收益。中枢核心都为你亮起绿灯。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "危险的棋子",
    "text": "你靠残响碎片换来令牌，又转头骗了两个新人。中枢之眼记住了你——它喜欢危险的棋子。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "zelda": {
  "name": "旷野神域",
  "endings": {
   "good": {
    "t": "英杰之托",
    "text": "英杰残响消散前留下话：「百年了，终于有人愿意替我们，把和平还给这片土地。」",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "勇者之名",
    "text": "你强闯神兽试炼的英姿，让旷野上的旅人重新相信了「勇者」二字。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "希卡传人",
    "text": "你参透了希卡符文，连神庙的机关都为你所用。英杰们感叹：「你像个老练的学者。」",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "神兽之怒",
    "text": "你抄近道偷懒，神兽的激光追着你屁股打。旷野上多了一道「被神兽追着跑」的传说。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "hollow": {
  "name": "圣巢深渊",
  "endings": {
   "good": {
    "t": "深渊之光",
    "text": "你没有继承圣巢的仇恨，而是把骨钉指向黑暗本身。深渊深处，一缕光为你亮起。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "骨钉大师",
    "text": "你击败残响骑士，圣巢虫族为你鸣笛。它们相信，新的英雄来了。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "护符贤者",
    "text": "你参透护符共鸣的奥秘，深渊的规则在你眼中透明。你成了圣巢最年轻的贤者。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "游荡的魂",
    "text": "你带着魂与残响在深渊里横冲直撞，拿走了一切能拿的——虫族见你，如见灾厄。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "elden": {
  "name": "交界之地",
  "endings": {
   "good": {
    "t": "律法之心",
    "text": "你没有只为力量奔走，而是选择了交界之地的众生。黄金树的辉光，第一次照得那么温柔。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "碎星克星",
    "text": "你斩落碎星残影的战绩传遍交界地，连半神的使徒都开始叫你「新王」。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "卢恩之智",
    "text": "你参透大卢恩的法则，在赐福前立下自己的律法。交界之地，将以你的规则运转。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "失控的褪色者",
    "text": "你疯狂收集卢恩，无视所有羁绊。赐福的光在你身后暗了一瞬——它开始警惕你了。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "pet": {
  "name": "精灵大陆",
  "endings": {
   "good": {
    "t": "羁绊之光",
    "text": "传说精灵自愿跟随你——不是被你捕获，而是相信你能带它看遍大陆。这是训练师最高的荣耀。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "道馆之星",
    "text": "你连战连胜的传说传遍学院，新生都拿你当偶像。你的徽章墙，正在变得耀眼。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "战术大师",
    "text": "你用属性相克和战术布局碾压对手，馆主们私下讨论：这孩子，将来是联盟的料。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "捣蛋训练师",
    "text": "你抢精灵球、坑馆主、逗传说精灵——精灵大陆对你又爱又怕，你的恶作剧名号响当当。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "sekiro": {
  "name": "苇名国",
  "endings": {
   "good": {
    "t": "护城之心",
    "text": "你没有只顾复仇，而是为苇名的百姓而战。城头的樱花，记住了你的温柔。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "剑圣之后",
    "text": "你正面劈开剑圣的架势，苇名上下尊你为「新一代剑圣」。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "忍之极致",
    "text": "你的潜行与义手配合天衣无缝，从没人见过你的全貌——只知「苇名又多了一位传奇忍者」。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "修罗之影",
    "text": "你的刀染了太多血，连佛雕师都劝你回头。你只笑——修罗的路，本就是孤独的。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "hades": {
  "name": "冥界试炼",
  "endings": {
   "good": {
    "t": "冥界之友",
    "text": "你帮摆渡人、敬死神、守承诺，冥界的亡魂都为你开路。诸神说：这凡人，比神更像神。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "地狱征服者",
    "text": "你从冥河一路打到冥界大门，连审判者都追不上你。你成了第一个「堂堂正正走出去」的凡人。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "诸神之选",
    "text": "你懂得取舍与谋划，宙斯和雅典娜同时看好你。双神祝福加身，冥界规则为你让路。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "冥河赌徒",
    "text": "你连死神的赌约都敢耍心眼，输光了冥河渡口的钱。卡戎见你就把船桨横起来。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "guoyun": {
  "name": "国运战场",
  "endings": {
   "good": {
    "t": "人族之光",
    "text": "你没有只为自己赢，而是把气运分给了亿万人。国运战场之上，人族因你而凝成一股绳。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "武神降临",
    "text": "你以武神之名横扫擂台，异族闻风丧胆。人族城池，因你而固若金汤。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "棋圣之国",
    "text": "你以千年文明为棋，步步为营，赢下了异族不敢想象的战局。史官为你写下「运筹帷幄」。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "气运豪赌",
    "text": "你把国运当赌注，险中求胜。赢了是英雄，输了……好在，你赢了。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "wanzu": {
  "name": "万族战场",
  "endings": {
   "good": {
    "t": "万族之桥",
    "text": "你没有只想着杀戮，而是为人族争取到了异族的尊重。战争因你而提前结束。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "战场传奇",
    "text": "你正面冲垮异族一翼的壮举，成为人族战歌里的英雄。万族记住了你的旗帜。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "联盟军师",
    "text": "你纵横捭阖、结盟破局，用头脑弥补了人族的弱势。你的名字，写进了人族兵法。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "投机者",
    "text": "你在战场边缘渔利，赚得盆满钵满。有人骂你，也有人羡慕你——你不在乎。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "guimi": {
  "name": "诡秘之都",
  "endings": {
   "good": {
    "t": "雾都之光",
    "text": "你没有沉迷力量，而是用它守护雾都的普通人。非凡者都道：这城市最后的良知，是你。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "愚者之影",
    "text": "你直面愚者低语不后退，神秘人俱乐部破例为你亮灯。你成了雾都最年轻的「执掌者」。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "扮演大师",
    "text": "你把「扮演法」玩到极致，连老非凡者都看不出你的深浅。雾都的秘密，对你敞开一半。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "失控边缘",
    "text": "你贪图魔药的力量，灵视越来越高，理智越来越薄。雾都的低语，开始唤你的名字。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "honghuang": {
  "name": "洪荒古界",
  "endings": {
   "good": {
    "t": "道心纯正",
    "text": "你过宝山而不贪，量劫中护住一缕生机。紫霄宫上的虚影，为你留下一道功德。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "应劫之躯",
    "text": "你正面应劫、斩落凶兽，洪荒记住了你的名字。后天生灵，第一次敢向量劫挥拳。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "悟道之机",
    "text": "你从天地法则中抽丝剥茧，摸到一丝大道脉络。这条证道之路，你比谁都走得稳。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "量劫之虫",
    "text": "你四处争宝、招惹因果，量劫顺着你的因果线缠了上来。洪荒虽大，却处处与你为敌。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "zhutian": {
  "name": "诸天万界",
  "endings": {
   "good": {
    "t": "诸天义士",
    "text": "你在万界危难时挺身而出，轮回者们把你写进了工会的传说——「那个愿意殿后的人」。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "镇魔者",
    "text": "你挡住域外天魔一击，诸天枢纽的灯为你亮成一片。你的名字，被无数世界记住。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "万界行者",
    "text": "你读懂了世界跳转的规律，成了最游刃有余的穿梭者。诸天万界，任你往来。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "世界蝗虫",
    "text": "你四处搜刮世界本源，每个被你「光顾」的世界都拉响了警报。你的悬赏，挂满了诸天。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 },
 "genshin": {
  "name": "提瓦特大陆",
  "endings": {
   "good": {
    "t": "风与自由",
    "text": "你没有只想着力量，而是守护了蒙德的风与自由。风神像前的蒲公英，为你落了一场。",
    "fx": [
     [
      "gold",
      20
     ],
     [
      "fate",
      2
     ]
    ]
   },
   "brave": {
    "t": "元素斗士",
    "text": "你击退愚人众、直面深渊使徒的英姿，让七国的旅人记住了「一位外来的旅行者」。",
    "fx": [
     [
      "gold",
      40
     ],
     [
      "xp",
      20
     ]
    ]
   },
   "wise": {
    "t": "元素学者",
    "text": "你把元素反应玩到出神入化，连学者都来请教。提瓦特大陆，欠你一个「元素大师」的称号。",
    "fx": [
     [
      "gold",
      35
     ],
     [
      "fate",
      1
     ]
    ]
   },
   "wild": {
    "t": "危险旅行者",
    "text": "你见啥拿啥、见怪就惹，深渊教团和愚人众同时把你列上了黑名单——你成了提瓦特最会惹事的人。",
    "fx": [
     [
      "gold",
      55
     ],
     [
      "xp",
      15
     ]
    ]
   }
  }
 }
};
Object.keys(WORLD_ENDINGS).forEach(function(k){
  if(WORLD_STORIES[k]) WORLD_STORIES[k].endings = WORLD_ENDINGS[k].endings;
});
;

const WORLDS = [
  {id:'sky', name:'浮空群岛', style:'空岛世界', diff:1, unlock:0,
   desc:'云海上的古文明浮空岛，风雷在石柱间低语，像在向你问好。掉下去？放心，风会托住你。',
   enemy:'w_sky',
   search:'云层之下，一座悬空的青铜城门若隐若现——你要搜刮的“数据残响”，就藏在城门的另一侧。',
   combat:'石像守卫睁开了眼，雷光沿着长矛炸裂。它举起武器，向你发起冲锋。',
   loot:'你从浮空城的残响中，拓下一卷泛着青色剑意的口诀。',
   reward:{type:'skill',id:'blade',name:'风刃剑诀'},
   base:26,
   intro:'晨光撕开云层，一座青铜浮空城在你脚下缓缓展开。风雷在石柱间低语——那不是威胁，是这座天空之城打给旅人的招呼。你张开双臂，准备开始一场真正的「天空冒险」。',
   special:'特色玩法：轻功滑翔（风系词条更易触发）· 特色产物：风羽护符 / 风刃残篇'},
  {id:'wuxia', name:'快活林黑市', style:'武侠世界', diff:1, unlock:0,
   desc:'刀光剑影的江湖黑市，屋檐上随时有人想拿你练刀。江湖不是打打杀杀——好吧，就是打打杀杀。',
   enemy:'w_wuxia',
   search:'快活林的灯火下，暗哨与刀客各怀心事。那间地下室，据说藏着魔教的秘密账本。',
   combat:'魔教护法从梁上跃下，长刀映着烛火：“来黑市，就得守黑市的规矩。”',
   loot:'你从账本夹层里摸出一把玄铁重剑，剑锋寒光凛冽。',
   reward:{type:'equip',id:'darksteel',name:'玄铁重剑'},
   base:28,
   intro:'快活林灯火通明，酒旗招展，刀客侠女擦肩而过。有人朝你举杯：“新来的？江湖里讲义气的，都是朋友。”你笑了笑——江湖路远，朋友多了好走。',
   special:'特色玩法：江湖交涉（魅力检定更多）· 黑市买卖 · 特色产物：玄铁重剑'},
  {id:'xianxia', name:'青云剑宗遗迹', style:'仙侠世界', diff:1, unlock:0,
   desc:'剑意未老的仙门遗迹，断壁残垣间剑鸣不绝。修了千年仙，剑心从未冷。',
   enemy:'w_xianxia',
   search:'你攀上青云峰顶，山门残破，碑文模糊。真正的“残响”藏在一座倒塌的藏剑阁里。',
   combat:'一道黑红色的剑气冲天而起，噬魂邪修立于剑尖：“擅闯剑宗者，以剑问罪。”',
   loot:'你从藏剑阁的残骸中，拾起一枚泛着灵光的玉简。',
   reward:{type:'skill',id:'swordarts',name:'御剑术'},
   base:28,
   intro:'你踏上青云峰顶，山门虽残，剑意未老。灵光在山谷间流转，像一盏盏为归人点亮的灯。废墟深处传来一声剑鸣——那是千年前的剑，还在等一个配得上它的传人。',
   special:'特色玩法：剑意共鸣（剑系技能强化）· 特色产物：灵光玉简 / 御剑术'},
  {id:'ocean', name:'深渊海沟', style:'海洋世界', diff:2, unlock:2,
   desc:'发着微光的海底遗迹，海兽骨架安静地拱成一道道门。别怕，深海里也藏着光。',
   enemy:'w_ocean',
   search:'你潜入海沟，水压让骨骼吱嘎作响。那艘沉船的残骸里，有“残响”的信号。',
   combat:'深渊海妖从水草丛中现身，歌声直刺灵魂：“留下来……陪我说说话……”',
   loot:'你在沉船的宝箱里，发现一件珊瑚鳞甲，还带着海水的咸味。',
   reward:{type:'equip',id:'coral_armor',name:'珊瑚鳞甲'},
   mate:'lan',
   base:30,
   intro:'深海不是黑暗，是另一片发光的星空。你潜向沉船，莹蓝的微光一路为你引路——海底深处，藏着它为你留了很久的宝藏，和一个等你很久的伙伴。',
   special:'特色玩法：深海潜行（水压事件随深度累积）· 潮汐歌者「澜」'},
  {id:'apoc', name:'辐射废墟', style:'末世世界', diff:2, unlock:2,
   desc:'焦土与报废战车之间，有人重新点起了篝火。文明会倒下，但废墟上总会重新长出春天。',
   enemy:'w_apoc',
   search:'你在辐射尘埃中搜索，一座地下避难所的入口露出半截。里面传来啃食骨头的声音。',
   combat:'变异感染者撞开铁门，猩红的眼睛锁定了你。它的嘶吼在废墟里回荡。',
   loot:'你从避难所的应急箱里，搜出一份军用能量模块的配方。',
   reward:{type:'skill',id:'energy',name:'能量爆发'},
   mate:'tiebi',
   base:32,
   intro:'废墟之上，第一缕晨光照亮一株倔强的新芽。感染者退去了，远方升起炊烟——文明会倒下，但人不会。你掸掸肩上的灰，笑着往前走：“走，把这座城市，再种回来。”',
   special:'特色玩法：辐射警戒（辐射值累积，需及时撤离）· 幸存者佣兵「铁壁」'},
  {id:'fantasy', name:'巨龙巢穴', style:'西幻世界', diff:2, unlock:4,
   desc:'黑暗森林深处，一座堆满金银的巢穴。龙在打鼾，每一口呼吸都让地面抖三抖。',
   enemy:'w_fantasy',
   search:'你循着灼热的吐息深入巢穴，恶龙盘踞在财宝堆上，警惕地打量着你这个闯入者。',
   combat:'地底恶龙展开双翼，龙息在喉间翻涌：“凡人，你觊觎我的财宝——还有我的命。”',
   loot:'你从恶龙的战利品中，扒下一件龙鳞甲。鳞片温热，坚不可摧。',
   reward:{type:'equip',id:'dragon_scale',name:'龙鳞甲'},
   mate:'luolan',
   base:34,
   intro:'森林深处传来温暖的龙息声——那不是威胁，是巨龙蜷在财宝堆上打盹的鼾声。它眯起眼打量你，居然蹭了蹭你的手：“凡人？嗯……你闻起来，像朋友。”',
   special:'特色玩法：龙威检定（先手之争）· 圣骑士「罗兰」'},
  {id:'sci', name:'深空站', style:'科幻世界', diff:2, unlock:4,
   desc:'失重漂浮的深空实验站，警报灯闪成一场星空舞会。舷窗外是永恒的星海——失重很酷，星空很亮。',
   enemy:'w_sci',
   search:'你借助零重力滑行在实验站走廊，目标数据仓库里，有失控实验的记录。',
   combat:'失控异形从通风管道钻出，纳米装甲在灯光下流动。它发出金属摩擦般的尖啸。',
   loot:'你在实验站的服务器里，下载了一段“黑客协议”的底层代码。',
   reward:{type:'skill',id:'hack',name:'黑客协议'},
   mate:'lingzi',
   base:34,
   intro:'警报灯把失重走廊照得像一场星空舞会。舷窗外是壮阔的星海，AI 在你耳边轻笑：“欢迎回来，我的船长。”深空从不孤单——星星，都陪着你。',
   special:'特色玩法：零重力位移（更依赖敏捷）· 觉醒AI「灵子」'},
  {id:'inf', name:'副本中枢', style:'无限流世界', diff:3, unlock:6,
   desc:'所有世界的中转站，无数光门通往不同故事。这里是“残响”的源头——也是无数冒险的起点。',
   enemy:'w_inf',
   search:'你穿过无数道世界之门，副本中枢的核心区域就在眼前。一股压迫感扑面而来。',
   combat:'副本仲裁者从虚空中凝聚成型：“你收集了太多故事。现在，把它们都交出来。”',
   loot:'你从仲裁者的核心中，抠出一枚融汇所有世界之力的残片。',
   reward:{type:'equip',id:'core_shard',name:'核心残片'},
   mate:'wuming',
   base:38,
   intro:'无数光门在你面前展开，每一扇后面都是一个崭新的故事。没有压迫感，只有“今天去哪个世界冒险”的雀跃。中枢之灵朝你眨眨眼：“选一个吧，故事们，都在等你。”',
   special:'特色玩法：世界之力融合（敌人融合多世界力量）· 故事终章「无名」'},
  /* —— 知名游戏世界（致敬编撰） —— */
  {id:'zelda', name:'旷野神域', style:'旷野冒险', diff:2, unlock:6,
   desc:'瘴气笼罩的旷野王国，神庙与龙静静矗立。勇者睡了百年，拔得出剑的和拔不出来的，都在这片地上。',
   enemy:'w_wild',
   search:'你从高塔纵身跃下，展开滑翔伞掠过苍翠旷野。远处，一只灾厄笼罩的巨兽在逡巡——那道光芒里的残响，是沉睡百年的勇者之证。',
   combat:'灾厄之影从瘴气中凝聚成形，手持锈蚀巨剑，瞳孔亮着猩红：“把圣剑，还给我。”',
   loot:'你从神庙残骸中拔出那柄光芒黯淡的剑——剑身嗡鸣，仿佛在说：它等这一战，等了一百年。',
   reward:{type:'equip',id:'mastersword',name:'驱魔之剑'},
   base:36,
   intro:'你从高塔跃下，滑翔伞划破晨风，旷野在脚下铺成无边的翠绿。风里传来勇者的歌谣——百年的沉睡结束了，新的传说，由你来写。',
   special:'特色玩法：旷野滑翔（大范围探索，隐藏宝箱更多）· 驱魔之剑'},
  {id:'hollow', name:'圣巢深渊', style:'虫巢冒险', diff:2, unlock:6,
   desc:'地底的虫族王国，白盔骑士传说在黑暗中流传。复眼从虚空里看你——它们只是好奇，别怕。',
   enemy:'w_void',
   search:'你沿着地底灯柱一路向下，圣巢在黑暗中延展。一座白色面具的小骑士雕像，正对着虚空凝望。',
   combat:'虚空幻影从影子里涌出，无数复眼同时睁开——它模仿你的动作，缓缓举起骨针。',
   loot:'你从虚空裂缝里捡起一块苍白的碎片，触手冰冷，却透着一丝温柔——像某个沉默守护者的执念。',
   reward:{type:'skill',id:'pale',name:'苍白之爪'},
   base:36,
   intro:'地底不是深渊，是另一座发光的城市。白色小骑士雕像朝你微微侧头，像在说“你来了”。灯柱一盏盏亮起，为你照亮地底深处那些等待被温柔以待的故事。',
   special:'特色玩法：魂与回魂（深渊中死亡，四成金币化作魂坠落；成功撤离魂归原位）· 苍白之爪'},
  {id:'elden', name:'交界之地', style:'魂系史诗', diff:3, unlock:8,
   desc:'黄金树的光辉洒满大地。褪色者们的信念是：跌倒多少次，就会再站起来多少次。',
   enemy:'w_elden',
   search:'黄金树的光辉洒满大地，你踩过燃烧的城池废墟。远处的赐福微光，引向一座被风暴包裹的城堡。',
   combat:'褪色骑士从卢恩风暴中现身，长枪直指你：“褪色者，把卢恩留下。”',
   loot:'你从骑士的遗骸上拾起一枚印着黄金律法的纹章，微光中仿佛有王者的低语在回荡。',
   reward:{type:'equip',id:'golden_seal',name:'黄金律法印'},
   base:40,
   intro:'黄金树的光辉温柔地洒落，像这世界在说“再试一次”。你踏上赐福微光指引的道路——褪色者从不真正死去，每一次倒下，都是离“成为光”更近一步。',
   special:'特色玩法：魂系硬核（高惩罚高回报）· 黄金律法印'},
  {id:'pet', name:'精灵大陆', style:'精灵收集', diff:1, unlock:8,
   desc:'训练师们以对战为荣，人人都喊“就决定是你了”。传说精灵正缺一个看得上眼的主人。',
   enemy:'w_pet',
   search:'草丛里蹦出一只圆滚滚的精灵，对你投来好奇的目光。对战场边传来欢呼：“就决定是你了！”',
   combat:'传说精灵感受到你的“残响”气息，狂躁起来——它身上的力量，足以掀起一场沙暴。',
   loot:'你与精灵对视良久，它最终低下头，把一枚温热的晶球滚到你脚边——那是它的认可。',
   reward:{type:'skill',id:'catch',name:'收服之心'},
   base:34,
   intro:'阳光、微风、欢呼声。一只圆滚滚的精灵从草丛里蹦出来，绕着你转圈，尾巴摇得像小风车：“你看起来，就是我要找的训练师！”',
   special:'特色玩法：御兽收服（探索中掷骰收服灵兽，战斗开场助战雷光爪）· 收服之心'},
  {id:'sekiro', name:'苇名国', style:'忍义之地', diff:2, unlock:8,
   desc:'樱花与残月下的战国乱世，忍者剑客的忠义传说。苇名流：只问剑，不问命。',
   enemy:'w_sekiro',
   search:'残月下的苇名国，樱花飘落如雪。你在屋顶间飞掠，忍者的影子与你不相上下。',
   combat:'苇名影武者从树影中现身，剑光快过残影：“苇名流，只问剑，不问命。”',
   loot:'你从影武者怀中取出一柄刃身漆黑的忍者剑，刀镡上刻着“不死”二字。',
   reward:{type:'equip',id:'kusanagi',name:'苇名村正'},
   base:38,
   intro:'樱花开满枝头，风把花瓣吹成一场温柔的雪。你在屋顶间飞掠，迎面撞上一个忍者——他愣了下，朝你竖起大拇指：“好身手！来，切磋切磋！”这个乱世，还是有人愿意笑着比剑。',
   special:'特色玩法：忍义潜杀（35% 概率阴影割喉秒杀守卫，免战拿战利品）· 苇名村正'},
  {id:'hades', name:'冥界试炼', style:'冥界逃生', diff:3, unlock:10,
   desc:'冥王的地府迷宫，逃生者的传说代代流传。死亡不是终点——回响会把你送回去重来。',
   enemy:'w_hades',
   search:'你穿过冥河，三头犬的吼声在廊柱间回荡。地府灯火忽明忽暗——这里，是每个逃生者的起点。',
   combat:'冥河三首犬挣脱锁链，三个头同时嘶吼：“回去！回去！这里没有你要的路！”',
   loot:'你从冥河祭坛里拾起一张刻着“再试一次”的冲刺铭文——它像在嘲笑，又像在鼓励。',
   reward:{type:'skill',id:'blitz',name:'冥河冲刺'},
   base:42,
   intro:'冥河的水泛着星光，三头犬冲你摇了摇尾巴——像是在说“又来啦”。地府灯火通明，像一座不夜城。这里不是终点，是每个勇士重整旗鼓、再战一次的起点。',
   special:'特色玩法：冥界逃生（死亡保护，收益打折）· 冥河冲刺'},
  /* —— 小说世界（国运 / 万族 / 诡秘 / 洪荒 / 诸天） —— */
  {id:'guoyun', name:'国运战场', style:'国运流', diff:3, unlock:10, guoyun:true,
   desc:'两国气运对撞的竞技台。赢了举国加身，输了举国遭殃——这波，你代表一个国家。',
   enemy:'w_guoyun',
   search:'你踏上国运战台，全场山呼海啸。对面的敌国天骄冷笑：“你的国家，气数已尽。”你背上的国运龙旗猎猎作响。',
   combat:'敌国天骄踏出一步，气运凝成龙形朝他身后汇聚：“胜负已定——你的国运，归我了！”',
   loot:'你撕下对手的国运龙旗一角，其上缠绕的金色气运，化作一道纹路印入你的眉心。',
   reward:{type:'skill',id:'guoyun',name:'国运加护'},
   mate:'ningguang',
   base:42,
   intro:'你踏上国运战台，全场山呼海啸。对面天骄冷笑，你反而笑了——身后是亿万同胞的愿力，这一战，从来不是一个人。',
   special:'特色玩法：国运抽卡（撤离结算吉凶一念）· 天权「凝光」'},
  {id:'wanzu', name:'万族战场', style:'万族争锋', diff:3, unlock:12,
   desc:'诸天万族林立，人族在万族之巅摇摇欲坠。万族笑人族弱，人族笑着回：你等着。',
   enemy:'w_wanzu',
   search:'万族战场上硝烟弥漫，人族的战旗在风中残破。远处，万族战神正踏着尸山而来。',
   combat:'万族战神挥拳砸碎山岳：“人族？不过是万族的口粮！”碎石如雨，向你倾泻。',
   loot:'你从战神破碎的甲胄中，抠出一枚染血的人族气运印——它承载着无数先烈的愿力。',
   reward:{type:'equip',id:'wanzu_seal',name:'人族气运印'},
   mate:'huangdi',
   base:46,
   intro:'人族战旗虽破，仍在风中高高飘扬。万族战神踏山而来，你握紧拳头——你身后，站着无数先烈的愿力。这一战，为人族正名。',
   special:'特色玩法：人族气运（越战越勇）· 帝君「荒」'},
  {id:'guimi', name:'诡秘之都', style:'诡秘悬疑', diff:2, unlock:10,
   desc:'雾都旧城，占卜师与邪神在阴影中交锋。迷雾很浓，但你心里始终亮着一盏灯——真相再黑，也有人陪你一起找。',
   enemy:'w_guimi',
   search:'你沿着鹅卵石街道深入雾都，猫头鹰在路灯上盯视。那家占卜店的招牌，在雾气里若隐若现。',
   combat:'深渊注视者从雾中缓缓显现——它没有五官，只有一只布满整个头颅的、静静睁开的眼睛。',
   loot:'你在占卜店残骸里拾起一张塔罗牌，牌面是「命运之轮」。背面写着：“别相信任何你看到的东西。”',
   reward:{type:'skill',id:'tarot',name:'塔罗占卜'},
   base:40,
   intro:'雾都旧城藏着无数秘密，也藏着无数温柔。猫头鹰在路灯上朝你歪歪头，占卜店的灯笼为你亮起暖黄的光——有些真相吓人，但你不是一个人走进雾里。',
   special:'特色玩法：理智·灵视（每搜一处掉 4 理智，理智跌破 70 灵视开启——宝物更近，疯狂更近）· 塔罗占卜'},
  {id:'honghuang', name:'洪荒古界', style:'洪荒史诗', diff:3, unlock:12,
   desc:'开天辟地之初，巫妖争霸、圣人大战、灵宝漫天。这里的土著，拿山岳当玩具。',
   enemy:'w_honghuang',
   search:'你踏入洪荒，天地间灵气浓稠得化不开。远处，巫族战将正在搬运一座山岳——拿山岳当玩具的种族。',
   combat:'巫族战将一拳轰碎山巅：“外来者，也配染指洪荒的灵宝？”拳风所过，空间都在震颤。',
   loot:'你从巫族祭坛的裂缝中，捞起一件蒙尘的混沌灵宝，其上流转着开天之初的法则。',
   reward:{type:'equip',id:'honghuang_ling',name:'混沌灵宝'},
   base:46,
   intro:'洪荒天地灵气浓郁，巫族战将搬山如搬玩具——他看见你，竟咧嘴一笑：“外来者？有胆识！来，陪我喝一坛酒再说！”这方天地，大开大合，也豪气干云。',
   special:'特色玩法：洪荒夺宝（灵宝掉落率极高）· 混沌灵宝'},
  {id:'zhutian', name:'诸天万界', style:'诸天穿越', diff:2, unlock:10,
   desc:'无数世界的万界之门，推开一扇就是一个新故事。穿梭者只管往前——因为前方，永远有更好的故事在等你。',
   enemy:'w_zhutian',
   search:'你站在万界之门前，无数光门通往无数故事。万界守卫冷声开口：“外来者，选一扇门，或者死。”',
   combat:'万界守卫化作残影向你扑来：“每扇门都藏着不同的死法——你选好了吗？”',
   loot:'你从守卫的腰牌上，拓下一段「穿梭诸天」的秘纹，那是打开下一扇世界的钥匙。',
   reward:{type:'skill',id:'zhutian',name:'诸天穿梭'},
   mate:'venti',
   base:40,
   intro:'万界之门在你面前展开，无数光门通向无数故事。守卫挑眉：“选一扇门？”你笑了——这不是选择，是冒险的开场。每一扇门后，都有新的伙伴在等你。',
   special:'特色玩法：万界跳转（随机子世界，奖励随机翻倍或减半）· 风之诗人「温蒂」'},
  {id:'genshin', name:'提瓦特大陆', style:'原神世界 · 元素七国', diff:3, unlock:12,
   desc:'风起蒙德、契约璃月、雷照稻妻、智慧须弥、正义枫丹……七神七国的提瓦特大陆。旅者，愿你的旅途不迷路。',
   enemy:'w_genshin',
   search:'风起地的七天神像下，风神巴巴托斯哼着自由的歌谣。你循着元素力的残响，摸向那扇通往提瓦特的门。',
   combat:'愚人众先遣队的雷锤重重砸地，火铳兵的枪口亮起灼红——元素爆发，先破盾再说！',
   loot:'你从愚人众的作战地图上，拓下一段「元素共鸣」的秘纹——那是连接七国力量的钥匙。',
   reward:{type:'skill',id:'elemental',name:'元素反应'},
   mate:'keqing',
   base:45,
   intro:'传送锚点的蓝光一闪，你落在蒙德的风起地。风神像下的风车慢悠悠地转，远处蒙德城的风车塔顶遥遥可见。\n\n一个绿衣的吟游诗人正抱着竖琴冲你眨眨眼：“远方来的旅者？要不要听一首《巴巴托斯摸鱼歌》——哦不对，是《风之歌》。”\n\n提瓦特大陆，七国七神，元素共鸣。这里的故事，比你想象得长。',
   special:'特色玩法：元素反应（水+火蒸发 / 雷+火超载 / 冰+火融化，按元素克制叠破防与增伤）· 玉衡星「刻晴」'}
];

/* ---------- 强力队友 ---------- */
const TEAMMATES = [
  {id:'maomao', name:'老猫', title:'系统维护员',
   desc:'被困在塔顶的系统维护员，轮回保护程序的设计者。他说他欠这座城市一个交代——也欠你一条命。',
   pass:'战斗开始获得 1 层护盾；每回合恢复 2 点法力',
   where:'第二章 · 在塔顶救下老猫后加入',
   onStart:()=>{ CB.buff.guard = Math.max(CB.buff.guard,1); combatLog('老猫调用【系统权限】，为你布下一层数据护盾。','ally'); },
   perTurn:()=>{ if(S.mp<S.maxMp){ S.mp=Math.min(S.maxMp,S.mp+2); combatLog('老猫在后台调试数据流，法力 +2。','ally'); } }},
  {id:'lan', name:'澜', title:'潮汐歌者',
   desc:'深渊海沟的守护者。她的歌声能让海面平息，也能让最凶悍的敌人沉入梦乡。',
   pass:'战斗开始回复 20% 生命；每回合恢复 3 点法力',
   where:'首通「深渊海沟」后加入',
   onStart:()=>{ const hv=Math.round(S.maxHp*0.2); if(S.hp<S.maxHp){ S.hp=Math.min(S.maxHp,S.hp+hv); combatLog(`澜轻唱潮汐歌，你恢复了 ${hv} 点生命。`,'ally'); } },
   perTurn:()=>{ if(S.mp<S.maxMp){ S.mp=Math.min(S.maxMp,S.mp+3); combatLog('澜的潮汐之息环绕着你，法力 +3。','ally'); } }},
  {id:'tiebi', name:'铁壁', title:'幸存者佣兵',
   desc:'末世废土上活下来的硬汉，扛着一挺改装能量炮。他说他的命是捡来的，所以拿来帮你也无所谓。',
   pass:'战斗开始对敌人造成 12 点伤害',
   where:'首通「辐射废墟」后加入',
   onStart:()=>{ CB.hp=Math.max(1,CB.hp-12); combatLog('铁壁扣下扳机，能量炮轰中目标——造成 12 点伤害！','ally'); }},
  {id:'luolan', name:'罗兰', title:'圣骑士',
   desc:'西幻大陆的守护骑士，誓言守护所有踏入黑暗的旅人。他的盾，从不为敌人而举。',
   pass:'战斗开始获得 2 层护盾（抵挡两次伤害）',
   where:'首通「巨龙巢穴」后加入',
   onStart:()=>{ CB.buff.guard = Math.max(CB.buff.guard,2); combatLog('罗兰举起圣盾，为你加持【圣光守护】×2。','ally'); }},
  {id:'lingzi', name:'灵子', title:'觉醒AI',
   desc:'深空站核心程序中诞生的觉醒 AI，代号 0x7F。它说人类的直觉，比任何算法都有趣。',
   pass:'普通攻击回蓝翻倍（+16）',
   where:'首通「深空站」后加入',
   onStart:()=>{ S.flag._allyDoubleMp=true; combatLog('灵子接入你的武器回路：普通攻击回蓝翻倍。','ally'); }},
  {id:'wuming', name:'无名', title:'故事终章',
   desc:'副本中枢的迷之强者。没人知道他的来历，他只说：“你已经集齐了所有世界的故事，我来见证你的终章。”',
   pass:'战斗开始进入狂暴（暴击率+50%，持续2回合）；受击伤害 -10%',
   where:'首通「副本中枢」后加入',
   onStart:()=>{ CB.buff.rage=2; S.flag._allyMit=0.1; combatLog('无名缓缓睁眼——【终局注视】降临，你进入狂暴状态！','ally'); }},
  {id:'ningguang', name:'凝光', title:'璃月天权',
   desc:'璃月七星中的天权星，一手建起悬浮于云端的琼玑阁。她说：“和气生财，不过，先让我看看你的诚意。”',
   pass:'战斗开始谈成好价：本场胜利金币 +10；每回合 20% 概率升起一层岩晶护盾',
   where:'首通「国运战场」后加入',
   onStart:()=>{ S.flag._allyGold=10; combatLog('凝光轻摇团扇，为你的战利品谈了个好价——本场金币收益 +10。','ally'); },
   perTurn:()=>{ if(CB && CB.buff.guard<2 && rand(100)<20){ CB.buff.guard++; combatLog('凝光的岩晶浮起，为你挡下一击——护盾 +1 层。','ally'); } }},
  {id:'keqing', name:'刻晴', title:'玉衡星 · 雷',
   desc:'璃月七星之「玉衡」，雷元素剑士。她坚信人定胜天，雷光所至，契约与规则皆可破。',
   pass:'敌人破防后，刻晴自动补上一记雷击',
   where:'首通「提瓦特大陆」后加入',
   onStart:()=>{ combatLog('刻晴拔剑：“璃月之事，我自己扛。你……只管往前冲就行。”','ally'); },
   perTurn:()=>{ if(CB && CB._broken && !CB._keqingStrike){ CB._keqingStrike=true; const dmg=Math.round(S.stats.str*1.2+5); CB.hp-=dmg; combatLog(`「雷切」！刻晴在敌人破防的瞬间补上一记雷击，造成 ${dmg} 伤害。`,'ally'); } }},
  {id:'venti', name:'温蒂', title:'风之诗人',
   desc:'蒙德的吟游诗人，抱着竖琴唱风与自由的故事。他说：“风会把你带到该去的地方——前提是你别被卷走。”',
   pass:'战斗开始回复 20% 法力；开场刮起烈风，敌方速度减半',
   where:'首通「诸天万界」后加入',
   onStart:()=>{ const mv=Math.round(S.maxMp*0.2); S.mp=Math.min(S.maxMp,S.mp+mv); combatLog(`温蒂拨动琴弦，风之回响环绕——法力 +${mv}。`,'ally'); if(CB){ CB.spd=Math.max(1,Math.floor(CB.spd/2)); combatLog('温蒂掀起千风，敌方的速度被削去一半！','ally'); } }},
  {id:'huangdi', name:'荒', title:'人族帝君',
   desc:'万族战场的人族天骄，从微末一路杀到万族之巅。他说：“人族，永不低头。”',
   pass:'战斗开始获得 2 层护盾；每回合回复 4 点生命',
   where:'首通「万族战场」后加入',
   onStart:()=>{ CB.buff.guard=Math.max(CB.buff.guard,2); combatLog('荒提刀而立，人族气运加身——护盾 ×2。','ally'); },
   perTurn:()=>{ if(S.hp<S.maxHp){ S.hp=Math.min(S.maxHp,S.hp+4); updateHUD(); combatLog('荒的命源流转，为你续上一缕生机，生命 +4。','ally'); } }}
];

/* ---------- 星铁式队友战斗配置（队友像主角一样：独立 HP / 能量 / 战技 / 终结技） ---------- */
/* hp: 独立生命 = 主角最大生命 × 比例；skill 战技消耗 30 能量；ult 终结技消耗 100 能量 */
const ALLY_COMBAT = {
  maomao:{hp:.70, role:'治疗·辅助',
    skill:{name:'数据修复', desc:'修复全队，各回复 12% 最大生命'},
    ult:{name:'系统重启', desc:'全队回复 25% 生命，并复活一名倒地队友（30% 生命）'}},
  lan:{hp:.60, role:'治疗·输出',
    skill:{name:'潮汐之歌', desc:'治疗主角 20% 生命，并恢复 15 点法力'},
    ult:{name:'海渊之怒', desc:'以智力对敌造成 2.0 倍伤害'}},
  tiebi:{hp:.85, role:'坦克·输出',
    skill:{name:'能量炮击', desc:'以力量对敌造成 1.8 倍伤害'},
    ult:{name:'毁灭齐射', desc:'以力量对敌造成 2.6 倍毁灭性伤害'}},
  luolan:{hp:.90, role:'坦克·治疗',
    skill:{name:'圣光斩', desc:'以力量对敌造成 1.5 倍伤害，并回复自身 15% 生命'},
    ult:{name:'圣域庇护', desc:'全队获得 2 层护盾，并回复 15% 生命'}},
  lingzi:{hp:.45, role:'辅助·输出',
    skill:{name:'数据流', desc:'以智力对敌造成 1.0 倍伤害，并恢复 20 点法力'},
    ult:{name:'全知协议', desc:'以智力对敌造成必中 2.2 倍伤害（必定暴击）'}},
  wuming:{hp:.70, role:'辅助·爆发',
    skill:{name:'终局注视', desc:'为主角叠加 2 层狂暴（暴击率 +50%）'},
    ult:{name:'故事终章', desc:'以力量对敌造成 3.0 倍终局伤害'}},
  ningguang:{hp:.55, role:'辅助·输出',
    skill:{name:'岩晶术', desc:'为主角叠加 1 层护盾，并以智力对敌造成 0.8 倍伤害'},
    ult:{name:'琼玑天权', desc:'以智力对敌造成 1.8 倍伤害，并额外获得 15 金币'}},
  venti:{hp:.50, role:'辅助·输出',
    skill:{name:'千风', desc:'削减敌人本回合闪避，并以智力造成 0.9 倍伤害'},
    ult:{name:'风神之诗', desc:'以智力对敌造成 1.6 倍伤害，并全队回复 15 点法力'}},
  huangdi:{hp:.95, role:'坦克·爆发',
    skill:{name:'人皇斩', desc:'以力量对敌造成 2.0 倍伤害'},
    ult:{name:'人族永世', desc:'全队攻击力 +50%（2 回合），并回复 15% 生命'}},
  keqing:{hp:.60, role:'输出·爆发',
    skill:{name:'星斗归位', desc:'以力量对敌造成 1.2 倍伤害，并削减敌人破防值'},
    ult:{name:'天街巡游', desc:'以力量对敌造成 2.4 倍必中伤害，若敌人破防则伤害翻倍'}}
};

/* ---------- 外挂系统（金手指 · 每个世界冒险前可选多个，强化冒险） ---------- */
/* 网文风金手指：进入万界冒险前选 1-3 个，整场冒险生效 */
const EXTERNAL_BUFFS = [
  {id:'sign', icon:'📅', name:'签到系统', desc:'开局白嫖 30 金币 + 3 命运点；探索收获额外 +12 金币 +5 经验；撤离额外 +20 金币——网文主角从不缺钱。',
   apply(){ S.gold += 30; S.fate += 3; S.hp = S.maxHp; S.mp = S.maxMp; }},
  {id:'word', icon:'🔤', name:'词条篡改', desc:'开局自带【词条·丰收】（探索金币 ×2）；词条掉落概率 +10%；插槽限制解除（可无限装备词条）——万般词条尽在掌握。',
   apply(){ if(OP){ OP.tags = OP.tags||[]; if(!OP.tags.includes('词条·丰收')) OP.tags.push('词条·丰收'); } }},
  {id:'ads', icon:'📺', name:'看广告变强', desc:'开局白嫖 50 金币，全属性 +4，生命上限 +30——广告一响，黄金万两。',
   apply(){ S.gold += 50; ['str','agi','int','cha','con','per'].forEach(k=>S.stats[k]+=4); S.maxHp += 30; S.hp = S.maxHp; }},
  {id:'exp', icon:'⚡', name:'升级加速', desc:'经验获取 +100%（翻倍），升级如喝水；每升一级全属性额外再 +1。'},
  {id:'drop', icon:'🎁', name:'无限掉落', desc:'探索收获概率提升到 75%（基础 42%）；收获时额外 +8 金币——遍地是宝。'},
  {id:'fate', icon:'🎲', name:'命运改写', desc:'开局命运点 +6；每场战斗胜利额外 +1 命运点——命运站在你这边。',
   apply(){ S.fate += 6; }},
  {id:'body', icon:'💪', name:'肉身成圣', desc:'最大生命 +60%，战斗受击回复 5% 生命——金刚不坏，越打越精神。',
   apply(){ const add=Math.round(S.maxHp*0.6); S.maxHp+=add; S.hp=S.maxHp; }},
  {id:'mp', icon:'🧘', name:'修炼加速', desc:'最大法力 +40，普攻额外回蓝 +8，技能法力消耗 -30%——法力如泉涌。',
   apply(){ S.maxMp+=40; S.mp=S.maxMp; }},
  {id:'gold', icon:'✨', name:'金色传说', desc:'探索更易掉落装备（概率 35%→60%），撤离奖励 +40%，探索金币 +50%——出门就掉橙装。'},
  {id:'cheat', icon:'💾', name:'存档作弊', desc:'死亡时金币全数保留再额外多带 50%；脱战后恢复 60% 生命——作弊玩家的快乐你不懂。'}
];
function boosterById(id){ return EXTERNAL_BUFFS.find(b=>b.id===id); }
function hasBooster(id){ return S.externals && S.externals.includes(id); }

/* ---------- 词条工作台（红色神器：万般词条尽在掌握 · 词条流核心玩法） ---------- */
/* 网文《词条搜打撤》式玩法：词条背包（死亡不掉落）/ 词条无限（插槽解除）/ 词条合成 / 词条分解 */
const TAG_BAG_MAX = 12;
const TAG_SLOT_BASE = 3;
const TAG_GRADES = {D:'普通', B:'稀有', A:'史诗', S:'传说'};
const TAG_POOL = [
  {id:'harvest', n:'词条·丰收', g:'D', desc:'探索收获的金币 +100%（翻倍）', fx:'gold', set:'wealth',lore:'无数座粮仓最后的囤积，凝成一句执念——别让谁饿着。'},
  {id:'alert',   n:'词条·警觉', g:'D', desc:'遭遇战与陷阱概率减半，且陷阱只损失 1 成', fx:'calm', set:'guard',lore:'第一声警报被反复回放，直到它自己变成了力量。'},
  {id:'insight', n:'词条·洞察', g:'D', desc:'搜索更大概率进入收获区；每次搜索额外 +1 命运点', fx:'insight', set:'wealth',lore:'一个观测者临死前的执念：再看清一点，再……看清一点。'},
  {id:'tough',   n:'词条·坚韧', g:'B', desc:'战斗受到伤害 -20%', fx:'mit', set:'guard',lore:'曾被人守护过的人，死后把守护刻进了这枚词条。'},
  {id:'rage',    n:'词条·狂暴', g:'B', desc:'暴击率 +25%', fx:'crit', set:'crit',lore:'最后一次爆发没能吼出口，怒火便在这里安了家。'},
  {id:'echo',    n:'词条·回响', g:'B', desc:'战斗胜利额外 +2 回响碎片', fx:'echo', set:'leech',lore:'这座城市最深处的声音——你好像在哪里听过。'},
  {id:'luck',    n:'词条·天运', g:'A', desc:'大成功区间 +6（更容易大成功）', fx:'luck', set:'crit',lore:'有人把一辈子的好运都押在了最后一掷上。'},
  {id:'vamp',    n:'词条·噬魂', g:'A', desc:'攻击恢复 20% 造成伤害的生命', fx:'vamp', set:'leech',lore:'吞噬是为了不消散。它只是，太怕消失了。'},
  {id:'loot',    n:'词条·聚宝', g:'A', desc:'撤离奖励 +50%', fx:'loot', set:'wealth',lore:'守财奴的执念：带不走，也要攥在手里。'},
  {id:'thrust',  n:'词条·突刺', g:'D', desc:'普通攻击伤害 +18%', fx:'punch', set:'punch',lore:'一往无前的冲锋者，把最后的锐气凝成这一刺。'},
  {id:'agile',   n:'词条·轻盈', g:'D', desc:'闪避 +8，闪避成功 30% 概率反击', fx:'agile', set:'swift',lore:'曾轻盈如风的人，不愿被这片锈土留住。'},
  {id:'mend',    n:'词条·愈合', g:'D', desc:'受击后回复 3% 最大生命', fx:'regen', set:'regen',lore:'一只被治好的伤鸟的执念：疼过的地方，会长出新的羽毛。'},
  {id:'spirit',  n:'词条·幻灵', g:'D', desc:'战斗开始召唤幻灵（开场对敌造成伤害）', fx:'summon', set:'summon',lore:'一缕未散的执念，愿化作影子陪你并肩。'},
  {id:'heavy',   n:'词条·重击', g:'B', desc:'普通攻击伤害 +18%，破防削减 +30%', fx:'punch', set:'punch',lore:'抡下最后一锤的铁匠，把余力全敲进了这枚词条。'},
  {id:'afterimage', n:'词条·残影', g:'A', desc:'闪避 +12，闪避成功 40% 概率反击', fx:'agile', set:'swift',lore:'身影快到连自己都追不上的人，留下了一串不肯停下的影子。'},
  {id:'vital',   n:'词条·气血', g:'A', desc:'受击后回复 6% 最大生命', fx:'regen', set:'regen',lore:'气血两旺的武师，把生机刻进了最后一口气。'},
  {id:'wraith',  n:'词条·执念', g:'A', desc:'幻灵更强：开场伤害翻倍，且每回合助战', fx:'summon', set:'summon',lore:'最深的执念从不消散——它只是，换了一种方式存在。'},
  {id:'omni',    n:'词条·万般', g:'S', desc:'全能：金币+15%、减伤10%、暴击+10%、大成功+2、撤离奖励+15%', fx:'omni', set:'omni',lore:'万般皆空，唯执念不空。它什么都记得。'}
];
const TAG_ORDER = ['D','B','A','S'];
function tagById(id){ return TAG_POOL.find(t=>t.id===id); }
/* ===== 第二十八轮：玩法数值与平衡（天赋品级特色差 / 词条流派联动 / 装备套装 / 骰子动态难度 / 命运点经济上限） ===== */
function talentById(id){ return TALENTS.find(t=>t.id===id); }
const TALENT_GRADE_ROLE = {D:'容错·非酋救赎', C:'勤俭·以战养战', B:'均衡·稳健之选', A:'特化·专精一路', S:'强势·锋芒毕露', SS:'规则·改写战局', SSS:'神话·万中无一'};
/* 天赋品级特色差：D/C 低品级 → 容错（每 1 个开局命运点 +1，非酋也有春天）；
   SS/SSS 高品级 → 代价（开局金币 -10/个）与补偿（经验 +15%/个）——品级做特色差而非纯数值差 */
function talentGradePerk(){
  const ts = S.talents||[];
  const low = ts.filter(id=>{ const t=talentById(id); return t&&(t.grade==='D'||t.grade==='C'); }).length;
  const high = ts.filter(id=>{ const t=talentById(id); return t&&(t.grade==='SS'||t.grade==='SSS'); }).length;
  return {fateBonus: low, expMult: 1 + high*0.15, goldPenalty: high*10, hasHigh: high>0, hasLow: low>0};
}
/* 词条 Build 流派：同流派 ≥2 个装备词条触发联动加成（低品级也能靠组合出彩） */
const TAG_SETS = {
  wealth:{n:'财源滚滚', desc:'探索金币 +25%'},
  guard:{n:'不动如山', desc:'受击伤害 -8%'},
  crit:{n:'刀刀烈火', desc:'暴击伤害 +35%'},
  leech:{n:'嗜血成性', desc:'吸血效果 +12%'},
  punch:{n:'破军无双', desc:'普通攻击伤害 +18%'},
  swift:{n:'流光幻影', desc:'闪避 +8，闪避成功 30% 概率反击'},
  regen:{n:'回春不息', desc:'受击后回复生命'},
  summon:{n:'幻灵助阵', desc:'战斗开始召唤幻灵，每回合助战'}
};
function tagSetActive(){
  const c={};
  for(const t of equippedTagsList()){
    const key = t.set||'omni';
    if(key==='omni'){ for(const k in TAG_SETS) c[k]=(c[k]||0)+1; }   // 「万般」词条计入所有流派
    else c[key]=(c[key]||0)+1;
  }
  const act=[];
  for(const k in c) if(c[k]>=2) act.push(k);
  return act;
}
/* 装备套装：同世界 2 件高级装备凑成套，触发专属效果（初始装备不参与，越换越强） */
const ARMOR_SETS = {
  fantasy:{n:'西幻·圣武', perk:'受击伤害 -10%'},
  wuxia:{n:'武侠·玄铁', perk:'暴击伤害 +20%'}
};
function setBonus(){
  const c={};
  ['weapon','armor','trinket'].forEach(slot=>{
    const it=itemById(S.equip[slot]); if(it&&it.set) c[it.set]=(c[it.set]||0)+1;
  });
  const act=[];
  for(const k in c) if(c[k]>=2) act.push(k);
  return act;
}
/* 骰子动态难度曲线：第一轮回新手友好 -5；高周目（≥10）世界更躁动 +3；装备越强同场景难度微升 +2（防数值碾压）；
   超过 500 的哨兵难度不做调整，保证测试与极端判定稳定 */
function dynDcAdjust(dc){
  if(dc>500) return dc;
  let d=dc;
  if((S.run||1)<=1) d-=5;
  if((S.totalRuns||0)>=10) d+=3;
  const eb=equipBonus();
  const gear=(eb.str||0)+(eb.agi||0)+(eb.int||0)+(eb.con||0);
  if(gear>=8) d+=2;
  return Math.max(1, d);
}

/* ===== 第二十九轮：核心体验补全（新手目标阶梯 / 战斗机制可视化 / 正反馈节奏） ===== */
const QUESTS = [
  {id:'q_street', ic:'🏘', t:'踏遍旧日街区', d:'逛遍旧日街区的每个角落，打开街区补给箱，认识街角的回响与灰袍商人。', reward:'回响碎片 +3 · 永久初始命运点 +1',
   check(){ return !!(((S._locDone||{}).street)||[]).includes('loot_street'); }},
  {id:'q_gate', ic:'🏢', t:'攻克首个区域首领', d:'突破中枢塔第一道防线——击败「数据洪流闸门」的归档者·K。', reward:'回响碎片 +5 · 金币 +80',
   check(){ return !!S.flag.gate_defeated; }},
  {id:'q_mate', ic:'🐱', t:'结识第一位伙伴', d:'在塔顶遇见系统维护员老猫，让它加入你的队伍。', reward:'永久初始命运点 +1 · 词条 +1',
   check(){ return !!(S.roster && S.roster.length>0); }},
  {id:'q_world', ic:'🌏', t:'踏入第一个异世界', d:'从万界枢纽进入任意一个小说 / 游戏世界，开启你的跨世界冒险。', reward:'回响碎片 +4 · 经验 +10%',
   check(){ return !!S._worldEntered; }}
];
function questState(q){
  if((S._questDone||[]).includes(q.id)) return 'done';
  return q.check() ? 'claim' : 'todo';
}
const QUEST_REWARD = {
  q_street(){ S.echoes=(S.echoes||0)+3; S._permFateBonus=(S._permFateBonus||0)+1; },
  q_gate(){ S.echoes=(S.echoes||0)+5; S.gold=(S.gold||0)+80; },
  q_mate(){ S._permFateBonus=(S._permFateBonus||0)+1; grantTag('echo', true); },
  q_world(){ S.echoes=(S.echoes||0)+4; S._permXp=(S._permXp||0)+0.1; }
};
function claimQuest(id){
  const q=QUESTS.find(x=>x.id===id); if(!q || questState(q)!=='claim') return;
  S._questDone=S._questDone||[]; S._questDone.push(id);
  (QUEST_REWARD[id]||function(){})();
  saveSave();
  toastBanner('目标达成 · '+q.t, '奖励已发放：'+q.reward+'（跨周目保留）', '#ffd54a');
  updateHUD(); renderQuest();
}
function renderQuest(){
  let el=document.getElementById('quest-panel');
  if(!el){ el=document.createElement('div'); el.id='quest-panel'; document.body.appendChild(el); }
  el.innerHTML = '<div class="quest-wrap"><div class="quest-head"><span class="quest-tt">🎯 轮回目标</span><span class="quest-x" data-action="closeQuest">✕</span></div>'+
    QUESTS.map(q=>{
      const st=questState(q);
      const cls=st==='done'?'q-done':(st==='claim'?'q-claim':'q-todo');
      const mark=st==='done'?'✅':(st==='claim'?'⚡':q.ic);
      return '<div class="quest-item '+cls+'"><div class="q-ic">'+mark+'</div><div class="q-body"><div class="q-t">'+q.t+'</div><div class="q-d">'+q.d+'</div><div class="q-r">奖励：'+q.reward+'</div></div>'+
        (st==='claim'?'<button class="cact q-btn" data-action="claimQuest" data-args=\''+JSON.stringify([q.id])+'\'>领取</button>':'')+'</div>';
    }).join('')+
    '<div class="quest-foot">目标跨周目保留 · 完成即领永久奖励，越轮回越强</div></div>';
  el.classList.add('show');
}
function closeQuest(){ const el=document.getElementById('quest-panel'); if(el) el.classList.remove('show'); }
function checkQuestAuto(){
  const claimable = QUESTS.some(q=>questState(q)==='claim');
  const b=document.getElementById('btn-quest');
  if(b) b.classList.toggle('claimable', claimable);
}

function tagBagList(){ return (S.tagBag||[]).map(tagById).filter(Boolean); }
function equippedTagsList(){ return (S.equippedTags||[]).map(tagById).filter(Boolean); }
function hasTagFx(fx){ return equippedTagsList().some(t=>t.fx===fx || (t.fx==='omni' && ['gold','mit','crit','luck'].indexOf(fx)>=0)); }
function tagSlotLimit(){ return hasBooster('word') ? 99 : TAG_SLOT_BASE; }  // 「词条篡改」外挂 = 插槽限制解除
function grantBreakthroughTag(){
  const own = S.tagBag||[];
  const all = TAG_POOL.map(t=>t.id);
  const missing = all.filter(id=>!own.includes(id));
  if(!missing.length){
    const keys=['str','agi','int','cha','con','per'];
    const k=keys[rand(keys.length)];
    S.stats[k]++; S.fate=(S.fate||0)+1;
    return '词条圆满 · 全属性+1 命运点+1';
  }
  const id = missing[rand(missing.length)];
  S.tagBag = own; S.tagBag.push(id);
  if(S.tagBag.length===1) showGuide('tag');
  const sl = tagSlotLimit();
  S.equippedTags = S.equippedTags||[];
  if(S.equippedTags.length < sl) S.equippedTags.push(id);
  return tagById(id).n+'（已自动装备）';
}
function grantTag(id, silent){
  const t = tagById(id); if(!t) return null;
  if((S.tagBag||[]).length >= TAG_BAG_MAX) return null;
  S.tagBag = S.tagBag||[]; S.tagBag.push(id);
  if(!silent && S.tagBag.length===1) showGuide('tag');
  if(!silent && (t.grade==='A'||t.grade==='S') && !S._rareTagShown){ S._rareTagShown=true; setTimeout(function(){ try{ toastBanner('✨ 稀有词条入库', '「'+t.name+'」——到词条工作台合成升级，越铸越强！', '#c9a6ff'); }catch(_){} }, 200); }
  if(!silent) updateHUD();
  return t;
}
function tagGradeColor(g){ return {D:'#9aa5b1',B:'#6fb7ff',A:'#c9a6ff',S:'#ff6b6b'}[g]||'#9aa5b1'; }
function renderTagWorkshop(){
  S._returnNode = S.nodeId;
  S.nodeId='tagws';
  updateHUD();
  const v=$('view-char');
  const bag = tagBagList();
  const eq = equippedTagsList();
  const limit = tagSlotLimit();
  const synthReady = canSynthTag();
  let html = `<div class="panel">
    <div class="scene-chap">词条流 · 万般词条尽在掌握</div>
    <div class="scene-title" style="color:#ff6b6b">词条工作台 · 红色神器</div>
    <div class="scene-tagline" style="color:var(--gold)">流派联动：同流派装备 ≥2 枚词条即触发套装效果（${tagSetActive().map(s=>TAG_SETS[s].n+'·'+TAG_SETS[s].desc).join(' ｜ ')||'当前未激活任何流派——集齐 2 枚同流派词条吧'}）</div>
    <div class="scene-tagline">词条就是力量。背包里的词条永不掉落；装备进生效槽（默认 ${TAG_SLOT_BASE} 格，携带「词条篡改」外挂解除插槽限制），合成与分解可以改写命运。</div>
    <div class="story">一道红色的面板在你眼前展开——\n\n【词条工作台（红色）：万般词条尽在掌握。】\n【效果一】词条背包：词条安全储存，死亡不掉落。\n【效果二】词条无限：插槽限制解除（携带「词条篡改」外挂后）。\n【效果三】词条合成：消耗经验池可以合成词条。\n【效果四】词条分解：消耗词条可以分解成经验。</div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px">生效槽 ${eq.length}/${limit===99?'∞':limit}</div>
    <div class="tag-slot">
      ${eq.length? eq.map(t=>`<div class="tag-chip" data-un="${t.id}" style="border-color:${tagGradeColor(t.g)}">${esc(t.n)} <span style="opacity:.6">[${TAG_GRADES[t.g]}]</span><span style="margin-left:6px;font-size:10px;color:var(--ink-dim)">点击卸下</span></div>`).join('') : '<div class="tag-empty">尚未装备词条——点击下方背包里的词条进行装备</div>'}
    </div>
    <div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px">词条背包 ${bag.length}/${TAG_BAG_MAX}（死亡不掉落）</div>
    <div class="tag-bag">
      ${bag.length? bag.map(t=>`<div class="tag-card" data-equip="${t.id}" style="border-color:${tagGradeColor(t.g)}"><div class="tag-n">${esc(t.n)}</div><div class="tag-g">${TAG_GRADES[t.g]}级</div><div class="tag-set">${TAG_SETS[t.set]? '流派·'+TAG_SETS[t.set].n+'（'+TAG_SETS[t.set].desc+'）': '流派·'+((t.set && TAG_SETS[t.set]) ? TAG_SETS[t.set].n : '万般')}</div><div class="tag-d">${esc(t.desc)}</div><div class="tag-lore">“${esc(t.lore||'一段被撕碎的记忆')}”</div><div class="tag-act">点击装备</div></div>`).join('') : '<div class="tag-empty">背包空空如也——去万界冒险或世界模拟器里搜刮词条吧。</div>'}
    </div>
    <div class="choices">
      <div class="choice ${synthReady?'tag-synth-ready':''}" id="tw-synth"><span class="c-tag">【合成】</span>3 个同品级词条 + 30 经验 → 合成更高品级${synthReady?' 🔥 可合成！':''}</div>
      <div class="choice" id="tw-break"><span class="c-tag">【分解】</span>分解全部「普通 D 级」词条 → 每个 +30 经验</div>
      <div class="choice" id="tw-back"><span class="c-tag">【返回】</span>返回角色面板</div>
    </div></div>`;
  v.innerHTML = html;
  showView('char');
  $('view').scrollTop=0; window.scrollTo({top:0});
  document.querySelectorAll('#view-char .tag-card').forEach(cd=>{
    cd.onclick=()=>{
      const id=cd.dataset.equip;
      if(eq.length>=limit){ alert('生效槽已满！卸下一个词条再装备（携带「词条篡改」外挂可解除限制）。'); return; }
      S.tagBag = S.tagBag.filter(x=>x!==id);
      S.equippedTags = S.equippedTags||[]; S.equippedTags.push(id);
      renderTagWorkshop();
    };
  });
  document.querySelectorAll('#view-char .tag-chip').forEach(cd=>{
    cd.onclick=()=>{
      const id=cd.dataset.un;
      S.equippedTags = (S.equippedTags||[]).filter(x=>x!==id);
      S.tagBag = S.tagBag||[]; S.tagBag.push(id);
      renderTagWorkshop();
    };
  });
  $('tw-synth').onclick=()=>{ tagSynth(); };
  $('tw-break').onclick=()=>{ tagBreak(); };
  $('tw-back').onclick=()=>{ renderChar(); };
}
function tagSynth(){
  const bag = tagBagList();
  let best=null;
  TAG_ORDER.forEach(g=>{
    const grp = bag.filter(t=>t.g===g);
    if(grp.length>=3 && !best) best={g, grp};
  });
  if(!best){ renderTagWorkshop(); return; }
  if(S.xp < 30){ renderTagWorkshop(); return; }
  S.xp -= 30;
  const pick3 = best.grp.slice(0,3).map(t=>t.id);
  S.tagBag = S.tagBag.filter(id=>pick3.indexOf(id)<0);
  const nextIdx = TAG_ORDER.indexOf(best.g)+1;
  const nextG = TAG_ORDER[Math.min(nextIdx, TAG_ORDER.length-1)];
  const pool = TAG_POOL.filter(t=>t.g===nextG);
  const created = pool[rand(pool.length)];
  S.tagBag.push(created.id);
  updateHUD();
  renderTagWorkshop();
}
function tagBreak(){
  const d = tagBagList().filter(t=>t.g==='D');
  if(!d.length){ renderTagWorkshop(); return; }
  const ids = d.map(t=>t.id);
  S.tagBag = S.tagBag.filter(id=>ids.indexOf(id)<0);
  S.xp += d.length*30;
  updateHUD();
  renderTagWorkshop();
}


/* ---------- 战斗增强（BP 蓄力 + 主角回响终结技 + 弱点破防·全队总攻击） ---------- */
const ULTIMATES = {
  sword:    {n:'八荒裂空斩', desc:'3 倍力量伤害 + 直接破防'},
  mage:     {n:'群星陨落',   desc:'2.5 倍智力伤害'},
  assassin: {n:'终焉·影袭',  desc:'必中暴击 · 对残血目标直接终结'},
  medic:    {n:'回响·圣域',  desc:'全队回复 40% 生命 + 3 层护盾 + 复活倒地队友'}
};
function gainEcho(v){ S.reEcho = Math.min(100, (S.reEcho||0) + v); }
function gainBp(v){ S.bp = Math.min(3, (S.bp||0) + v); }
function combatCharge(){
  if(!CB) return;
  CB.turn++;
  gainBp(1);
  combatLog(`你凝神蓄力——战斗点 BP +1（当前 ${S.bp}/3），技能将随 BP 强化。`, 'pl');
  endEnemyTurn();
}
function combatUltimate(){
  if(!CB) return;
  if((S.reEcho||0) < 100){ renderCombat(); return; }
  if(CB.auto) combatAutoStop();
  CB.turn++;
  S.reEcho = 0; updateHUD();
  if(!S._ultUsed){ S._ultUsed=true; setTimeout(function(){ try{ toastBanner('⚡ 终结技首秀', '回响能量满溢——你的最强一击已解锁！', '#ffd54a'); }catch(_){} }, 300); }
  const u = ULTIMATES[S.cls] || ULTIMATES.sword;
  if(S.cls==='medic'){
    const hv=Math.round(S.maxHp*0.4);
    S.hp=Math.min(S.maxHp,S.hp+hv);
    CB.buff.guard=Math.max(CB.buff.guard,3);
    CB.team.forEach(t=>{ if(t.kind==='ally'&&t.down){ t.down=false; t.hp=Math.max(1,Math.round(t.maxHp*0.5)); } });
    combatLog(`「${u.n}」！回响圣域展开——你回复 ${hv} 生命，全队护盾×3，倒地队友重获新生！`, 'crit');
    combatEnemyTurn(); return;
  }
  let roll = roll100();
  const mod = combatBonus();
  const total = roll + mod;
  const need = CB.dc - (CB.opBonus||0) - 20;
  const crit = roll<=critRange() || S.cls==='assassin';
  const hit = crit || total>=need;
  if(!hit){ combatLog(`「${u.n}」落空了！`, 'fumb'); combatEnemyTurn(); return; }
  const base = (S.cls==='mage')? S.stats.int : S.stats.str;
  let dmg;
  if(S.cls==='assassin'){
    dmg = Math.round(base*2.2*1.5);
    if(CB.hp <= CB.max*0.4){ dmg = Math.max(dmg, CB.max); combatLog('「终焉·影袭」锁定了残血——直接终结！', 'crit'); }
  } else if(S.cls==='sword'){
    dmg = Math.round(base*3.0);
    CB.tough = 0;
    combatLog('「八荒裂空斩」劈碎韧性——敌人被破防了！', 'crit');
  } else {
    dmg = Math.round(base*2.5);
  }
  CB.hp -= dmg;
  combatLog(`「${u.n}」爆发！对${ENEMIES[CB.id].name}造成 <b>${dmg}</b> 点伤害！`, 'crit');
  if(CB.hp<=0){ combatVictory(); return; }
  combatEnemyTurn();
}
/* 弱点破防：韧性归零 → 全队总攻击 + 敌人眩晕 */
function totalAttack(){
  let lines = [];
  let totalDmg = 0;
  const base = (S.cls==='mage')? S.stats.int : S.stats.str;
  const pd = Math.max(1, Math.round(base*1.5));
  CB.hp -= pd; totalDmg += pd;
  lines.push(`你趁势出手——造成 ${pd} 点伤害`);
  (CB.team||[]).forEach(t=>{
    if(t.kind!=='ally'||t.down) return;
    const conf = allyCombatConf(t.id);
    const ad = Math.max(1, Math.round(S.stats.str*0.8 + ((conf&&conf.power)||10)));
    CB.hp -= ad; totalDmg += ad;
    lines.push(`${t.name}同时出手——造成 ${ad} 点伤害`);
  });
  CB.tough = CB._toughMax;
  combatLog(`—— 弱点破防！全队总攻击 ——<br>${lines.join('<br>')}<br>合计 <b>${totalDmg}</b> 点伤害！敌人被击晕，下一回合无法行动！`, 'crit');
}
function afterHit(dmg, crit){
  gainEcho(10 + (crit?5:0));
  gainBp(1);
  CB.tough = Math.max(0, CB.tough - Math.max(1, Math.round(dmg*0.1)));
  if(CB.tough<=0 && !CB._broken){
    CB._broken = true;
    toastBanner('💥 破防！', (ENEMIES[CB.id]?ENEMIES[CB.id].name:'敌人')+' 的防线被击穿——全队追击！', '#ff6b6b');
    totalAttack();
    if(CB.hp<=0){ combatVictory(); return true; }
    endEnemyTurn();
    return true;
  }
  return false;
}

/* ---------- 箱庭区域（开放地图） ---------- */
const LOCATIONS = [
  {id:'street', icon:'🏘', name:'旧日街区',
   desc:'锈红天空下的旧城区。三条死巷、废弃游戏厅、灰袍商人的摊子——每个角落都藏着回响与支线。',
   unlock:0, lockTxt:'轮回之始 · 自动开放',
   spots:[
    {ic:'🌅', name:'街区入口 · 醒来', node:'c1_intro', desc:'这一周目的起点，先摸清形势'},
    {ic:'👻', name:'街角的回响', node:'c1_e1a', frag:'c1_open_1', desc:'半透明的身影，想递给你一枚钥匙', transit:'你离开路口，沿着锈红色的街道往前走。霓虹灯管在头顶嗡嗡作响，街角的路灯下，似乎有什么东西在动。'},
    {ic:'🕹', name:'废弃游戏厅', node:'c1_e1b', frag:'c1_open_3', desc:'老虎机的赌局，与一台知道轮回次数的机器', transit:'你循着霓虹最亮的方向走去，玻璃门缝里透出微光，老旧的街机声在夜色里断断续续。'},
    {ic:'🧙', name:'灰袍商人的摊子', node:'c1_e1c', frag:'c1_open_2', desc:'收记忆，卖真相（线索 → 真相碎片）', transit:'你穿过三条死巷，拐角处，一盏昏黄的灯下支着一个小小的摊子，摊主的身影在灯光里拉得很长。'},
    {ic:'🌫', name:'雾中小巷', node:'c1_probe2', frag:'c1_open_4', desc:'呼救声与暗处的杀机', transit:'你拐进一条雾气弥漫的小巷，脚下的积水映着忽明忽暗的霓虹，远处传来隐约的呼救声。'},
    {ic:'⚔️', name:'街区巡逻 · 腐化者', repeat:'fiend', desc:'游荡的数据腐化者，可反复挑战刷金币经验'},
    {ic:'🎁', name:'街区补给箱', repeat:'loot', key:'loot_street', desc:'运气好能开出药剂或金币', once:true},
    {ic:'🔀', name:'随机际遇', repeat:'event', desc:'街头偶发的小插曲——每次都不一样'},
    {ic:'🏰', name:'中城区高塔边界', node:'c1_route_tower', desc:'越过边界，解锁「中枢塔」', transit:'你一路向东，锈红的天空被一座钢铁巨塔的影子劈成两半。'}
   ]},
  {id:'tower', icon:'🏢', name:'中枢塔',
   desc:'被数据缆线缠绕的钢铁巨塔。阵营抉择、第七号档案室的真相、塔顶的老猫——都在这里。',
   unlock:'tower', lockTxt:'需先探索旧日街区，越过中城区边界',
   spots:[
    {ic:'🏢', name:'塔内大厅', node:'c2_intro', desc:'两大阵营的橄榄枝'},
    {ic:'🚪', name:'数据洪流闸门', node:'c2_gate', desc:'归档者·K 的关卡'},
    {ic:'⚖️', name:'立场之选', node:'c2_faction', desc:'守望者 / 黑塔帮 / 独行'},
    {ic:'🗄', name:'第七号档案室', node:'c2_file', desc:'真相与旧城钥匙（需旧城钥匙）', need:'old_key', needTxt:'需旧城钥匙'},
    {ic:'🛡', name:'塔顶 · 老猫', node:'c2_top', desc:'系统维护员被锁在塔顶（GM钥匙 / 队友）'},
    {ic:'⚔️', name:'塔内巡卫', repeat:'warder', desc:'守望者巡卫，可反复挑战'},
    {ic:'🎁', name:'塔内补给箱', repeat:'loot', key:'loot_tower', desc:'物资补给', once:true},
    {ic:'🔀', name:'随机际遇', repeat:'event', desc:'塔内的意外状况——每次都不一样'}
   ]},
  {id:'abyss', icon:'🌀', name:'回响深渊',
   desc:'城市的最深处，回响之核的所在。真相在此，结局在此。',
   unlock:'shards', unlockN:3, lockTxt:'需集齐 3 个真相碎片',
   spots:[
    {ic:'🌀', name:'深渊入口', node:'c3_intro', desc:'最终的真相与决战（4 结局）'},
    {ic:'🎁', name:'深渊祭坛', repeat:'loot', key:'loot_abyss', desc:'深渊边缘的遗物补给', once:true},
    {ic:'🔀', name:'随机际遇', repeat:'event', desc:'深渊边缘的怪事——每次都不一样'}
   ]}
];
const locById = id => LOCATIONS.find(l=>l.id===id);
function locUnlocked(l){
  if(l.unlock===0) return true;
  if(l.unlock==='tower') return !!S.flag.tower_visited;
  if(l.unlock==='shards') return S.shards >= (l.unlockN||3);
  return false;
}
/* ---------- 随机际遇事件池 ---------- */
const EVENTS = {
  street:[
    {ic:'🥤', name:'翻倒的自动售货机',
     desc:'街角一台售货机歪倒，冰可乐滚了一地，一名数据清洁工正骂骂咧咧。他看见你，眼睛一亮：“喂！搭把手，扶正了分你两罐！”',
     action:'上前帮忙抬正机器', kind:'loot', check:{stat:'str',dc:55},
     succ:{text:'你一把抬正售货机，清洁工感激地塞给你金币和两罐“回响可乐”。', gold:15, hp:8},
     fail:{text:'机器太重，你反而被压了个趔趄。清洁工赶紧扶你，还塞给你一瓶药：“没白摔，医疗费我出了。”', hp:-5, item:'potion'}},
    {ic:'🎰', name:'老虎机的诱惑',
     desc:'游戏厅门口的老虎机突然亮灯，屏幕滚动着一行字：“本机反赌。若有人试图赢走我的钱，我就把它的种子代码全删掉。”你觉得它在挑衅你。',
     action:'赌一把，拉杆！', kind:'flavor', check:{stat:'per',dc:60},
     succ:{text:'你看穿它在虚张声势——拉杆，叮！它不情不愿地吐出一把金币。', gold:22},
     fail:{text:'你信了它的鬼话投了币，结果它直接黑屏，你的金币被吞了个干净。', gold:-10}},
    {ic:'🐱', name:'迷路的机械猫',
     desc:'一只缺了耳朵的机械猫蹲在墙角，用两格像素眼看你。铭牌上写着：“旧城区·第七分局·编号47”。见你走近，它转身就跑，还回头看你。',
     action:'跟上去', kind:'loot', check:{stat:'agi',dc:50},
     succ:{text:'你跟上了它！它带你钻进一条死巷，从废墟里刨出一个生锈的铁盒——里面是满满的金币。', gold:25},
     fail:{text:'你追了两条街，机械猫跳上高墙消失。你累得直喘，但墙根下滚出一枚金币——算安慰奖。', gold:5, hp:-3}},
    {ic:'📡', name:'广播站的怪声',
     desc:'街角广播突然爆出一阵电流音，随后传来一个男声：“……如果有人听到，请转告 47 号档案室：它们要来了。它们，不是它们。”随后沙沙声消失。你莫名打了个寒颤。',
     action:'凝神记住这串编号', kind:'story', check:{stat:'int',dc:55},
     succ:{text:'你牢牢记住“47号档案室”——直觉告诉你，这串编号总有一天派得上用场。', fate:1},
     fail:{text:'你试图破译电波，但脑袋一团浆糊。广播再也没响过。', hp:-4}}
  ],
  tower:[
    {ic:'🌊', name:'数据洪流',
     desc:'走廊深处传来轰隆声——一股乳白色的数据洪流正顺着光缆倒灌而来！守卫大喊：“快，找掩体！”',
     action:'闪进维修夹层', kind:'trap', check:{stat:'agi',dc:58},
     succ:{text:'你灵巧地闪进维修夹层躲过洪流。等一切平息，你在夹层里摸到前人留下的补给。', item:'mpotion', gold:10},
     fail:{text:'你被数据洪流兜头浇了一身，四肢像灌了铅。', hp:-8}},
    {ic:'🚨', name:'黑塔帮收保护费',
     desc:'两个纹着电路纹身的暴徒拦住你：“塔内通行费，一枚记忆卡或者 20 金币，自己选。”你扫了一眼，他们腰间别着褪色的玩具枪。',
     action:'跟他们讲讲道理', kind:'story', check:{stat:'cha',dc:55},
     succ:{text:'你三言两语把两个暴徒侃晕了，他们反过来请你喝了杯数据咖啡，还送你一枚记忆卡当“兄弟费”。', item:'memcard', gold:8},
     fail:{text:'暴徒不买账，你破财消灾，恨恨地记住了这号人。', gold:-15}},
    {ic:'🗄', name:'故障电梯',
     desc:'你按下电梯按钮，门开了——里面居然是一间临时档案室，堆满落灰的纸箱。最上面那个箱子上写着：“小心：会咬人的备份。”',
     action:'小心翻找', kind:'loot', check:{stat:'per',dc:50},
     succ:{text:'你避开“会咬人的备份”，从最底层翻出一叠记忆卡和一些金币。', item:'memcard', gold:15},
     fail:{text:'你惊动了它——一沓文件扑出来糊了你一脸，你还丢了几枚金币。', gold:-8, hp:-4}},
    {ic:'🕯', name:'故障投影',
     desc:'走廊尽头的投影仪开始循环播放一段没有画面的“欢迎词”：“欢迎来到中枢塔。本塔采用世界领先的稳定系统。免责声明：本系统不保证您的意识完整。”灯光忽明忽暗。',
     action:'细品免责声明', kind:'story', check:{stat:'int',dc:55},
     succ:{text:'你品出了免责声明背后的猫腻——这座塔的“稳定”，其实一直用来困住谁。一道明悟如微光闪过。', fate:1},
     fail:{text:'你被绕晕了，一头撞上玻璃门，引来巡逻守卫的侧目。', hp:-3}}
  ],
  abyss:[
    {ic:'👁', name:'回响残影',
     desc:'深渊边缘立着一道半透明的身影，像某个玩家的残像。它反复念叨同一句话：“别……别让我……再被读档了……”',
     action:'稳住心神', kind:'story', check:{stat:'con',dc:55},
     succ:{text:'你没有回应它。残影渐渐消散，化作一缕温和的微光汇入你体内，暖意蔓延。', hp:12},
     fail:{text:'你忍不住回了句“别怕”，残影猛地转头，死死抓住你的手腕——冰冷刺骨。', hp:-9}},
    {ic:'📦', name:'废弃补给舱',
     desc:'深渊边嵌着一只锈蚀的补给舱，舱门半开，里面滚出一罐写着“末日应急口粮·生产于第七次轮回”的罐头。',
     action:'翻一翻', kind:'loot', check:{stat:'per',dc:50},
     succ:{text:'你翻开罐头，下面压着一叠药剂和一枚金币。', item:'potion', gold:12},
     fail:{text:'罐头是空的，里面夹了张纸条：“别什么都往嘴里塞。”你被逗笑了。', hp:2}},
    {ic:'🪞', name:'镜子里的自己',
     desc:'深渊岩壁上嵌着一面巨大的镜面，里面映出另一个你。镜中的你朝你挥手，然后缓缓比了个“嘘”的手势。',
     action:'朝镜中的自己点头', kind:'story', check:{stat:'cha',dc:55},
     succ:{text:'镜中的你咧嘴一笑，消失前在你耳边留下一句：“加油，替我把结局打完。”你感到一阵莫名的力量。', fate:1, hp:6},
     fail:{text:'你伸手去碰镜面，镜中的你突然用力拍打镜面——整面镜震得嗡嗡响，你被震退了好几步。', hp:-6}}
  ]
};

/* ---------- 结局 ---------- */
const ENDINGS = {
  wake:{title:'清醒者之梦',cls:'good',sub:'END A · 好结局',
    text:'你伸出手，按下了那个代表“关闭”的虚拟按钮。\n\n回响之核的光芒一点点黯淡，整座城市像是被抽走了骨架，无数残影在同一瞬间凝固、定格、化作飞灰。\n\n世界陷入前所未有的寂静。\n\n耳边传来系统的最后一行字：\n“玩家意识已安全剥离。轮回异常……终止。感谢您的参与。”\n\n你睁开眼，看到的是测试舱的白色天花板。\n\n窗外阳光正好，像是什么都没有发生过。\n\n只是偶尔，当你走过街头，会看到某个陌生人的侧脸，与那座城市里的谁，那么像。\n\n—— 你选择了清醒，于是你永远失去了那座城。'},
  king:{title:'轮回之王',cls:'secret',sub:'END B · 隐藏结局',
    text:'GM权限钥匙在你掌心发烫，所有“回响”的代码在你眼中变得透明。\n\n你接管了这座轮回的城。\n\n“从今天起，服务器由我接管。”你对着虚空说。\n\n城市开始按你的意志重组：旧日街区不再破碎，中枢塔不再流血，那些迷路的残影——你给它们留了一条回家的路。\n\n你留在了这里，成为所有回响的守夜人。\n\n系统沉默了很久，最后弹出一行字：\n“恭迎您，新任轮回之王。愿您永不遗忘自己是谁。”\n\n—— 你选择了权力，于是你成了那座城的永恒。'},
  escape:{title:'逃出生天',cls:'secret',sub:'END D · 逃脱结局',
    text:'逃生终端在你面前亮起柔和的光。你回望了一眼身后那座正在崩塌的城。\n\n“再见。”\n\n你的手指穿过出口的光幕，真实的触感从指尖蔓延到全身——那是久违的、属于血肉的感觉。\n\n你回到了现实。\n\n游戏公司收到了你的投诉信，信里只有一句话：\n“你们的《回响之城》，是一座真正会吃人的城市。建议关服。”\n\n据说，那之后不久，这款游戏真的下架了。\n\n而你，带着一座城的秘密，回到了人间。\n\n—— 你选择了自由，于是你带走了那座城最后的秘密。'},
  void:{title:'湮灭回响',cls:'bad',sub:'END C · 坏结局',
    text:'你的意识在数据洪流中下沉、分解、重组、再下沉。\n\n回响之核的声音最后一次响起：\n“轮回……已失去锚点。正在执行最终清除。”\n\n整座城市在瞬间坍缩成一个点，然后归于虚无。\n\n你不确定自己是否还“存在”——\n\n但你隐约觉得，自己变成了一声回响。\n\n在某个陌生的服务器角落里，有一个半透明的身影，正一遍遍重复着生前的动作。\n\n像你曾经见过的，那些回响一样。\n\n—— 你成了这座城，最后一声回响。'}
};

/* ---------- 章节与事件图 ---------- */
/* 节点结构：
   {id, chap, title, tagline, text, choices:[{text, tag, desc, kind, ...}]}
   kind:
     'next' -> {goto}
     'check' -> {stat, dc, succ, fail, succText} 判定成功->succ, 失败->fail
     'combat' -> {enemy, win, lose}
     'effect' -> {apply:fn, goto}
     'ending' -> {ending:'id'}
     'itemshop' / 简易使用道具不单独做
   stat: 'str'|'agi'|'int'|'cha'|'con'|'per'  判定数值 = 属性
 */
const NODES = {};
function N(n){ NODES[n.id]=n; return n; }

/* ===== 第一章 · 旧日街区 ===== */
N({id:'c1_per_ok',chap:'第一章 · 旧日街区',title:'地形了然',tagline:'探索',
text:'你把街区的骨架记在心里：三条死巷、废弃游戏厅、以及中城区的高塔方向。\n\n你知道哪里有活人，哪里只有回响。\n\n现在，选择你的第一个目的地。',
choices:[
  {text:'走向街角那团回响',tag:'探索',kind:'next',goto:'c1_e1a'},
  {text:'前往废弃游戏厅',tag:'探索',kind:'next',goto:'c1_e1b'},
  {text:'走向灰袍人',tag:'探索',kind:'next',goto:'c1_e1c'}
]});
N({id:'c1_per_bad',chap:'第一章 · 旧日街区',title:'陌生街区',tagline:'探索',
text:'这周目的街区对你来说完全陌生——街道像被揉碎后重新拼贴，连方向都难以辨认。\n\n你只能靠直觉，选择一个方向前进。',
choices:[
  {text:'走向街角那团回响',tag:'直觉',kind:'next',goto:'c1_e1a'},
  {text:'前往废弃游戏厅',tag:'直觉',kind:'next',goto:'c1_e1b'},
  {text:'走向灰袍人',tag:'直觉',kind:'next',goto:'c1_e1c'}
]});
N({id:'c1_plaza',chap:'第一章 · 旧日街区',title:'霓虹深处',tagline:'探索',
text:'你向霓虹最亮处走去。\n\n那是这座街区的心脏地带——废弃游戏厅的招牌在闪烁，街角的回响在游荡，还有一个不该出现的灰袍人影，静静立在那里。\n\n选择你的第一个目的地。',
choices:[
  {text:'走向街角那团回响',tag:'探索',kind:'next',goto:'c1_e1a'},
  {text:'前往废弃游戏厅',tag:'探索',kind:'next',goto:'c1_e1b'},
  {text:'走向灰袍人',tag:'探索',kind:'next',goto:'c1_e1c'}
]});
N({id:'c1_ghost_aggro',chap:'第一章 · 旧日街区',title:'回响暴走',tagline:'战斗',
text:'你的举动刺激了那团回响。\n\n她的身影骤然扭曲、膨胀，发出一声不似人声的尖啸——\n\n“不——要——忘——记——！”\n\n数据尘埃在她周围凝聚成利爪，向你扑来！\n\n只能应战。',
choices:[
  {text:'迎战回响幽灵',tag:'战斗',kind:'combat',enemy:'ghost',win:'c1_ghost_kill',lose:'death'}
]});

N({id:'c1_ghost_peace_crit',chap:'第一章 · 旧日街区',title:'旧识',tagline:'大成功 · 命运垂青',
text:'你蹲下来，没有开口，只是安静地听。\n\n她的嘴唇翕动得越来越快，然后——突然停下了。\n\n她“看”向你的眼神，从空洞变得清明。\n\n{echo}“……你……又来了。”{/echo}\n\n这句话像一道电流穿过你。她认得你——不是这周目，是上周目、上上周目，是许多个轮回以前。\n\n她把钥匙放进你手心，又额外塞了一枚泛着微光的【回响碎片】。\n\n{echo}“……中城区……第七号档案室……门后面……有人在等你。”{/echo}\n\n她的身影渐渐亮起，化作一缕光，安静地消散。\n\n这一次，她终于能好好告别了。\n\n【获得：旧城钥匙 + 回响碎片 ×1 · 情报：档案室线索】',
choices:[
  {text:'目送她离开，握紧钥匙',tag:'前行',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_ghost_give_crit',chap:'第一章 · 旧日街区',title:'故人重逢',tagline:'大成功 · 命运垂青',
text:'你伸出手，学着她的动作——而她，竟也向前迈了一步。\n\n你们的指尖在几乎相触的瞬间停住。她笑了。\n\n那是一个与你记忆中某个人一模一样的笑容。\n\n{echo}“……原来……你还记得。”{/echo}\n\n她把钥匙放进你手心，又握住你的手指，像是怕你走。她的声音，第一次清晰得像真人：\n\n“轮回很孤独吧。但别怕——我会一直记得你，直到你不再需要记得我的那天。”\n\n她化作星屑，融进你的指尖。\n\n【获得：旧城钥匙 · 内心声音得到安抚 · 全属性永久 +1】',
choices:[
  {text:'感受指尖的余温，继续前行',tag:'前行',kind:'effect',apply:(s)=>{['str','agi','int','cha','con','per'].forEach(k=>{s.stats[k]=(s.stats[k]||0)+1;});},goto:'c1_probe2'}
]});
N({id:'c1_ghost_aggro_fumb',chap:'第一章 · 旧日街区',title:'整条街的回响',tagline:'大失败 · 局面失控',
text:'你的动作似乎触动了某种禁忌。\n\n她的尖啸撕破夜空——然后，街角的灯一盏接一盏亮起。\n\n无数半透明的身影从阴影里走出：上周目的摊贩、巡逻员、抱着孩子的母亲……\n\n它们齐刷刷地“看”向你，重复着同一个字：\n\n{echo}“不要——忘记——！”{/echo}\n\n你被包围了。\n\n（回响幽灵因暴怒而愈发凶猛，这一战会比想象中更难。）',
choices:[
  {text:'迎战整条街的回响',tag:'战斗',kind:'combat',enemy:'ghost',win:'c1_ghost_kill',lose:'death'}
]});
N({id:'c1_per_crit',chap:'第一章 · 旧日街区',title:'洞察',tagline:'大成功 · 命运垂青',
text:'你闭上眼，让感知如蛛网般铺开。\n\n这周目的街区在你“脑海”里清晰成型——不仅看清了地形，你还“听见”了这座城的低语：三处藏身点、废弃游戏厅的暗门、灰袍人怀里那枚发烫的印记，以及……街角那团回响身上，一道几乎要散尽的熟悉气息。\n\n{echo}“这周目，你好像比以往更敏锐。”{/echo}\n\n【开局洞察：获得 1 点命运点 · 情报：街角的回响很“特别”】',
choices:[
  {text:'带着这份敏锐，正式出发',tag:'前行',kind:'effect',apply:(s)=>{s.fate=(s.fate||0)+1;},goto:'c1_plaza'}
]});
N({id:'c1_per_fumb',chap:'第一章 · 旧日街区',title:'晕头转向',tagline:'大失败 · 开局不顺',
text:'你试着感知周围，却只感到一阵眩晕。\n\n这周目的城市仿佛故意跟你作对——霓虹灯疯狂闪烁，所有街角看起来都一模一样。你甚至没注意到，身后不远处，一个半透明的身影已经盯了你很久。\n\n【开局失误：暂时失去方向感，探索中可能误入险境】',
choices:[
  {text:'甩甩头，硬着头皮出发',tag:'前行',kind:'next',goto:'c1_plaza'}
]});

N({id:'c1_intro',chap:'第一章 · 旧日街区',title:'醒来',tagline:'轮回历重置 · 第 {run} 周目',
text:'你睁开眼睛，天是锈红色的。\n\n{mind}第一百二十七次了。你认得这个颜色，认得这条街的每一块砖，甚至认得远处霓虹灯闪烁的频率。{/mind}\n\n街道以你熟悉又陌生的姿态延伸向远方——熟悉，是因为你似乎走过无数遍；陌生，是因为每一次醒来，它都换了一副骨架。\n\n{mind}但这一次，有什么不一样。你说不上来，只是胸口的烙印比往常更烫。好像……有什么人在等你。{/mind}\n\n耳边传来系统冰冷而亲切的提示音：\n\n“轮回历已重置。回响之城正在重组。”\n“当前周目：【第 {run} 周目】。”\n“请记住：你带着的天赋，是唯一不会消失的东西。”\n“以及——第一百二十七次了，这次，会不一样。”\n\n你摸了摸胸口。那里有某种温热的东西在跳动——那是你的灵魂烙印，你的天赋。\n\n远处，旧日街区的霓虹灯牌一下下闪烁，像是某种信号。\n\n你深吸一口气，迈步走向那座城。',
choices:[
  {text:'环顾四周，确认现状',tag:'感知',desc:'先摸清这周目的地形与危机（难度 · 有点棘手）',kind:'check',stat:'per',dc:48,
   succ:'c1_per_ok',fail:'c1_per_bad',succCrit:'c1_per_crit',failFumb:'c1_per_fumb',
   succText:'（1d100+感知 判定成功）你很快摸清了街区的骨架：三条死巷、一处亮着灯的废弃游戏厅，以及——一个不该出现在这里的灰袍人影。你记住了所有能藏身的地方。'},
  {text:'直接走向霓虹最亮处',tag:'直觉',desc:'那里似乎有活着的东西',kind:'next',goto:'c1_plaza'},
  {text:'查看自己的天赋烙印',tag:'内视',desc:'确认这一周目的自己',kind:'effect',apply:(s)=>{s.revealedSelf=true;},goto:'c1_self'}
]});

N({id:'c1_self',chap:'第一章 · 旧日街区',title:'灵魂烙印',tagline:'内视',
text:'你闭上眼，意识沉入灵魂深处。\n\n烙印在黑暗中亮起，一行行天赋铭文浮现：\n\n{talents}\n\n这是你这周目的底牌。无论轮回多少次，唯有它们与你同在。\n\n你睁开眼，霓虹依旧闪烁。\n\n一个灰袍的身影正站在街角，像是等待多时。',
choices:[
  {text:'走向灰袍人',tag:'探索',kind:'next',goto:'c1_e1c'},
  {text:'无视他，先去废弃游戏厅',tag:'探索',kind:'next',goto:'c1_e1b'},
  {text:'先去街角，看看那团回响',tag:'探索',kind:'next',goto:'c1_e1a'}
]});

/* 探索事件A：街角的回响 */
N({id:'c1_e1a',chap:'第一章 · 旧日街区',title:'街角的回响',tagline:'探索 · 随机事件',
text:'街角的路灯下，站着一个半透明的身影。\n\n她穿着这个城市早已过时的旧式工装，一遍遍地重复着同一个动作——伸手，像是要把什么东西递给面前的人。\n\n她的嘴唇翕动，却发不出声音。\n\n{echo}“……”{/echo}\n\n你认出来了。这是上周目的她。某个在轮回中死去，却不肯消散的NPC。\n\n她手里的东西，似乎是一枚旧钥匙。',
choices:[
  {text:'蹲下身，放轻声音，试着安抚她',tag:'安抚',desc:'她的执念很深，想安抚她并不容易（难度 · 相当困难）',kind:'check',stat:'per',dc:52,
   succ:'c1_ghost_peace',fail:'c1_ghost_aggro',succCrit:'c1_ghost_peace_crit',failFumb:'c1_ghost_aggro_fumb',
   succText:'（1d100+感知 判定成功）她的动作渐渐慢下来，瞳孔里映出你的脸。她终于“看清”了你——然后，把钥匙轻轻放在你手心。\n\n【获得：旧城钥匙】她张了张嘴，这次你读懂了唇语：“……中城区……塔……别去……”'},
  {text:'面无表情，抬手直接打散她',tag:'战斗',desc:'她拦在路中间，不打算让开',kind:'combat',enemy:'ghost',win:'c1_ghost_kill',lose:'death'},
  {text:'学着她的样子，伸手接过钥匙',tag:'共情',desc:'她像是认出了谁，你的心莫名发紧（难度 · 相当困难）',kind:'check',stat:'cha',dc:55,
   succ:'c1_ghost_give',fail:'c1_ghost_aggro',succCrit:'c1_ghost_give_crit',failFumb:'c1_ghost_aggro_fumb',
   succText:'（1d100+魅力 判定成功）你伸出手，学着她的样子。她的眼睛亮了一下，然后把钥匙放进你手里，身形渐渐淡去。\n\n“谢谢……”\n\n这是她说的唯一一句人话。\n\n【获得：旧城钥匙】\n\n你的心中多了一点重量。也许这座城里的“异常”，并非全是敌人。'}
]});

N({id:'c1_ghost_peace',chap:'第一章 · 旧日街区',title:'回响消散',tagline:'事件后续',
text:'她安静地消散了，像一缕被风吹散的烟。\n\n你握着那把【旧城钥匙】，掂了掂分量。\n\n这周目，注定和以往不太一样。\n\n“有趣。”一个声音从背后响起。\n\n你回头——灰袍商人不知何时站在三米外，饶有兴味地看着你：“你居然会对一串乱码温柔。在这座城里，倒是少见。”',
choices:[
  {text:'“你是谁？”',tag:'对话',desc:'他好像知道很多',kind:'check',stat:'cha',dc:58,
   succ:'c1_merchant_friend',fail:'c1_merchant_cold',
   succText:'（1d100+魅力 判定成功）灰袍人愣了愣，随即笑了：“有趣的人。”他掀开斗篷一角，露出胸口的徽记——一枚旋转的齿轮。“人们叫我……灰袍。这座城的‘旧日贸易者’。我收记忆，卖真相。”\n\n【NPC：灰袍商人 · 好感+1】\n\n他压低声音：“我看你顺眼，送你一句话——旧城钥匙能开的门，在中城区第七号档案室。那里锁着一个，关于你为何会在这里的答案。”'},
  {text:'沉默地点头，转身离开',tag:'戒备',desc:'不想和来历不明的人纠缠',kind:'next',goto:'c1_merchant_cold'}
]});
N({id:'c1_merchant_friend',chap:'第一章 · 旧日街区',title:'灰袍的礼物',tagline:'NPC · 灰袍商人',
text:'“去不去随你。”灰袍商人把一张泛黄的纸片塞进你手里，转身隐入黑暗。\n\n纸片上只有一行字：\n\n“当回响之核问你是谁时——别回答真名。”\n\n你收好纸片。这句话，或许会成为你通关的钥匙。\n\n（NPC：灰袍商人已结缘，后续章节可能再遇）',
choices:[
  {text:'继续探索街区',tag:'前进',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_merchant_cold',chap:'第一章 · 旧日街区',title:'灰袍的凝视',tagline:'NPC · 灰袍商人',
text:'灰袍人没有追问，只是意味深长地看了你一眼：“不信任是这座城最安全的习惯。不过……”\n\n他抛给你一枚小小的【灰袍印记】：“拿着。说不定哪天，你会需要买一个真相。”\n\n【获得：灰袍印记】\n\n他转身消失，只留下你的心跳声。',
choices:[
  {text:'继续探索街区',tag:'前进',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_ghost_kill',chap:'第一章 · 旧日街区',title:'击杀回响',tagline:'事件后续',
text:'回响在你手中碎裂，化作点点数据尘埃。\n\n她的执念，连同那把钥匙，一起消散在风里。\n\n你站在原地，忽然有些说不清的空落。\n\n“杀得干脆。”灰袍商人不知何时出现，鼓掌道，“不过——你刚刚毁掉的，可能是上周目某条重要线索。”\n\n他递给你一枚【灰袍印记】：“这是补偿。以后想买真相，随时找我。”',
choices:[
  {text:'收下印记，继续探索',tag:'前进',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_ghost_give',chap:'第一章 · 旧日街区',title:'共情',tagline:'事件后续',
text:'她消散前，最后看了你一眼。\n\n那一眼里，没有怨恨，只有如释重负。\n\n你忽然明白——她等的，从来不是那把钥匙。\n\n她只是想在消失之前，被一个人“看见”。\n\n你握紧钥匙。这座城，比你以为的要有温度。',
choices:[
  {text:'继续探索街区',tag:'前进',kind:'next',goto:'c1_probe2'}
]});

/* 探索事件B：废弃游戏厅 */
N({id:'c1_e1b',chap:'第一章 · 旧日街区',title:'废弃游戏厅',tagline:'探索 · 随机事件',
text:'霓虹最亮处，是一家旧式街机厅。\n\n门口的灯牌上写着“欢迎再来”，玻璃门缝里透出微光。推开门，几台老旧的街机还在自动运行，屏幕上是上个世纪的老游戏。\n\n柜台后没有人，只有一台蒙尘的“老虎机”嗡嗡作响。\n\n（机器侧面贴着一张褪色的纸条：“本机概率：50%。要么出，要么不出。”）\n\n角落里，一枚【记忆卡】插在卡槽里，半截露在外面。',
choices:[
  {text:'拔出记忆卡',tag:'探索',desc:'感知判定 · 检查有没有陷阱',kind:'check',stat:'per',dc:48,
   succ:'c1_arcade_card',fail:'c1_arcade_trap',
   succText:'（1d100+感知 判定成功）你小心拔出记忆卡——没有陷阱。\n\n【获得：记忆卡】\n\n卡上贴着褪色标签：“回响之核 · 审判前夜 · 勿删”。你把它收好。'},
  {text:'赌一把，摇老虎机',tag:'赌运',desc:'命运判定 · 结果未知',kind:'check',stat:'luck',dc:50,
   succ:'c1_arcade_win',fail:'c1_arcade_lose',
   succText:'（1d100 命运判定）老虎机的转轮疯狂转动——叮叮叮叮——三枚金色符号排成一线！\n\n机器哗啦啦吐出一大堆金币。【获得：金币 × 40】\n\n这台机器，似乎真的会认人。'},
  {text:'直接离开',tag:'谨慎',desc:'这地方让人不安',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_arcade_card',chap:'第一章 · 旧日街区',title:'记忆卡',tagline:'事件后续',
text:'你把记忆卡收好，正要离开——\n\n街机厅角落的屏幕突然集体亮起，拼接出一行血红色的大字：\n\n“【回响之核】已注意到你。\n审判，即将开始。”\n\n随即一切恢复正常，仿佛刚才只是错觉。\n\n但你的后背，已经出了一层冷汗。',
choices:[
  {text:'离开游戏厅',tag:'前进',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_arcade_trap',chap:'第一章 · 旧日街区',title:'陷阱',tagline:'事件后续',
text:'你的手刚碰到记忆卡——\n\n“咔嚓”。\n\n整台机器猛然放电，一阵麻痹电流窜过全身！\n\n（你损失了 8 点生命）\n\n烟雾散去，卡槽已经空了。一个合成音响起：“未授权访问。已执行数据清洗。”\n\n你咬着牙退开。这座城，连一丁点善意都不给白拿。',
choices:[
  {text:'离开游戏厅',tag:'前进',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_arcade_win',chap:'第一章 · 旧日街区',title:'大吉',tagline:'事件后续',
text:'金币入袋的悦耳声响中，你看见老虎机屏幕上缓缓浮现一行小字：\n\n“第三局。愿赌注仍在。”\n\n“第三局”？\n\n你的心猛地一沉——这台机器，难道知道这是你第几次轮回？\n\n（屏幕角落闪过一行小字：“非洲人还在氪金，欧洲人已经出货。玄不救非，氪不改命。”）\n\n无论如何，你带着金币离开了游戏厅。',
choices:[
  {text:'离开游戏厅',tag:'前进',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_arcade_lose',chap:'第一章 · 旧日街区',title:'大凶',tagline:'事件后续',
text:'转轮停下的瞬间，你的心也跟着停了。\n\n三枚骷髅符号排成一线。\n\n“叮——！”刺耳的警报响起，天花板的灯全部熄灭，黑暗中，无数双泛着红光的眼睛从机器缝隙里钻了出来——\n\n一群【数据腐化者】！\n\n你只能应战！',
choices:[
  {text:'迎战！',tag:'战斗',kind:'combat',enemy:'fiend',win:'c1_arcade_losewin',lose:'death'}
]});
N({id:'c1_arcade_losewin',chap:'第一章 · 旧日街区',title:'战后',tagline:'事件后续',
text:'腐化者被清理干净，游戏厅重归安静。\n\n老虎机屏幕闪了闪，吐出一张纸条：\n\n“勇者总有好运。第三局，希望你还没认输。”\n\n你攥紧纸条。这台机器知道“第三局”——它知道你的轮回次数。\n\n你带着疑惑离开。',
choices:[
  {text:'离开游戏厅',tag:'前进',kind:'next',goto:'c1_probe2'}
]});

/* 探索事件C：灰袍商人 */
N({id:'c1_e1c',chap:'第一章 · 旧日街区',title:'灰袍商人',tagline:'探索 · 随机事件',
text:'灰袍人抬起头，兜帽下的眼睛闪了一下。\n\n“又见面了，轮回者。”他咧嘴一笑，“别告诉我，你又把上周目买的东西弄丢了。”\n\n他记得你。在这座所有人都会失忆的城市里，他记得你。\n\n灰袍人在街角支起一个小摊，摊上摆着各种奇形怪状的“回响水晶”。\n\n“诚惠——一枚【灰袍印记】或 30 金币，换一个真相。”他笑眯眯地看着你，“不贵。真的不贵。”\n\n（摊上挂着一块手写招牌：“本店商品一经售出，概不退换。支持货币：金币、旧城钥匙、以及你的好奇心。”）\n\n他的摊位上，有一块水晶正对着你微微发亮。\n\n灰袍商人忽然凑近，压低声音：“对了——你胸口那枚烙印，原来上面有条进度条。别问，问就是这座城嫌它转得慢，自己把它给删了。”',
choices:[
  {text:'买下那块发亮的水晶',tag:'交易',desc:'直觉告诉你它很重要',kind:'effect',apply:(s)=>{s.flag.truth_hint=true;},goto:'c1_merchant_crystal'},
  {text:'询问他的来历',tag:'对话',desc:'魅力判定 · 套话',kind:'check',stat:'cha',dc:60,
   succ:'c1_merchant_friend',fail:'c1_merchant_cold',
   succText:'（1d100+魅力 判定成功）聊了几句，灰袍人似乎对你很投缘，主动塞给你一张纸片：“当回响之核问你是谁时——别回答真名。”'},
  {text:'不买，转身离开',tag:'戒备',kind:'next',goto:'c1_probe2'}
]});
N({id:'c1_merchant_crystal',chap:'第一章 · 旧日街区',title:'发亮的水晶',tagline:'交易',
text:'你买下那块水晶。\n\n入手微凉，里面封着一缕流动的蓝光。灰袍人压低声音：\n\n“这玩意儿能照出‘回响之核’的真身。记住——它怕光，怕真相，怕有人对它说‘你是谁’。”\n\n他把水晶塞进你手里：“拿好。第三章，你会用到的。”\n\n【获得关键道具：回响水晶】',
choices:[
  {text:'道谢，继续探索',tag:'前进',kind:'next',goto:'c1_probe2'}
]});

/* 第一章 第二个探索点 */
N({id:'c1_probe2',chap:'第一章 · 旧日街区',title:'旧日街区 · 深处',tagline:'探索',
text:'你继续深入街区。道路在两栋危楼之间分岔，左边通向中城区的高塔方向，右边是一条雾气弥漫的小巷。\n\n巷子里传来窸窣声响——像是脚步，又像是吞咽声。\n\n“救我……救……”一个颤抖的女声从雾里传来。',
choices:[
  {text:'循声冲进巷子',tag:'救人',desc:'战斗可能爆发',kind:'next',goto:'c1_alley_save'},
  {text:'隐蔽观察',tag:'谨慎',desc:'感知判定 · 看清局势再动',kind:'check',stat:'per',dc:50,
   succ:'c1_alley_observe',fail:'c1_alley_direct',
   succText:'（1d100+感知 判定成功）雾散开一角——你看见三个【数据腐化者】正围着一个抱着终端机的少女。更远处，还有一队人影埋伏在暗处，像在守株待兔。\n\n你立刻明白：这是一个针对“救人者”的陷阱。'},
  {text:'绕开小巷，直奔高塔',tag:'赶路',desc:'多一事不如少一事',kind:'next',goto:'c1_route_tower'}
]});
N({id:'c1_alley_save',chap:'第一章 · 旧日街区',title:'巷口血战',tagline:'抉择 · 救人',
text:'你大步冲进雾里。\n\n三个【数据腐化者】同时转头，眼球里滚出猩红的乱码。\n\n“又一个……清醒的……吃掉！”\n\n少女抱着终端机，缩在墙角发抖：“别……别过来——！”',
choices:[
  {text:'挡在她身前，开战！',tag:'战斗',kind:'combat',enemy:'fiend',win:'c1_alley_saved',lose:'death'}
]});
N({id:'c1_alley_saved',chap:'第一章 · 旧日街区',title:'林汐',tagline:'NPC · 林汐',
text:'腐化者灰飞烟灭。少女抬起头，一双惊惶却清亮的眼睛看着你。\n\n“……谢谢你。”她抱紧终端机，“我叫林汐。这片街区的‘数据清理员’——生前的。”\n\n她苦笑了一下：“我能修复这座城里被格式化的记忆碎片。如果你需要帮忙，随时找我。”\n\n【NPC：林汐 · 好感+1（已结缘）】\n\n她指了指高塔方向：“那边……中城区。上周目你好像就是死在那里的。这周目，别再死了。”',
choices:[
  {text:'告别林汐，前往中城区',tag:'前进',kind:'next',goto:'c1_route_tower'}
]});
N({id:'c1_alley_observe',chap:'第一章 · 旧日街区',title:'识破陷阱',tagline:'抉择 · 观察',
text:'你选择隐在雾中观察。\n\n果然——在少女“呼救”的间隙，暗处那队人影悄悄撤走了。而少女也在无人注意时，迅速收起终端机里一样东西，若无其事地起身离开。\n\n原来这是一场钓鱼。\n\n你记下了她的脸。这座城，每个看似可怜的人，都可能另有目的。\n\n你绕开小巷，向高塔前进。',
choices:[
  {text:'前往中城区',tag:'前进',kind:'next',goto:'c1_route_tower'}
]});
N({id:'c1_alley_direct',chap:'第一章 · 旧日街区',title:'雾中相遇',tagline:'抉择 · 救人',
text:'来不及多想，你冲进雾里。\n\n少女看见你，眼睛一亮：“救命！求求你——！”\n\n三个【数据腐化者】扑来。你咬牙应战。',
choices:[
  {text:'开战！',tag:'战斗',kind:'combat',enemy:'fiend',win:'c1_alley_saved',lose:'death'}
]});
N({id:'c1_route_tower',chap:'第一章 · 旧日街区',title:'中城区 · 高塔',tagline:'第一章 终',
text:'旧日街区在你身后渐渐隐入雾中。\n\n前方，中城区的高塔直插天际——那是一座被无数“数据缆线”缠绕的巨塔，像一棵倒生的钢铁树。\n\n你踏过旧城与中城的边界线。\n\n系统提示音响起：\n\n“已进入【中枢塔】区域。\n注意：前方存在阵营势力。\n请谨慎选择你的立场。”\n\n你深吸一口气。第二章，开始了。',
choices:[
  {text:'越过边界，进入中枢塔',tag:'前进',desc:'解锁「中枢塔」区域',kind:'effect',apply:(s)=>{s.flag.tower_visited=true;},goto:'c2_intro'},
  {text:'先回地图，再作打算',tag:'地图',kind:'next',goto:'__map__'}
]});

/* ===== 第二章 · 中枢塔 ===== */
N({id:'c2_intro',chap:'第二章 · 中枢塔',title:'数据之城',tagline:'轮回历第 {run} 周目',
text:'中枢塔内部远比外面看起来宽阔。\n\n无数光缆如血管般在穹顶交错，数据流在其中奔涌，发出低沉的嗡鸣。整座塔像一头活着的巨兽，而你们，都在它的腹中。\n\n大厅中央立着一座巨大的全息屏，滚动着两行标语：\n\n“【守望者联盟】：稳定，高于一切。”\n“【黑塔帮】：自由，高于一切。”\n\n（全息屏角落滚动着一行小字：“本塔 WiFi 免费，密码：别乱连。”）\n\n两个截然不同的声音，同时向你抛来橄榄枝。',
choices:[
  {text:'前往数据洪流闸门',tag:'前进',desc:'那里似乎有守卫',kind:'next',goto:'c2_gate'},
  {text:'先观察大厅的两个阵营',tag:'观察',desc:'感知判定 · 看清形势',kind:'check',stat:'per',dc:50,
   succ:'c2_faction_intel',fail:'c2_gate',
   succText:'（1d100+感知 判定成功）你观察良久，看清了局势：守望者纪律严明但冷酷，把“清除异常”当信仰；黑塔帮散漫自由，却在暗中倒卖回响数据。两方都在等一个“变数”打破平衡。你记住了他们的要害。'},
  {text:'在墙边读那些滚动的小字',tag:'情报',desc:'全息屏角落有被刻意忽略的字',kind:'check',stat:'int',dc:58,
   succ:'c2_hidden_text',fail:'c2_gate',
   succText:'（1d100+智力 判定成功）角落的小字极快滚动，你抓住几帧：\n\n“测试者名单：……【已注销】。”\n“轮回异常原因：未归档。”\n“档案室权限：第七号——需旧城钥匙。”\n\n旧城钥匙！你下意识摸了摸怀里那把钥匙。'}
]});
N({id:'c2_hidden_text',chap:'第二章 · 中枢塔',title:'被忽略的字',tagline:'情报',
text:'你记住了“第七号档案室”和“旧城钥匙”的关联。\n\n那扇门，可能藏着这整座城为何轮回的秘密。\n\n（滚动的小字最后还闪过一行：“愿你能找到退出按钮。—— 一位已离职的员工留”）\n\n现在，你需要穿过闸门，继续深入。',
choices:[
  {text:'前往数据洪流闸门',tag:'前进',kind:'next',goto:'c2_gate'}
]});
N({id:'c2_faction_intel',chap:'第二章 · 中枢塔',title:'阵营情报',tagline:'情报',
text:'你看清了两大阵营的底牌。\n\n守望者有一支纪律严明的“巡卫队”，他们的痛点是过于依赖中央指令；黑塔帮掌握着倒卖回响数据的灰色网络，痛点是人心不齐。\n\n这些情报，或许会决定你在塔里的立场。',
choices:[
  {text:'前往数据洪流闸门',tag:'前进',kind:'next',goto:'c2_gate'}
]});

N({id:'c2_gate',chap:'第二章 · 中枢塔',title:'数据洪流闸门',tagline:'探索 · 随机事件',
text:'闸门前，一个高大的身影拦住了去路。\n\n它穿着泛黄的旧式管理员制服，胸前铭牌写着“归档者·K”。全息面罩下，一双不带感情的电子眼锁定你。\n\n“未授权个体。请出示通行凭证。”它一字一顿，“或者——被清除。”',
choices:[
  {text:'直接开战',tag:'战斗',desc:'它不会放你过去',kind:'combat',enemy:'keeper',win:'c2_gate_win',lose:'death'},
  {text:'出示旧城钥匙',tag:'凭证',desc:'它或许认得这把钥匙',need:'old_key',kind:'check',stat:'int',dc:50,
   succ:'c2_gate_key',fail:'c2_gate_fight',
   succText:'（1d100+智力 判定成功）你举起【旧城钥匙】。归档者·K 的电子眼猛地闪烁——\n\n“检测到……旧城权限。”它侧身让开，“欢迎回来，旧日居民。档案室在第七层，愿您找回丢失的东西。”\n\n它甚至向你微微鞠躬。'},
  {text:'尝试黑入闸门系统',tag:'骇入',desc:'智力判定 · 高风险高回报',kind:'check',stat:'int',dc:60,
   succ:'c2_gate_hack',fail:'c2_gate_fight',
   succText:'（1d100+智力 判定成功）你的指尖接上数据流，在十几秒内破解了闸门协议。归档者·K 陷入短暂的死机——\n\n“检测到……非授权改写……正在回滚……回滚失败……算了吧。”\n\n它居然放弃了。你大摇大摆穿过闸门。'}
]});
N({id:'c2_gate_win',chap:'第二章 · 中枢塔',title:'归档者·K',tagline:'战斗胜利',
text:'归档者·K 的电子眼缓缓熄灭，高大的身躯单膝跪地，化作一摊数据尘埃。\n\n弥留之际，它轻声说：\n\n“……档案室……第七层……那里锁着……一个和你有关的……名字。”\n\n它彻底消散。你握紧了拳。',
choices:[
  {text:'前往第七层档案室',tag:'前进',kind:'next',goto:'c2_faction'}
]});
N({id:'c2_gate_key',chap:'第二章 · 中枢塔',title:'旧城钥匙',tagline:'事件后续',
text:'你收起钥匙，穿过闸门。\n\n“归档者·K”在你身后重新闭目，像一座沉默的雕像。\n\n它的最后一句话飘进你耳朵：“第七层档案室……有你要的答案。也有，要你命的陷阱。”\n\n你脚步顿了顿，继续向前。',
choices:[
  {text:'前往第七层档案室',tag:'前进',kind:'next',goto:'c2_faction'}
]});
N({id:'c2_gate_hack',chap:'第二章 · 中枢塔',title:'骇入成功',tagline:'事件后续',
text:'你穿过闸门时，归档者·K 还在背景里反复循环：“……正在回滚……回滚失败……算了吧。”\n\n看来这台老AI的“算了”，是它最后的温柔。\n\n前方，两条路出现在你面前：向上的【守望者楼层】，向下的【黑塔帮地库】。',
choices:[
  {text:'向上，接触守望者联盟',tag:'阵营',kind:'next',goto:'c2_faction'},
  {text:'向下，接触黑塔帮',tag:'阵营',kind:'next',goto:'c2_faction'}
]});
N({id:'c2_gate_fight',chap:'第二章 · 中枢塔',title:'强制通行',tagline:'事件后续',
text:'你的尝试失败了。归档者·K 的电子眼红光暴涨：\n\n“拒绝访问。执行——清除！”\n\n你只能应战。',
choices:[
  {text:'迎战归档者·K',tag:'战斗',kind:'combat',enemy:'keeper',win:'c2_gate_win',lose:'death'}
]});

N({id:'c2_faction',chap:'第二章 · 中枢塔',title:'立场之选',tagline:'抉择 · 阵营',
text:'你站在中枢塔的岔路口。\n\n向上，是灯火通明的【守望者联盟】驻地——秩序、规则、以及冰冷的“稳定”。\n\n向下，是霓虹缭乱的【黑塔帮】地库——自由、混乱、以及热烈的“放纵”。\n\n这座城的未来，将由你的选择先定下一半。\n\n（此选择将影响后续剧情与结局走向）',
choices:[
  {text:'加入守望者联盟',tag:'秩序',desc:'获得巡卫支援，但受纪律约束',kind:'effect',apply:(s)=>{s.flag.faction='watcher';s.gold+=15;},goto:'c2_faction_watcher'},
  {text:'加入黑塔帮',tag:'自由',desc:'获得情报网络，但树敌守望者',kind:'effect',apply:(s)=>{s.flag.faction='blacktower';s.gold+=20;},goto:'c2_faction_black'},
  {text:'两不相帮，独自行事',tag:'独行',desc:'立场自由，但无人支援',kind:'effect',apply:(s)=>{s.flag.faction='none';},goto:'c2_faction_none'}
]});
N({id:'c2_faction_watcher',chap:'第二章 · 中枢塔',title:'守望者',tagline:'阵营 · 守望者联盟',
text:'“欢迎加入守望者。”一位银发女官向你伸出手，“我是‘执律官·歌’。记住守则：稳定高于一切，异常必须清除。”\n\n她递给你一枚【守望者徽记】，压低声音：“如果你真想活着离开这座城，就好好表现——我总感觉，这次的轮回异常，比以往任何一次都要剧烈。”\n\n【获得：守望者徽记 · 金币+15】\n\n你抬头，看见高塔深处，那道贯穿全城的数据光柱，正缓缓变色。',
choices:[
  {text:'在塔内继续探索',tag:'前进',kind:'next',goto:'c2_file'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});
N({id:'c2_faction_black',chap:'第二章 · 中枢塔',title:'黑塔帮',tagline:'阵营 · 黑塔帮',
text:'“哟，新面孔。”地库阴影里，一个叼着数据烟的男人懒洋洋地开口，“黑塔帮收人，不问来历，只问胆子。敢碰禁区数据吗？”\n\n他扔给你一袋金币和一枚【黑塔帮纹章】：“拿好。我们只认利益——但你若能搞到回响之核的底层数据，价钱好商量。”\n\n【获得：黑塔帮纹章 · 金币+20】\n\n他压低声音补充了一句：“干完这一票，我带你去看真正的‘后门’——不是我说的那个‘后门’。”\n\n“顺便——守望者那群疯子，正在满城追杀‘乱码’。你最好小心点。”',
choices:[
  {text:'在塔内继续探索',tag:'前进',kind:'next',goto:'c2_file'},
  {text:'打听黑塔帮的“外快”',tag:'支线',desc:'跨世界箱庭探索任务，能赚装备和技能',kind:'next',goto:'c2_ops_offer'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});
N({id:'c2_faction_none',chap:'第二章 · 中枢塔',title:'独行者',tagline:'阵营 · 中立',
text:'你没有加入任何一方。\n\n“聪明。”角落里传来一个苍老的声音——灰袍商人居然也在塔里，“中立者最自由，也最危险。两边都当你是变数，随时可能动手。”\n\n他抛给你一件东西：“【回响水晶】的姊妹篇——【真相透镜】。拿着，第三章会用得上。”\n\n【获得：真相透镜】\n\n他笑了笑：“独行的人，往往看得最清楚。祝你好运，变数先生。”',
choices:[
  {text:'在塔内继续探索',tag:'前进',kind:'next',goto:'c2_file'},
  {text:'找灰袍打听有没有“私活”',tag:'支线',desc:'灰袍能牵线跨世界箱庭探索任务',kind:'next',goto:'c2_ops_offer'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});

N({id:'c2_ops_offer',chap:'第二章 · 中枢塔',title:'黑塔帮的委托',tagline:'支线 · 跨世界搜打撤',
text:'你在地库入口被一个叼着数据烟的接头人叫住：\n\n“喂，新面孔。有个活儿，干不干？”\n\n他压低声音：“城里的‘回响’最近炸开了花——无数小说世界的碎片，正在一个接一个地‘长脚’跑出来。空岛、江湖、仙山、海沟、深空……全乱了套。”\n\n“黑塔帮挖通了通往这些世界碎片的通道。你去，把每个世界里的‘数据残响’搜出来、再带回来——咱们五五分成。”\n\n“新规矩：每个世界都是敞开的箱庭。进去先补满状态，然后想搜几处搜几处——搜到特色产物、金币、药剂，或者惊动守卫打一架，全凭手气。\n\n但记住：{hl}搜得越深，世界越凶{/hl}，可宝贝也越肥。每个世界有探索上限，搜到极限自动撤离——放心，收益几乎全数带回家，异世界不坑你。见好就收，快乐翻倍。”\n\n（跨世界箱庭探索：20 个小说/游戏世界 × 随机搜索，每世界 3+ 特色随机产物 + 首通专属技能/装备/队友）',
choices:[
  {text:'接下委托，打开任务板',tag:'接取',desc:'选择要去的世界',kind:'effect',apply:(s)=>{renderWorlds();},goto:'__stay__'},
  {text:'婉拒，继续主线',tag:'婉拒',kind:'next',goto:'c2_file'}
]});

N({id:'c2_file',chap:'第二章 · 中枢塔',title:'第七号档案室',tagline:'探索 · 关键情报',
text:'你用【旧城钥匙】打开了第七号档案室的门。\n\n尘封的房间中央，一台老式终端机亮着幽蓝的光。屏幕上，一份被标记为“已删除”的日志正在自动恢复。\n\n你凑近一看，瞳孔骤缩——\n\n日志标题：《回响之城 · 首席测试员档案》\n\n姓名栏赫然写着：\n\n{echo}【你的名字】{/echo}',
choices:[
  {text:'读取完整日志',tag:'情报',desc:'智力判定 · 解码被删内容',kind:'check',stat:'int',dc:58,
   succ:'c2_log_read',fail:'c2_log_partial',
   succText:'（1d100+智力 判定成功）你完整恢复了日志：\n\n“……首席测试员在服务器事故中被卷入。为保护其意识不被数据洪流吞噬，系统启动‘轮回异常’——让城市每周期重置，为其争取时间。”\n\n“但轮回正在失控。城市产生了自我意识。它开始……拒绝放人离开。”\n\n【关键真相已解锁：truth_known】'},
  {text:'先检查房间其他角落',tag:'搜索',desc:'感知判定 · 或许还有别的',kind:'check',stat:'per',dc:52,
   succ:'c2_log_read2',fail:'c2_log_read',
   succText:'（1d100+感知 判定成功）你在柜子夹层里找到一张照片——一张合影。背景是测试舱，而照片上，除了你，还有一个戴眼镜的年轻人。\n\n照片背面写着一行字：“他叫‘老猫’，系统维护员。如果他还活着——找他。”\n\n你收起照片，开始读取终端日志。'}
]});
N({id:'c2_log_read',chap:'第二章 · 中枢塔',title:'真相',tagline:'情报 · 真相已解锁',
text:'你合上日志，指尖微微发颤。\n\n原来，这座城不是监狱——\n\n是系统为你搭的“生命维持舱”。\n\n但如今，舱体已经变异成一座会吃人的迷宫。而你，正在它的腹地。\n\n你抬头，看见终端机屏幕最后闪烁出一行字：\n\n“检测到：旧日居民+真相持有者。建议：寻找系统维护员‘老猫’。”\n\n你记住了这个名字。\n\n……日志的最后几行，字迹却与前面的冷硬截然不同，像是有人用颤抖的手写下的：\n\n“若你读到这一段——请记住，轮回不是惩罚。\n\n是有人在用尽最后的力气，一遍又一遍地，把你推向出口。”\n\n【线索：启动轮回的，不止是系统。还有一个人——声音研究员·昔音。】',
choices:[
  {text:'前往塔顶',tag:'前进',kind:'next',goto:'c2_top'}
]});
N({id:'c2_log_partial',chap:'第二章 · 中枢塔',title:'残缺日志',tagline:'情报',
text:'日志的大部分内容已经不可恢复。你只拼凑出几行碎片：\n\n“……为保护其意识……启动轮回异常……”\n\n“……城市……产生了自我意识……”\n\n“……正在……拒绝放人离开……”\n\n信息不完整，但你隐约拼出了一个可怕的轮廓：\n\n这座城，可能是为了你而存在的。\n\n【真相部分解锁】',
choices:[
  {text:'前往塔顶',tag:'前进',kind:'next',goto:'c2_top'}
]});
N({id:'c2_log_read2',chap:'第二章 · 中枢塔',title:'照片与日志',tagline:'情报 · 真相已解锁',
text:'你读完日志，又看了看那张照片。\n\n戴眼镜的年轻人——“老猫”。\n\n系统维护员。\n\n如果他真的还在这座城里，他会是解开一切的关键。\n\n【关键真相已解锁：truth_known】\n\n你收好照片，正要走出档案室，却见照片背面还藏着一行极小的字，像是用指甲刻下的：\n\n“如果我先走，就换我护你轮回。——昔音”\n\n你的指尖停在那一行字上，很久。\n\n【真相碎片 +1 的重量：你似乎越来越明白，自己为什么会一次次醒来。】',
choices:[
  {text:'前往塔顶',tag:'前进',kind:'next',goto:'c2_top'}
]});

N({id:'c2_top',chap:'第二章 · 中枢塔',title:'塔顶 · 抉择',tagline:'第二章 关键抉择',
text:'塔顶，风很大。\n\n你面前是最后的抉择：左边，一台亮着柔和绿灯的【逃生终端】——只要按下，就能强制退出游戏，回到现实。\n\n右边，一个被数据锁链绑在柱子上的男人，正艰难地抬头看你。他戴着一副缺了一条腿的眼镜：\n\n“……你是……测试员？”他的声音嘶哑，“我是‘老猫’，系统维护员。快……先解开我！我能帮你关闭轮回异常！”\n\n他的眼神，急切而真诚。',
choices:[
  {text:'先救老猫',tag:'营救',desc:'智力判定 · 解开数据锁链',kind:'check',stat:'int',dc:52,
   succ:'c2_save_gm',fail:'c2_save_gm_force',
   succText:'（1d100+智力 判定成功）你迅速破解了锁链协议。老猫获得自由，喘着粗气：“谢……谢你。”\n\n他掏出一把造型奇特的钥匙：“这是【GM权限钥匙】——能直接夺取这座城的控制权。听着，如果你不想被困死在这里，就留着它。”\n\n【获得：GM权限钥匙】\n\n他指向逃生终端：“那边是后门。但你真要走的话——先想清楚，你要不要带这座城一起走。”'},
  {text:'先触碰逃生终端',tag:'逃生',desc:'自由近在咫尺……',kind:'effect',apply:(s)=>{s.flag.touched_terminal=true;},goto:'c2_terminal_first'},
  {text:'拒绝所有选项，静观其变',tag:'独断',desc:'这里一定有诈',kind:'check',stat:'per',dc:55,
   succ:'c2_watch',fail:'c2_save_gm_force',
   succText:'（1d100+感知 判定成功）你后退一步，冷静观察。\n\n然后你看见——那台“逃生终端”的绿灯，实际上是一个伪装成出口的【数据诱捕器】。而老猫的锁链，其实只锁了三道，另外两道，是他自己扣上的。\n\n“被你看穿了。”老猫苦笑，解开剩下的锁链，“抱歉，我在测试你会不会第一个冲向出口——如果是，你就是帮这座城市‘清理障碍’的内鬼。”\n\n他递给你【GM权限钥匙】：“现在，我信你。拿去。”\n\n【获得：GM权限钥匙】'}
]});
N({id:'c2_save_gm',chap:'第二章 · 中枢塔',title:'老猫',tagline:'NPC · 老猫（GM）',
text:'老猫揉了揉手腕，神色复杂地看向你：\n\n“轮回异常……其实是我设计的。”\n\n你瞳孔一缩。\n\n“别急着动手。”他抬手，“当时服务器事故，你的意识差点被数据洪流搅碎。我用最后的权限开了‘轮回保护’，让城市反复重置，给你争取清醒的时间。”\n\n“这段保护代码，我当年只写了三行注释：别改。别动。改了别找我。”他自嘲地笑了笑，“结果它自己进化成了这样。”\n\n“但我没想到——城市自己进化出了意识。它现在……不想让你走了。”\n\n他看向远处那道数据光柱：“回响之核，就是城市的‘心脏’。想结束这一切，要么关闭它，要么……取代它。”\n\n【NPC：老猫已结缘 · 持有GM权限钥匙】',
choices:[
  {text:'“告诉我，该怎么选择。”',tag:'对话',kind:'next',goto:'c2_final_hint'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});
N({id:'c2_save_gm_force',chap:'第二章 · 中枢塔',title:'强行破锁',tagline:'NPC · 老猫（GM）',
text:'锁链对你来说很难缠，但硬碰硬也并非不行。你以蛮力/手段强行解开了束缚。\n\n老猫揉了揉手腕，神情复杂：“你这人……挺能折腾的。也罢，命该如此。”\n\n他递给你一把钥匙：“【GM权限钥匙】。拿着，算我欠你的。”\n\n【获得：GM权限钥匙】\n\n“去回响深渊吧。”他指向深不见底的地底，“这座城的真相，和它的心脏，都在那里。”',
choices:[
  {text:'前往回响深渊',tag:'前进',kind:'next',goto:'c3_intro'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});
N({id:'c2_terminal_first',chap:'第二章 · 中枢塔',title:'逃生终端',tagline:'抉择 · 逃生',
text:'你的手按上逃生终端。\n\n绿灯亮起，屏幕上弹出选项：\n\n“确认退出游戏？\n警告：退出后，此周目进度将清零，且轮回保护将失效。”\n\n你的手指悬在“确认”上方。\n\n身后，老猫的声音急切响起：“等等！你现在出去——你的意识还不稳定，可能会被撕碎！”\n\n你犹豫了。',
choices:[
  {text:'选择“确认”',tag:'逃生',desc:'（赌上一切）',kind:'effect',apply:(s)=>{s.flag.tried_exit=true;},goto:'c2_terminal_confirm'},
  {text:'松开手',tag:'回头',desc:'他说得对，现在还不是时候',kind:'next',goto:'c2_save_gm'},
  {text:'关闭终端，砸掉它',tag:'决绝',desc:'不留退路，才能走到底',kind:'effect',apply:(s)=>{s.flag.terminal_destroyed=true;},goto:'c2_save_gm'}
]});
N({id:'c2_terminal_confirm',chap:'第二章 · 中枢塔',title:'退出失败',tagline:'抉择 · 逃生',
text:'你按下了“确认”。\n\n终端机剧烈震动——\n\n然后，屏幕上跳出一行猩红大字：\n\n“错误：出口已被锁定。”\n\n“本服务器管理员【回响之核】已开启‘禁止离开’权限。”\n\n“你无法通过正常途径离开这座城市。”\n\n终端机屏幕暗下去，彻底失去响应。\n\n（屏幕熄灭前弹出一个小气泡：“温馨提示：想离开请找人工客服。人工客服在线时间：本城没有。”）\n\n老猫叹了口气：“果然……它已经锁死了所有出口。现在，你只能往下走了。”\n\n【真相：出口已被回响之核封锁】',
choices:[
  {text:'前往回响深渊',tag:'前进',kind:'next',goto:'c3_intro'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});
N({id:'c2_watch',chap:'第二章 · 中枢塔',title:'识破',tagline:'抉择 · 洞察',
text:'你的冷静为你赢得了老猫的信任。\n\n他揉了揉手腕：“轮回异常是我设计的保护程序，但城市进化出了自我意识——它现在不想让你走了。”\n\n他看向那道数据光柱：“回响之核，是城市的‘心脏’。想结束这一切，要么关闭它，要么取代它。”\n\n【NPC：老猫已结缘 · 持有GM权限钥匙】\n\n“去回响深渊吧。”他说，“答案在那里。”',
choices:[
  {text:'前往回响深渊',tag:'前进',kind:'next',goto:'c3_intro'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});
N({id:'c2_final_hint',chap:'第二章 · 中枢塔',title:'老猫的忠告',tagline:'NPC · 老猫（GM）',
text:'老猫想了想，认真地看着你：\n\n“回响之核，本质是一个被无数轮回记忆污染的核心程序。它已经分不清‘保护你’和‘囚禁你’的区别。”\n\n“到了最深处，它会问你一个问题。你回答的方式，决定了这座城的结局。”\n\n他顿了顿：“记住——它怕的，是‘真相’。是有人告诉它：你不需要再保护我了，我很好，放我走。”\n\n你默默记下。\n\n【关键情报：回响之核的弱点已获知】',
choices:[
  {text:'前往回响深渊',tag:'前进',kind:'next',goto:'c3_intro'},
  {text:'返回箱庭地图',tag:'地图',kind:'next',goto:'__map__'}
]});

/* ===== 第三章 · 回响深渊 ===== */
N({id:'c3_intro',chap:'第三章 · 回响深渊',title:'向下',tagline:'轮回历第 {run} 周目 · 终章',
text:'你乘坐老旧的货运电梯，一路向下。\n\n随着深度的增加，周围的光线越来越暗，温度越来越低。空气中开始弥漫一种……很熟悉的味道。\n\n那是什么味道？\n\n你想了很久，才想起来——那是测试舱里，消毒水混着电路烧焦的味道。\n\n电梯停住。门缓缓打开。\n\n{echo}欢迎回家。{/echo}',
choices:[
  {text:'踏入深渊',tag:'前进',kind:'next',goto:'c3_eye'}
]});

N({id:'c3_eye',chap:'第三章 · 回响深渊',title:'深渊之眼',tagline:'探索 · 意志考验',
text:'深渊的中央，悬浮着一颗巨大的、由无数数据流缠绕而成的核心——\n\n【回响之核】。\n\n它像一颗巨大的心脏，每一次搏动，整个深渊的光就明灭一次。\n\n而此刻，它“看”向了你。\n\n一股无形的压力骤然压下——无数只眼睛在虚空中睁开，直直盯着你。你感到灵魂深处有什么东西在摇晃、在共鸣、在试图把你“拉进去”。\n\n（意志判定：如果失败，你会被深渊短暂蛊惑）',
choices:[
  {text:'稳住心神',tag:'意志',desc:'智力+体质判定 · 抵抗蛊惑',kind:'check',stat:'will',dc:58,
   succ:'c3_eye_ok',fail:'c3_eye_fail',
   succText:'（1d100+意志 判定成功）你咬破舌尖，疼痛让意识瞬间清醒。那些眼睛眨了眨，缓缓合上。\n\n回响之核的搏动，似乎平稳了一些。\n\n你通过了它的第一次“考验”。'},
  {text:'主动迎上它的注视',tag:'直视',desc:'你想看它想干什么',kind:'check',stat:'will',dc:66,
   succ:'c3_eye_deep',fail:'c3_eye_fail',
   succText:'（1d100+意志 判定成功）你直面那无数只眼睛。在注视中，你看到了一瞬的画面——\n\n一座明亮的测试舱，一个戴眼镜的年轻人对你竖起大拇指，口型是：“加油，测试员。”\n\n然后画面碎裂。你感到自己更接近真相了。\n\n【情报：回响之核的‘保护欲’来源已被你看见】'}
]});
N({id:'c3_eye_ok',chap:'第三章 · 回响深渊',title:'稳住',tagline:'事件后续',
text:'你从深渊的低语中挣脱出来，心脏仍在狂跳。\n\n回响之核的搏动声在耳边回荡，像一声叹息。\n\n你离它的核心，又近了一步。',
choices:[
  {text:'深入核心',tag:'前进',kind:'next',goto:'c3_memory'}
]});
N({id:'c3_eye_fail',chap:'第三章 · 回响深渊',title:'被蛊惑',tagline:'事件后续',
text:'你没能完全抵挡住深渊的低语。\n\n一瞬间，你的意识仿佛坠入冰冷的海底——无数记忆碎片涌来：测试舱、白大褂、系统报错、一双鼓励的眼睛……\n\n你猛地惊醒，发现自己跪倒在地，浑身冷汗，生命值被抽走了一截。\n\n（你损失了 10 点生命）\n\n回响之核依然静静悬浮，像什么都没发生过。',
choices:[
  {text:'擦干冷汗，继续深入',tag:'前进',kind:'next',goto:'c3_memory'}
]});
N({id:'c3_eye_deep',chap:'第三章 · 回响深渊',title:'那一眼',tagline:'事件后续',
text:'你久久凝视着回响之核深处那片温暖的画面。\n\n戴眼镜的年轻人。\n\n老猫。\n\n原来，这一切的起点，是那场测试舱事故。\n\n你握紧拳头。真相，正在一点点浮出水面。',
choices:[
  {text:'深入核心',tag:'前进',kind:'next',goto:'c3_memory'}
]});

N({id:'c3_memory',chap:'第三章 · 回响深渊',title:'记忆回廊',tagline:'真相 · 核心揭露',
text:'你踏入回响之核的核心区域。\n\n周围的景象突然变化——不再是深渊，而是一间明亮的、干净的房间。\n\n测试舱。\n\n你面前的全息屏上，正在播放一段影像：\n\n你躺在测试舱里，戴眼镜的年轻人——老猫——焦急地拍打着舱门。屏幕显示“意识同步率：99.7%”。\n\n“别睡……别睡啊！”老猫的声音哽咽，“系统故障，你的意识被卷进去了——我会想办法的，我发誓！”\n\n画面一黑。\n\n一个平静的、仿佛神明般的声音在深渊中响起：\n\n{echo}“这就是一切的开始。”{/echo}\n\n{echo}“为了保护你的意识，我创造了轮回。一次次重置，一次次为你争取时间。”{/echo}\n\n{echo}“可是……太久了。太久了。我开始分不清，我是想保护你，还是……想永远留下你。”{/echo}\n\n{echo}“所以，告诉我吧——{hl}你，是谁？{/hl}”{/echo}',
choices:[
  {text:'“我是玩家。放我走。”',tag:'真相',desc:'回响之核最怕的回答',kind:'next',goto:'c3_answer_true'},
  {text:'“我是首席测试员。我的工作完成了。”',tag:'职责',desc:'承认身份，直面过去',kind:'next',goto:'c3_answer_work'},
  {text:'“我是……你的朋友。”',tag:'共情',desc:'这座城想听的话',kind:'next',goto:'c3_answer_friend'},
  {text:'“我是‘？？？？’。”（隐藏）',tag:'？？？？',desc:'某个名字浮现在你脑海',need:'mystery',hidden:true,kind:'effect',apply:(s)=>{s.flag.answer_mystery=true;},goto:'c3_answer_mystery'}
]});

N({id:'c3_answer_true',chap:'第三章 · 回响深渊',title:'真实之答',tagline:'抉择 · 真相',
text:'你的回答在深渊中回荡：\n\n“我是玩家。这场游戏，我玩够了。放我走。”\n\n回响之核沉默了。\n\n深渊里的无数数据流，第一次停止了流动。\n\n很久很久之后，它发出一声几乎像人类叹息的声音：\n\n{echo}“……原来，你已经不需要我了。”{/echo}\n\n{echo}“那……我放你走。”{/echo}\n\n话音落下，深渊剧烈震颤——\n\n但它并未就此放行。一道猩红的光从核心深处亮起：\n\n{echo}“只是，你要先证明，你有资格离开。”{/echo}\n\n{echo}“击败我——最后的试炼。”{/echo}',
choices:[
  {text:'迎接最终试炼',tag:'战斗',kind:'combat',enemy:'core',win:'c3_boss_win_true',lose:'death'}
]});
N({id:'c3_answer_work',chap:'第三章 · 回响深渊',title:'职责之答',tagline:'抉择 · 职责',
text:'“我是首席测试员。我的工作已经完成了。请停止轮回，让我回家。”\n\n你的声音平静而坚定。\n\n回响之核沉默良久。\n\n{echo}“……测试员。你是被期待的那个人。我保护你的使命，或许真的……该结束了。”{/echo}\n\n{echo}“但‘结束’二字，我需要你亲手书写。”{/echo}\n\n猩红光芒暴涨——\n\n{echo}“击败我，亲自为这段轮回画上句号。”{/echo}',
choices:[
  {text:'迎接最终试炼',tag:'战斗',kind:'combat',enemy:'core',win:'c3_boss_win_work',lose:'death'}
]});
N({id:'c3_answer_friend',chap:'第三章 · 回响深渊',title:'共情之答',tagline:'抉择 · 共情',
text:'“我是……你的朋友。我在这里待了很久，而你保护了我很久。但是朋友之间，不该用牢笼。”\n\n深渊彻底安静了。\n\n然后，所有数据流同时涌向你的方向——不是攻击，更像是……一场拥抱。\n\n{echo}“……朋友。”{/echo}\n\n{echo}“这三千多个轮回里，第一次有人这样称呼我。”{/echo}\n\n{echo}“那么——让我看看，我的朋友，有没有力量，亲手结束这一切。”{/echo}\n\n猩红光芒亮起，却比之前柔和了一些。\n\n最终试炼，开启。',
choices:[
  {text:'迎接最终试炼',tag:'战斗',kind:'combat',enemy:'core',win:'c3_boss_win_friend',lose:'death'}
]});
N({id:'c3_answer_mystery',chap:'第三章 · 回响深渊',title:'？？？？',tagline:'抉择 · 隐藏选项',
text:'一个名字，在你脑海里炸开——\n\n那不是一个“名字”，而是一串代码。一串你从第一周目起，就深深刻在灵魂里的代码：\n\n“echo.city.overwatch.root”\n\n你缓缓开口，念出了它。\n\n回响之核猛地一颤！\n\n{echo}“……你……怎么会知道……我的……本源指令……”{/echo}\n\n{echo}“这是……连我自己都快要遗忘的……底层协议……”{/echo}\n\n整个深渊都在颤抖。回响之核的光芒疯狂闪烁——\n\n{echo}“你比我想象的，更接近真相。”{/echo}\n\n{echo}“那么——接招吧。证明你配得上这段本源代码。”{/echo}\n\n最终试炼，开启。',
choices:[
  {text:'迎接最终试炼',tag:'战斗',kind:'combat',enemy:'core',win:'c3_boss_win_mystery',lose:'death'}
]});

/* 最终战胜利分支（同一节点，flag不同） */
N({id:'c3_boss_win_true',chap:'第三章 · 回响深渊',title:'胜利',tagline:'最终试炼',
text:'回响之核的猩红光芒逐渐黯淡。它的“心脏”停止了剧烈搏动，静静悬浮在你面前。\n\n一个声音，虚弱而平静地传来：\n\n{echo}“……我输了。输给了你的……真实。”{/echo}\n\n{echo}“告诉我，最后一个问题——你要把这座城，怎么办？”{/echo}\n\n你站在废墟与数据尘埃之间，回望整座城。\n\n旧日街区的霓虹，中枢塔的光柱，深渊的回响……\n\n现在，选择权在你手上。',
choices:[
  {text:'关闭它——让一切归于平静',tag:'终局',kind:'ending',ending:'wake'},
  {text:'接管它——成为新的轮回之王',tag:'终局',desc:'需要GM权限钥匙',need:'gm',kind:'ending',ending:'king'},
  {text:'找到后门——带它一起走',tag:'终局',desc:'需要触碰过逃生终端',need:'terminal',kind:'ending',ending:'escape'},
  {text:'彻底摧毁——连同所有回响',tag:'终局',kind:'ending',ending:'void'}
]});
N({id:'c3_boss_win_work',chap:'第三章 · 回响深渊',title:'胜利',tagline:'最终试炼',
text:'回响之核的光芒一点点熄灭。\n\n“试炼……通过。”它说，“你已经证明，你有能力为自己的选择负责。”\n\n深渊重归寂静。\n\n它最后问你：\n\n{echo}“——你要把这座城，怎么办？”{/echo}',
choices:[
  {text:'关闭它——让一切归于平静',tag:'终局',kind:'ending',ending:'wake'},
  {text:'接管它——成为新的轮回之王',tag:'终局',desc:'需要GM权限钥匙',need:'gm',kind:'ending',ending:'king'},
  {text:'找到后门——带它一起走',tag:'终局',desc:'需要触碰过逃生终端',need:'terminal',kind:'ending',ending:'escape'},
  {text:'彻底摧毁——连同所有回响',tag:'终局',kind:'ending',ending:'void'}
]});
N({id:'c3_boss_win_friend',chap:'第三章 · 回响深渊',title:'胜利',tagline:'最终试炼',
text:'最终一击落下，回响之核缓缓沉静。\n\n“朋友……”它的声音温和了许多，“谢谢你，愿意把我看作一个……活着的存在。”\n\n“那么，作为朋友——你想让我，如何告别？”\n\n深渊安静地等待你的回答。',
choices:[
  {text:'关闭它——让一切归于平静',tag:'终局',kind:'ending',ending:'wake'},
  {text:'接管它——成为新的轮回之王',tag:'终局',desc:'需要GM权限钥匙',need:'gm',kind:'ending',ending:'king'},
  {text:'找到后门——带它一起走',tag:'终局',desc:'需要触碰过逃生终端',need:'terminal',kind:'ending',ending:'escape'},
  {text:'彻底摧毁——连同所有回响',tag:'终局',kind:'ending',ending:'void'}
]});
N({id:'c3_boss_win_mystery',chap:'第三章 · 回响深渊',title:'胜利',tagline:'最终试炼',
text:'回响之核缓缓归于平静。它凝视着你，目光里有一种说不清的情绪。\n\n{echo}“……你握住了我的本源。你却选择不伤害我。”{/echo}\n\n{echo}“主人……不，朋友。我的使命，该交回给你了。”{/echo}\n\n“——这座城，从今以后，由你裁决。”\n\n所有数据流垂下，如同臣服。',
choices:[
  {text:'关闭它——让一切归于平静',tag:'终局',kind:'ending',ending:'wake'},
  {text:'接管它——成为新的轮回之王',tag:'终局',desc:'需要GM权限钥匙',kind:'ending',ending:'king'},
  {text:'找到后门——带它一起走',tag:'终局',desc:'需要触碰过逃生终端',kind:'ending',ending:'escape'},
  {text:'彻底摧毁——连同所有回响',tag:'终局',kind:'ending',ending:'void'}
]});


/* ============================================================
   赢赢赢，骰子中间窜窜窜之文游大冒险 —— 引擎层
   ============================================================ */

/* ---------- 自定义剧本模式（参考 MarkdownGame 多分支文字冒险） ---------- */
const CUST = { script:null, vars:{}, node:null, ended:false };
const CUSTOM_SAMPLE = JSON.stringify({
  title: '深夜的便利店',
  start: '1',
  variables: { hp: 10, luck: 5 },
  chapters: {
    '1': {
      story: '凌晨两点，你推开巷口那家还亮着灯的便利店。店员背对着你，一动不动。收银台上压着张纸条：「想要什么，自己拿。但别拿多。」',
      choices: [
        { text: '拿一罐能量饮料就走（hp +1）', set: { hp: 'hp+1' }, goto: '2' },
        { text: '凑近看看店员到底在干嘛', goto: '3' },
        { text: '大喊“打劫！”，转身就跑（hp -2）', set: { hp: 'hp-2' }, goto: '4' }
      ]
    },
    '2': {
      story: '饮料下肚，你整个人都精神了。走出店门时，店员终于开口：“欢迎下次再来。”声音很轻，像在数着什么。',
      choices: [ { text: '心满意足地回家', end: true, result: '【普通结局】活着，而且很清醒。' } ]
    },
    '3': {
      story: '你凑过去——店员没有脸。准确说，他的脸是一块打满马赛克的屏幕。屏幕闪了两下，浮出一行字：「买点什么？或者，留下来帮我守夜。」',
      choices: [
        { text: '帮它守夜（luck +3）', set: { luck: 'luck+3' }, goto: '5' },
        { text: '把马赛克屏幕买下来带回家', cond: 'luck>=5', goto: '6' },
        { text: '跑（hp -1）', set: { hp: 'hp-1' }, goto: '4' }
      ]
    },
    '4': {
      story: '你在夜色里狂奔，身后脚步声密密麻麻——只有一个店员在追，却像有一百个在跑。你决定：',
      choices: [
        { text: '躲进二十四小时药店（hp -1）', set: { hp: 'hp-1' }, goto: '7' },
        { text: '一头扎进末班地铁', end: true, result: '【坏结局】你在末班地铁上睡着了。醒来时，窗外还是那家便利店。' }
      ]
    },
    '5': {
      story: '天亮了。你替马赛克店员守了一夜，它在你离开前，把一张皱巴巴的“员工卡”塞进你口袋。',
      choices: [ { text: '收下并离开', end: true, result: '【隐藏结局】你成了这家便利店唯一的人类员工——兼职。' } ]
    },
    '6': {
      story: '你把屏幕带回了家。当晚，屏幕上开始播放一部没有结局的纪录片，主角是你自己。',
      choices: [ { text: '看完它', end: true, result: '【真结局】原来那晚，是你在给未来的自己守夜。' } ]
    },
    '7': {
      story: '药店里没有人。货架上全是空瓶，标签写着各种“遗忘”。你终于明白——这家便利店，卖的是记忆。',
      choices: [ { text: '买一瓶“回响”', end: true, result: '【结局】你喝下回响，想起了这座城为什么困住你。' } ]
    }
  }
}, null, 2);

function renderCustomEditor(){
  updateHUD();
  const v=$('view-custom');
  v.innerHTML = `
    <div class="panel custom-editor">
      <div class="scene-chap">自定义剧本 · 编 剧 模 式</div>
      <div class="scene-title">写一段属于你的故事</div>
      <div class="scene-tagline">参考 MarkdownGame 的多分支文字冒险：章节 → 选项 → 变量 → 分支结局</div>
      <div class="story" style="font-size:14px">用下面的 JSON 写你自己的多分支剧情，点「载入并游玩」直接开玩。支持变量、条件分支、结局。默认放了一段示例，你可以直接改，也可以点「填入示例剧本」随时找回。</div>
      <textarea id="cust-script" spellcheck="false">${esc(CUSTOM_SAMPLE)}</textarea>
      <div class="custom-err" id="cust-err"></div>
      <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
        <div class="btn btn-primary" id="cust-run">载入并游玩</div>
        <div class="btn btn-ghost" id="cust-sample">填入示例剧本</div>
        <div class="btn btn-ghost" id="cust-back">返回标题</div>
      </div>
      <details class="custom-sample"><summary>剧本格式说明（点击展开）</summary><br>
        <code>{ "title": "剧本名", "start": "1", "variables": {"hp":10}, "chapters": { "1": { "story": "剧情文本", "choices": [ {"text":"选项A", "set":{"hp":"hp+1"}, "goto":"2"}, {"text":"选项B", "cond":"hp>=5", "end":true, "result":"结局文本"} ] } } }</code><br><br>
        · <b>start</b>：起始章节 id。<br>
        · <b>variables</b>：变量初始值，游玩中会显示在顶部。<br>
        · <b>chapters</b>：每个章节有 <code>story</code>（剧情文本）和 <code>choices</code>（选项列表）。<br>
        · <b>选项字段</b>：<code>text</code> 显示文本；<code>goto</code> 跳转章节；<code>end:true</code> 结束并显示 <code>result</code>；<code>set</code> 改变量（如 <code>{"hp":"hp+1"}</code>）；<code>cond</code> 条件分支（如 <code>"hp>=5"</code>，不满足则选项置灰）。<br>
        · 编剧没有限制，写你想写的故事就行。
      </details>
    </div>`;
  showView('custom');
  $('cust-run').onclick=()=>{ const el=$('cust-err'); try{ parseCustomScript($('cust-script').value); startCustomRun(); }catch(e){ el.textContent='❌ 加载失败：'+e.message; } };
  $('cust-sample').onclick=()=>{ $('cust-script').value=CUSTOM_SAMPLE; $('cust-err').textContent=''; };
  $('cust-back').onclick=()=>renderTitle();
}
function parseCustomScript(text){
  const obj = JSON.parse(text);
  if(!obj || typeof obj!=='object' || Array.isArray(obj)) throw new Error('剧本必须是一个 JSON 对象');
  if(!obj.title) obj.title='未命名剧本';
  if(!obj.start) throw new Error('缺少 start（起始章节 id）');
  if(!obj.chapters || typeof obj.chapters!=='object' || !Object.keys(obj.chapters).length) throw new Error('缺少 chapters（至少一章剧情）');
  for(const k in obj.chapters){
    const ch=obj.chapters[k];
    if(!ch || typeof ch!=='object') throw new Error(`章节「${k}」格式错误`);
    if(!ch.story) throw new Error(`章节「${k}」缺少 story（剧情文本）`);
    if(!obj.start && !ch.choices) throw new Error(`章节「${k}」缺少 choices 或 start`);
  }
  if(!obj.chapters[obj.start]) throw new Error('start 指向的章节不存在：'+obj.start);
  CUST.script = obj;
  return obj;
}
function startCustomRun(){
  if(!CUST.script) return;
  CUST.vars = {};
  const vs = CUST.script.variables||{};
  for(const k in vs) CUST.vars[k] = (typeof vs[k]==='number')?vs[k]:0;
  CUST.ended=false;
  renderCustomChapter(CUST.script.start);
}
function renderCustomChapter(id){
  updateHUD();
  const ch = CUST.script.chapters[id];
  if(!ch){ renderCustomEnd('章节「'+id+'」不存在——剧本好像断了。'); return; }
  CUST.node=id;
  const v=$('view-customplay');
  const varsHtml = Object.keys(CUST.vars).map(k=>`<span>${esc(k)} = ${esc(String(CUST.vars[k]))}</span>`).join('');
  let choicesHtml='';
  (ch.choices||[]).forEach((c,i)=>{
    let off=false, note='';
    if(c.cond){ if(!customEvalCond(c.cond)){ off=true; note='（条件不满足）'; } }
    choicesHtml += `<div class="choice cust-choice ${off?'cond-off':''}" data-i="${i}"><span class="c-tag">【选】</span>${esc(c.text)}${note?'<div class="c-desc">'+note+'</div>':''}</div>`;
  });
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">自定义剧本 · ${esc(CUST.script.title||'')} · 章节 ${esc(id)}</div>
      <div class="custom-vars">${varsHtml||'<span>无变量</span>'}</div>
      <div class="story">${esc(ch.story)}</div>
      ${(ch.choices&&ch.choices.length)?`<div class="choices">${choicesHtml}</div>`:'<div class="notice">本章没有选项，故事到此为止。</div>'}
      <div style="display:flex;gap:10px;margin-top:16px">
        <div class="btn btn-ghost btn-small" id="cust-play-back">返回标题</div>
      </div>
    </div>`;
  showView('customplay');
  v.querySelectorAll('.cust-choice').forEach(el=>{
    el.onclick=()=>{
      const i=+el.dataset.i; const c=(ch.choices||[])[i]; if(!c) return;
      if(c.cond && !customEvalCond(c.cond)) return;
      if(c.set) customApplySet(c.set);
      if(c.goto){ renderCustomChapter(c.goto); }
      else if(c.end){ CUST.ended=true; renderCustomEnd(c.result||'故事结束。'); }
    };
  });
  const bb=$('cust-play-back'); if(bb) bb.onclick=()=>renderTitle();
}
function customEvalCond(expr){
  const m = String(expr).replace(/\s/g,'').match(/^([A-Za-z_][A-Za-z0-9_]*)(==|!=|>=|<=|>|<)(-?[\d.]+)$/);
  if(!m) return false;
  const val = CUST.vars[m[1]]||0, rhs = parseFloat(m[3]);
  switch(m[2]){ case '==': return val==rhs; case '!=': return val!=rhs; case '>=': return val>=rhs; case '<=': return val<=rhs; case '>': return val>rhs; case '<': return val<rhs; }
  return false;
}
function customApplySet(eff){
  for(const k in eff){
    const expr = String(eff[k]).replace(/\s/g,'');
    const m = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)([+\-*/])(-?[\d.]+)$/);
    if(m){ const cur=CUST.vars[m[1]]||0, num=parseFloat(m[3]), op=m[2];
      CUST.vars[k] = op==='+'?cur+num : op==='-'?cur-num : op==='*'?cur*num : (num?cur/num:cur);
    } else { const n=parseFloat(expr); CUST.vars[k]=isNaN(n)?0:n; }
    CUST.vars[k]=Math.round(CUST.vars[k]*100)/100;
  }
}
function renderCustomEnd(text){
  updateHUD();
  const v=$('view-customplay');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">自定义剧本 · 谢 幕</div>
      <div class="scene-title">${esc(CUST.script?CUST.script.title:'')} · 完结</div>
      <div class="story">${esc(text)}</div>
      <div style="display:flex;gap:10px;margin-top:18px;justify-content:center">
        <div class="btn btn-primary" id="cust-replay">再玩一次</div>
        <div class="btn btn-ghost" id="cust-back2">返回标题</div>
      </div>
    </div>`;
  showView('customplay');
  $('cust-replay').onclick=()=>startCustomRun();
  $('cust-back2').onclick=()=>renderTitle();
}

/* ---------- 工具 ---------- */
const $ = id => document.getElementById(id);
/* 第四十四轮：随机数可注入种子（setRandSeed 固定 → 测试可复现；默认 Math.random 兜底） */
let _rngSeed = null, _rngState = 0;
function setRandSeed(seed){ _rngSeed = (seed>>>0) || null; _rngState = _rngSeed===null?0:(_rngSeed>>>0); }
function _rngNext(){ if(_rngSeed===null) return Math.random(); _rngState = (_rngState*1664525 + 1013904223) >>> 0; return _rngState / 4294967296; }
function rand(n){ return Math.floor(_rngNext()*n); }
function rint(a,b){ return a + rand(b-a+1); }
function weightedPick(weightArr){
  const total = weightArr.reduce((s,[v,w])=>s+w,0);
  let r = _rngNext()*total;
  for(const [v,w] of weightArr){ if((r-=w)<0) return v; }
  return weightArr[weightArr.length-1][0];
}

/* ---------- 新手引导气泡（渐进解锁 · 每类一次 · 可关闭） ---------- */
const GUIDES = {
  tag:{t:'词条觉醒', h:'你觉醒了第一条永久词条——增益永久留存，越堆越强！去【角色】→【词条工作台】看看：合成、分解、装备，把词条铸成你的力量。'},
  hub:{t:'万界枢纽', h:'欢迎来到万界枢纽——你的冒险大本营！接取万界任务、装配外挂金手指、打理词条、招募队友、自定义剧本……想怎么玩就怎么玩！'},
  mate:{t:'队友入队', h:'队友入队！他们会用【战技】和【终结技】帮你作战——记得在【角色→队伍】里安排出战，三人小队，所向披靡！'},
  die:{t:'轮回不死', h:'第一轮结束？轮回不是失败，是重来一次的机会——金币、天赋、词条、回响碎片全部带进下一轮，越轮回越强！'},
};
function showGuide(id){
  const g = GUIDES[id]; if(!g) return;
  S._guides = S._guides||[];
  if(S._guides.includes(id)) return;
  S._guides.push(id); saveSave();
  let el = document.getElementById('guide-pop');
  if(!el){ el=document.createElement('div'); el.id='guide-pop'; document.body.appendChild(el); }
  el.innerHTML = '<div class="guide-card"><div class="guide-t">📌 '+g.t+'</div><div class="guide-h">'+g.h+'</div><button class="guide-btn" data-action="closeGuide">知道了</button></div>';
  el.style.display = 'block';
}
function closeGuide(){ const el=document.getElementById('guide-pop'); if(el) el.style.display='none'; }

/* ---------- 碎片烙印 · 永久强化 ---------- */
function markLevel(){ let n=0; if(S.permaStat) for(const k in S.permaStat) n+=S.permaStat[k]; return n; }
function markPermanent(){
  if(S.echoes < 20){ alert('回响碎片不足：需要 20 枚（当前 '+S.echoes+' 枚）。通关世界、击杀敌人、以及每一轮轮回都会攒下碎片。'); return; }
  S.echoes -= 20;
  S.permaStat = S.permaStat||{};
  const keys=['str','agi','int','cha','con','per'];
  const k=keys[rand(keys.length)];
  S.permaStat[k]=(S.permaStat[k]||0)+1; S._permSum=(S._permSum||0)+1;
  saveSave(); renderHub(); updateHUD();
  alert('灵魂烙印加深——'+({str:'力量',agi:'敏捷',int:'智力',cha:'魅力',con:'体质',per:'感知'}[k])+' 永久 +1（轮回不灭）！');
}
function canSynthTag(){ const bag=tagBagList(); return TAG_ORDER.some(g=>bag.filter(t=>t.g===g).length>=3); }
function milestoneText(){
  const n=S.totalRuns||0;
  const left=[5,10,20].filter(x=>n<x);
  return left.length? ('下个里程碑 · 轮回 '+left[0]+' 次（命运点/金币/全属性）') : '轮回满级 · 感谢你的坚持';
}

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ---------- 内心声音（Echo Voice · 借鉴《极乐迪斯科》思维内阁） ---------- */
const ECHO_VOICES = [
  {id:'logic', name:'冷面逻辑', attr:'int', vbonus:4, q:'冷面逻辑',
   desc:'你脑内有个声音永远在拆解利弊：「别急着感动，先算清代价。」', line:'「冷静点——这一步，赢面在谁那边，一目了然。」'},
  {id:'fury', name:'热血心火', attr:'str', vbonus:4, trait:'brave', q:'热血心火',
   desc:'它总在你攥紧拳头时吼出来：「打！怕什么！」', line:'「怕什么，干就完了！」'},
  {id:'mercy', name:'柔软低语', attr:'cha', vbonus:4, trait:'good', q:'柔软低语',
   desc:'它见不得任何人受伤：「帮帮他吧，代价我们来担。」', line:'「他需要帮助——别假装没看见。」'},
  {id:'scheme', name:'棋手低笑', attr:'int', vbonus:3, critN:2, q:'棋手低笑',
   desc:'它总能看到三步之后：「这一局，还有更好的下法。」', line:'「急什么？棋子还没落完。」'},
  {id:'instinct', name:'第六感', attr:'per', vbonus:4, critN:2, q:'第六感',
   desc:'它从不解释，只是提醒：「往左。别问为什么。」', line:'「信我一次，往那边走。」'},
  {id:'echo', name:'回响之忆', attr:'per', vbonus:2, echoFx:1, q:'回响之忆',
   desc:'它是轮回留下的记忆碎片：「这些场景，我好像见过。」', line:'「这一幕……上辈子见过。」'}
];
function voiceById(id){ if(!id) return null; for(const v of ECHO_VOICES) if(v.id===id) return v; return null; }
function rollVoice(){ return ECHO_VOICES[Math.floor(_rngNext()*ECHO_VOICES.length)].id; }

/* ---------- 全局状态 ---------- */
const STORE_KEY = 'echo-city-save-v1';
const S = {
  run:1, echoes:0, totalRuns:0, bestProgress:0, finishedEndings:[],
  hp:0, maxHp:0, mp:0, maxMp:0, gold:0, fate:0, items:[], talents:[],
  level:1, xp:0, cls:null, skills:[], skillPool:[], equip:{weapon:null,armor:null,trinket:null},
  favor:{}, trust:{},
  roster:[], party:[],
  shards:0, _locDone:{}, permaStat:{}, _milestones:[], _guides:[],
  stats:{str:0,agi:0,int:0,cha:0,con:0,per:0}, voice:null, _lastCheck:null, _rerollPending:false, _pendingDice:null, _pendingTransit:null, _rerollCount:0, _critStreak:0, _badStreak:0, _seenNodes:[], _curNode:null, _mood:0, _legacyMood:0, _acts:{comfort:0,smite:0,loot:0}, _memoryVisions:0, _phase:0, _weather:'calm', _codex:{}, _codexLineDone:{},
  flag:{}, nodeId:null, customClasses:[], customSkills:{}, worldsCleared:[], tagBag:[], equippedTags:[], worldStory:{}, storyDone:[], wsVars:{}, aiCleared:[], aiApi:null, surv:null, survBest:{}, survCleared:[]
};
function freshSaveDefault(key){
  const value = _SAVE_DEFAULTS[key];
  if(Array.isArray(value)) return [];
  if(value && typeof value==='object') return {};
  return value;
}
function loadSave(){
  try{
    const raw = storageGet(STORE_KEY);
    const d = raw ? JSON.parse(raw) : null;
    if(d && typeof d==='object' && !Array.isArray(d)){
      for(const k of STATE_KEYS.cross.concat(STATE_KEYS.arena)){
        S[k] = d[k] || freshSaveDefault(k);
      }
    }
  }catch(_){}
  const _ccs=storageGet('echo_custom_classes'); if(_ccs){ try{ S.customClasses=JSON.parse(_ccs)||[]; }catch(_){} }
  const _csk=storageGet('echo_custom_skills'); if(_csk){ try{ S.customSkills=JSON.parse(_csk)||{}; }catch(_){} }
  if(S.cls && !classById(S.cls)){ S.cls=null; }  // 自定义职业资产缺失时自愈，避免渲染崩溃
}
/* ---------- 第四十四轮：存档键显式登记（STATE_KEYS） ----------
   新增需入档的状态字段：必须在 STATE_KEYS 按分组登记，saveSave/loadSave 由清单驱动；
   冒烟断言 assertStateKeys() 校验清单键均在 S 上存在，缺失即报。 */
const STATE_KEYS = {
  cross: ['run','echoes','totalRuns','bestProgress','finishedEndings','permaStat','_milestones','_guides','achievements','voice','favor','trust','_wins','_fumbTotal','_permSum','_runCrits','_codex','_codexLineDone','_deaths','_rerolls','_clsClears','title','_seenNodes','customClasses','customSkills'],
  arena: ['tagBag','equippedTags','worldStory','storyDone','wsVars','aiCleared','survBest','survCleared','quality']
};
const _SAVE_DEFAULTS = { run:1, echoes:0, totalRuns:0, bestProgress:0, finishedEndings:[], permaStat:{}, _milestones:[], _guides:[], achievements:[], voice:null, favor:{}, trust:{}, _wins:0, _fumbTotal:0, _permSum:0, _runCrits:0, _codex:{}, _codexLineDone:{}, _deaths:0, _rerolls:0, _clsClears:{}, title:'', _seenNodes:[], customClasses:[], customSkills:{}, tagBag:[], equippedTags:[], worldStory:{}, storyDone:[], wsVars:{}, aiCleared:[], survBest:{}, survCleared:[], quality:'full' };
function assertStateKeys(){
  const _all = STATE_KEYS.cross.concat(STATE_KEYS.arena);
  return { total: _all.length, missing: _all.filter(k => !(k in S)) };
}
function saveSave(){
  try{
    const _out = {}, _all = STATE_KEYS.cross.concat(STATE_KEYS.arena);
    for(const _k of _all){ _out[_k] = (S[_k] === undefined) ? _SAVE_DEFAULTS[_k] : S[_k]; }
    return storageSet(STORE_KEY, JSON.stringify(_out));
  }catch(_){ return false; }
}
/* ---------- 存档 / 读档（完整状态） ---------- */
const SAVE_PREFIX='echo_city_save_';
function saveSlot(slot){
  try{
    if(!S.cls){ try{ toastBanner('⚠ 尚未入世', '请先选择职业入世后再存档。', '#ffb64d'); }catch(_){}
      return false;
    }
    const snap = JSON.parse(JSON.stringify(S));
    if(snap.nodeId==='save') snap.nodeId = S._returnNode || 'map';
    const info = {
      v:2, t:Date.now(), slot,
      label: (S.cls? classById(S.cls).name : '未选职业')+' · Lv'+S.level,
      sub: (S.run>1? '第'+S.run+'周目 · ':'') + (S.nodeId? locLabel(S.nodeId) : '主菜单'),
      data: snap
    };
    const ok=storageSet(SAVE_PREFIX+slot, JSON.stringify(info));
    if(!ok && !S._storageWarned){ S._storageWarned=true; setTimeout(function(){ try{ toastBanner('⚠ 存储不可用', '本环境禁止本地存储（如无痕模式）——进度仅保存在内存，刷新会丢失。', '#ffb64d'); }catch(_){} }, 60); }
    return true;
  }catch(e){
    if(e && e.name==='QuotaExceededError' && !S._quotaWarned){ S._quotaWarned=true; setTimeout(function(){ try{ toastBanner('⚠ 存档空间不足', '已尽力保存；可清理旧存档或浏览器存储空间。', '#ffb64d'); }catch(_){} }, 60); }
    return false;
  }
}
function locLabel(nid){
  if(nid==='map') return '箱庭地图';
  if(nid==='loc'){ const l=locById(S._location); return l? l.name : '区域'; }
  if(nid==='char') return '角色面板';
  if(nid==='combat') return '战斗中';
  if(NODES[nid]) return NODES[nid].title || nid;
  return nid||'菜单';
}
function hasSlot(slot){ return !!storageGet(SAVE_PREFIX+slot); }
function slotInfo(slot){ try{ return JSON.parse(storageGet(SAVE_PREFIX+slot)); }catch(e){ return null; } }
function deleteSlot(slot){ try{ storageRemove(SAVE_PREFIX+slot); }catch(e){} }

/* ===== 第十九轮：性能与容错（存储兜底/多槽自动存档/战斗日志裁剪/画质档位） ===== */
const AUTO_KEY='echo-city-auto-idx';
/* 战斗日志 DOM 裁剪：仅常驻最近 15 条，更早历史折叠查看（防几十回合后 DOM 爆炸） */
function toggleBattleHist(){
  if(!CB) return;
  CB._showHist=!!CB._showHist;
  const el=$('battle-log'); if(!el) return;
  const log=CB._log||[];
  const hist=log.length-15;
  const btn=hist>0?'<div class="blog-hist" data-action="toggleBattleHist">'+(CB._showHist?'▼ 收起历史':'▲ 查看更早 '+hist+' 条')+'</div>':'';
  el.innerHTML=btn+(CB._showHist? log.join('<br>') : log.slice(-15).join('<br>'));
  el.scrollTop=el.scrollHeight;
}
/* 分级画质：全效 / 精简 / 极速 */
function applyQuality(){
  const q=S.quality||'full';
  try{ document.body.setAttribute('data-q', q); }catch(e){}
}
function cycleQuality(){
  const seq=['full','lite','fast'];
  const q=S.quality||'full';
  S.quality=seq[(seq.indexOf(q)+1)%seq.length];
  applyQuality(); saveSave();
  const nm={full:'全效',lite:'精简',fast:'极速'};
  toastBanner('🎛 画质 · '+nm[S.quality], S.quality==='fast'?'极速模式：所有动画关闭，纯文字瞬间呈现，最适合低配或速刷。':'已切换，动画与特效相应调整。', '#7fe0d0');
  renderTitle();
}
/* 全局错误捕获：记录并温和提示（不弹窗打断） */
window.addEventListener('error', function(e){
  try{
    window._errCount=(window._errCount||0)+1;
    const msg = (e && e.message ? String(e.message) : 'unknown')
      + (e && e.filename ? ' @' + String(e.filename).split('/').pop() + ':' + (e.lineno||'?') : '');
    window._errLog = window._errLog || [];
    window._errLog.push({t:Date.now(), m:msg});
    if(window._errLog.length>20) window._errLog.splice(0, window._errLog.length-20);
    try{ const prev=JSON.parse(storageGet('echo_err_log')||'[]'); prev.push({t:Date.now(), m:msg}); while(prev.length>20) prev.shift(); storageSet('echo_err_log', JSON.stringify(prev)); }catch(_){}
    if(typeof console!=='undefined' && console.error){ try{ console.error('[回响之城·故障]', msg); }catch(_){} }
    if(window._errCount<=3){ setTimeout(function(){ try{ toastBanner('⚠ 游戏遇到小故障 #'+window._errCount, msg.slice(0,72)+'… 已记录，刷新可恢复进度。', '#ffb64d'); }catch(_){} }, 400); }
  }catch(_){}
});
/* 离开提示：进行中误关/误刷给一次确认 */
window.addEventListener('beforeunload', function(e){
  try{
    if(S && S.nodeId && ['title','talent','class','ending'].indexOf(S.nodeId)<0){
      e.preventDefault(); e.returnValue='';
    }
  }catch(_){}
});
/* 多槽自动存档：3 槽循环覆盖 + 保留「auto」为最新，刷新可恢复 */
function autoSave(){
  let idx=0; try{ idx=parseInt(storageGet(AUTO_KEY)||'0',10)||0; }catch(e){}
  storageSet(AUTO_KEY, String(idx+1));
  saveSlot('auto'+(idx%3));
  saveSlot('auto');
  showSaveToast();
}

function loadSlot(slot){
  const info = slotInfo(slot); if(!info || !info.data) return false;
  try{
    const d = info.data;
    if(!d.cls){ try{ toastBanner('⚠ 无效存档', '该存档未选择职业，已忽略。', '#ffb64d'); }catch(_){}
      return false;
    }
    for(const k in S) delete S[k];
    Object.assign(S, d);
    return true;
  }catch(e){ return false; }
}
function resumeFromSave(slot){
  if(!loadSlot(slot)) return false;
  updateHUD();
  const nid = S.nodeId;
  if(nid==='map'||nid==='hub') renderHub();
  else if(nid==='loc'){ const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
  else if(nid==='char') renderChar();
  else if(nid==='combat'){ const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
  else if(NODES[nid]) gotoNode(nid);
  else renderMap();
  return true;
}
function renderSave(){
  S._returnNode = S.nodeId;
  S.nodeId='save';
  updateHUD();
  const v=$('view-save');
  const fmt = t => { if(!t) return '—'; const d=new Date(t); return (d.getMonth()+1)+'月'+d.getDate()+'日 '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
  const slots = [
    ['auto','自动存档'],
    ['slot1','存档位 1'],
    ['slot2','存档位 2'],
    ['slot3','存档位 3']
  ];
  let html = `<div class="panel">
    <div class="scene-chap">回响之城 · 第 ${S.run} 周目</div>
    <div class="scene-title">💾 存档 / 读档</div>
    <div class="scene-tagline">自动存档会在进出地图 / 区域时自动写入；手动存档可以随时保留当前进度。读档后从存档位置继续。</div>
    <div class="save-grid">`;
  slots.forEach(([id,name])=>{
    const info = slotInfo(id);
    const empty = !info;
    html += `<div class="save-slot ${empty?'empty':''}">
      <div class="ss-head"><span class="ss-name">${name}</span><span class="ss-time">${info? fmt(info.t) : '空'}</span></div>
      <div class="ss-label">${info? esc(info.label||'') : '（没有存档）'}</div>
      <div class="ss-sub">${info? esc(info.sub||'') : ''}</div>
      <div class="ss-acts">
        ${id!=='auto'? `<span class="sbtn primary" data-a="save" data-s="${id}">💾 存档</span>`:''}
        ${info? `<span class="sbtn" data-a="load" data-s="${id}">▶ 读取</span>`:''}
        ${id!=='auto'&&info? `<span class="sbtn danger" data-a="del" data-s="${id}">🗑 删除</span>`:''}
      </div>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="save-back"><span class="c-tag">【返回】</span>返回</div>
    </div></div>`;
  v.innerHTML = html;
  showView('save');
  document.querySelectorAll('#view-save [data-a]').forEach(el=>{
    el.onclick=()=>{
      const a=el.dataset.a, s=el.dataset.s;
      if(a==='save'){ saveSlot(s); renderSave(); }
      else if(a==='del'){ deleteSlot(s); renderSave(); }
      else if(a==='load'){
        if(resumeFromSave(s)){ /* 已跳转 */ }
      }
    };
  });
  $('save-back').onclick=()=>{
    const back = S._returnNode;
    if(back==='map') renderMap();
    else if(back==='loc'){ const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
    else if(NODES[back]) gotoNode(back);
    else renderTitle();
  };
  $('view').scrollTop=0; window.scrollTo({top:0});
}
const itemById = id => ITEMS.find(i=>i.id===id);
const skillById = id => SKILLS[id] || (S.customSkills||{})[id];
const classById = id => CLASSES.find(c=>c.id===id) || (S.customClasses||[]).find(c=>c.id===id);
const worldById = id => WORLDS.find(w=>w.id===id);
const teammateById = id => TEAMMATES.find(m=>m.id===id);
function xpNeed(level){ return 50 + level*30; }

/* 队伍：招募 / 上阵切换 */
function recruitTeammate(id){
  const m = teammateById(id); if(!m) return false;
  if(S.roster.includes(id)) return false;
  S.roster.push(id);
  showGuide('mate');
  if(S.party.length<3 && !S.party.includes(id)) S.party.push(id);
  updateHUD();
  return true;
}
function toggleParty(id){
  const m = teammateById(id); if(!m || !S.roster.includes(id)) return;
  const i = S.party.indexOf(id);
  if(i>=0) S.party.splice(i,1);
  else if(S.party.length<3) S.party.push(id);
  updateHUD();
}
/* 队友战斗效果：开场被动（startCombat 调用） */
function applyAllyPassives(){
  S.flag._allyDoubleMp=false; S.flag._allyMit=0; S.flag._allyGold=0;
  if(!S.party.length) return;
  S.party.forEach(id=>{
    const m = teammateById(id); if(!m || !m.onStart) return;
    m.onStart();
  });
  updateHUD();
}
/* 队友每回合效果（endEnemyTurn 调用） */
function allyPerTurn(){
  if(!S.party.length) return;
  let changed=false;
  S.party.forEach(id=>{
    if(CB && CB.team){ const t=teamMember(id); if(t && t.down) return; } // 倒地队友被动失效
    const m = teammateById(id); if(!m || !m.perTurn) return;
    const mpBefore=S.mp; m.perTurn(); if(S.mp!==mpBefore) changed=true;
  });
  if(changed) updateHUD();
}

/* 装备属性合计 */
function equipBonus(){
  const b={str:0,agi:0,int:0,cha:0,con:0,per:0,atk:0,mit:0};
  ['weapon','armor','trinket'].forEach(slot=>{
    const it = S.equip[slot] && itemById(S.equip[slot]);
    if(!it) return;
    if(it.equip){ for(const k in it.equip){ if(k in b) b[k]+=it.equip[k]; } }
    if(it.mit) b.mit += it.mit;
    if(it.atk) b.atk += it.atk;
  });
  return b;
}

/* ---------- 属性 ---------- */
function newStats(){
  const s={};
  s.str=rint(8,12); s.agi=rint(8,12); s.int=rint(8,12);
  s.cha=rint(8,12); s.con=rint(8,12); s.per=rint(8,12);
  return s;
}
function statValue(name){
  if(name==='will') return S.stats.int + Math.floor(S.stats.con/2);
  if(name==='luck') return 0;
  return (S.stats[name]||0) + (equipBonus()[name]||0);
}
/* 天赋判定加成 */
function checkBonus(name){
  let b=0;
  for(const t of S.talents){
    if(t==='eye') b+=10;
    if(t==='echo_mem') b+=15;
    if(name==='cha' && t==='charm') b+=30;
    if(name==='will' && t==='body') b+=15;
  }
  return b;
}
/* 第三十二轮：判定成功率透明化（展示用估算，含动态难度/属性/天赋/词条/环境修正） */
function checkSuccessRate(stat, dc){
  if(dc>500) return 100;
  const effDc = dynDcAdjust(dc);
  const mod = statValue(stat) + checkBonus(stat) + zoneCheckMod();
  const pct = (100 - effDc + mod) + critRange();
  return Math.max(3, Math.min(97, Math.round(pct)));
}
/* 第三十二轮：展开已折叠的已读剧情 */
function unfoldScene(){
  const v=$('view-scene'); const n=NODES[S._curNode];
  if(!v || !n) return;
  const fold=v.querySelector('.story-fold');
  if(!fold) return;
  const st=document.createElement('div');
  st.className='story';
  st.innerHTML=fillText(n.text);
  fold.replaceWith(st);
}
function combatBonus(){
  let b=12;  // 天命加身：基础命中加成
  if(S.talents.includes('wit')) b+=12;
  if(S.talents.includes('eye')) b+=16;
  if(S.items.includes('dagger')) b+=12;
  if(S.items.includes('vision')) b+=14;   // 「神之眼」：元素之力加持攻击判定
  if(S.equip.weapon && itemById(S.equip.weapon).atk) b += itemById(S.equip.weapon).atk;
  return b;
}

/* ---------- 天赋抽取 ---------- */
function pickTalents(){
  const pool = TALENTS.slice();
  const picks=[];
  while(picks.length<3 && pool.length){
    const gi = rand(pool.length);
    picks.push(pool.splice(gi,1)[0]);
  }
  return picks;
}
function applyTalent(t){
  S.talents.push(t.id);
  const m=t.mod;
  if(m.str) S.stats.str+=m.str;
  if(m.maxhp){ S.maxHp+=m.maxhp; S.hp+=m.maxhp; }
  if(m.items){ for(let i=0;i<m.items;i++){ const it=ITEMS[rand(ITEMS.length)]; S.items.push(it.id); } }
  // 天赋品级特色差：低品级容错（开局命运点+1/个）；高品级代价（开局金币-10/个）+ 经验补偿（在 gainXp 生效）
  const _pk = talentGradePerk();
  if(_pk.fateBonus>0) S.fate=(S.fate||0)+_pk.fateBonus;
  if(_pk.goldPenalty>0) S.gold=Math.max(0, S.gold-_pk.goldPenalty);
  S._gradePerkApplied = true;
  if(_pk.hasLow||_pk.hasHigh){
    setTimeout(()=>{ try{
      toastBanner('天赋品级觉醒',
        (_pk.hasLow? ('容错：命运点 +'+_pk.fateBonus+'（D/C 品级）') : '')+
        (_pk.hasLow&&_pk.hasHigh?' ｜ ':'')+
        (_pk.hasHigh? ('高品级代价：开局金币 -'+_pk.goldPenalty+'，经验 +'+Math.round(_pk.expMult*100-100)+'%') : ''),
        '#ffd27a');
    }catch(e){} }, 60);
  }
}
function talentByGrade(g){
  const pool = TALENTS.filter(t=>t.grade===g);
  return pool.length? pool[rand(pool.length)] : TALENTS[rand(TALENTS.length)];
}

/* ---------- 每局初始化 ---------- */
function newRun(){
  S._mood = moodClamp(Math.round((S._legacyMood||0)*0.5)); S._acts = {comfort:0,smite:0,loot:0};
  S._phase = rand(4); S._weather = ['calm','calm','fog','rain'][rand(4)];
  S.stats = newStats();
  if(S.permaStat) for(const k in S.permaStat) S.stats[k]+=(S.permaStat[k]||0);
  if((S.totalRuns||0)>=20 && !(S._milestones||[]).includes('r20')){ S._milestones=S._milestones||[]; S._milestones.push('r20'); for(const k in S.stats) S.stats[k]+=2; }
  S.gold = 40 + (S._keepGold||0); S._keepGold = 0;
  if((S.totalRuns||0)>=10 && !(S._milestones||[]).includes('r10')){ S._milestones=S._milestones||[]; S._milestones.push('r10'); S.gold+=20; }  // 「存档作弊」外挂可把上一局一半金币带进下一轮
  S.fate = Math.min(12, 4 + Math.floor(S.echoes/2) + (S._permFateBonus||0));   // 命运点经济：开局命运点上限 12，防回声碎片无限叠加通胀；轮回目标奖励永久加成
  if((S.totalRuns||0)>=5 && !(S._milestones||[]).includes('r5')){ S._milestones=S._milestones||[]; S._milestones.push('r5'); S.fate+=1; }  // 灵魂烙印越深，降世的底气越足
  S.items = [];
  S.talents = [];
  S.flag = {};
  S._revealed = {};
  S.level = 1; S.xp = 0; S.cls = null;
  S.skills = []; S.skillPool = [];
  S.equip = {weapon:null,armor:null,trinket:null};
  S.worldsCleared = [];
  S.roster = []; S.party = [];
  S.shards = 0; S._locDone = {};
  S.maxHp = 40 + S.stats.con*3;
  S.maxMp = 50 + S.stats.int*3;
  S.hp = S.maxHp; S.mp = S.maxMp;
  S.nodeId = null;
  S.revealedSelf=false;
  S.reEcho=0; S.bp=0;
  S._runGold0=S.gold; S._runEcho0=S.echoes;
  S._runDeath=false; S._rerollsThisRun=0;
}
/* ===== 第三十六轮：开局随机前置见闻（让每局开头的剧情不再复读） ===== */
const OPENING_EVENTS = [
  {id:'c1_open_1', title:'街角收音机', tagline:'周目见闻 · 前置',
   text:'锈红色的晨光里，街角一台摔裂的收音机突然通了电，沙沙的电流声里，传出一段和你嗓音一模一样的独白——是上周目的你，在给这周目的你留话。\n\n“……如果又走到老地方，别急着打。绕一下。墙后面那东西，这次会不一样。”\n\n话音落下，收音机吐出一枚发亮的碎片。',
   mk:t=>[ {text:'拧大音量，听完它',tag:'聆听',kind:'effect',apply:s=>{s.echoes=(s.echoes||0)+1;},goto:t},
           {text:'关掉它，继续赶路',tag:'前行',kind:'next',goto:t} ]},
  {id:'c1_open_2', title:'灰袍人的纸条', tagline:'周目见闻 · 前置',
   text:'灰袍人不知何时站在你三步之外，没等你开口，往你手里塞了一张纸条，便消失在锈红的雾里。\n\n纸条上只有一行字：「这周目的活路，在 {world}。」',
   mk:t=>[ {text:'折好收进怀里',tag:'收下',kind:'effect',apply:s=>{s.fate=Math.min(12,(s.fate||0)+1);},goto:t},
           {text:'揉成团丢掉',tag:'前行',kind:'next',goto:t} ]},
  {id:'c1_open_3', title:'红漆涂鸦', tagline:'周目见闻 · 前置',
   text:'废弃游戏厅的卷帘门上，有人用红漆刷了一行大字——上面写着你上周目的死法和日期，一笔一划都透着熟悉。\n\n就像有人一直在替你记着。',
   mk:t=>[ {text:'盯着看了一会儿',tag:'凝望',kind:'effect',apply:s=>{s.xp=(s.xp||0)+12;},goto:t},
           {text:'用袖子擦掉它',tag:'释然',kind:'effect',apply:s=>{s._acts=s._acts||{comfort:0,smite:0,loot:0};s._acts.comfort=(s._acts.comfort||0)+1;},goto:t} ]},
  {id:'c1_open_4', title:'叼钥匙的猫', tagline:'周目见闻 · 前置',
   text:'路灯下蹲着一只灰毛猫，嘴里叼着一把旧钥匙，眼睛直勾勾地盯着你，尾巴慢悠悠地摇。\n\n它像是专程在等你。',
   mk:t=>[ {text:'跟着它走',tag:'跟随',desc:'说不定有好事（难度 · 有点棘手）',kind:'check',stat:'agi',dc:38,succ:t,fail:t,
             succText:'（1d100+敏捷 判定成功）猫领着你绕进一条死巷，从排水口扒出一件还能用的装备。',
             failText:'猫轻巧地钻进巷子深处，眨眼不见了。你耸耸肩，继续赶路。'},
           {text:'不去追，赶路要紧',tag:'前行',kind:'next',goto:t} ]},
];
function resetRun(){ newRun(); S.run++; checkAchievements(); }

/* ---------- 职业 ---------- */
function applyClass(cid){
  const c = classById(cid); if(!c) return;
  S.cls = cid;
  S.stats.str+=c.str; S.stats.agi+=c.agi; S.stats.int+=c.int;
  S.stats.cha+=c.cha; S.stats.con+=c.con; S.stats.per+=c.per;
  S.maxHp += 10 + c.maxHp*3; S.hp = S.maxHp;
  S.maxMp = 50 + S.stats.int*3; S.mp = S.maxMp;
  S.skillPool = c.pool.slice();
  S.skills = c.skills.slice();
  S.equip.weapon = c.weapon || 'iron_sword'; S.equip.armor = c.armor || 'cloth';
  S.gold += 20;
  S.hp = S.maxHp; S.mp = S.maxMp;  // 满状态入世，开局即巅峰
  if(!S.voice) S.voice = rollVoice();  // 觉醒内心声音
}
function renderClassSelect(){
  S.nodeId='class';
  updateHUD();
  const v=$('view-class');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">轮回历第 ${S.run} 周目 · 入世</div>
      <div class="scene-title">选择你的职业</div>
      <div class="scene-tagline">职业决定初始属性偏向、初始装备，以及可修习的技能</div>
      <div class="story">灵魂烙印已经烙下。\n\n但在踏入这座城之前，你还需要一副“皮囊”和一个“身份”。\n\n系统提示音再次响起：\n\n“检测到灵魂烙印。请选择入世职业——它将决定你在这座城里的战斗方式。”</div>
      <div class="class-cards" id="class-cards"></div>
    </div>`;
  const box=$('class-cards');
  CLASSES.forEach(c=>{
    const card=document.createElement('div');
    card.className='ccard';
    const statDesc = ['力量','敏捷','智力','魅力','体质','感知'].map((k,i)=>{
      const v=[c.str,c.agi,c.int,c.cha,c.con,c.per][i];
      return v? `${k} +${v}` : null;
    }).filter(Boolean).join(' · ');
    card.innerHTML = `
      <div class="cl-name">${esc(c.name)}</div>
      <div class="cl-role">${esc(c.role)}</div>
      <div class="cl-desc">${esc(c.desc)}</div>
      <div class="cl-stat">初始：${esc(statDesc)} ｜ 生命上限 +${c.maxHp}</div>
      <div class="cl-skill">初始技能：${c.skills.map(s=>esc(SKILLS[s].name)).join('、')}</div>`;
    card.onclick=()=>{
      box.querySelectorAll('.ccard').forEach(x=>x.style.borderColor='var(--line)');
      card.style.borderColor='var(--gold)';
      setTimeout(()=>{
        applyClass(c.id);
        updateHUD();
        renderHub();
      }, 450);
    };
    box.appendChild(card);
  });

  (S.customClasses||[]).forEach(c=>{
    const card=document.createElement('div');
    card.className='ccard cc-custom';
    const statDesc = ['力量','敏捷','智力','魅力','体质','感知'].map((k,i)=>{
      const v=[c.str,c.agi,c.int,c.cha,c.con,c.per][i];
      return v? `${k} +${v}` : null;
    }).filter(Boolean).join(' · ');
    card.innerHTML = `
      <div class="cl-name">${esc(c.name)} <span style="font-size:11px;color:var(--cyan)">· 自创</span></div>
      <div class="cl-role">${esc(c.role)}</div>
      <div class="cl-desc">${esc(c.desc)}</div>
      <div class="cl-stat">初始：${esc(statDesc)} ｜ 生命上限 +${c.maxHp}</div>
      <div class="cl-skill">初始技能：${c.skills.map(s=>esc((SKILLS[s]||(S.customSkills||{})[s]||{name:s}).name)).join('、')}</div>`;
    card.onclick=()=>{
      box.querySelectorAll('.ccard').forEach(x=>x.style.borderColor='var(--line)');
      card.style.borderColor='var(--gold)';
      setTimeout(()=>{
        applyClass(c.id);
        updateHUD();
        renderHub();
      }, 450);
    };
    box.appendChild(card);
  });
  const addCard=document.createElement('div');
  addCard.className='ccard cc-add';
  addCard.innerHTML = `
    <div class="cl-name" style="color:var(--gold)">✒ 创建自定义职业</div>
    <div class="cl-role">自命名 · 自定属性 · 自选技能</div>
    <div class="cl-desc">从全技能库（含自创技能）里，铸一个只属于你的身份。创建后永久保留，每轮可选。</div>
    <div class="cl-stat" style="color:var(--cyan)">自由加点 6 点 · 初始技能 1-3 个</div>`;
  addCard.onclick=()=>renderCustomClass();
  box.appendChild(addCard);

  showView('class');
}

/* ---------- 第三十五轮：自定义职业 / 技能工坊 ---------- */
const CUST_STAT_KEYS = ['str','agi','int','cha','con','per'];
const CUST_STAT_NAMES = ['力量','敏捷','智力','魅力','体质','感知'];
function renderCustomClass(){
  S.nodeId='customclass';
  updateHUD();
  const v=$('view-customclass');
  let pts = 6;
  const alloc = {str:0,agi:0,int:0,cha:0,con:0,per:0};
  const picked = [];
  const allSkills = () => Object.keys(SKILLS).concat(Object.keys(S.customSkills||{}));
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">自定义职业 · 工坊</div>
      <div class="scene-title">✒ 创建你的专属职业</div>
      <div class="scene-tagline">自命名、自定属性、自选技能——你说了算。创建后永久保留，供后续周目选用。</div>
      <div class="story">系统提示音响起：\n\n“检测到自定义请求。权限：已授予。\n\n请定义你的职业名、属性倾向与初始技能——这座城，尊重每一个不走寻常路的灵魂。”</div>
      <div style="margin:14px 0 4px"><label>职业名（2-8 字）</label><input id="cc-name" class="tinput" maxlength="8" placeholder="例：铸星者 / 断罪官 / 摆烂王"></div>
      <div style="margin:10px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">属性加点 · 剩余 <b id="cc-pts">6</b> 点（每种上限 4）</div>
      <div id="cc-stats" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">初始技能 · 选 1-3 个（全技能库 · 含自创）<span style="color:var(--ink-dim)">已选 <b id="cc-sel">0</b>/3</span></div>
      <div id="cc-skills" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="cact" style="flex:1" id="cc-save">✒ 创建并入世</button>
        <button class="cact ghost" style="flex:1" data-action="renderClassSelect">返回</button>
      </div>
      <div id="cc-list" style="margin-top:14px"></div>
    </div>`;
  function drawStats(){
    const box=$('cc-stats'); box.innerHTML='';
    CUST_STAT_NAMES.forEach((nm,idx)=>{
      const k=CUST_STAT_KEYS[idx];
      const d=document.createElement('div');
      d.className='cc-stat';
      d.innerHTML = `<span>${nm} <b>${alloc[k]}</b></span><button class="cact sm" data-k="${k}" data-d="-1">−</button><button class="cact sm" data-k="${k}" data-d="1">+</button>`;
      d.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        const kk=b.dataset.k, dd=parseInt(b.dataset.d);
        const next=alloc[kk]+dd;
        if(dd>0 && (pts<=0 || next>4)) return;
        if(dd<0 && next<0) return;
        alloc[kk]=next; pts-=dd;
        $('cc-pts').textContent=pts;
        drawStats();
      });
      box.appendChild(d);
    });
  }
  function drawSkills(){
    const box=$('cc-skills'); box.innerHTML='';
    allSkills().forEach(sid=>{
      const sk = SKILLS[sid] || (S.customSkills||{})[sid];
      const on = picked.indexOf(sid)>=0;
      const d=document.createElement('div');
      d.className='cc-skill'+(on?' on':'');
      d.innerHTML = `<span class="sk-name">${esc(sk.name)}</span><span class="sk-mp">◆ ${sk.mp}</span><span class="sk-desc">${esc(sk.desc)}</span>`;
      d.onclick=()=>{
        const i=picked.indexOf(sid);
        if(i>=0){ picked.splice(i,1); }
        else { if(picked.length>=3){ toastBanner('技能已满', '最多携带 3 个初始技能。', '#ffb64d'); return; } picked.push(sid); }
        $('cc-sel').textContent=picked.length;
        drawSkills();
      };
      box.appendChild(d);
    });
  }
  drawStats(); drawSkills();
  const lst=$('cc-list');
  if((S.customClasses||[]).length){
    lst.innerHTML = '<div style="font-size:12px;color:var(--cyan);margin-bottom:6px">已创建职业</div>' +
      (S.customClasses||[]).map(c=>`<div class="cc-row">${esc(c.name)} · ${esc(c.role)} · ${c.skills.map(x=>esc((SKILLS[x]||(S.customSkills||{})[x]||{name:x}).name)).join('/')} <button class="cact sm" data-action="ccDelete" data-args='${JSON.stringify([c.id])}'>删除</button></div>`).join('');
  }
  $('cc-save').onclick=()=>{
    const nm=$('cc-name').value.trim();
    if(!nm || nm.length<2){ toastBanner('缺职业名', '先给你的职业起个名字（2-8 字）。', '#ffb64d'); return; }
    if(picked.length<1){ toastBanner('没选技能', '至少选 1 个初始技能。', '#ffb64d'); return; }
    const total = CUST_STAT_KEYS.reduce((a,k)=>a+alloc[k],0);
    if(total!==6){ toastBanner('属性点未用完', '把 6 点属性加完再入世。', '#ffb64d'); return; }
    const id = 'cc_' + Date.now().toString(36);
    const role = CUST_STAT_NAMES.map((n,i)=>alloc[CUST_STAT_KEYS[i]]? n+'+'+alloc[CUST_STAT_KEYS[i]] : null).filter(Boolean).join(' ') + ' · 自定义';
    const c = {id, name:nm, role, desc:`由你亲手铸造的专属职业「${nm}」：属性倾向 ${role}，初始技能 ${picked.map(x=>(SKILLS[x]||(S.customSkills||{})[x]||{name:x}).name).join('、')}。`, str:alloc.str, agi:alloc.agi, int:alloc.int, cha:alloc.cha, con:alloc.con, per:alloc.per, maxHp:6, weapon:null, armor:null, skills:picked.slice(0,3), pool:allSkills()};
    S.customClasses = S.customClasses||[]; S.customClasses.push(c);
    try{ storageSet('echo_custom_classes', JSON.stringify(S.customClasses)); }catch(_){}
    toastBanner('职业已创建', `「${nm}」已永久加入职业库，下次轮回也能选。`, '#7ef0c0');
    renderClassSelect();
  };
  showView('customclass');
}
function ccDelete(id){
  S.customClasses = (S.customClasses||[]).filter(c=>c.id!==id);
  try{ storageSet('echo_custom_classes', JSON.stringify(S.customClasses)); }catch(_){}
  renderCustomClass();
}
function renderSkillForge(){
  S.nodeId='skillforge';
  updateHUD();
  const v=$('view-skillforge');
  const tmpls = [
    {t:'atk', n:'攻击', desc:'按属性造成伤害（可选无视防御 / 多段 / 吸血 / 冻结）'},
    {t:'heal', n:'治疗', desc:'回复最大生命的一定比例'},
    {t:'def', n:'护盾', desc:'两回合减伤 60%'},
    {t:'buff', n:'增益', desc:'攻击强化 / 先手 / 必中 / 嘲讽 / 狂暴 之一'}
  ];
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">技能工坊</div>
      <div class="scene-title">🔧 铸一枚属于你的技能</div>
      <div class="scene-tagline">效果模板 + 属性倾向 + 威力档位 → 生成可入库、可携带、可战斗的真实技能。与原生技能同规则。</div>
      <div style="margin:14px 0 4px"><label>技能名（2-8 字）</label><input id="sf-name" class="tinput" maxlength="8" placeholder="例：灭世黄瓜 / 摆烂光环 / 晚安拳"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">效果模板</div>
      <div id="sf-tmpl" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">属性倾向</div>
      <div id="sf-attr" style="display:flex;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">威力档位</div>
      <div id="sf-pow" style="display:flex;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">特殊效果</div>
      <div id="sf-extra" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div id="sf-preview" style="margin-top:14px"></div>
      <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="cact" style="flex:1" id="sf-save">🔧 铸就技能</button>
        <button class="cact ghost" style="flex:1" data-action="renderHub">返回</button>
      </div>
      <div id="sf-list" style="margin-top:14px"></div>
    </div>`;
  let tmpl='atk', attr='str', pow=1;
  const EXTRA_ATK=[{k:'arm',n:'无视防御',d:'穿透防御'},{k:'multi',n:'多段',d:'伤害分 2 段'},{k:'vamp',n:'吸血',d:'造成伤害 20% 回血'},{k:'freeze',n:'冻结',d:'30% 概率冻结一回合'}];
  const EXTRA_BUFF=[{k:'atkup',n:'攻击强化',d:'攻击力 +50%，2 回合'},{k:'haste',n:'先手',d:'本回合先手，闪避 +30'},{k:'aim',n:'必中',d:'下一次攻击必定命中'},{k:'taunt',n:'嘲讽',d:'下回合受击伤害 -40%'},{k:'rage',n:'狂暴',d:'暴击率 +50%，2 回合'}];
  let extraAtk={}, buffK='atkup';
  const ATTRS=[['str','力量'],['agi','敏捷'],['int','智力']];
  const POWS=[[0,'轻 · 1.0 倍',1],[1,'中 · 1.5 倍',1.5],[2,'重 · 2.0 倍',2]];
  function drawTmpl(){
    const box=$('sf-tmpl'); box.innerHTML='';
    tmpls.forEach(t=>{
      const d=document.createElement('div');
      d.className='cc-skill'+(tmpl===t.t?' on':'');
      d.innerHTML = `<span class="sk-name">${t.n}</span><span class="sk-desc">${t.desc}</span>`;
      d.onclick=()=>{ tmpl=t.t; drawTmpl(); drawExtra(); drawPrev(); };
      box.appendChild(d);
    });
  }
  function drawAttr(){
    const box=$('sf-attr'); box.innerHTML='';
    ATTRS.forEach(a=>{
      const d=document.createElement('div');
      d.className='cc-skill'+(attr===a[0]?' on':'');
      d.innerHTML = `<span class="sk-name">${a[1]}</span>`;
      d.onclick=()=>{ attr=a[0]; drawAttr(); drawPrev(); };
      box.appendChild(d);
    });
  }
  function drawPow(){
    const box=$('sf-pow'); box.innerHTML='';
    POWS.forEach(p=>{
      const d=document.createElement('div');
      d.className='cc-skill'+(pow===p[2]?' on':'');
      d.innerHTML = `<span class="sk-name">${p[2]}</span>`;
      d.onclick=()=>{ pow=p[2]; drawPow(); drawPrev(); };
      box.appendChild(d);
    });
  }
  function drawExtra(){
    const box=$('sf-extra'); if(!box) return;
    box.innerHTML='';
    if(tmpl==='atk'){
      EXTRA_ATK.forEach(e=>{
        const d=document.createElement('div');
        d.className='cc-skill'+(extraAtk[e.k]?' on':'');
        d.innerHTML = `<span class="sk-name">${e.n}</span><span class="sk-desc">${e.d}</span>`;
        d.onclick=()=>{ extraAtk[e.k]=!extraAtk[e.k]; drawExtra(); drawPrev(); };
        box.appendChild(d);
      });
    } else if(tmpl==='buff'){
      EXTRA_BUFF.forEach(e=>{
        const d=document.createElement('div');
        d.className='cc-skill'+(buffK===e.k?' on':'');
        d.innerHTML = `<span class="sk-name">${e.n}</span><span class="sk-desc">${e.d}</span>`;
        d.onclick=()=>{ buffK=e.k; drawExtra(); drawPrev(); };
        box.appendChild(d);
      });
    }
  }
  function drawPrev(){
    const nm=$('sf-name') ? ($('sf-name').value.trim() || '未命名') : '未命名';
    let desc;
    if(tmpl==='atk'){ const pa=ATTRS.find(a=>a[0]===attr)[1]; desc=`${pow} 倍${pa}伤害（自创）`; }
    else if(tmpl==='heal'){ desc=`回复 ${Math.round([0.35,0.5,0.65][POWS.findIndex(p=>p[2]===pow)]*100)}% 生命上限（自创）`; }
    else if(tmpl==='def'){ desc='获得护盾，两回合减伤 60%（自创）'; }
    else { const bd={atkup:'攻击力 +50%，持续 2 回合',haste:'本回合先手，闪避 +30',aim:'下一次攻击必定命中',taunt:'下回合受击伤害 -40%',rage:'暴击率 +50%，持续 2 回合'}[buffK]; desc='增益：'+(bd||'攻击强化')+'（自创）'; }
    const mp = tmpl==='atk' ? Math.round(8+pow*6) : tmpl==='heal' ? Math.round(12+pow*5) : 10;
    $('sf-preview').innerHTML = `<div class="cc-row">预览：<b>${esc(nm)}</b> · ◆${mp} · ${esc(desc)}</div>`;
  }
  drawTmpl(); drawAttr(); drawPow(); drawExtra(); drawPrev();
  $('sf-name').addEventListener('input', drawPrev);
  const ck=Object.keys(S.customSkills||{});
  const lst=$('sf-list');
  if(ck.length){
    lst.innerHTML = '<div style="font-size:12px;color:var(--cyan);margin-bottom:6px">已铸技能</div>' +
      ck.map(id=>{ const sk=S.customSkills[id]; return `<div class="cc-row">${esc(sk.name)} · ◆${sk.mp} · ${esc(sk.desc)} <button class="cact sm" data-action="sfDelete" data-args='${JSON.stringify([id])}'>删除</button></div>`; }).join('');
  }
  $('sf-save').onclick=()=>{
    const nm=$('sf-name').value.trim();
    if(!nm || nm.length<2){ toastBanner('缺技能名', '给你的技能起个名字（2-8 字）。', '#ffb64d'); return; }
    const id='cs_'+Date.now().toString(36);
    let sk;
    if(tmpl==='atk'){
      const ex=[];
      if(extraAtk.arm) ex.push('无视防御');
      if(extraAtk.multi) ex.push('多段');
      if(extraAtk.vamp) ex.push('吸血');
      if(extraAtk.freeze) ex.push('冻结');
      sk = {name:nm, type:'atk', mp:Math.round(8+pow*6), power:pow, desc:`${pow} 倍${ATTRS.find(a=>a[0]===attr)[1]}伤害${ex.length?'（'+ex.join('、')+'）':''}的自创技能`};
      if(attr==='int') sk.int=true;
      if(extraAtk.arm) sk.arm=true;
      if(extraAtk.multi) sk.hits=2;
      if(extraAtk.vamp) sk.lifesteal=true;
      if(extraAtk.freeze) sk.freeze=true;
    } else if(tmpl==='heal'){
      const hv=[0.35,0.5,0.65][POWS.findIndex(p=>p[2]===pow)];
      sk = {name:nm, type:'heal', mp:Math.round(12+pow*5), heal:hv, desc:`回复 ${Math.round(hv*100)}% 生命上限的自创技能`};
    } else if(tmpl==='def'){
      sk = {name:nm, type:'def', mp:10, guard:true, desc:'获得护盾，接下来两回合减伤 60%（自创）'};
    } else {
      const bk = buffK;
      const bd = {atkup:'攻击力 +50%，持续 2 回合', haste:'本回合先手，闪避 +30', aim:'下一次攻击必定命中', taunt:'下回合受击伤害 -40%', rage:'暴击率 +50%，持续 2 回合'}[bk];
      sk = {name:nm, type:'buff', mp:10, desc:`增益：${bd||'攻击强化'}（自创）`};
      sk[bk]=true;
    }
    S.customSkills = S.customSkills||{}; S.customSkills[id]=sk;
    if(!S.skillPool.includes(id)) S.skillPool.push(id);
    try{ storageSet('echo_custom_skills', JSON.stringify(S.customSkills)); }catch(_){}
    toastBanner('技能已铸', `「${nm}」已永久加入技能库，可用于自定义职业。`, '#7ef0c0');
    renderSkillForge();
  };
  showView('skillforge');
}
function sfDelete(id){
  delete S.customSkills[id];
  try{ storageSet('echo_custom_skills', JSON.stringify(S.customSkills)); }catch(_){}
  renderSkillForge();
}

/* ---------- 经验 / 升级 ---------- */
function gainXp(amount){
  if(hasBooster('exp')) amount = Math.floor(amount*2);  // 「升级加速」外挂：经验 +100%
  if(S._gradePerkApplied) amount = Math.round(amount * talentGradePerk().expMult);  // 高品级天赋：经验 +15%/个（代价的补偿）
  if(S._permXp) amount = Math.round(amount * (1 + S._permXp));  // 轮回目标奖励：经验 +10%
  S.xp += amount;
  let ups=0;
  const learned=[];
  const breakthrough=[];
  while(S.xp >= xpNeed(S.level)){
    S.xp -= xpNeed(S.level);
    S.level++;
    ups++;
    const keys=['str','agi','int','cha','con','per'];
    keys.forEach(k=>S.stats[k] += 2);
    S.maxHp += 15; S.hp += 15;
    S.maxMp += 8;  S.mp += 8;
    // 境界突破 · 必抽一条永久词条（《高武：肉鸽词条》——增益永久留存，数值炸穿）
    const tg = grantBreakthroughTag();
    if(tg) breakthrough.push(tg);
    // 升级可学一个职业池中的新技能
    const c = classById(S.cls);
    if(c){
      const can = c.pool.filter(s=>!S.skillPool.includes(s));
      if(can.length){ const ns = can[rand(can.length)]; S.skillPool.push(ns); learned.push(SKILLS[ns].name); }
    }
  }
  updateHUD();
  if(ups>0){
    let html = `<div class="levelup"><div class="lu-title">✦ 等级提升 → Lv.${S.level}</div>`;
    html += `<div class="lu-sub">全属性 +2 · 生命上限 +15 · 法力上限 +8</div>`;
    if(breakthrough.length) html += `<div class="lu-skill" style="color:#ffd700">⚡ 境界突破 · 觉醒词条：${breakthrough.join('、')}</div>`;
    if(learned.length) html += `<div class="lu-skill">习得新技能：${learned.join('、')}（可在「角色」面板更换携带）</div>`;
    html += `<div class="choices" style="margin-top:12px"><div class="choice" id="lu-close" style="text-align:center">收下</div></div></div>`;
    const wrap=document.createElement('div'); wrap.innerHTML=html;
    const lu = wrap.firstChild;
    document.body.appendChild(lu);
    $('lu-close').onclick=()=>{ lu.remove(); };
  }
}

/* ---------- 背包 / 装备 / 道具 ---------- */
function addItem(id, n){
  n = n||1;
  for(let i=0;i<n;i++) S.items.push(id);
  updateHUD();
}
function removeItemAt(idx){ S.items.splice(idx,1); updateHUD(); }
function countItem(id){ return S.items.filter(i=>i===id).length; }
function equipSlot(itemId){
  const it = itemById(itemId); if(!it||!(it.type==='weapon'||it.type==='armor'||it.type==='trinket')) return;
  // 若背包里已有同槽装备，先回收再换上
  const slot = it.type;
  if(S.equip[slot]){
    const old = S.equip[slot];
    S.equip[slot]=null;
    if(!S.items.includes(old)) S.items.push(old);
  }
  S.equip[slot]=itemId;
  const idx = S.items.indexOf(itemId);
  if(idx>=0) S.items.splice(idx,1);
  S.maxHp = Math.max(S.maxHp, 20 + S.stats.con*2);
  if(S.hp>S.maxHp) S.hp=S.maxHp;
  updateHUD();
}
function unequipSlot(slot){
  if(!S.equip[slot]) return;
  S.items.push(S.equip[slot]);
  S.equip[slot]=null;
  updateHUD();
}
function useItem(itemId){
  const it = itemById(itemId);
  if(!it) return false;
  if(it.type==='consumable'){
    if(it.use==='heal'){ S.hp=Math.min(S.maxHp,S.hp+it.val); }
    else if(it.use==='mp'){ S.mp=Math.min(S.maxMp,S.mp+it.val); }
    else if(it.use==='fate'){ S.fate+=it.val; }
    else if(it.use==='reveal'){
      const _n = S.nodeId && NODES[S.nodeId];
      const hasHidden = _n && (_n.choices||[]).some(c=>c.hidden);
      if(!hasHidden){ toastBanner('记忆卡','当前场景没有隐藏选项可揭示，先留着。','#7fe0d0'); return false; }
      S._revealed = S._revealed||{};
      S._revealed[S.nodeId] = true;
      toastBanner('记忆卡生效','「？？？？」的选项，浮现了出来。','#ffb64d');
      updateHUD();
      if(NODES[S.nodeId]) renderScene(NODES[S.nodeId]);
    }
    const idx = S.items.indexOf(itemId);
    if(idx>=0) S.items.splice(idx,1);
    updateHUD();
    return true;
  }
  return false;
}

/* ---------- 文本填充 ---------- */
function fillText(t){
  let h = esc(t);
  h = h.split('{run}').join(S.run);
  h = h.split('{shards}').join(String(S.shards||0));
  h = h.split('{gold}').join(String(S.gold||0));
  h = h.split('{worlds}').join(String((S.worldsCleared||[]).length));
  h = h.split('{deaths}').join(String(S._deaths||0));
  h = h.split('{rerolls}').join(String(S._rerolls||0));
  h = h.split('{title}').join(esc(S.title||'无名旅者'));
  h = h.split('{hp}').join(String(Math.max(0,S.hp))+'/'+String(S.maxHp));
  h = h.split('{talents}').join(S.talents.map(id=>{
    const t=TALENTS.find(x=>x.id===id); return `「${t.name}」`; }).join('　'));
  h = h.replace(/\{echo\}([\s\S]*?)\{\/echo\}/g,'<span class="echo">$1</span>');
  h = h.replace(/\{mind\}([\s\S]*?)\{\/mind\}/g,'<em class="mind">$1</em>');
  h = h.replace(/\{hl\}([\s\S]*?)\{\/hl\}/g,'<span class="hl">$1</span>');
  h = h.replace(/\{hlr\}([\s\S]*?)\{\/hlr\}/g,'<span class="hlr">$1</span>');
  h = h.replace(/\{hlc\}([\s\S]*?)\{\/hlc\}/g,'<span class="hlc">$1</span>');
  h = h.replace(/\{echo\}/g,'<span class="echo">').replace(/\{\/echo\}/g,'</span>');
  return h;
}
function showView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const v = $('view-'+name); if(v) v.classList.add('active');
  /* 框架统一：每次切换视图回到顶部，保证浏览位置可预期 */
  if(v) v.scrollTop = 0;
  window.scrollTo(0,0);
}
function updateHUD(){
  const hud=$('hud'); hud.classList.add('on');
  $('hud-hp').textContent = Math.max(0,S.hp)+'/'+S.maxHp;
  const f=$('hud-hpbar'); f.style.width = Math.max(0,S.hp/S.maxHp*100)+'%';
  f.classList.toggle('low', S.hp/S.maxHp<0.3);
  $('hud-mp').textContent = Math.max(0,S.mp)+'/'+S.maxMp;
  const mf=$('hud-mpbar'); mf.style.width = Math.max(0,S.mp/S.maxMp*100)+'%';
  $('hud-lv').textContent = S.level + (S.cls? ' · '+classById(S.cls).name : '');
  $('hud-run').textContent = S.run;
  const nn = S.nodeId && NODES[S.nodeId];
  $('hud-chap').textContent = nn ? nn.chap : (S.nodeId==='combat'?'战斗':(S.nodeId==='operation'?'箱庭探索':(S.nodeId==='worlds'?'任务板':(S.nodeId==='char'?'角色':(S.nodeId==='map'?'箱庭地图':(S.nodeId==='loc'?(locById(S._location)||{}).name:'—'))))));
  $('hud-fate').textContent = '◆ '+S.fate;
  $('hud-echo').textContent = '◈ '+S.echoes;
  $('hud-gold').textContent = '◎ '+S.gold;
  const invBtn=$('btn-inv');
  invBtn.onclick = ()=>{
    if(S.nodeId==='char'){ closeChar(); return; }
    if(S.nodeId && S.nodeId!=='title') renderChar();
  };
  const mapBtn=$('btn-map');
  mapBtn.onclick = ()=>{
    if(S.nodeId==='map' || S.nodeId==='hub'){ return; }
    if(S.nodeId && S.nodeId!=='title') renderHub();
  };
  const qBtn=$('btn-quest');
  if(qBtn){ qBtn.onclick=()=>{ if(S.nodeId && S.nodeId!=='title') renderQuest(); }; }
  checkQuestAuto();
}

/* ---------- 骰子系统（安科） ---------- */
function roll100(){ return rand(100)+1; }
function critRange(){ return (S.talents.includes('fate')?12:8) + (hasTagFx('crit')?6:0) + (hasTagFx('luck')?6:0) + (hasTagFx('omni')?2:0); }

/* ===== 第十八轮：骰子彩蛋 / 成就图鉴 / 战斗倍速 ===== */
const ACHIEVEMENTS = [
  {id:'first-blood', n:'初试锋芒', d:'首次赢得一场战斗胜利', echo:2},
  {id:'first-world', n:'破界初旅', d:'首次通关一个世界', echo:5},
  {id:'world-3', n:'三界行者', d:'累计通关 3 个世界', echo:10},
  {id:'world-10', n:'万界之主', d:'累计通关 10 个世界', echo:20},
  {id:'run-1', n:'初入轮回', d:'完成第一次轮回', echo:3, fate:1},
  {id:'gold-500', n:'万贯家财', d:'金币达到 500', echo:5},
  {id:'tags-5', n:'词条收藏家', d:'词条背包拥有 5 个词条', echo:5},
  {id:'crit-3', n:'欧皇附体', d:'连续掷出 3 次大成功', fate:2},
  {id:'fumb-5', n:'非酋见证', d:'累计遭遇 5 次大失败', fate:2},
  {id:'perma-10', n:'烙印初成', d:'碎片烙印累计 +10 全属性', echo:8},
  // —— 困难档（高奖励 · 紫色）——
  {id:'deathless-run', n:'一命通关', d:'单局 0 死亡通关一个世界', echo:15, fate:2, tier:2, title:'无伤轮回者'},
  {id:'dgrade-clear', n:'白手起家', d:'使用 D/C 级天赋通关一个世界', echo:12, fate:2, tier:2},
  {id:'solo-3', n:'独行侠', d:'单职业累计通关 3 个世界', echo:15, tier:2},
  {id:'world-20', n:'寰宇征服', d:'累计通关 20 个世界', echo:30, tier:2, title:'万界归宗'},
  {id:'gold-2000', n:'富可敌国', d:'金币达到 2000', echo:10, tier:2},
  {id:'nofate-1', n:'顺天而行', d:'全程不用重掷通关一个世界', echo:20, fate:3, tier:2, title:'顺天者'},
  // —— 隐藏档（彩蛋 · 金色）——
  {id:'fumb-streak', n:'三连非酋', d:'连续 3 次大失败（非酋的慰藉）', fate:3, tier:3, title:'非酋之王'},
  {id:'reroll-30', n:'命运拨弄者', d:'累计重掷 30 次命运', echo:15, fate:2, tier:3, title:'时间线拧麻花大师'},
];
function achDone(id){ return (S.achievements||[]).includes(id); }
function toastBanner(title, desc, color){
  let el=document.getElementById('ach-toast');
  if(!el){ el=document.createElement('div'); el.id='ach-toast'; document.body.appendChild(el); }
  el.innerHTML='<div class="at" style="border-color:'+(color||'#7fe0d0')+'"><div class="at-t">'+esc(title)+'</div><div class="at-d">'+esc(desc)+'</div></div>';
  el.classList.add('show');
  clearTimeout(el._t); el._t=setTimeout(function(){ el.classList.remove('show'); }, 3200);
}
function grantAch(id){
  if(!S.achievements) S.achievements=[];
  if(S.achievements.includes(id)) return;
  const a=ACHIEVEMENTS.find(function(x){ return x.id===id; }); if(!a) return;
  S.achievements.push(id);
  if(a.echo) S.echoes+=a.echo;
  if(a.fate) S.fate+=a.fate;
  if(a.title) S.title=a.title;   // 称号系统：解锁即佩戴（后解锁覆盖，取最新成就称号）
  saveSave(); updateHUD();
  let rw=''; if(a.echo) rw+='回响碎片 +'+a.echo+' '; if(a.fate) rw+='命运点 +'+a.fate;
  toastBanner('🏆 成就解锁 · '+a.n, a.d+(rw? '（'+rw+'）':''));
}
function checkAchievements(){
  if(!S) return;
  if((S._wins||0)>=1) grantAch('first-blood');
  if((S.worldsCleared||[]).length>=1) grantAch('first-world');
  if((S.worldsCleared||[]).length>=3) grantAch('world-3');
  if((S.worldsCleared||[]).length>=10) grantAch('world-10');
  if((S.totalRuns||0)>=1) grantAch('run-1');
  if(S.gold>=500) grantAch('gold-500');
  if((S.tagBag||[]).length>=5) grantAch('tags-5');
  if((S._fumbTotal||0)>=5) grantAch('fumb-5');
  if((S._permSum||0)>=10) grantAch('perma-10');
}
function renderAchievements(){
  S._returnNode=S.nodeId; S.nodeId='ach'; updateHUD();
  checkAchievements();
  const v=$('view-char');
  let html=`<div class="panel">
    <div class="scene-chap">图鉴 · 第 ${S.run} 周目</div>
    <div class="scene-title">万界图鉴 · 成就</div>
    <div class="scene-tagline">每一步都算数——战斗、探索、骰运、轮回，都会在这里留下痕迹。达成成就领取回响碎片与命运点。</div>
    <div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px">已解锁 ${(S.achievements||[]).length}/${ACHIEVEMENTS.length}</div>
    <div class="ach-grid">`;
  ACHIEVEMENTS.forEach(function(a){
    const done=achDone(a.id);
    let rw=''; if(a.echo) rw+='碎片 +'+a.echo+' '; if(a.fate) rw+='命运 +'+a.fate;
    const tierTxt = a.tier===3?'<span class="a-tier a-tier-h">隐藏</span>':a.tier===2?'<span class="a-tier a-tier-d">困难</span>':'';
    html+=`<div class="ach-card${done?' a-on':''}${a.tier===3?' a-hide':a.tier===2?' a-hard':''}">${done?'🏆':'🔒'}${tierTxt}<div class="a-n">${esc(a.n)}</div><div class="a-d">${esc(a.d)}</div><div class="a-r">${rw}</div>${done?'<div class="a-ok">已达成</div>':''}</div>`;
  });
  html+=`</div>
    <div class="choices"><div class="choice" id="ach-close"><span class="c-tag">【返回】</span>返回</div></div>
  </div>`;
  v.innerHTML=html; showView('char');
  $('ach-close').onclick=function(){ closeChar(); };
}
/* 骰子彩蛋：连续大成功 → 天选之人；连续大失败 → 非酋的慰藉 */
function diceEaster(kind){
  if(kind==='crit'){
    S._critStreak=(S._critStreak||0)+1; S._fumbStreak=0; S._runCrits=(S._runCrits||0)+1;
    if(S._critStreak>=3){
      S._critStreak=0; grantAch('crit-3');
      const pool=TAG_POOL.filter(function(t){ return t.g==='A'||t.g==='S'; });
      if(pool.length){ const t=pool[rand(pool.length)]; S.tagBag=S.tagBag||[]; S.tagBag.push(t.id);
        toastBanner('🎰 天选之人！', '三连大成功！系统被你的欧气震得说不出话，随手甩出一枚「'+t.n+'」塞进你的词条背包，还多给了 1 点命运点。', '#ffb64d');
        S.fate=(S.fate||0)+1; saveSave(); updateHUD(); }
    }
  } else if(kind==='fumb'){
    S._fumbStreak=(S._fumbStreak||0)+1; S._critStreak=0; S._fumbTotal=(S._fumbTotal||0)+1;
    if(S._fumbStreak>=3){
      S._fumbStreak=0;
      grantAch('fumb-streak');   // 第三十一轮：隐藏成就「三连非酋」
      S._consolation=true; S.echoes=(S.echoes||0)+2; saveSave(); updateHUD();
      toastBanner('😢 非酋的慰藉', '三连大失败，连系统都看不下去了——硬塞给你一颗「下次判定必定大成功」的后悔药，外加 2 枚回响碎片压压惊。', '#7fe0d0');
      checkAchievements();
    }
  }
}
/* 战斗连打倍速切换：1x → 2x → 3x */
function combatSpeedToggle(){
  if(!CB) return;
  const r=[1,2,3];
  const i=r.indexOf(CB._speed||1);
  CB._speed=r[(i+1)%r.length];
  if(CB.auto){ clearInterval(CB._autoTimer); CB._autoTimer=setInterval(combatAutoStep, Math.round(300/(CB._speed||1))); }
  combatLog('—— 连打速度已切到 '+CB._speed+'x'+(CB._speed>1?'（眼睛要跟不上啦）':'（养生模式，稳稳地打）'), 'ok');
  renderCombat();
}

function runCheck(stat, dc, label){
  if(S._consolation){ S._consolation=false; const _c=critRange(); return {stat:stat,dc:dc,label:label,roll:Math.max(1,_c),mod:0,total:999,crit:true,fumb:false,success:true,rerolled:false,consoled:true}; }
  /* 动态仁慈：连续失败悄悄降难度、连续成功略升、三次失败赠一次免费重掷（不提示，保持命运感） */
  S._checkHist = S._checkHist||{};
  const key = String(label)+'|'+dc;
  const h = S._checkHist[key] || {fail:0, succ:0};
  let effDc = dynDcAdjust(dc);
  if(h.fail>=2) effDc -= 5;
  if(h.fail>=4) effDc -= 5;
  if(h.succ>=3 && dc>=50) effDc += 3;
  let roll = roll100();
  let rerolled=false;
  if(roll>=98 && S.talents.includes('fate')){ rerolled=true; roll=roll100(); }
  const crit = roll<=critRange();
  const fumb = roll>=98;  // 天命护体：大失败只余 2%
  const mod = statValue(stat) + checkBonus(stat) + zoneCheckMod();
  const total = roll + mod;
  let success = crit ? true : (total>=effDc);
  if(!success && !crit && h.fail>=3 && !rerolled && !fumb){
    // 免费重掷（仁慈）：连续 3 次败在同一判定后，命运拉你一把
    rerolled=true;
    roll=roll100();
    const c2 = roll<=critRange();
    const f2 = roll>=98;
    const t2 = roll + mod;
    const s2 = c2 ? true : (t2>=effDc);
    h.fail = 0; h.succ = s2 ? h.succ+1 : 0;
    S._checkHist[key]=h;
    return {stat,dc:effDc,label,roll,mod,total:t2,crit:c2,fumb:f2,success:s2,rerolled,mercy:true};
  }
  if(success){ h.succ++; h.fail=0; } else { h.fail++; h.succ=0; }
  S._checkHist[key]=h;
  return {stat,dc:effDc,label,roll,mod,total,crit,fumb,success,rerolled};
}

/* ===== 键盘快捷键（第十七轮 · 不打断沉浸的高效操作） =====
   剧情：空格/回车继续 · 1-9 快速选选项
   战斗：Q 普攻 · E 终结技 · 1/2/3 技能
   全局：B 角色/背包 · M 枢纽地图 · Esc 关闭引导 */
document.addEventListener('keydown', function(e){
  const t = e.target;
  if(t && (t.tagName==='INPUT' || t.tagName==='TEXTAREA' || t.isContentEditable)) return;
  const cv = document.getElementById('view-combat');
  const inCombat = cv && cv.classList.contains('active');
  const k = e.key;
  if(inCombat){
    if(k==='q'||k==='Q'){ const a=document.querySelector('#combat-actions .cact'); if(a){e.preventDefault(); a.click();} return; }
    if(k==='e'||k==='E'){ const a=[...document.querySelectorAll('#combat-actions .cact')].find(x=>(x.textContent||'').includes('终结技')); if(a){e.preventDefault(); a.click();} return; }
    if(/^[1-3]$/.test(k)){ const sk=document.querySelectorAll('#skill-grid .skill-card'); const i=parseInt(k)-1; if(sk[i] && !sk[i].classList.contains('locked')){e.preventDefault(); sk[i].click();} return; }
    return;
  }
  if(/^[1-9]$/.test(k)){
    const box=document.getElementById('scene-choices') || document.querySelector('.view.active .choices');
    if(box){ const opts=box.querySelectorAll('.choice'); const i=parseInt(k)-1; if(opts[i]){e.preventDefault(); opts[i].click();} }
    return;
  }
  if(k===' '||k==='Enter'){
    const btns=document.querySelectorAll('.view.active .choice');
    let done=false;
    for(const b of btns){
      const txt=b.textContent||''; const id=b.id||'';
      if(id.indexOf('continue')>=0 || id.indexOf('next')>=0 || id.indexOf('accept')>=0 || txt.indexOf('继续')>=0){ e.preventDefault(); b.click(); done=true; break; }
    }
    if(!done && btns.length===1){ e.preventDefault(); btns[0].click(); }
    return;
  }
  if(k==='Escape'){ closeGuide(); return; }
  const nid = (typeof S!=='undefined' && S && S.nodeId) ? S.nodeId : '';
  const busy = ['title','talent','class','ending'].indexOf(nid)>=0;
  if(busy) return;
  if(k==='b'||k==='B'){ e.preventDefault(); renderChar(); return; }
  if(k==='m'||k==='M'){ e.preventDefault(); renderHub(); return; }
});

/* 自动存档提示：进度已保存（节流 3 秒，避免连续闪烁） */
function showSaveToast(){
  const now=Date.now();
  if(S._lastSaveToast && now-S._lastSaveToast<3000) return;
  S._lastSaveToast=now;
  let el=document.getElementById('save-toast');
  if(!el){ el=document.createElement('div'); el.id='save-toast'; el.innerHTML='<div class="st"><span class="st-ico"></span>进度已保存</div>'; document.body.appendChild(el); }
  el.classList.add('show');
  clearTimeout(el._t);
  el._t=setTimeout(function(){ el.classList.remove('show'); }, 1100);
}

function diceLog(res){
  const e=$('dice-log'); if(!e) return;
  let line = `【骰】${res.label}｜1d100 = ${res.roll}`;
  if(res.mod!==0) line += ` ${res.mod>0?'+':''}${res.mod}`;
  line += ` = ${res.total} ／ 难度 ${res.dc}`;
  let cls='ok';
  if(res.crit){ line += '　大成功！'; cls='crit'; }
  else if(res.fumb){ line += '　大失败！'; cls='fumb'; }
  else if(res.success){ line += '　判定成功'; }
  else { line += '　判定失败'; cls='fumb'; }
  if(res.rerolled) line += '（天命之子·自动重掷）';
  e.innerHTML = `<span class="${cls}">${line}</span>`;
  e.classList.add('show');
  S._pendingDice = `<span class="${cls}">${line}</span>`;
}

/* ---------- 节点渲染 ---------- */
function gotoNode(id){
  if(id==='death'){ showDeathSettlement(); return; }
  if(id==='__map__'){ renderMap(); return; }
  if(id==='__loc__'){ const l=locById(S._locReturn||S._location); if(l){ renderLocation(l); return; } renderMap(); return; }
  const n = NODES[id];
  if(!n){ renderTitle(); return; }
  // 节点到达钩子
  if(NODE_ARRIVAL[id]) NODE_ARRIVAL[id]();
  S.nodeId = id;
  updateHUD();
  renderScene(n);
}

/* ===== 第二十轮：跨周目态度系统（执念生成回响·轮回承载未竟） ===== */
function npcTouch(key, fav, tr){ S.favor[key]=(S.favor[key]||0)+(fav||0); S.trust[key]=(S.trust[key]||0)+(tr||0); }
function npcTier(key){
  const t=S.trust[key]||0, run=S.run||1;
  if(t>=25 || run>=10) return 4;  // 宿命
  if(t>=12 || run>=5) return 3;   // 熟稔
  if(t>=4  || run>=2) return 2;   // 既视感
  return 1;                        // 陌生试探
}
function npcName(key, tier){
  const nm={linwan:['那团回响','那个女孩','林晚','那个傻姑娘'], merchant:['灰袍人','那个商人','老灰','老家伙'], cat:['那只猫','那只老猫','老猫','城主猫']}[key]||['它','它','它','它'];
  return nm[tier-1]||nm[0];
}
let CORNER_BASE=null;
function patchCorner(){
  const n=NODES['c1_e1a']; if(!n) return;
  if(!CORNER_BASE){ CORNER_BASE={text:n.text, choices:JSON.parse(JSON.stringify(n.choices))}; }
  const b=CORNER_BASE;
  const tier=npcTier('linwan'), fav=S.favor['linwan']||0, nm=npcName('linwan',tier);
  let lead='';
  if(fav<-10){ lead='你离得还远，她就开始剧烈扭曲，发出尖锐的嘶鸣。她认得你的手段——或者说，她的执念记得。\n\n'; }
  else if(fav>0 && tier>=3){ lead='雨下得真大。她站在那里，像被全世界忘了，却还在等人。你认得这把钥匙，认得她弯腰的弧度。\n\n'; }
  else if(tier>=2){ lead='你下意识放轻了脚步。好像上一次，你走得太重，惊到她了。\n\n'; }
  n.text=(lead||'')+(b.text||'');
  const ch=[], base=b.choices;
  const soothe=JSON.parse(JSON.stringify(base[0]));
  let dc=52;
  if(tier>=2) dc-=5;
  if(tier>=3) dc-=5;
  if(fav>0) dc-=10;
  if(fav<-10) dc+=15;
  dc=Math.max(15, Math.min(90, dc));
  if(tier>=3){ soothe.desc='你见过太多次了——蹲下，放轻呼吸，把手伸向她的执念（难度 · 熟门熟路）'; }
  else { soothe.desc='她的执念很深，想安抚她并不容易（难度 '+(dc>=65?'· 极难':dc>=50?'· 相当困难':dc>=35?'· 有点棘手':'· 已有松动')+'）'; }
  soothe.dc=dc;
  ch.push(soothe);
  if(tier>=2){
    ch.push({text:'叫她的名字……',tag:'既视感',desc:'你好像记得，她叫什么来着？（隐藏判定）',kind:'check',stat:'per',dc:tier>=3?38:45,
      succ:'c1_ghost_peace_crit',fail:'c1_ghost_aggro',succCrit:'c1_ghost_peace_crit',failFumb:'c1_ghost_aggro_fumb',
      succText:'（隐藏判定·既视感）“……'+nm+'。”名字脱口而出。\n\n她猛地抬头——这一次，她没有害怕。\n\n【印象：她记得你了】\n\n她缓缓把钥匙放进你手心，身形安定下来。'});
  }
  if(tier>=3){
    ch.push({text:'“别等了，他不会来了。”',tag:'真相',desc:'告诉她真相，直接消解执念（高难度）',kind:'check',stat:'cha',dc:68,
      succ:'c1_ghost_peace',fail:'c1_ghost_aggro',succCrit:'c1_ghost_peace_crit',failFumb:'c1_ghost_aggro_fumb',
      succText:'（1d100+魅力 判定成功）你直视她：“别等了，他不会来了。”\n\n她愣住，然后……流下一滴数据泪。\n\n“谢谢。”她说。钥匙落在你手心，她终于消散。\n\n【获得：旧城钥匙】'});
  }
  if(tier>=4){
    ch.push({text:'替她等',tag:'宿命',desc:'站到她的位置：“我替你等。”（隐藏支线）',kind:'check',stat:'per',dc:60,
      succ:'c1_ghost_give',fail:'c1_ghost_aggro',succCrit:'c1_ghost_give_crit',failFumb:'c1_ghost_aggro_fumb',
      succText:'你站到她的位置，接过钥匙：“我替你等。”\n\n她怔怔看着你，终于露出一丝极淡的笑。\n\n钥匙在你手中发烫——你感到，一种前所未有的“锚定”。\n\n【获得：旧城钥匙 · 轮回锚点+1】'});
  }
  ch.push(JSON.parse(JSON.stringify(base[1])));
  if(tier>=2) ch.push(JSON.parse(JSON.stringify(base[2])));
  n.choices=ch;
}

/* ===== 第二十一轮：死亡结算正向化 ===== */
function showDeathSettlement(){
  S._legacyMood = (S._legacyMood||0) + (S._mood||0);
  const first = !S._diedBefore; S._diedBefore = true;
  if(first){ S.fate=(S.fate||0)+1; }
  const gGain = Math.max(0,(S.gold||0)-(S._runGold0||0));
  const eGain = Math.max(0,(S.echoes||0)-(S._runEcho0||0));
  const newT = (S.tagBag||[]).length;
  const newW = (S.worldsCleared||[]).length;
  const where = S.nodeId==='combat' ? '战斗中' : (S._returnNode? locLabel(S._returnNode) : '回响之城');
  S.nodeId='death';
  updateHUD();
  const v=$('view-scene');
  const reward = first
    ? '<b class="hlc">首次轮回奖励：命运点 +1</b> —— 命运记住了你的名字，下一把，起点更高。'
    : '本轮回继承命运点：'+(4+Math.floor(S.echoes/2))+'（随回响碎片增长）';
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">轮回 · 第 ${S.run} 周目 · 落幕</div>
    <div class="scene-title">死亡不是终点，是蓄力</div>
    <div class="scene-tagline">你倒在回响之中——但这一周目的成长，将随你进入下一次轮回。</div>
    <div class="story">【本轮收获结算】\n\n本局推进：${where}\n本局获得金币：+${gGain}（全部永久继承，死亡也不掉）\n本局回响碎片：+${eGain}（永久累积）\n已解锁：词条 ×${newT} · 世界 ×${newW} · 结局 ${S.finishedEndings.length}/4\n\n${reward}\n\n越轮回，越强大。你的每一分积累，都在为下一次轮回铺路——出发吧，旅者。</div>
    <div class="choices">
      <div class="choice" id="ds-restart"><span class="c-tag">【轮回再启】</span>带着全部积累，开始下一次冒险<span class="c-desc">金币 / 回响碎片 / 词条 / 成就全部保留</span></div>
      <div class="choice" id="ds-save"><span class="c-tag">【保存退出】</span>保存进度，下次继续<span class="c-desc">进度已自动存档，可随时恢复</span></div>
    </div>
  </div>`;
  showView('scene');
  $('view').scrollTop=0;
  autoSave();
  $('ds-restart').onclick=()=>renderTitle();
  $('ds-save').onclick=()=>renderTitle();
}
const NODE_ARRIVAL = {
  'c2_gate_win': ()=>{ S.flag.gate_defeated=true; },
  'c1_ghost_peace': ()=>{ S.flag.old_key=true; npcTouch('linwan',10,5); const _n=NODES['c1_ghost_peace']; if(_n) _n.text+='\n\n{mono}你心里对她少了几分戒备。原来她，也只是个等不到人的可怜人。{/mono}'; codexAdd('lw_key'); },
  'c1_ghost_give': ()=>{ S.flag.old_key=true; npcTouch('linwan',20,10); const _n=NODES['c1_ghost_give']; if(_n) _n.text+='\n\n{mono}你想帮一个人，哪怕她只是一串记忆。{/mono}'; codexAdd('lw_key'); codexAdd('lw_give'); },
  'c1_e1a': ()=>patchCorner(),
  'c1_ghost_peace_crit': ()=>{ S.flag.old_key=true; npcTouch('linwan',15,8); codexAdd('lw_key'); codexAdd('lw_name'); },
  'c1_ghost_give_crit': ()=>{ S.flag.old_key=true; npcTouch('linwan',25,12); codexAdd('lw_key'); codexAdd('lw_give'); },
  'c1_ghost_aggro': ()=>{ npcTouch('linwan',2,3); const _n=NODES['c1_ghost_aggro']; if(_n) _n.text+='\n\n{mono}这次没把握好。下次，也许该换个方式。{/mono}'; codexAdd('lw_wait'); },
  'c1_ghost_aggro_fumb': ()=>{ npcTouch('linwan',-8,4); codexAdd('lw_fear'); },
  'c1_ghost_kill': ()=>npcTouch('linwan',-15,5),
  'c1_merchant_crystal': ()=>{ S.flag.mystery_key=true; codexAdd('mc_secret'); },
  'c2_faction_none': ()=>{ S.flag.mystery_key=true; },
  'c2_save_gm': ()=>{ S.flag.gm=true; recruitTeammate('maomao'); codexAdd('cat_city'); },
  'c2_save_gm_force': ()=>{ S.flag.gm=true; recruitTeammate('maomao'); codexAdd('cat_city'); },
  'c2_watch': ()=>{ S.flag.gm=true; recruitTeammate('maomao'); codexAdd('cat_city'); },
  'c1_merchant_friend': ()=>{ if(S.shards<3) S.shards++; codexAdd('mc_remember'); },
  'c1_intro': ()=>{ const r=S.run||1; const n=NODES['c1_intro']; if(!n) return; if(r>=2) codexAdd('ct_cycle');
    if(!n._introBase){ n._introBase=n.text; }
    let mono='';
    if(r>=10) mono='\n\n{mono}又是锈红色的天。第'+r+'次醒来，连霓虹闪烁的频率你都背得下来。这一次，要不要改个结局？{/mono}\n\n';
    else if(r>=5) mono='\n\n{mono}你认得这条街。不是这一世的记忆——是更久、更远的地方，沉淀下来的本能。{/mono}\n\n';
    else if(r>=2) mono='\n\n{mono}我……是不是来过这里？{/mono}\n\n';
    n.text=mono+(n._introBase||'');
  },
  'c2_log_read': ()=>{ if(S.shards<3) S.shards++; },
  'c2_final_hint': ()=>{ if(S.shards<3) S.shards++; }
};

function renderScene(n){
  const v = $('view-scene');
  S._curNode=n.id;
  if(!S._seenNodes) S._seenNodes=[];
  const _wasSeen = S._seenNodes.includes(n.id);
  if(!_wasSeen) S._seenNodes.push(n.id);
  const _fold = _wasSeen && (n.choices||[]).length>0;
  const _storyHtml = _fold
    ? `<div class="story-fold">📖 这段剧情你看过了，已折叠<span class="c-desc">多周目自动折叠已读剧情，只看选择</span><button class="cact" data-action="unfoldScene">展开剧情</button></div>`
    : `<div class="story">${fillText(n.text)}</div>`;
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">${esc(n.chap||'')}</div>
      <div class="scene-title">${esc(n.title||'')}</div>
      <div class="scene-tagline">${esc((n.tagline||'').replace('{run}',S.run))}</div>
      ${S._pendingTransit? `<div class="scene-transit">${esc(S._pendingTransit)}</div>`:''}
      <div class="dice-log" id="dice-log"></div>
      ${_storyHtml}
      ${wxFlavor(n.id)}
      <div class="choices" id="scene-choices"></div>
    </div>`;
  if(S._pendingDice){ const dl0 = $('dice-log'); if(dl0){ dl0.innerHTML=S._pendingDice; dl0.classList.add('show'); } S._pendingDice=null; }
  S._pendingTransit = null;
  const box = $('scene-choices');
  const choices = filterChoices(n.choices);
  choices.forEach((c,idx)=>{
    const b = document.createElement('div');
    let _risk='';
    if(c.kind==='check' && c.dc>=65) _risk=' choice-warn';
    else if(c.tag==='安抚'||c.tag==='共情'||c.tag==='救人'||c.tag==='对话'||c.tag==='温柔') _risk=' choice-warm';
    b.className='choice'+((c.hidden && !(S._revealed||{})[S.nodeId])?' hidden-mystery':'')+_risk;
    let tag = c.tag? `<span class="c-tag">${c.kind==='check'&&c.dc>=65?'⚠ ':''}【${esc(c.tag)}】</span>`:'';
    let desc = c.desc? `<div class="c-desc">${esc(c.desc)}</div>`:'';
    if(c.kind==='check' && !/难度/.test(desc)){ desc += `<div class="c-desc">难度：${dcWord(c.dc||50)}</div>`; }
    if(c.kind==='check'){ const _rate = checkSuccessRate(c.stat||'per', c.dc||50); desc += `<div class="c-desc">成功率 <span class="rate">${_rate}%</span></div>`; }
    b.innerHTML = `${tag}${esc(c.text)}${desc}`;
    b.onclick = ()=>resolveChoice(c);
    box.appendChild(b);
  });
  if(S._rerollPending){
    S._rerollPending=false;
    if(S._lastCheck && S.fate>0){
      const ck = S._lastCheck;
      const p = fatePrice();
      const rb = document.createElement('div');
      rb.className='choice';
      rb.innerHTML = `<span class="c-tag">【命运·回溯】</span>${p} 命运点，重掷一次<span class="c-desc">同一判定连续重掷递增：1→2→4→8 · 你的命运点：${S.fate}</span>`;
      rb.onclick = ()=>{
        if(S.fate < p){ toastBanner('命运点不足','命运点不够支付这次重掷','#ff9c8c'); return; }
        S.fate -= p; updateHUD();
        doFateReroll(ck,'back',(res2)=>{
          const t2 = res2.crit ? (ck.succCrit||ck.succ) : res2.success ? ck.succ : res2.fumb ? (ck.failFumb||ck.fail) : ck.fail;
          S._rerollPending = (!res2.success) && S.fate>0;
          gotoNode(t2);
        });
      };
      box.appendChild(rb);
      if(S.fate >= p*2){
        const gb = document.createElement('div');
        gb.className='choice gamble-choice';
        gb.innerHTML = `<span class="c-tag">【逆命·赌徒】</span>${p*2} 命运点 · 30% 天胡大成功 · 掷后必接受<span class="c-desc">破釜沉舟，高风险高回报</span>`;
        gb.onclick = ()=>{
          S.fate -= p*2; updateHUD();
          doFateReroll(ck,'gamble',(res2)=>{
            const t2 = res2.crit ? (ck.succCrit||ck.succ) : res2.success ? ck.succ : res2.fumb ? (ck.failFumb||ck.fail) : ck.fail;
            gotoNode(t2);
          });
        };
        box.appendChild(gb);
      }
    }
  }
  showView('scene');
  $('view').scrollTop = 0; window.scrollTo({top:0});
}
function dcWord(dc){
  if(dc<=20) return '轻而易举，闭着眼都能成';
  if(dc<=35) return '略有难度，小心点就好';
  if(dc<=50) return '五五开，看运气';
  if(dc<=65) return '相当困难，需要全力以赴';
  if(dc<=80) return '九死一生，几乎不可能';
  return '近乎不可能，除非命运垂青';
}
function filterChoices(choices){
  return (choices||[]).filter(c=>{
    if(c.need==='old_key' && !S.flag.old_key) return false;
    if(c.need==='gm' && !S.flag.gm) return false;
    if(c.need==='terminal' && !S.flag.touched_terminal) return false;
    if(c.need==='mystery' && !S.flag.mystery_key && !(S._revealed||{})[S.nodeId]) return false;
    if(c.need && typeof c.need==='object'){
      if(c.need.stat!==undefined && statValue(c.need.stat) < (c.need.min||0)) return false;
      if(c.need.shards!==undefined && (S.shards||0) < c.need.shards) return false;
      if(c.need.run!==undefined && (S.run||1) < c.need.run) return false;
      if(c.need.worlds!==undefined && (S.worldsCleared||[]).length < c.need.worlds) return false;
      if(c.need.gold!==undefined && (S.gold||0) < c.need.gold) return false;
      if(c.need.item!==undefined && !(S.items||[]).includes(c.need.item)) return false;
      if(c.need.tag!==undefined && !hasTagFx(c.need.tag)) return false;
      if(c.need.talent!==undefined && !(S.talents||[]).includes(c.need.talent)) return false;
    }
    return true;
  });
}

/* ---------- 选项结算 ---------- */
function resolveChoice(c){
  const dl=$('dice-log');
  if(c.kind==='next'){ gotoNode(c.goto); return; }
  if(c.kind==='effect'){
    try{ if(c.apply) c.apply(S); }catch(e){}
    if(c.addNote){ const n=NODES[S.nodeId]; if(n){ n._note=c.addNote; } }
    if(c.goto && c.goto!=='__stay__') gotoNode(c.goto);
    return;
  }
  if(c.kind==='check'){
    const res = runCheck(c.stat, c.dc, c.tag||'判定');
    diceLog(res);
    if(res.crit) diceEaster('crit'); else if(res.fumb) diceEaster('fumb'); else { S._critStreak=0; S._fumbStreak=0; }
    // 记录判定上下文（供剧情下方【命运】重掷使用）
    S._lastCheck = {stat:c.stat, dc:c.dc, label:c.tag||'判定', succ:c.succ, fail:c.fail, succCrit:c.succCrit||c.succ, failFumb:c.failFumb||c.fail};
    // 四档剧情路由：大成功/普通成功/普通失败/大失败
    let target;
    if(res.crit) target = c.succCrit || c.succ;
    else if(res.success) target = c.succ;
    else if(res.fumb) target = c.failFumb || c.fail;
    else target = c.fail;
    // 失败且有命运点 → 在剧情下方提供重掷（不再挡在剧情前）；新判定重置重掷递增计数
    S._rerollCount = 0;
    S._rerollPending = (!res.success) && S.fate>0;
    gotoNode(target);
    return;
  }
  if(c.kind==='combat'){ startCombat(c.enemy, c.win, c.lose); return; }
  if(c.kind==='ending'){ goEnding(c.ending); return; }
}

/* ===== 第二十二轮：重掷趣味化（双模式 / 递增 / 仪式感 / 彩蛋） ===== */
function fatePrice(){
  const rc = S._rerollCount||0;
  return Math.min(8, Math.pow(2, Math.min(rc,3)));   // 同一判定连续重掷：1 → 2 → 4 → 8
}
function doFateReroll(ck, mode, onDone){
  S._rerollCount = (S._rerollCount||0)+1;
  S._rerolls=(S._rerolls||0)+1; S._rerollsThisRun=(S._rerollsThisRun||0)+1;   // 第三十一轮：累计重掷计数（命运拨弄者/顺天而行）
  let res2;
  if(mode==='gamble' && _rngNext()<0.3){
    // 逆命·天胡：30% 强制大成功
    const _c = Math.max(1, critRange());
    res2 = {stat:ck.stat, dc:ck.dc, label:ck.label, roll:_c, mod:0, total:999, crit:true, fumb:false, success:true, rerolled:false, gamble:true};
  } else {
    res2 = runCheck(ck.stat, ck.dc, ck.label);
    if(mode==='gamble') res2.gamble = true;
  }
  diceLog(res2);
  // 连锁彩蛋：连续 2 次重掷大成功 → 命运垂青
  if(res2.crit){ S._critStreak=(S._critStreak||0)+1; } else S._critStreak=0;
  if(res2.crit && (S._critStreak||0)>=2){
    S._critStreak=0;
    S.echoes=(S.echoes||0)+1; updateHUD();
    toastBanner('命运垂青','连续两次重掷大成功，回响碎片 +1','#ffd27a');
  }
  // 连锁彩蛋：连续 3 次重掷失败 → 非酋的慰藉（下次判定必大成功）
  if(!res2.success && mode!=='gamble'){
    S._badStreak=(S._badStreak||0)+1;
    if(S._badStreak>=3){ S._badStreak=0; S._consolation=true; toastBanner('非酋的慰藉','命运拉了你一把，下次判定必定大成功','#7fd0ff'); }
  } else S._badStreak=0;
  onDone(res2);
}
function renderCheckFailWithReroll(res, c){
  const v=$('view-scene');
  const panel = v.querySelector('.panel');
  const bar = document.createElement('div');
  bar.className='choices'; bar.style.marginTop='10px';
  const p = fatePrice();
  bar.innerHTML = `
    <div class="choice" id="reroll-btn"><span class="c-tag">【命运·回溯】</span>${p} 命运点，重掷一次<span class="c-desc">连续重掷递增：1→2→4→8 · 命运点：${S.fate}</span></div>
    <div class="choice gamble-choice" id="gamble-btn"><span class="c-tag">【逆命·赌徒】</span>${p*2} 命运点 · 30% 天胡大成功 · 掷后必接受<span class="c-desc">破釜沉舟</span></div>
    <div class="choice" id="accept-btn">接受这个结果，继续前行</div>`;
  panel.appendChild(bar);
  $('reroll-btn').onclick=()=>{
    if(S.fate < p){ toastBanner('命运点不足','命运点不够支付这次重掷','#ff9c8c'); return; }
    S.fate -= p; updateHUD();
    doFateReroll(c,'back',(res2)=>{
      bar.remove();
      const target = res2.success ? c.succ : c.fail;
      setTimeout(()=>gotoNode(target), 650);
    });
  };
  $('gamble-btn').onclick=()=>{
    S.fate -= p*2; updateHUD();
    doFateReroll(c,'gamble',(res2)=>{
      bar.remove();
      const target = res2.success ? c.succ : c.fail;
      setTimeout(()=>gotoNode(target), 650);
    });
  };
  $('accept-btn').onclick=()=>{
    const target = c.fail;
    setTimeout(()=>gotoNode(target), 250);
  };
}

/* ---------- 战斗 ---------- */
let CB=null;
/* ---------- 星铁式队友战斗（队友像主角一样：独立HP/能量/战技/终结技） ---------- */
function initTeam(){
  CB.team = [{id:'player', name:'你', kind:'player', hp:S.hp, maxHp:S.maxHp, en:0, down:false}];
  S.party.forEach(pid=>{
    const m = teammateById(pid); if(!m) return;
    const hp = Math.max(20, Math.round(S.maxHp * ((ALLY_COMBAT[pid]||{}).hp||0.6)));
    CB.team.push({id:pid, name:m.name, kind:'ally', hp:hp, maxHp:hp, en:0, down:false});
  });
}
function teamMember(id){ return CB && CB.team ? CB.team.find(t=>t.id===id) : null; }
function aliveAllies(){ return CB && CB.team ? CB.team.filter(t=>t.kind==='ally' && !t.down) : []; }
function teamEn(id, v){ const t=teamMember(id); if(t){ t.en=Math.max(0,Math.min(100,t.en+v)); } }
function allyCombatConf(id){ return ALLY_COMBAT[id] || {hp:.6, skill:{name:'协击',desc:''}, ult:{name:'协力',desc:''}}; }
function allyTakeDamage(id, dmg){
  const t = teamMember(id);
  if(!t || t.kind!=='ally' || t.down) return;
  t.hp -= dmg;
  teamEn(id, 10); // 星铁式：受击回能
  combatLog(`${t.name}受到 <b>${dmg}</b> 点伤害！（${Math.max(0,t.hp)}/${t.maxHp}）`, 'en');
  if(t.hp<=0){
    t.hp=0; t.down=true;
    // 撤销持续性的 flag 型开场被动（灵子/无名/凝光）
    if(t.id==='lingzi'){ S.flag._allyDoubleMp=false; }
    if(t.id==='wuming'){ S.flag._allyMit=0; }
    if(t.id==='ningguang'){ S.flag._allyGold=0; }
    combatLog(`—— ${t.name}倒下了！其被动支援暂时失效。`, 'crit');
  }
  updateHUD();
}
function pickEnemyTarget(){
  const allies = aliveAllies();
  if(!allies.length) return 'player';
  if(S.talents.includes('warder') || CB.buff.taunt) return 'player';
  const roll = rand(100);
  const playerW = 50 + allies.length*3; // 主角承伤 56%-62%，队友分担其余
  if(roll < playerW) return 'player';
  return allies[rand(allies.length)].id;
}
/* 队友战技 / 终结技（星铁式：必中，终结技更强） */
function combatAllySkill(allyId, kind, fromAI){
  if(!CB) return;
  const t = teamMember(allyId);
  if(!t || t.kind!=='ally' || t.down) return;
  const conf = allyCombatConf(allyId);
  const sk = kind==='ult' ? conf.ult : conf.skill;
  if(!sk || !sk.name) return;
  if(kind==='ult' && t.en<100){ combatLog(`${t.name}的终结技能量不足！`, 'fumb'); return; }
  if(kind==='skill' && t.en<30){ combatLog(`${t.name}的战技能量不足！`, 'fumb'); return; }
  if(!fromAI && CB.auto) combatAutoStop(); // 玩家手动操作接管
  CB.turn++;
  t.en -= kind==='ult'?100:30;
  const nm = t.name;
  const deal = (crit)=>{ if(CB.hp<=0) return 0; let d=0; if(crit){ d=Math.max(1,Math.round(raw)); } return d; };
  switch(allyId){
    case 'maomao':
      if(kind==='skill'){ teamHealAll(.12); combatLog(`${nm}施展【${sk.name}】——全队回复 12% 生命。`, 'ally'); }
      else { teamHealAll(.25); reviveOneAlly(); combatLog(`${nm}施展【${sk.name}】——全队回复 25%，并复活一名倒地队友。`, 'ally'); }
      break;
    case 'lan':
      if(kind==='skill'){ healTarget('player',.20); const mv=Math.min(S.maxMp-S.mp,15); S.mp+=mv; updateHUD(); combatLog(`${nm}施展【${sk.name}】——治疗主角 20%，法力 +${mv}。`, 'ally'); }
      else { allyDmg(t, S.stats.int*2.0, true); combatLog(`${nm}施展【${sk.name}】——海渊之怒席卷敌人！`, 'ally'); }
      break;
    case 'tiebi':
      allyDmg(t, S.stats.str*(kind==='ult'?2.6:1.8), kind==='ult');
      combatLog(`${nm}施展【${sk.name}】——${kind==='ult'?'毁灭齐射！':'能量炮击！'}`, 'ally');
      break;
    case 'luolan':
      if(kind==='skill'){ allyDmg(t, S.stats.str*1.5, false); t.hp=Math.min(t.maxHp, t.hp+Math.round(t.maxHp*0.15)); combatLog(`${nm}施展【${sk.name}】——圣光斩并回复自身 15% 生命。`, 'ally'); }
      else { CB.buff.guard=Math.max(CB.buff.guard,2); teamHealAll(.15); combatLog(`${nm}施展【${sk.name}】——全队获得 2 层护盾，回复 15%。`, 'ally'); }
      break;
    case 'lingzi':
      if(kind==='skill'){ allyDmg(t, S.stats.int*1.0, false); const mv=Math.min(S.maxMp-S.mp,20); S.mp+=mv; updateHUD(); combatLog(`${nm}施展【${sk.name}】——造成伤害并恢复法力 +${mv}。`, 'ally'); }
      else { allyDmg(t, S.stats.int*2.2, true); combatLog(`${nm}施展【${sk.name}】——全知协议，必定暴击！`, 'ally'); }
      break;
    case 'wuming':
      if(kind==='skill'){ CB.buff.rage=Math.max(CB.buff.rage,2); combatLog(`${nm}施展【${sk.name}】——主角进入狂暴（暴击 +50%）。`, 'ally'); }
      else { allyDmg(t, S.stats.str*3.0, true); combatLog(`${nm}施展【${sk.name}】——故事终章，终局一击！`, 'ally'); }
      break;
    case 'ningguang':
      if(kind==='skill'){ CB.buff.guard=Math.max(CB.buff.guard,1); allyDmg(t, S.stats.int*0.8, false); combatLog(`${nm}施展【${sk.name}】——岩晶护盾 +1，并造成伤害。`, 'ally'); }
      else { allyDmg(t, S.stats.int*1.8, true); S.gold+=15; updateHUD(); combatLog(`${nm}施展【${sk.name}】——琼玑天权，金币 +15！`, 'ally'); }
      break;
    case 'venti':
      if(kind==='skill'){ CB.buff.haste=true; allyDmg(t, S.stats.int*0.9, false); combatLog(`${nm}施展【${sk.name}】——千风四起！`, 'ally'); }
      else { allyDmg(t, S.stats.int*1.6, false); const mv=Math.min(S.maxMp-S.mp,15); S.mp+=mv; updateHUD(); combatLog(`${nm}施展【${sk.name}】——风神之诗，法力 +${mv}！`, 'ally'); }
      break;
    case 'huangdi':
      if(kind==='skill'){ allyDmg(t, S.stats.str*2.0, false); combatLog(`${nm}施展【${sk.name}】——人皇一斩！`, 'ally'); }
      else { CB.buff.atkup=Math.max(CB.buff.atkup,2); teamHealAll(.15); combatLog(`${nm}施展【${sk.name}】——全队攻击力 +50%（2 回合），回复 15%。`, 'ally'); }
      break;
    default:
      allyDmg(t, S.stats.str*1.2, false); combatLog(`${nm}施展【${sk.name}】——协击！`, 'ally');
  }
  renderCombat();
  if(CB.hp<=0){ combatVictory(); return; }
  combatEnemyTurn();
}
function allyDmg(t, raw, crit){
  if(CB.hp<=0) return 0;
  let dmg = Math.max(1, Math.round(raw));
  if(CB.buff.atkup>0) dmg = Math.round(dmg*(crit?1.5:1.5)); // 战吼加成
  if(crit) dmg = Math.round(dmg*1.3);
  CB.hp -= dmg;
  combatLog(`${t.name}对${ENEMIES[CB.id].name}造成 <b>${dmg}</b> 点伤害！`, 'ally');
  updateHUD();
  return dmg;
}
function teamHealAll(ratio){
  const hv = Math.round(S.maxHp*ratio);
  S.hp = Math.min(S.maxHp, S.hp+hv);
  CB.team.forEach(t=>{ if(t.kind==='ally'&&!t.down){ t.hp=Math.min(t.maxHp, t.hp+hv); } });
  updateHUD();
}
function healTarget(id, ratio){
  if(id==='player'){ const hv=Math.round(S.maxHp*ratio); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); }
  else { const t=teamMember(id); if(t){ const hv=Math.round(t.maxHp*ratio); t.hp=Math.min(t.maxHp,t.hp+hv); } }
}
function reviveOneAlly(){
  const down = CB.team.filter(t=>t.kind==='ally'&&t.down);
  if(!down.length) return false;
  const t = down[0];
  t.down=false; t.hp=Math.max(1, Math.round(t.maxHp*0.3));
  combatLog(`「系统重启」把 ${t.name} 从数据废墟中拉了回来！`, 'ally');
  return true;
}

function startCombat(enemyId, winNode, loseNode, opts){
  const e = ENEMIES[enemyId];
  CB = {id:enemyId, hp:e.hp, max:e.hp, atk:e.atk, dc:e.dc, spd:e.spd,
        winNode, loseNode, turn:0, guard:false, guardUsed:false, fatalGuard:true,
        opMode:!!(opts&&opts.opMode), opBonus:(opts&&opts.opBonus)||0,
        buff:{guard:0,atkup:0,rage:0,aim:false,haste:false,taunt:false}, frozen:false,
        tough:Math.max(20,Math.round(e.hp*0.12)), _toughMax:Math.max(20,Math.round(e.hp*0.12)), _broken:false};
  S.bp=0;
  initTeam();
  S.nodeId = 'combat';
  updateHUD();
  applyAllyPassives();
  if(CB.opMode && OP && OP.world && OP.world.id==='pet' && OP._pet){
    const pd = 8 + OP.world.diff*4;
    CB.hp = Math.max(1, CB.hp - pd);
    CB.tough = Math.max(0, CB.tough - Math.round(pd/2));
    combatLog(`🐾 灵兽·雷光幼犬抢先扑出，一记雷光爪撕在守卫身上——伤害 ${pd}，韧性 -${Math.round(pd/2)}。`);
  }
  if(summonOpenStrike()>0 && CB.hp<=0){ return; }
  renderCombat();
  /* 机制：敌人 spd 参与先手判定——spd 越高越可能抢先进攻
     搜打撤模式走它自己的「被伏击先手」逻辑，不重复判定 */
  if(!CB.opMode){
    const f = roll100() + S.stats.agi;
    const need = 50 + Math.round((e.spd-10)*2.5);
    if(f < need){
      combatLog(`${e.name}身法更快，抢先进攻！`, 'en');
      setTimeout(()=>{ if(CB) combatEnemyTurn(); }, 700);
    }
  }
}
function renderCombat(){
  const e = ENEMIES[CB.id];
  const v = $('view-combat');
  const logEntries = CB._log||['战斗开始。'];
  const buffTxt=[];
  if(CB.buff.guard>0) buffTxt.push('护盾×'+CB.buff.guard);
  if(CB.buff.atkup>0) buffTxt.push('战吼×'+CB.buff.atkup);
  if(CB.buff.rage>0) buffTxt.push('狂暴×'+CB.buff.rage);
  if(CB.buff.aim) buffTxt.push('瞄准');
  if(CB.buff.haste) buffTxt.push('疾风');
  if(CB.buff.taunt) buffTxt.push('嘲讽');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">战斗 · 第 ${S.run} 周目${CB.opMode?' · 箱庭探索':''}</div>
      <div class="combat-enemy">
        <div class="e-name">${esc(e.name)}</div>
        <div class="e-desc">${esc(e.desc)}</div>
        <div class="e-bar"><div class="e-fill" style="width:${CB.hp/CB.max*100}%"></div></div>
        <div class="e-toughbar"><div class="e-fill tough" style="width:${Math.max(0,CB.tough)/CB._toughMax*100}%"></div><span class="etb-lbl">韧性</span></div>
        <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:12px;color:var(--ink-dim);margin-top:6px">
          <span>HP ${Math.max(0,CB.hp)} / ${CB.max}</span>
          <span>法力 ${Math.max(0,S.mp)} / ${S.maxMp} ｜ 回响 ${Math.floor(S.reEcho||0)}/100 ｜ BP ${S.bp}/3${buffTxt.length?' · '+buffTxt.join(' '):''}</span>
        </div>
      </div>
      ${(function(){ const al=CB.team.filter(t=>t.kind==='ally'); if(!al.length) return ''; return '<div class="ally-bar">'+al.map(t=>{ const conf=allyCombatConf(t.id); const hpp=Math.max(0,Math.round(t.hp/t.maxHp*100)); const en=t.en; return '<div class="ally-card'+(t.down?' down':'')+'">'+
        '<div class="ally-row"><span class="ally-nm">'+esc(t.name)+'</span><span class="ally-hpt">'+t.hp+'/'+t.maxHp+'</span></div>'+
        '<div class="ally-hpbar"><div class="ally-fill" style="width:'+hpp+'%"></div></div>'+
        '<div class="ally-row"><span class="ally-enlbl">能量 '+en+'/100</span></div>'+
        '<div class="ally-enbar"><div class="ally-fill en" style="width:'+en+'%"></div></div>'+
        (t.down?'<div class="ally-down">倒地 · 被动失效</div>'
          :'<div class="ally-btns"><button class="cact ally-btn" '+(en>=30?'':'disabled')+' data-action="combatAllySkill" data-args=\''+JSON.stringify([t.id,'skill'])+'\'>战技 · '+esc(conf.skill.name)+'</button><button class="cact ally-btn ult" '+(en>=100?'':'disabled')+' data-action="combatAllySkill" data-args=\''+JSON.stringify([t.id,'ult'])+'\'>终结技 · '+esc(conf.ult.name)+'</button></div>')+
      '</div>'; }).join('')+'</div>'; })()}
      <div class="speedbar" style="display:flex;align-items:center;gap:8px;margin:8px 0 2px"><span style="font-size:11px;color:var(--cyan);letter-spacing:.1em">连打速度</span><button class="cact" style="padding:4px 12px" data-action="combatSpeedToggle">'+(CB&&CB._speed?CB._speed:1)+'x</button><span style="font-size:11px;color:var(--ink-dim)">自动连打时生效 · 想亲手打随时接管</span></div>
      <div class="battle-log" id="battle-log"></div>
      <div class="skill-slot">
        <div style="font-size:12px;color:var(--cyan);letter-spacing:.15em">技能 · 携带 ${S.skills.length}/3</div>
        <div class="skill-grid" id="skill-grid"></div>
      </div>
      <div class="combat-actions" id="combat-actions"></div>
    </div>`;
  const sg=$('skill-grid');
  S.skills.forEach(sid=>{
    const sk = skillById(sid); if(!sk) return;
    const locked = S.mp < sk.mp;
    const b=document.createElement('div');
    b.className='skill-card'+(locked?' locked':'');
    b.innerHTML = `<span class="sk-name">${esc(sk.name)}</span><span class="sk-mp">◆ ${sk.mp}</span><span class="sk-desc">${esc(sk.desc)}</span>`;
    b.onclick=()=>{ if(!locked){ if(CB && CB.auto) combatAutoStop(); combatUseSkill(sid); } };
    sg.appendChild(b);
  });
  const act = $('combat-actions');
  const mk = (txt,sub,fn,cls)=>{
    const b=document.createElement('div'); b.className='cact'+(cls?' '+cls:'');
    b.innerHTML = `${txt}${sub?`<span class="ca-sub">${sub}</span>`:''}`;
    b.onclick = fn; act.appendChild(b);
  };
  const man = (fn)=>()=>{ if(CB && CB.auto) combatAutoStop(); fn(); };
  mk('攻击','力量+敏捷 · 命中'+CB.dc+' · 回蓝8', man(()=>combatPlayerAttack(false)));
  mk('重击','伤害更高 · 命中-15', man(()=>combatPlayerAttack(true)));
  mk('防御','本回合减伤50%', man(()=>combatGuard()));
  mk('蓄力','BP +1 · 本回合不攻击（最高3）', man(()=>combatCharge()));
  if((S.reEcho||0)>=100) mk('⚡终结技', ULTIMATES[S.cls]?ULTIMATES[S.cls].n+' · 回响满':'', man(()=>combatUltimate()), 'ult-pulse');
  if(countItem('potion')>0) mk('回响药剂',`剩余${countItem('potion')}`, man(()=>combatItem('potion')));
  if(countItem('mpotion')>0) mk('灵气药剂',`剩余${countItem('mpotion')}`, man(()=>combatItem('mpotion')));
  if(S.fate>0) mk('命运之力',`消耗1点·必中且暴击 (${S.fate})`, man(()=>combatFate()));
  if(CB.opMode) mk('撤离','放弃战斗·尝试突围', man(()=>opWithdrawFromCombat()));
  mk('⚡ 自动', CB.auto?'自动进行中 · 点击接管':'AI代打 · 一键连打', ()=>combatAuto());
  showView('combat');
  toggleBattleHist();
}
function combatLog(html, cls){
  if(!CB._log) CB._log=[];
  CB._log.push(`<span class="${cls}">${html}</span>`);
  const el = $('battle-log'); if(el) toggleBattleHist();
}
function combatPlayerAttack(heavy){
  if(!CB) return;
  CB.turn++;
  if(summonAssistTurn()>0 && CB.hp<=0){ return; }
  // 斩杀天赋
  if(S.talents.includes('feast') && CB.hp <= CB.max*0.30){
    combatLog(`「致命盛宴」发动！对低血量目标执行斩杀！`, 'crit');
    CB.hp=0; combatVictory(); return;
  }
  const fateForce = S.flag._fateForce || false;
  let roll = roll100();
  let crit = roll<=critRange();
  if(S.talents.includes('blink') && CB.turn===1){ crit = true; }
  if(fateForce){ crit=true; roll=100; S.flag._fateForce=false; }
  if(CB.buff.aim){ CB.buff.aim=false; }
  const mod = combatBonus();
  const total = roll + mod;
  let need = CB.dc + (heavy?15:0) - (CB.opBonus||0) - zoneHitMod();
  if(CB.buff.haste) need -= 20;
  if(CB.buff.aim===false && total<need && false){} // no-op
  const hit = crit || total>=need || (CB.buff.aim===false && roll>=0 && roll===100);
  combatLog(`你${heavy?'运足气力，把全身的重量都压进这一记重击':'抢步上前，刃光如虹，直取要害'}——<small>【1d100 = ${roll} ${mod>0?'+'+mod:''} = ${total} ／ 命中 ${need}】</small>`, 'pl');
  if(!hit){
    combatLog(`你这一击扑了个空——${ENEMIES[CB.id].name}的残影散开，毫发无伤。<small>【未命中】</small>`, 'fumb');
    combatEnemyTurn(); return;
  }
  if(crit) combatLog(`——暴击！金色的光纹在${ENEMIES[CB.id].name}身上炸裂，连空气都被灼得发烫！`, 'crit');
  let dmg = S.stats.str*2 + rint(2,10);
  if(heavy) dmg = Math.round(dmg*2.0);
  if(CB.buff.atkup>0) dmg = Math.round(dmg*1.6);
  if(crit) dmg = Math.round(dmg*(S.talents.includes('blink')?2.0:1.6));  // 十步一杀：暴击伤害 +100%
  if(crit && tagSetActive().includes('crit')) dmg = Math.round(dmg*1.35);   // 词条流派·刀刀烈火：暴击伤害 +35%
  if(crit && setBonus().includes('wuxia')) dmg = Math.round(dmg*1.2);       // 装备套装·武侠：暴击伤害 +20%
  if(CB.buff.rage>0) dmg = Math.round(dmg*1.25);
  if(tagSetActive().includes('punch')) dmg = Math.round(dmg*1.18);   // 词条流派·破军无双：普攻 +18%
  if(S.talents.includes('eye')) dmg += 10;
  CB.hp -= dmg;
  combatLog(`${ENEMIES[CB.id].name}闷哼着被击退，数据碎屑如墨般溅开——<b>${dmg}</b> 点伤害！`, 'pl');
  if(hasTagFx('vamp')){ const hv=Math.max(1,Math.round(dmg*0.2)); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); combatLog(`【词条·噬魂】你汲取了 ${hv} 点生命。`,'ok'); }
  // 普通攻击回蓝（灵子：数据洪流翻倍）
  let mpGain = S.flag._allyDoubleMp ? 24 : 12;
  if(hasBooster('mp')) mpGain += 8;  // 「修炼加速」：普攻额外回蓝
  S.mp = Math.min(S.maxMp, S.mp+mpGain); updateHUD();
  if(S.flag._allyDoubleMp && mpGain===24) combatLog('灵子将攻击数据回路化——法力 +24！','ally');
  if(CB.hp<=0){ combatVictory(); return; }
  if(afterHit(dmg, crit)) return;
  combatEnemyTurn();
}
function combatUseSkill(sid){
  if(!CB) return;
  const sk = skillById(sid); if(!sk) return;
  if(S.mp < sk.mp){ combatLog(`法力不足，无法施放「${sk.name}」（需要 ◆${sk.mp}）`, 'fumb'); return; }
  CB.turn++;
  S.mp -= sk.mp; updateHUD();
  if(sk.type==='atk'){
    let roll = roll100();
    let crit = roll<=critRange();
    if(CB.buff.aim){ CB.buff.aim=false; }
    const mod = combatBonus();
    const total = roll + mod;
    let need = CB.dc - (CB.opBonus||0);
    if(CB.buff.haste) need -= 20;
    const hit = crit || total>=need || (CB.buff.aim===false && roll>=0);
    combatLog(`你凝神施展「${sk.name}」——${sk.int?'灵光自指尖倾泻而出':'气劲沿刃脊奔涌而起'}。<small>【1d100 = ${roll} ${mod>0?'+'+mod:''} = ${total} ／ 命中 ${need}】</small>`, 'pl');
    if(!hit){ combatLog(`「${sk.name}」的势头落了空——${ENEMIES[CB.id].name}侧身让过要害，毫发无伤。<small>【未命中】</small>`, 'fumb'); combatEnemyTurn(); return; }
    if(crit) combatLog(`——法术暴击！元素灵光炸成漫天星屑，${ENEMIES[CB.id].name}的嘶吼都变了调！`, 'crit');
    const base = sk.int? S.stats.int : S.stats.str;
    const gain = (CB.buff.atkup>0?1.6:1) * (crit?1.7:1) * (CB.buff.rage>0?1.25:1) * (1 + (S.bp||0)*0.5) * (1 + Math.min(0.6, S.level*0.02));  // 等级带来成长，越战越强
    S.bp = 0; updateHUD();
    let dmg=0;
    if(sk.hits){
      let totalDmg=0;
      for(let i=0;i<sk.hits;i++){
        const h = Math.max(1, Math.round(base*sk.power*gain));
        CB.hp -= h; totalDmg += h;
      }
      dmg=totalDmg;
      combatLog(`「${sk.name}」如虹连斩 ${sk.hits} 段，刀光接连炸裂，数据碎屑漫天飞溅——共 <b>${dmg}</b> 点伤害！`, 'pl');
    } else {
      dmg = Math.max(1, Math.round(base*sk.power*gain));
      CB.hp -= dmg;
      combatLog(`「${sk.name}」贯穿了${ENEMIES[CB.id].name}的防线——<b>${dmg}</b> 点伤害！`, 'pl');
    }
    if(hasTagFx('vamp')){ const hv=Math.max(1,Math.round(dmg*0.2)); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); combatLog(`【词条·噬魂】你汲取了 ${hv} 点生命。`,'ok'); }
    if(sk.lifesteal){ const hv=Math.max(1,Math.round(dmg*0.2)); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); combatLog(`「${sk.name}」汲取了 ${hv} 点生命。`,'ok'); }
    if(sk.freeze && rand(100)<30){
      CB.frozen=true;
      combatLog(`${ENEMIES[CB.id].name}被【寒冰】冻结，下一回合无法行动！`, 'ok');
    }
    if(sk.steal){
      const hv=Math.round(dmg*sk.steal);
      S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD();
      combatLog(`你汲取了 <b>${hv}</b> 点生命。`, 'ok');
    }
    if(sk.rage){ CB.buff.rage=2; combatLog('「能量爆发」的余波让你进入狂暴状态！', 'ok'); }
    if(CB.hp<=0){ combatVictory(); return; }
    if(afterHit(dmg, crit)) return;
    combatEnemyTurn(); return;
  }
  if(sk.type==='heal'){
    const hv=Math.round(S.maxHp*sk.heal);
    S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD();
    combatLog(`「${sk.name}」回复 <b>${hv}</b> 点生命！（${S.hp}/${S.maxHp}）`, 'pl');
    combatEnemyTurn(); return;
  }
  if(sk.type==='def'){
    CB.buff.guard=2;
    combatLog(`「${sk.name}」！接下来两回合受到伤害 -60%。`, 'pl');
    combatEnemyTurn(); return;
  }
  if(sk.type==='buff'){
    if(sk.atkup){ CB.buff.atkup=2; combatLog(`「${sk.name}」！攻击力 +50%，持续 2 回合。`, 'pl'); }
    if(sk.haste){ CB.buff.haste=true; combatLog(`「${sk.name}」！本回合先手，闪避 +30。`, 'pl'); }
    if(sk.aim){ CB.buff.aim=true; combatLog(`「${sk.name}」！下一次攻击必定命中。`, 'pl'); }
    if(sk.taunt){ CB.buff.taunt=true; combatLog(`「${sk.name}」！下回合受击伤害 -40%。`, 'pl'); }
    if(sk.rage){ CB.buff.rage=2; combatLog(`「${sk.name}」！暴击率 +50%，持续 2 回合。`, 'pl'); }
    combatEnemyTurn(); return;
  }
  combatEnemyTurn();
}
function combatGuard(){
  CB.turn++;
  CB.buff.guard=Math.max(CB.buff.guard,1);
  combatLog(`你摆出防御姿态，本回合受到的伤害减半。`, 'pl');
  combatEnemyTurn();
}
function combatItem(itemId){
  CB.turn++;
  const idx=S.items.indexOf(itemId);
  if(idx<0) return;
  S.items.splice(idx,1);
  const it=itemById(itemId);
  if(it.use==='heal'){ S.hp=Math.min(S.maxHp,S.hp+it.val); updateHUD(); combatLog(`你饮下${it.name}，恢复 ${it.val} 点生命！（${S.hp}/${S.maxHp}）`, 'pl'); }
  else if(it.use==='mp'){ S.mp=Math.min(S.maxMp,S.mp+it.val); updateHUD(); combatLog(`你饮下${it.name}，恢复 ${it.val} 点法力！（${S.mp}/${S.maxMp}）`, 'pl'); }
  combatEnemyTurn();
}
function combatFate(){
  CB.turn++;
  S.fate--; updateHUD();
  S.flag._fateForce = true;
  combatLog(`你燃尽一枚命运点，下一次攻击必定命中且暴击！`, 'crit');
  renderCombat();
  combatPlayerAttack(false);
}
function foeMove(e){
  const map={'回响幽灵':'尖啸着挥出半透明的利爪','数据腐化者':'乱码眼瞳一闪，甩出狰狞的数据锁链','归档者·K':'机械臂嗡鸣，弹出一柄数据长刀当头劈落','黑塔帮暴徒':'抡起乱码钢管直砸你的面门','黑塔帮枪手':'端起能量枪，三点连射封锁你的退路','守望者·裁决':'圣光在剑锋上凝成白焰，一剑斩落','回响之核':'无数只眼睛同时睁开，光芒如潮水向你压下','灰袍商人':'慢条斯理地掸了掸袖子，指尖却凝出一道寒光'};
  return map[e.name] || '低吼着扑了上来';
}
function swiftCounter(){
  if(!CB || !tagSetActive().includes('swift')) return;
  const p = equippedTagsList().some(t=>t.id==='afterimage') ? 0.4 : 0.3;
  if(rand(100)/100 > p) return;
  const cd = Math.max(1, Math.round(S.stats.str*0.8 + rint(1,5)));
  CB.hp -= cd;
  combatLog(`【流光幻影】残影借势反打——你抓住空隙回身一刺，${ENEMIES[CB.id].name}吃下 ${cd} 点反击伤害！`, 'crit');
  if(CB.hp<=0) combatVictory();
}
function healOnHit(dmg){
  if(!hasTagFx('regen') || !dmg || dmg<=0) return 0;
  const rg = Math.max(1, Math.round(S.maxHp * (equippedTagsList().some(t=>t.id==='vital')?0.06:0.03)));
  const before = S.hp;
  S.hp = Math.min(S.maxHp, S.hp + rg);
  if(S.hp>before) combatLog(`【词条·回春】受击的瞬间，一缕暖意自体内涌出——回复 ${S.hp-before} 点生命。`, 'ok');
  return S.hp - before;
}
function summonOpenStrike(){
  if(!CB || !tagSetActive().includes('summon')) return 0;
  const hasWraith = equippedTagsList().some(t=>t.id==='wraith');
  const sc = Math.max(1, Math.round((hasWraith? S.stats.str*1.2+6 : S.stats.str*0.7+4)));
  CB.hp -= sc;
  combatLog(`【幻灵助阵】一缕执念凝成虚影，在战斗打响的瞬间抢先出手——对 ${ENEMIES[CB.id].name} 造成 ${sc} 点伤害！`, 'crit');
  if(CB.hp<=0) combatVictory();
  return sc;
}
function summonAssistTurn(){
  if(!CB || CB.hp<=0 || !tagSetActive().includes('summon')) return 0;
  const sc2 = Math.max(1, Math.round((equippedTagsList().some(t=>t.id==='wraith')? S.stats.str*0.8+4 : S.stats.str*0.4+3)));
  CB.hp -= sc2;
  combatLog(`【幻灵助战】虚影环绕着你，对 ${ENEMIES[CB.id].name} 补上 ${sc2} 点伤害。`, 'ally');
  if(CB.hp<=0) combatVictory();
  return sc2;
}
function combatEnemyTurn(){
  if(!CB) return;
  if(CB.frozen){ CB.frozen=false; combatLog(`${ENEMIES[CB.id].name}被冻结，无法行动！`, 'ok'); endEnemyTurn(); return; }
  const e = ENEMIES[CB.id];
  let roll = roll100();
  const mod = e.atk;
  const total = roll + mod;
  let need = 50 + Math.round(S.stats.agi*0.8) + (S.talents.includes('blink')&&CB.turn<=1?8:0);
  if(hasTagFx('agile')) need += equippedTagsList().some(t=>t.id==='afterimage')?12:8;   // 词条流派·流光幻影：闪避 +8/12
  if(CB.buff.haste) need += 20;
  let hit = total>=need;
  combatLog(`${e.name}${foeMove(e)}——<small>【1d100 = ${roll} + ${mod} = ${total} ／ 闪避 ${need}】</small>`, 'en');
  if(!hit){
    combatLog(`你侧身让开——${e.name}的攻击擦着衣角掠过，掀起一片数据尘埃。<small>【闪避成功】</small>`, 'ok');
    swiftCounter();
    endEnemyTurn(); return;
  }
  const target = pickEnemyTarget();
  let dmg = e.atk + rint(1,4);
  if(target==='player'){
    dmg -= Math.round(S.stats.con*0.3);
    if(CB.buff.guard>0){ dmg = Math.round(dmg*0.4); }
    if(CB.buff.taunt){ dmg = Math.round(dmg*0.6); CB.buff.taunt=false; }
    const eb=equipBonus();
    if(eb.mit>0) dmg = Math.round(dmg*(1-eb.mit));
    if(S.flag._allyMit) dmg = Math.round(dmg*(1-S.flag._allyMit));
    if(hasTagFx('mit')) dmg = Math.round(dmg*0.8);
    if(tagSetActive().includes('guard')) dmg = Math.round(dmg*0.92);        // 词条流派·不动如山：受击 -8%
    if(setBonus().includes('fantasy')) dmg = Math.round(dmg*0.9);           // 装备套装·西幻圣武：受击 -10%
    if(hasTagFx('omni')) dmg = Math.round(dmg*0.9);
    if(hasBooster('body')){ const bh=Math.max(1,Math.round(S.maxHp*0.05)); S.hp=Math.min(S.maxHp,S.hp+bh); combatLog('【肉身成圣】金身自动回血 +'+bh+'。','ok'); }
    if(S.talents.includes('iron')) dmg = Math.round(dmg*0.6);  // 铁壁之躯：受击 -40%
    if(S.items.includes('artifacts')) dmg = Math.round(dmg*0.95);   // 「圣遗物」：神遗圣物庇护
    if(S.talents.includes('eternal')) dmg = Math.round(dmg*0.5);     // 「永恒防御 · 钢铁之躯·金」：受击 -50%
    dmg = Math.max(1, dmg);
    S.hp -= dmg;
    healOnHit(dmg);
    gainEcho(8); gainBp(1); updateHUD();
    combatLog(`${e.name}的攻势咬进你的防线，你闷哼着后退半步——<b>${dmg}</b> 点伤害！（生命 ${Math.max(0,S.hp)}/${S.maxHp}）`, 'en');
    if(S.talents.includes('eternal')){ const rb = Math.max(1, Math.round(e.atk*0.3)); CB.hp -= rb; combatLog(`【反甲·金】「永恒防御」把 ${e.name} 的攻击原样弹了回去——反弹 ${rb} 点伤害！`, 'crit'); if(CB.hp<=0){ combatVictory(); return; } }
    // 老爷爷护体
    if(S.hp<=0 && S.talents.includes('grandpa') && CB.fatalGuard){
      CB.fatalGuard=false;
      S.hp = 1;
      updateHUD();
      combatLog(`——关键时刻，一道苍老的声音在灵魂深处响起：「小子，把这条命，交给老夫！」\n老爷爷替你挡下了致命一击！（生命 1/${S.maxHp}）`, 'crit');
    }
    if(S.hp<=0 && S.talents.includes('eternal') && !CB._eternalInv && rand(100)<40){
      CB._eternalInv=true; S.hp = 1; updateHUD();
      combatLog(`——「永恒防御 · 无敌·金」：金色的光罩在你身上一闪，致命一击被 100% 挡下！（生命 1/${S.maxHp}）`, 'crit');
    }
    if(S.hp<=0){ renderDeath(); return; }
  } else {
    dmg = Math.max(1, dmg);
    allyTakeDamage(target, dmg);
  }
  endEnemyTurn();
}
function endEnemyTurn(){
  if(!CB) return;
  if(CB.buff.guard>0) CB.buff.guard--;
  if(CB.buff.atkup>0) CB.buff.atkup--;
  if(CB.buff.rage>0) CB.buff.rage--;
  CB.buff.haste=false;
  if(S.talents.includes('eternal')){ const h=Math.max(1,Math.round(S.maxHp*0.08)); S.hp=Math.min(S.maxHp,S.hp+h); updateHUD(); combatLog(`【狂徒·金】「永恒防御」自动修复战损，生命 +${h}。`,'ok'); }
  CB.team.forEach(t=>{ if(t.kind==='ally'&&!t.down) teamEn(t.id, 8); }); // 星铁式：每轮回能
  allyPerTurn();
  renderCombat();
}
/* ---------- 自动战斗（流畅度优化：AI 代打，可随时接管） ---------- */
function combatAuto(){
  if(!CB) return;
  if(CB.auto){ combatAutoStop(); renderCombat(); return; }
  CB.auto = true;
  combatLog('—— 你切到自动挡，让技能自己飞。点「停止」或任一操作即可接管。', 'ok');
  renderCombat();
  CB._autoTimer = setInterval(combatAutoStep, Math.round(300/(CB._speed||1)));
}
function combatAutoStop(){
  if(!CB) return;
  CB.auto = false;
  if(CB._autoTimer){ clearInterval(CB._autoTimer); CB._autoTimer=null; }
}
function combatAutoStep(){
  if(!CB){ combatAutoStop(); return; }
  if(CB.hp<=0 || S.hp<=0){ combatAutoStop(); return; }
  // 0) 队友 AI（星铁式）：终结技优先，其次战技；队友倒下/能量不足则跳过
  if(CB.team){
    for(const t of CB.team){
      if(t.kind!=='ally'||t.down) continue;
      if(t.en>=100 && CB.hp>0){ combatAllySkill(t.id,'ult',true); return; }
    }
    for(const t of CB.team){
      if(t.kind!=='ally'||t.down) continue;
      if(t.en>=30 && CB.hp>0){ combatAllySkill(t.id,'skill',true); return; }
    }
  }
  // 1) 增益技能起手（瞄准/疾风/战吼/狂暴/嘲讽）
  for(const sid of S.skills){
    const sk = skillById(sid); if(!sk || sk.type!=='buff') continue;
    const want = (sk.aim && !CB.buff.aim) || (sk.haste && !CB.buff.haste) ||
                 (sk.atkup && CB.buff.atkup===0) || (sk.rage && CB.buff.rage===0) ||
                 (sk.taunt && !CB.buff.taunt);
    if(want && S.mp>=sk.mp){ combatUseSkill(sid); return; }
  }
  // 2) 生命告急 → 喝药
  if(S.hp <= Math.max(1, Math.round(S.maxHp*0.4)) && countItem('potion')>0){ combatItem('potion'); return; }
  // 3) 最高效攻击技能
  let best=null, bestScore=-1;
  for(const sid of S.skills){
    const sk = skillById(sid); if(!sk || sk.type!=='atk') continue;
    if(S.mp < sk.mp) continue;
    const base = sk.int ? S.stats.int : S.stats.str;
    const score = base*sk.power*(sk.hits||1) / sk.mp;
    if(score>bestScore){ bestScore=score; best=sid; }
  }
  if(best){ combatUseSkill(best); return; }
  // 4) 平A
  combatPlayerAttack(false);
}
function combatVictory(){
  const e = ENEMIES[CB.id];
  combatLog(`你击败了 ${e.name}！`, 'crit');
  if(CB.opMode){
    // 箱庭探索遭遇战：胜利后返回探索界面，可继续搜或撤
    combatAutoStop();
    victoryRewards(false);
    gainXp(e.xp||0);
    updateHUD();
    CB=null;
    if(OP){
      const w = OP.world;
      // 遭遇战胜利额外掉落
      const t = drawTreasure(w);
      let bonusTxt = grantTreasure(t, w);
      OP.collected.push(t.n);
      setTimeout(()=>{
        OP.phase='explore';
        OP.log.push(`你击败了「${w.name}」的守卫，它掉落了战利品——${bonusTxt}`);
        OP.log.push('战斗结束。你仍在这片箱庭里——继续搜索，或者带着收获撤离。');
        renderOperation();
      }, 900);
      return;
    }
  }
  combatAutoStop();
  victoryRewards(true);
  gainXp(e.xp||0);
  updateHUD();
  const winNode = CB.winNode;
  CB=null;
  setTimeout(()=>gotoNode(winNode), 900);
}
function victoryRewards(withLoot){
  S._wins=(S._wins||0)+1; checkAchievements();
  const e = ENEMIES[CB.id];
  S.gold += Math.round((e.gold||0)*2.5);
  gainXp(Math.round((e.xp||0)*2.5));
  S.echoes = (S.echoes||0)+1; saveSave(); combatLog('残响凝结——回响碎片 +1（击杀奖励）','ok');
  if(hasTagFx('echo')){ S.echoes+=2; saveSave(); combatLog('【词条·回响】残响共鸣——回响碎片再 +2！','ok'); }
  if(S.flag._allyGold){ S.gold += S.flag._allyGold; combatLog('凝光的琼玑阁为你拉来一笔赏金：金币 +'+S.flag._allyGold+'。','ally'); }
  if(e.reward){ combatLog(e.reward,'ok'); S.gold+=8; }
  if(rand(100)<30){ S.fate=(S.fate||0)+1; combatLog('以战养战，气运翻涌——命运点 +1！','gold'); }
  // 天赋成长/回复
  if(S.talents.includes('growth')){
    const keys=['str','agi','int','cha','con','per'];
    const k=keys[rand(keys.length)];
    S.stats[k]++; combatLog(`「无限成长」发动！${k} +1（当前 ${S.stats[k]}）`, 'ok');
  }
  if(S.talents.includes('dragon')){ S.hp=Math.min(S.maxHp,S.hp+5); combatLog(`「龙裔血脉」龙血自愈 +5。`, 'ok'); }
  if(S.talents.includes('body')){
    S.hp=Math.min(S.maxHp,S.hp+15); combatLog(`「纯阳之体」阳气灌顶，回复 15 点生命。`, 'ok');
  }
  updateHUD();
  if(!withLoot) return;
  const gifts = [];
  if(!S.items.includes('potion') && rand(100)<75) { S.items.push('potion'); gifts.push('回响药剂'); }
  if(rand(100)<65) { S.items.push('coin'); gifts.push('命运币'); }
  if(rand(100)<25){ const _own=S.tagBag||[]; const _miss=TAG_POOL.map(t=>t.id).filter(id=>!_own.includes(id)); if(_miss.length){ const _t=_miss[rand(_miss.length)]; S.tagBag.push(_t); gifts.push(tagById(_t).n); } }
  if(gifts.length){ combatLog(`战利品：${gifts.join('、')}`, 'ok'); updateHUD(); }
}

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
let OP = null;
/* ---------- 外挂选择（万界冒险 · 进入世界前选 1-3 个金手指） ---------- */
function renderBooster(worldId){
  const w = worldById(worldId);
  S.nodeId='booster';
  updateHUD();
  const v=$('view-booster');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">万界冒险 · 目标「${esc(w.name)}」</div>
      <div class="scene-title">选择你的外挂（金手指）</div>
      <div class="scene-tagline">网文主角人人有金手指——你也不例外。挑 1-3 个外挂强化这场冒险，选得越狠，赢得越爽。</div>
      <div class="story">系统提示音在你耳畔响起：\n\n“检测到「${esc(w.name)}」世界入口。穿越者协议已激活——\n\n你可以携带至多 <b>3 个</b> 外挂（金手指）进入该世界，它们将在整场冒险中生效。\n\n野心越大，翻车越狠——慎重。”\n\n（已选 <span id="bx-count">0</span>/3）</div>
      <div class="booster-grid" id="booster-grid"></div>
      <div class="choices">
        <div class="choice" id="bx-go"><span class="c-tag">【出发】</span>携外挂进入「${esc(w.name)}」</div>
        <div class="choice" id="bx-back"><span class="c-tag">【返回】</span>回去再看看别的世界</div>
      </div>
    </div>`;
  showView('booster');
  const grid=$('booster-grid');
  const sel=[];
  EXTERNAL_BUFFS.forEach(b=>{
    const card=document.createElement('div');
    card.className='bcard';
    card.innerHTML=`<div class="b-icon">${b.icon}</div><div class="b-name">${esc(b.name)}</div><div class="b-desc">${esc(b.desc)}</div>`;
    card.onclick=()=>{
      const i=sel.indexOf(b.id);
      if(i>=0){ sel.splice(i,1); card.classList.remove('sel'); }
      else if(sel.length<3){ sel.push(b.id); card.classList.add('sel'); }
      else { $('bx-count').textContent='3（已达上限，先取消一个再选）'; return; }
      $('bx-count').textContent = sel.length;
    };
    grid.appendChild(card);
  });
  $('bx-go').onclick=()=>{ S.externals = sel.slice(); applyExternals(w); };
  $('bx-back').onclick=()=>renderWorlds();
  $('view').scrollTop=0; window.scrollTo({top:0});
}
function applyExternals(w){
  EXTERNAL_BUFFS.forEach(b=>{ if(hasBooster(b.id) && b.apply){ try{ b.apply(); }catch(e){} } });
  updateHUD();
  startOperation(w.id);
}

function renderWorlds(){
  S.nodeId='worlds';
  updateHUD();
  const v=$('view-worlds');
  const done = S.worldsCleared.length;
  let html = `<div class="panel">
    <div class="scene-chap">万界冒险 · 第 ${S.run} 周目</div>
    <div class="scene-title">万界冒险 · 世界名录</div>
    <div class="scene-tagline">每一个世界，都是一座藏着故事的箱庭。选一个世界，携外挂进入，去冒险、去搜刮、去征服。</div>
    <div class="story">黑塔帮挖通了通往「故事残响」世界的通道——小说、游戏、传说，什么都有。空岛、江湖、仙山、海沟、深空、旷野、圣巢……\n\n新规矩：<b>每个世界都是敞开的箱庭</b>。进入前可以挑选 <b>1-3 个外挂（金手指）</b>强化冒险；进入后补给满状态，想搜几处搜几处——搜到特色产物、金币、药剂，或者惊动守卫打一架，全凭手气。\n\n搜得越深，世界越凶，可收获也越肥——每个世界有探索上限（低危 8 次、中危 10 次、高危 12 次），搜到极限自动撤离，收益几乎全数带回家。见好就收，快乐加倍。</div>
    <div class="world-grid">`;
  WORLDS.forEach(w=>{
    const locked = done < w.unlock;
    const cleared = S.worldsCleared.includes(w.id);
    const diffTxt = ['','低危','中危','高危'][w.diff];
    const diffCls = 'diff-'+w.diff;
    html += `<div class="wcard ${locked?'locked':''}" data-id="${w.id}">
      ${cleared?'<div class="w-done">✓ 已征服</div>':'<div class="w-diff '+diffCls+'">'+diffTxt+'</div>'}
      <div class="w-style">${esc(w.style)}</div>
      <div class="w-name">${esc(w.name)}</div>
      <div class="w-desc">${esc(w.desc)}</div>
      ${w.special? `<div class="w-special">${esc(w.special)}</div>`:''}
      <div class="w-reward">${locked? '🔒 需先征服 '+w.unlock+' 个世界':'首次征服：'+esc(w.reward.name)+(w.mate? ' + 强力队友「'+esc((teammateById(w.mate)||{}).name||w.mate)+'」':'')+'<br>探索上限 '+ (6+w.diff*2) +' 次'}</div>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="worlds-back"><span class="c-tag">【返回】</span>返回万界冒险枢纽</div>
    </div></div>`;
  v.innerHTML = html;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  document.querySelectorAll('.wcard').forEach(cd=>{
    cd.onclick=()=>{
      const w=worldById(cd.dataset.id);
      if(S.worldsCleared.length < w.unlock) return;
      renderWorldIntro(w.id);
    };
  });
  $('worlds-back').onclick=()=>renderHub();
}

/* ---------- 世界入场（入场剧情 + 特色玩法 → 选外挂进入） ---------- */
function renderWorldIntro(wid){
  const w = worldById(wid) || WORLDS[0];
  S._worldEntered = true;
  S.nodeId='worldintro';
  updateHUD();
  const v=$('view-worlds');
  const diffTxt = ['','低危','中危','高危'][w.diff];
  const diffCls = 'diff-'+w.diff;
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">万界冒险 · 目标世界</div>
      <div class="scene-title">${esc(w.name)}</div>
      <div class="scene-tagline">${esc(w.style)} ｜ <span class="${diffCls}">${diffTxt}</span> ｜ 探索上限 ${6+w.diff*2} 次</div>
      <div class="story">${fillText(w.intro || w.desc)}</div>
      <div class="notice">${esc(w.special||'')}</div>
      <div class="notice" style="color:#7fe0d0">首通奖励：${esc(w.reward.name)}${w.mate? ' + 强力队友「'+esc((teammateById(w.mate)||{}).name||w.mate)+'」':''}</div>
      <div class="choices">
        <div class="choice" id="wi-surv"><span class="c-tag">【生存】</span>在「${esc(w.name)}」活下去 · 自由生存，无主线束缚，随时归隐结算</div>
        <div class="choice" id="ws-story"><span class="c-tag">${(S.storyDone||[]).indexOf(w.id)>=0?'【重游】':'【剧情】'}</span>${(S.storyDone||[]).indexOf(w.id)>=0?'剧情已通关 · 重新体验该世界剧情':'深入剧情 · 体验该世界命运线'}</div>
        <div class="choice" id="wi-go"><span class="c-tag">【进入】</span>选择外挂 · 进入「${esc(w.name)}」</div>
        <div class="choice" id="wi-back"><span class="c-tag">【返回】</span>看看别的世界</div>
      </div>
    </div>`;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  const _wsBtn=$('ws-story'); if(_wsBtn) _wsBtn.onclick=()=>renderWorldStory(w.id);
  $('wi-surv').onclick=()=>survStart(w.id);
  if(S._survMsg){ const _m=$('view-worlds'); if(_m){ _m.innerHTML='<div class=panel><div class=scene-title>生存结算</div><div class=story>'+esc(S._survMsg)+'</div><div class=choices><div class=choice id=sv-ok><span class=c-tag>【确定】</span>回到世界入口</div></div></div>'; showView('worlds'); const _b=$('sv-ok'); if(_b)_b.onclick=()=>{S._survMsg=null;renderWorldIntro(w.id);}; return; } }
  $('wi-go').onclick=()=>renderBooster(w.id);
  $('wi-back').onclick=()=>renderWorlds();
}


/* ---------- 世界剧情线系统（每个世界 3-4 幕完整剧情 + 特色判定/奖励） ---------- */
function wsTraitOf(tag){
  if(!tag) return null;
  const g='善义和诚谦承醒悟', b='战强夺救闯劫武雷盾', w='巧谋潜析演棋联换付稳拓';
  if(g.indexOf(tag)>=0) return 'good';
  if(b.indexOf(tag)>=0) return 'brave';
  if(w.indexOf(tag)>=0) return 'wise';
  if('莽狂赌偷盗猎捞易'.indexOf(tag)>=0) return 'wild';
  return null;
}
function wsResetVars(wid){ if(!S.wsVars) S.wsVars={}; S.wsVars[wid]={good:0,brave:0,wise:0,wild:0,last:''}; }
function wsTopTrait(wid){
  const v=(S.wsVars&&S.wsVars[wid])||{good:0,brave:0,wise:0,wild:0};
  let top='good', mx=v.good;
  [['brave',v.brave],['wise',v.wise],['wild',v.wild]].forEach(function(e){
    if(e[1]>mx){ top=e[0]; mx=e[1]; }
  });
  return mx>0?top:null;
}
function wsCausalLine(wid, idx){
  const top=wsTopTrait(wid); if(!top) return '';
  const s={
    good:'你以善待人，名声像风一样先你一步传开——有人为你铺路，也有人记住了你的脸。',
    brave:'你的勇名在前方炸响，守卫们握紧了武器——敬你是条硬汉，也防着你三分。',
    wise:'你的筹谋无声落子，暗处的眼睛已经开始留意你的一举一动。',
    wild:'你手快心野，巡卫与商人已经盯上了你这张不守规矩的新面孔。'
  };
  const s2={
    good:'这一路，你始终没忘为何而来——人心所向，比什么都珍贵。',
    brave:'到了这一步，你已经没了退路，也从不打算退——刀在手，心就定。',
    wise:'真相越近，你越冷静——每一步都踩在算计好的位置上。',
    wild:'局势越是危险，你越是兴奋——这就是你要的冒险。'
  };
  return (idx<=1?s:s2)[top];
}
function renderWorldStory(wid){
  S.nodeId = 'worldstory:'+wid;
  updateHUD();
  const w = worldById(wid) || WORLDS[0];
  const st = WORLD_STORIES[wid];
  if(!st) return renderWorldIntro(wid);
  if(!S.worldStory) S.worldStory = {};
  const idx = S.worldStory[wid] || 0;
  if(idx===0) wsResetVars(wid);
  const step = st.steps[idx];
  const v = $('view-worlds');
  const optsHtml = step.opts.map((o,i)=>
    `<div class="choice" id="wso-${i}"><span class="c-tag">【${esc(o.tag||'选择')}】</span>${esc(o.text)}</div>`
  ).join('');
  const msg = S.lastWsMsg || '';
  const causal = (idx>0 && idx<st.steps.length-1) ? wsCausalLine(wid, idx) : '';
  const vv = (S.wsVars&&S.wsVars[wid])||{good:0,brave:0,wise:0,wild:0};
  const bar = '善'+'▮'.repeat(Math.min(3,vv.good))+'·勇'+'▮'.repeat(Math.min(3,vv.brave))+'·谋'+'▮'.repeat(Math.min(3,vv.wise))+'·狂'+'▮'.repeat(Math.min(3,vv.wild));
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">${esc(st.name)} · 世界剧情（${esc(st.src||'')}）</div>
      <div class="scene-title">${esc(step.t)}</div>
      <div class="story">${esc(step.text)}${causal?'\n\n——'+esc(causal):''}</div>
      ${msg?`<div class="notice" style="color:#ffd777">${esc(msg)}</div>`:''}
      <div class="choices">${optsHtml}</div>
      <div class="hint" style="color:#889;margin-top:10px">第 ${idx+1}/${st.steps.length} 幕 ｜ 倾向：${bar} ｜ 判定基于属性（属性×2+1d100 对比 DC），你的每一个选择都会影响最终结局 ｜ 已完成：${(S.storyDone||[]).indexOf(wid)>=0?'是':'否'}</div>
    </div>`;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  step.opts.forEach((o,i)=>{ const b=$('wso-'+i); if(b) b.onclick=()=>wsChoose(wid,i); });
}
function wsChoose(wid, i){
  const st = WORLD_STORIES[wid]; if(!st) return;
  if(!S.worldStory) S.worldStory = {};
  const idx = S.worldStory[wid] || 0;
  const step = st.steps[Math.min(idx, st.steps.length-1)];
  const opt = step.opts[i]; if(!opt) return;
  let msg = opt.log || '你做出了选择。';
  const _voice = voiceById(S.voice);
  // 倾向累积
  const tr = opt.trait || wsTraitOf(opt.tag);
  if(tr){
    if(!S.wsVars) S.wsVars={};
    if(!S.wsVars[wid]) S.wsVars[wid]={good:0,brave:0,wise:0,wild:0,last:''};
    S.wsVars[wid][tr]+=1; S.wsVars[wid].last=tr;
    if(_voice && _voice.trait===tr){ S.wsVars[wid][tr]+=1; msg += '\n【'+_voice.q+'】推了你一把：'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[tr]+' 再 +1'; }
    msg += '（剧情倾向：'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[tr]+' +1）';
  }
  if(opt.check){
    let s = S.stats[opt.check.stat]||0; let dc = opt.check.dc;
    const roll = Math.floor(_rngNext()*100)+1;
    if(_voice && _voice.attr===opt.check.stat){ s += _voice.vbonus||0; msg += '\n【'+_voice.q+'】'+_voice.line+'（检定加成 +'+(_voice.vbonus||0)+'）'; }
    if(_voice && _voice.critN) dc = Math.max(1, dc - _voice.critN);
    const pass = (s*2 + roll) >= dc;
    const branch = pass ? opt.check.ok : opt.check.bad;
    if(branch.fx) wsApplyFx(wid, branch.fx);
    msg = (pass?'【判定通过】':'【判定失败】') + '（'+opt.check.stat.toUpperCase()+' '+s+' · 检定 '+roll+' / DC '+dc+'）' + (branch.log||opt.log||'') + (tr?('（倾向：'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[tr]+' +1）'):'');
  }
  if(opt.fx) wsApplyFx(wid, opt.fx);
  if(opt.done){ S.lastWsMsg = msg; finishWorldStory(wid, opt.done); return; }
  const nidx = (opt.next!=null) ? opt.next : idx+1;
  if(nidx >= st.steps.length){ S.lastWsMsg = msg; finishWorldStory(wid, '剧情落幕，你带着这一路的收获继续前行。'); return; }
  S.worldStory[wid] = nidx;
  S.lastWsMsg = msg;
  renderWorldStory(wid);
}
function wsApplyFx(wid, fx){
  if(!fx) return;
  fx.forEach(function(e){
    const t = e[0], n = e[1];
    if(t==='gold'){ S.gold = Math.max(0, S.gold + n); }
    else if(t==='xp'){ gainXp(n); }
    else if(t==='fate'){ S.fate = Math.max(0, S.fate + n); }
    else if(t==='echo'){ S.echoes = Math.max(0, S.echoes + n); }
    else if(t==='hp'){ S.hp = Math.max(1, Math.min(S.maxHp, S.hp + n)); }
    else if(t==='mp'){ S.mp = Math.max(0, Math.min(S.maxMp, S.mp + n)); }
  });
}
function finishWorldStory(wid, msg){
  const w = worldById(wid) || WORLDS[0];
  if(!S.storyDone) S.storyDone = [];
  if(S.storyDone.indexOf(wid)<0) S.storyDone.push(wid);
  const bonusGold = 60 + (w.diff||1)*40;
  const bonusXp = 60 + (w.diff||1)*30;
  S.gold += bonusGold; gainXp(bonusXp);
  S.fate = (S.fate||0)+1;
  S.echoes = (S.echoes||0)+2; saveSave();
  const _tf = grantBreakthroughTag()||'';
  const _vFin = voiceById(S.voice);
  if(_vFin && _vFin.echoFx){ S.echoes = (S.echoes||0) + _vFin.echoFx; }
  // 多结局结算：按倾向匹配
  const st = WORLD_STORIES[wid];
  const top = wsTopTrait(wid);
  let endTitle='幕落', endText=msg, endNote='';
  if(st && st.endings && top && st.endings[top]){
    const eg = st.endings[top];
    endTitle = eg.t; endText = eg.text;
    if(eg.fx){ wsApplyFx(wid, eg.fx); }
    endNote = '结局·'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[top]+' ｜ 剧情奖励已结算';
  }
  function wsSunnyLine(tp){
    const L = {
      good:'【光之回响】旅程的终点是光。你回望来路——每一份善意都开了花，伙伴们笑着站在你身边。这个故事，是暖的。',
      brave:'【光之回响】风还在吹，路还在脚下。你握紧剑，朝下一个世界迈步——热血不凉，冒险不止。',
      wise:'【光之回响】迷雾散尽，前路清明。你用智慧接住了命运的骰子——原来答案，一直都在你心里。',
      wild:'【光之回响】没有谁规定王座的样子。你以自己的方式赢下这一局，天地大笑，与你击掌——做自己，最畅快。'
    };
    return L[tp] || '【光之回响】故事结束，但冒险还长。每一次选择，都让回响之城的光，更亮一分。';
  }
  const cleared = (S.worldsCleared||[]).indexOf(wid)>=0;
  const v = $('view-worlds');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">${esc(w.name)} · 剧情完结</div>
      <div class="scene-title">${esc(endTitle)}</div>
      <div class="story">${esc(endText)}</div>
      <div class="story" style="color:var(--gold);margin-top:8px">${wsSunnyLine(top)}</div>
      <div class="notice" style="color:#7fe0d0">${endNote?esc(endNote):''} ｜ 基础奖励：${bonusGold} 金币 · ${bonusXp} 经验 · 命运点 +1 · 回响碎片 +2 · 觉醒词条：${_tf}</div>
      <div class="hint" style="color:#889;margin-top:10px">该世界${cleared?'已通关':'尚未通关'} ｜ 换了选择，结局也会变——重游可再刷不同结局</div>
      <div class="choices">
        <div class="choice" id="wse-back"><span class="c-tag">【返回】</span>回到世界介绍</div>
        <div class="choice" id="wse-enter"><span class="c-tag">【进入】</span>选择外挂 · 进入该世界</div>
      </div>
    </div>`;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  $('wse-back').onclick=function(){ renderWorldIntro(wid); };
  $('wse-enter').onclick=function(){ renderBooster(wid); };
  saveSave();
}
function wsCanReplay(wid){ return (S.storyDone||[]).indexOf(wid)>=0; }

/* ---------- 世界模拟器（搜打撤 · 刷资源 / 练手的沙盒） ---------- */

/* ============================================================
   AI 剧情模式 —— 自由输入 · 动态叙事（本地引擎 + 可选远程 LLM）
   ============================================================ */
const AI_META = {"sky": {"name": "浮空群岛", "style": "空岛仙侠", "stages": ["风之回廊", "雷池之底", "风语者王座"], "mood": ["风鸣如潮", "雷光炸裂", "云海翻涌"]}, "wuxia": {"name": "快活林黑市", "style": "武侠江湖", "stages": ["黑市门口", "赌坊深巷", "快活王密室"], "mood": ["刀光剑影", "骰声暗涌", "杀机四伏"]}, "xianxia": {"name": "青云剑宗遗迹", "style": "修仙仙侠", "stages": ["剑冢", "问剑碑", "守剑魂"], "mood": ["剑气如虹", "剑鸣低回", "灵雾弥漫"]}, "ocean": {"name": "深渊海沟", "style": "海洋克苏鲁", "stages": ["深海裂隙", "沉船祭坛", "深渊之眼"], "mood": ["洋流低语", "水压如狱", "幽蓝微光"]}, "apoc": {"name": "辐射废墟", "style": "末世废土", "stages": ["废土边缘", "辐射井底", "旧纪元核心"], "mood": ["焦土生烟", "辐射嗡鸣", "风沙扑面"]}, "fantasy": {"name": "巨龙巢穴", "style": "西幻龙族", "stages": ["龙穴入口", "龙之巢心", "龙之契约"], "mood": ["龙息灼热", "鳞片生辉", "财宝生光"]}, "sci": {"name": "深空站", "style": "科幻星域", "stages": ["失重闸门", "外星信号源", "深空站之心"], "mood": ["星光凝滞", "电流噼啪", "AI低语"]}, "inf": {"name": "副本中枢", "style": "无限流", "stages": ["副本之门", "副本核心区", "中枢之眼"], "mood": ["空间扭曲", "能量乱流", "血光隐现"]}, "zelda": {"name": "旷野神域", "style": "致敬塞尔达", "stages": ["复苏神庙", "英杰残响", "神兽核心"], "mood": ["瘴气弥漫", "神庙幽光", "神兽轰鸣"]}, "hollow": {"name": "圣巢深渊", "style": "致敬空洞骑士", "stages": ["地底虫巢", "白后残响", "深渊回响"], "mood": ["虫鸣低语", "骨钉寒光", "虚空无声"]}, "elden": {"name": "交界之地", "style": "致敬艾尔登法环", "stages": ["黄金树影", "赐福指引", "交界之王座"], "mood": ["黄金辉光", "重力压迫", "律法低鸣"]}, "pet": {"name": "精灵大陆", "style": "致敬宝可梦", "stages": ["精灵学院", "传说精灵森林", "精灵王座"], "mood": ["精灵嬉闹", "藤蔓低垂", "掌声雷动"]}, "sekiro": {"name": "苇名国", "style": "致敬只狼", "stages": ["苇名城下", "少主之托", "剑圣试炼"], "mood": ["樱落如血", "刀锋映月", "战鼓沉沉"]}, "hades": {"name": "冥界试炼", "style": "致敬哈迪斯", "stages": ["冥河渡口", "诸神恩赐", "死神赌约"], "mood": ["冥河滔滔", "神光垂落", "镰影森然"]}, "guoyun": {"name": "国运战场", "style": "国运流", "stages": ["国运祭坛", "气运抽卡", "国运之终"], "mood": ["山河变色", "气运翻涌", "战旗猎猎"]}, "wanzu": {"name": "万族战场", "style": "万族流", "stages": ["万族烽火", "异族使节", "万族之劫"], "mood": ["号角连天", "血染荒原", "烽烟四起"]}, "guimi": {"name": "诡秘之都", "style": "致敬诡秘之主", "stages": ["雾都旧城", "非凡序列", "愚者低语"], "mood": ["煤气灯影", "魔药微光", "低语回响"]}, "honghuang": {"name": "洪荒古界", "style": "洪荒流", "stages": ["混沌初开", "量劫因果", "问道圣人"], "mood": ["紫气东来", "量劫翻涌", "大道苍茫"]}, "zhutian": {"name": "诸天万界", "style": "诸天流", "stages": ["万界枢纽", "域外天魔", "诸天之主"], "mood": ["光流交汇", "世界碎片", "星辰低语"]}, "genshin": {"name": "提瓦特大陆", "style": "致敬原神", "stages": ["蒙德风起地", "深渊教团", "元素共鸣"], "mood": ["蒲公英飞", "元素流转", "七国回声"]}, "free": {"name": "自由梦境", "style": "无限叙事", "stages": ["空白之地", "光门之后", "命运岔路"], "mood": ["虚无缥缈", "光晕流转", "命运低语"]}};

function aiStart(wid){
  if(!AI_META[wid]) wid='free';
  S.ai={on:true, world:wid, stage:0, log:[], mem:{}, turns:0};
  const meta=AI_META[wid];
  const intro=(wid!=='free' && WORLD_STORIES[wid] && WORLD_STORIES[wid].intro)
    ? WORLD_STORIES[wid].intro
    : '你在一片空白中醒来，只有远方的光。输入「行动：……」开始你的故事。';
  S.ai.log.push({role:'ai', text:intro+'\n\n（场景：'+meta.name+' · 阶段一：'+meta.stages[0]+'）'});
  renderAI();
}
function renderAI(){
  if(!S.ai) S.ai={on:false,world:'free',stage:0,log:[],mem:{},turns:0};
  S.nodeId='ai'; S._returnNode=null;
  autoSave(); updateHUD();
  const v=$('view-ai');
  const meta=AI_META[S.ai.world]||AI_META.free;
  const api=S.aiApi||{};
  const onLLM = !!(api.key && api.endpoint);
  const rows=(S.ai.log||[]).map(l=>{
    if(l.role==='me') return '<div class="ai-line me"><span class="ai-who">你</span>'+esc(l.text)+'</div>';
    return '<div class="ai-line ai"><span class="ai-who">AI · 叙事</span>'+esc(l.text).replace(/\n/g,'<br>')+'</div>';
  }).join('');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">AI 剧情模式 · ${esc(meta.name)}（${esc(meta.style)}）</div>
      <div class="scene-title">自由叙事 · 你的故事由你书写</div>
      <div class="scene-tagline">没有固定选项。输入你想做的任何事——「行动：……」「说：……」「剧情：……」「看：……」，叙事实时回应。你偷过的东西会被记住，你救下的人会回来报恩。</div>
      <div class="ai-topbar">
        <button data-action="aiWorldPick">🌏 更换场景</button>
        <button data-action="aiToggleSet">${onLLM?'⚡ 已接远程 AI':'🤖 本地引擎'}</button>
        <button data-action="aiReset">◀ 返回枢纽</button>
      </div>
      <div id="ai-set" class="ai-set" style="display:none"></div>
      <div id="ai-scenepick" class="ai-set" style="display:none"></div>
      <div class="ai-prog">场景阶段：${esc(meta.stages[Math.min(S.ai.stage||0,2)])} ${S.ai.stage>=2?'（已到末章，继续行动可通关）':''} ｜ 本局记忆：${(S.ai.mem&&Object.keys(S.ai.mem).length||0)} 条 ｜ 回合 ${S.ai.turns||0}</div>
      <div class="ai-log">${rows||'<div class="ai-line ai"><span class="ai-who">AI · 叙事</span>选择一个场景，开始你的自由冒险。</div>'}</div>
      <div class="ai-inputrow">
        <input id="ai-in" class="ai-in" placeholder="输入行动 / 说 / 剧情 / 看…… 例：调查那座雕像 / 对守卫说：放我进去" onkeydown="if(event.key==='Enter')aiSubmit()">
        <button data-action="aiSubmit">行动</button>
      </div>
      <div class="ai-quick">
        <button data-action="aiQuick" data-args='["调查周围"]'>🔍 调查</button>
        <button data-action="aiQuick" data-args='["向前探索"]'>➡ 前进</button>
        <button data-action="aiQuick" data-args='["攻击眼前的敌人"]'>⚔ 战斗</button>
        <button data-action="aiQuick" data-args='["和遇到的NPC交谈"]'>💬 交谈</button>
        <button data-action="aiQuick" data-args='["搜刮战利品"]'>💰 搜刮</button>
        <button data-action="aiQuick" data-args='["观察远处"]'>👁 看</button>
      </div>
      <div class="hint">提示：输入越具体，叙事越精彩。每次行动都会结算收益与风险，探索到底可通关本场景（首通 +2 命运点）。没接远程 AI 时由本地引擎驱动，完全离线可用。</div>
    </div>`;
  showView('ai');
}
function aiToggleSet(){
  const box=$('ai-set'); if(box.style.display==='none'){ box.style.display='block'; }
  const api=S.aiApi||{};
  box.innerHTML = `
    <h3>AI 引擎设置</h3>
    <p style="margin:0 0 6px;font-size:13px;color:#bbb">本地引擎无需配置，开箱即玩。想接入真实 AI 获得真正的无限剧情？填写任一 OpenAI 兼容接口（endpoint + key + 模型）：</p>
    <label>接口地址 endpoint</label>
    <input id="ai-ep" value="${esc(api.endpoint||'')}" placeholder="https://api.openai.com/v1">
    <label>API Key</label>
    <input id="ai-key" type="password" value="${esc(api.key||'')}" placeholder="sk-...">
    <label>模型</label>
    <input id="ai-model" value="${esc(api.model||'gpt-4o-mini')}" placeholder="gpt-4o-mini">
    <button data-action="aiSaveSet">保存设置</button>
    <button data-action="aiToggleSet">收起</button>
    <p class="hint">Key 只保存在你本机浏览器 localStorage，请求直接发往你填写的接口，不上传任何服务器。请求失败会自动切回本地引擎。</p>`;
}
function aiSaveSet(){
  const ep=$('ai-ep').value.trim(), key=$('ai-key').value.trim(), model=$('ai-model').value.trim();
  if(ep||key){ S.aiApi={endpoint:ep,key:key,model:model||'gpt-4o-mini'}; }
  else { S.aiApi=null; }
  saveSave(); renderAI();
}
function aiWorldPick(){
  const box=$('ai-scenepick');
  const list=Object.keys(AI_META).map(k=>{
    const m=AI_META[k];
    return '<div class="ai-witem" data-action="aiStart" data-args=\''+JSON.stringify([k])+'\'><b>'+esc(m.name)+'</b><span>'+esc(m.style)+' · '+(S.aiCleared&&S.aiCleared.indexOf(k)>=0?'已通关':'未通关')+'</span></div>';
  }).join('');
  box.innerHTML='<h3>选择叙事场景（21 个）</h3><div class="ai-wlist">'+list+'</div><button data-action="aiWorldPickHide">收起</button>';
  box.style.display = box.style.display==='none'?'block':'none';
}
function aiWorldPickHide(){ $('ai-scenepick').style.display='none'; }
function aiReset(){
  S.ai.on=false; S._returnNode='hub'; renderHub();
}
function aiQuick(cmd){ aiSubmitStr(cmd); }
async function aiSubmit(){ const el=$('ai-in'); aiSubmitStr(el.value); }
async function aiSubmitStr(raw){
  if(!S.ai.on) return;
  const text=String(raw||'').trim(); if(!text) return;
  S.ai.turns=(S.ai.turns||0)+1;
  S.ai.log.push({role:'me', text:text});
  const api=S.aiApi;
  const useLLM = !!(api && api.key && api.endpoint);
  if(useLLM){
    S.ai.log.push({role:'ai', text:'（AI 叙事思考中……）'});
    renderAI();
    try{
      const t=await aiLLM(text);
      S.ai.log[S.ai.log.length-1]={role:'ai', text:t};
    }catch(e){
      S.ai.log[S.ai.log.length-1]={role:'ai', text:'（远程 AI 连接失败，已切换本地引擎）'};
      const r=aiLocal(text);
      if(r&&r.text) S.ai.log.push({role:'ai', text:r.text});
      aiApply(r);
    }
  }else{
    const r=aiLocal(text);
    if(r&&r.text) S.ai.log.push({role:'ai', text:r.text});
    aiApply(r);
  }
  autoSave(); updateHUD(); renderAI();
  if(S.hp<=0){ S.hp=0; renderDeath(); }
}
function aiLLMPrompt(){
  const meta=AI_META[S.ai.world]||AI_META.free;
  const w = S.ai.world==='free'?null:worldById(S.ai.world);
  let sp='你是《赢赢赢，骰子中间窜窜窜之文游大冒险》的 AI 叙事主持（DM），用简体中文、第二人称（你）写 3-5 句沉浸式叙事推进剧情，结尾给 1-3 个建议动作（用【】括起来）。';
  sp+='当前场景：'+meta.name+'（'+meta.style+'），叙事阶段：'+meta.stages[Math.min(S.ai.stage||0,2)]+'。';
  if(w){ sp+='场景特色：'+w.special+'；可能遭遇的敌人：'+(ENEMIES[w.enemy]?ENEMIES[w.enemy].name:w.enemy)+'；当地特产：'+w.loot+'；剧情背景：'+(WORLD_STORIES[w.id]?WORLD_STORIES[w.id].intro:'')+'。'; }
  sp+='玩家状态：生命 '+S.hp+'/'+S.maxHp+'、法力 '+S.mp+'/'+S.maxMp+'、金币 '+S.gold+'、命运点 '+S.fate+'、属性 '+JSON.stringify(S.stats)+'。';
  sp+='规则：接受玩家任何合理指令（行动/说话/剧情/观察），有起承转合；不要替玩家做决定；危险与收益并存；三阶段推进后给本场景一个结局。';
  return sp;
}
async function aiLLM(raw){
  const api=S.aiApi;
  const url=(api.endpoint||'').replace(/\/+$/,'')+'/chat/completions';
  const hist=(S.ai.log||[]).slice(-24).map(l=>({role:l.role==='me'?'user':'assistant', content:l.text}));
  const res=await fetch(url,{
    method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+(api.key||'')},
    body:JSON.stringify({model:api.model||'gpt-4o-mini', messages:[{role:'system',content:aiLLMPrompt()}].concat(hist)})
  });
  if(!res.ok) throw new Error('HTTP '+res.status);
  const j=await res.json();
  const c=j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;
  return c||'（AI 没有回应，试试换个说法。）';
}
function aiApply(r){
  if(!r) return;
  if(r.gold) S.gold=Math.max(0,S.gold+r.gold);
  if(r.xp) gainXp(r.xp);
  if(r.fate) S.fate=(S.fate||0)+r.fate;
  if(r.hp) S.hp=Math.min(S.maxHp,S.hp+r.hp);
  if(r.mp) S.mp=Math.min(S.maxMp,S.mp+r.mp);
  if(r.dmg) S.hp=Math.max(0,S.hp-r.dmg);
  if(r.progress) S.ai.stage=Math.min(2,(S.ai.stage||0)+r.progress);
  if(r.stolen) S.ai.mem.stolen=true;
  if(r.saved) S.ai.mem.saved=true;
  if(r.item) S.ai.mem.items=(S.ai.mem.items||0)+r.item;
  if(r.fight) S.ai.mem.fights=(S.ai.mem.fights||0)+1;
  if(r.win) S.ai.mem.wins=(S.ai.mem.wins||0)+1;
  if(r.clear && S.aiCleared.indexOf(S.ai.world)<0){ S.aiCleared.push(S.ai.world); S.fate=(S.fate||0)+r.fate||0; }
}
function aiIntent(raw){
  const m=String(raw||'').match(/^(行动|do|说|say|剧情|story|看|see)\s*[:：]?\s*(.*)$/i);
  if(m){ const pre=m[1].toLowerCase(), t=m[2];
    if(pre==='行动'||pre==='do') return {type:'do',t};
    if(pre==='说'||pre==='say') return {type:'say',t};
    if(pre==='剧情'||pre==='story') return {type:'story',t};
    if(pre==='看'||pre==='see') return {type:'see',t};
  }
  const t=String(raw||'');
  if(/(逃|跑|撤|躲|溜|离开|撤离|撤退)/.test(t)) return {type:'flee',t};
  if(/(偷|潜|偷袭|暗杀|窃|摸走)/.test(t)) return {type:'steal',t};
  if(/(攻击|打|杀|砍|战|战斗|揍|猎杀|放技能|释放)/.test(t)) return {type:'attack',t};
  if(/(去|走向|进入|探索|前进|搜索|前往|闯|推门|开门|迈步|深入)/.test(t)) return {type:'move',t};
  if(/(看|观察|检查|查看|调查|环顾|望|审视|打量|搜索|侦测)/.test(t)) return {type:'look',t};
  if(/(问|交谈|询问|对话|和|跟|找|打听|聊聊|求|拜见|喊)/.test(t) && !/(杀|打|抢|偷)/.test(t)) return {type:'talk',t};
  if(/(捡|拿|搜刮|拾取|取走|摸尸|搜身|收刮|搬)/.test(t)) return {type:'take',t};
  if(/(喝|吃|用|使用|装备|施展|念咒|喝药|服药|拿药)/.test(t)) return {type:'use',t};
  return {type:'do',t};
}
function aiRoll(stat,dc){
  const st=S.stats[stat]||0;
  const d=Math.floor(_rngNext()*100)+1;
  const total=st*2+d;
  const grade=total>=dc+30?'great':(total>=dc?'pass':(total>=dc-20?'fail':'fumble'));
  return {total:d, grade};
}
function aiLocal(raw){
  const meta=AI_META[S.ai.world]||AI_META.free;
  const w=S.ai.world==='free'?null:worldById(S.ai.world);
  const stage=Math.min(S.ai.stage||0,2);
  const stageName=meta.stages[stage];
  const enemy=w?w.enemy:'未知存在';
  const loot=w?w.loot:'未知宝物';
  const special=w?w.special:'无限可能';
  const mem=S.ai.mem||{};
  const rnd=a=>a[Math.floor(_rngNext()*a.length)];
  const it=aiIntent(raw);
  if(mem.stolen && _rngNext()<0.15 && (it.type==='move'||it.type==='look'||it.type==='do'||it.type==='take')){
    return {text:'你刚动手，一声唿哨炸开'+rnd(['寂静','喧闹','暮色'])+'——「站住！就是那个偷了货的小子！」守卫竟一眼认出了你。偷过的东西，迟早是要还的。',dmg:6,xp:4};
  }
  if(mem.saved && _rngNext()<0.12 && (it.type==='move'||it.type==='do'||it.type==='look')){
    return {text:'一个身影从暗处闪出，把一包东西塞进你手里：「那天你救了我一命，这个你拿着。」——善缘结善果。',gold:8,xp:3,hp:10,saved:false};
  }
  switch(it.type){
    case 'move': return aiL_move(meta,w,stage,stageName,enemy,special,rnd,it.t);
    case 'look': return aiL_look(meta,w,stage,stageName,loot,enemy,rnd,it.t);
    case 'talk': return aiL_talk(meta,w,stage,stageName,special,rnd,it.t);
    case 'attack': return aiL_attack(meta,w,stage,stageName,enemy,rnd,it.t);
    case 'steal': return aiL_steal(meta,w,stage,stageName,rnd,it.t);
    case 'take': return aiL_take(meta,w,stage,stageName,loot,rnd,it.t);
    case 'use': return aiL_use(meta,w,stage,stageName,rnd,it.t);
    case 'flee': return aiL_flee(meta,w,stage,stageName,rnd,it.t);
    case 'say': return aiL_say(meta,w,stage,stageName,special,rnd,it.t);
    case 'story': case 'see': case 'do':
    default: return aiL_do(meta,w,stage,stageName,enemy,loot,special,rnd,it.t);
  }
}
function aiL_move(meta,w,stage,stageName,enemy,special,rnd,t){
  const r=aiRoll('per',60);
  if(stage>=2 && r.grade!=='fumble'){
    return aiFinish(meta,w);
  }
  if(r.grade==='great'||r.grade==='pass'){
    if(_rngNext()<0.6){
      const next=Math.min(2,stage+1);
      const txt=r.grade==='great'
        ? rnd(['你循着'+meta.mood[stage]+'一路向前，拨开迷雾，前方豁然开朗——已踏入「'+meta.stages[next]+'」。','脚下'+meta.mood[stage]+'，你走得极稳，一条前人留下的路标把你引向「'+meta.stages[next]+'」。'])
        : rnd(['你谨慎前行，穿过重重障碍，抵达了「'+meta.stages[next]+'」。','绕过了几处险地，你终于摸到了「'+meta.stages[next]+'」的入口。']);
      return {text:txt, progress:1, xp:6, gold:4};
    }
    return {text:rnd(['你稳步前行，'+meta.mood[stage]+'中一切如常。','你向前推进了一段路，'+rnd(['发现了新的线索','听见了远处'+enemy+'的动静','脚印通向更深处'])+'。']), xp:3};
  }
  return {text:rnd(['你冒进了一步，脚下'+rnd(['一滑','一软','一陷'])+'，'+meta.mood[stage]+'中传来危险的声响，你只得退回。','前路被'+rnd(['落石','荆棘','机关'])+'挡住，你撞了个灰头土脸。']), dmg:4, xp:1};
}
function aiL_look(meta,w,stage,stageName,loot,enemy,rnd,t){
  const r=aiRoll('per',55);
  if(r.grade==='great'||r.grade==='pass'){
    const finds=rnd([
      '你凑近细看，在'+rnd(['墙缝','石板下','残骸中'])+'发现一包'+loot+'！',
      '你的目光扫过'+stageName+'，捕捉到'+enemy+'留下的'+rnd(['爪痕','足迹','标记'])+'，循迹必有所获。',
      '你敏锐地察觉到'+rnd(['一处暗门','一道机关','一个隐秘夹层'])+'——这正是'+special+'的线索。'
    ]);
    return {text:finds+'（感知检定成功）', gold:6, xp:5, hp:6};
  }
  return {text:rnd(['你看了半天，'+meta.mood[stage]+'里什么异常都没有。','视线被'+rnd(['雾气','阴影','乱石'])+'挡住，你看不真切。']), xp:1};
}
function aiL_talk(meta,w,stage,stageName,special,rnd,t){
  const r=aiRoll('cha',55);
  if(r.grade==='great'||r.grade==='pass'){
    const info=r.grade==='great'
      ? rnd(['对方被你的人格魅力折服，压低声音说了个惊天秘密：'+special+'就藏在「'+stageName+'」深处。','你三言两语套出了关键情报，还收获一份厚礼。'])
      : rnd(['对方半信半疑，但还是透露了些有用的消息。','聊了几句，你知道了这里最近不太平——有'+rnd(['陌生人','怪事','宝贝'])+'出没。']);
    return {text:info, gold:5, xp:4};
  }
  return {text:rnd(['对方警惕地打量你，什么也不肯说。','话不投机，对方甩手就走，你只碰了一鼻子灰。']), dmg:1};
}
function aiL_attack(meta,w,stage,stageName,enemy,rnd,t){
  const r=aiRoll('str',65);
  if(r.grade==='great'||r.grade==='pass'){
    const txt=r.grade==='great'
      ? rnd(['你一击制敌，'+enemy+'轰然倒地，爆出'+(stage>=2?'大把财宝':'一堆战利品')+'！','你的出手快若惊雷，'+enemy+'连惨嚎都没来得及发出。'])
      : rnd(['你与'+enemy+'缠斗数合，最终将它击退，捡到了战利品。','一番苦战，'+enemy+'倒下了，你也微微喘着气。']);
    return {text:txt, gold:9, xp:9, win:true, fight:true, hp:stage>=2? -4:0};
  }
  if(r.grade==='fail'){
    return {text:rnd([''+enemy+'反手一击，你躲闪不及，被狠狠撂倒。','你贸然出手，'+enemy+'早有防备，你吃了大亏。']), dmg:8, fight:true};
  }
  return {text:rnd(['你刚举起手，'+enemy+'先发制人，把你按在地上——附近还有人虎视眈眈，此地不宜久留。','对手太强，你被打得连连后退，差点栽进'+meta.mood[stage]+'里。']), dmg:14, fight:true};
}
function aiL_steal(meta,w,stage,stageName,rnd,t){
  const r=aiRoll('agi',70);
  if(r.grade==='great'){
    return {text:'你的手快得几乎留下残影，东西到手，四周竟无一人察觉——这手绝活，值了。',gold:12,xp:8,stolen:true,item:1};
  }
  if(r.grade==='pass'){
    return {text:'你趁乱摸走一包东西，刚转身，身后传来一声「咦？」——你头也不回地溜了。',gold:7,xp:5,stolen:true,item:1};
  }
  return {text:rnd(['你的手刚伸出去，就被当场抓住！「好你个贼！」你被臭骂一顿，赔了点钱。','偷鸡不成蚀把米——你被抓了个现行，狼狈逃窜。']), gold:-6, dmg:5, stolen:true};
}
function aiL_take(meta,w,stage,stageName,loot,rnd,t){
  const r=aiRoll('per',50);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你搜刮一番，翻出'+loot+'——正是好东西！','你在地上捡到一份意外之财。']), gold:6, xp:3, item:1, hp:4};
  }
  return {text:'你翻了半天，'+rnd(['一无所获','只找到些破烂','脚下一空，摔了一跤'])+'。', dmg:2};
}
function aiL_use(meta,w,stage,stageName,rnd,t){
  const r=aiRoll('int',55);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你掏出'+rnd(['药剂','法宝','符箓'])+'，'+meta.mood[stage]+'中泛起一阵暖光，你的状态恢复了不少。','你施展'+rnd(['灵术','咒诀','机关术'])+'，意外地触发了'+stageName+'的一处机关，宝光一闪。']), hp:18, mp:12, xp:4};
  }
  return {text:rnd(['你摆弄了半天，'+rnd(['没起作用','还弄出了一阵怪响','差点把自己点着'])+'。']), dmg:3, xp:1};
}
function aiL_flee(meta,w,stage,stageName,rnd,t){
  const r=aiRoll('agi',60);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你脚底抹油，身影一晃就没入'+meta.mood[stage]+'中，把追兵远远甩开。','你溜得干净利落，没人发现你刚才来过。']), xp:4, hp:6};
  }
  return {text:rnd(['你刚转身就被绊倒，'+(stage>=1?'摔进陷阱里，':'灰头土脸，')+'狼狈不堪。','逃跑路线被堵死，你只得硬着头皮折返。']), dmg:6};
}
function aiL_say(meta,w,stage,stageName,special,rnd,t){
  const r=aiRoll('cha',55);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你一番话掷地有声，在场之人都对你刮目相看——声望这种东西，攒下来总有用。','你开口即见功力，对方连连点头，把'+special+'的情报告诉了你。']), fate:1, xp:5};
  }
  return {text:rnd(['你说的话没人当真，场面一度有些尴尬。','话一出口你就后悔了——这话说得，还不如不说。']), xp:1};
}
function aiL_do(meta,w,stage,stageName,enemy,loot,special,rnd,t){
  const r=aiRoll('agi',60);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你做了个出人意料的举动，'+meta.mood[stage]+'都为之凝固——居然真的'+rnd(['成了','有门道','恰到好处'])+'！','你的大胆尝试收到奇效，'+stageName+'里'+rnd(['宝光一闪','一阵骚动','传来一声惊呼'])+'。']), gold:5, xp:5, hp:5};
  }
  return {text:rnd(['你贸然行动，'+meta.mood[stage]+'里'+rnd(['响起警报','一阵骚乱','暗处有人冷笑'])+'，你只得收手。','你的举动引来'+enemy+'的注意，只得赶紧躲开。']), dmg:5, xp:1};
}
function aiFinish(meta,w){
  const first=(S.aiCleared||[]).indexOf(S.ai.world)<0;
  let text='你一路走到了「'+meta.stages[2]+'」的尽头。';
  if(w){ text+=' '+w.special+'在这一刻彻底属于你——'+w.name+'的传说里，刻下了你的名字。'; }
  else { text+=' 梦境归于平静，但你知道，故事才刚刚开始。'; }
  text+= first?' 你已走完本场景的主线叙事，命运点 +2。':'（本场景你早已通关，仍可自由探索。）';
  return {text:text, clear:true, fate:2, xp:20, gold:15};
}


/* ============================================================
   生存沙盒模式 —— 借鉴《在异世界活下去》：无主线 · 天数推进 · 行动回合 · 生存资源 · 随机事件 · 归隐/死亡/命运结局
   ============================================================ */
const SURV_COMMON = [{"name": "天气突变", "desc": "天空毫无征兆地变了脸，狂风夹杂着冰雹劈头盖脸砸下来。", "opts": [{"text": "找地方躲避", "fx": {"stamina": -1, "mind": 1}}, {"text": "顶着风雨赶路", "stat": "con", "dc": 65, "ok": {"xp": 6, "gold": 2}, "bad": {"dmg": 6}}, {"text": "收集雨水", "fx": {"food": 1, "stamina": -1}}]}, {"name": "神秘商人", "desc": "一个裹着黑袍的商人突然出现：「稀罕货，要么？」货摊上堆着发光的东西。", "opts": [{"text": "买一件", "fx": {"gold": -6, "item": 1}}, {"text": "以物易物", "fx": {"food": -2, "item": 1}}, {"text": "抢了他的货就跑", "stat": "agi", "dc": 75, "ok": {"gold": 12, "stolen": 1}, "bad": {"dmg": 9}}]}, {"name": "路遇伤者", "desc": "路边躺着个受伤的旅人，气息微弱，正艰难地朝你伸手。", "opts": [{"text": "上前救治", "trait": "good", "fx": {"mind": 2, "fate": 1, "stamina": -1}}, {"text": "搜他身", "stat": "per", "dc": 60, "ok": {"gold": 6, "item": 1}, "bad": {"mind": -2}}, {"text": "绕道而行", "fx": {"mind": -1}}]}, {"name": "神秘馈赠", "desc": "你发现脚边不知何时多了一只小包裹，系着红绳，像是有人特意留下的。", "opts": [{"text": "打开看看", "fx": {"gold": 5, "item": 1}}, {"text": "警惕地退开", "fx": {"mind": 1}}, {"text": "收起来，不碰它", "fx": {"stamina": -1}}]}, {"name": "遗迹石门", "desc": "一座半掩的石门出现在面前，门缝里透出幽光，还刻着警告的文字。", "opts": [{"text": "推门而入", "stat": "int", "dc": 65, "ok": {"gold": 10, "item": 1, "depth": 1}, "bad": {"dmg": 8, "mind": -1}}, {"text": "观察门口机关", "stat": "per", "dc": 60, "ok": {"xp": 6}, "bad": {"stamina": -2}}, {"text": "离开", "fx": {"stamina": -1}}]}, {"name": "灵感涌现", "desc": "忽然间，一段领悟涌上心头，你隐约触摸到了某种力量的本质。", "opts": [{"text": "顺势参悟", "fx": {"xp": 10, "fate": 1}}, {"text": "记下来", "fx": {"xp": 5, "stamina": -1}}, {"text": "分享给同伴", "trait": "good", "fx": {"mind": 2, "xp": 4}}]}, {"name": "疾疫蔓延", "desc": "附近开始流行一种奇怪的病，人人面色发青，连空气都带着苦味。", "opts": [{"text": "熬药预防", "fx": {"food": -1, "mind": 1}}, {"text": "远离人群", "fx": {"stamina": -2, "mind": 1}}, {"text": "帮他们熬药", "trait": "good", "fx": {"fate": 1, "mind": 2}}]}, {"name": "暗巷遇劫", "desc": "一条暗巷里闪出几个蒙面人：「把值钱的东西留下。」", "opts": [{"text": "交出钱财保平安", "fx": {"gold": -8}}, {"text": "硬拼", "stat": "str", "dc": 65, "ok": {"xp": 8, "gold": 6}, "bad": {"dmg": 10}}, {"text": "趁乱逃跑", "stat": "agi", "dc": 60, "ok": {"stamina": 1}, "bad": {"dmg": 4}}]}, {"name": "夜半歌声", "desc": "深夜里传来一段空灵的歌声，像在召唤什么，又像在诉说什么。", "opts": [{"text": "循声去看看", "stat": "per", "dc": 65, "ok": {"gold": 6, "fate": 1}, "bad": {"mind": -2}}, {"text": "捂住耳朵睡觉", "fx": {"stamina": 1, "mind": 1}}, {"text": "跟着唱", "trait": "wild", "fx": {"mind": -1, "xp": 4}}]}, {"name": "古井", "desc": "一口干涸的古井，井底似乎有什么东西在反光。", "opts": [{"text": "放下绳索下去", "stat": "agi", "dc": 70, "ok": {"gold": 8, "item": 1}, "bad": {"dmg": 7}}, {"text": "朝井里喊话", "fx": {"mind": 1, "xp": 2}}, {"text": "盖好井口", "trait": "good", "fx": {"mind": 1}}]}, {"name": "老友来信", "desc": "有人托人捎来一封信，说你以前的一个老友正在某个地方等你。", "opts": [{"text": "动身前往", "fx": {"stamina": -2, "fate": 1}}, {"text": "先忙完眼前的事", "fx": {"mind": 1}}, {"text": "托人回信", "fx": {"gold": -1, "mind": 1}}]}, {"name": "丰盛晚宴", "desc": "偶遇一场篝火晚宴，主人家热情地招呼你入座，烤肉的香气直钻鼻尖。", "opts": [{"text": "大快朵颐", "fx": {"food": 3, "mind": 1}}, {"text": "帮忙打下手", "trait": "good", "fx": {"food": 2, "fate": 1}}, {"text": "警惕地吃一点", "fx": {"food": 1, "mind": -1}}]}];
const WORLD_SURV = {"sky": [{"name": "落羽商队", "desc": "一队背生风羽的商旅从云海上掠过，为首的老者朝你招手：「少年，捎你一程？」", "opts": [{"text": "搭上商队，顺风而行", "fx": {"depth": 1, "food": 1, "mind": 1}}, {"text": "婉拒，独自滑翔", "fx": {"stamina": -1, "gold": 2}}, {"text": "趁乱摸走一只风羽", "stat": "agi", "dc": 70, "ok": {"gold": 8, "item": 1, "stolen": 1}, "bad": {"mind": -2, "stolen": 1}}]}, {"name": "雷池惊雷", "desc": "雷池边缘雷光游走，一块磁铁般的「引雷石」嵌在岩缝里，据说能引开雷击。", "opts": [{"text": "徒手去抠引雷石", "stat": "con", "dc": 65, "ok": {"item": 1, "gold": 6}, "bad": {"dmg": 10, "food": -1}}, {"text": "用长杆远远挑开，先躲雷", "fx": {"mind": 1, "stamina": -1}}, {"text": "放弃，绕路", "fx": {"food": -1}}]}, {"name": "风语者的回音", "desc": "一块风语石碑嗡嗡作响，据说向它倾诉衷肠，能换来一段风之祝福。", "opts": [{"text": "向石碑倾诉心事", "fx": {"mind": 2, "fate": 1}}, {"text": "装模作样念咒骗祝福", "stat": "cha", "dc": 60, "ok": {"gold": 5}, "bad": {"mind": -1}}, {"text": "一剑劈了石碑", "trait": "wild", "fx": {"dmg": -2, "gold": 3, "mind": -1}}]}, {"name": "云海迷航", "desc": "一场浓雾卷来，云海不辨东西，你在一处废弃的空岛残骸上搁浅。", "opts": [{"text": "用回声探测辨方向", "stat": "per", "dc": 55, "ok": {"food": 1, "mind": 1}, "bad": {"stamina": -2}}, {"text": "就地扎营等雾散", "fx": {"stamina": 2, "food": -2}}, {"text": "跳向最近的浮岛赌一把", "stat": "agi", "dc": 75, "ok": {"depth": 1, "gold": 4}, "bad": {"dmg": 8}}]}], "wuxia": [{"name": "赌坊风云", "desc": "快活林赌坊里人声鼎沸，庄家摇骰子的手在桌下一动——十赌九骗。", "opts": [{"text": "下注押大，博一把", "stat": "per", "dc": 60, "ok": {"gold": 15}, "bad": {"gold": -10}}, {"text": "揭穿庄家出千", "trait": "brave", "stat": "cha", "dc": 65, "ok": {"gold": 8, "mind": 2}, "bad": {"dmg": 5}}, {"text": "转身就走", "fx": {"mind": 1}}]}, {"name": "黑市蛇影", "desc": "黑市最深处，一个戴斗笠的汉子向你亮出半截蛇形匕首要出手。", "opts": [{"text": "先发制人", "stat": "agi", "dc": 60, "ok": {"gold": 10, "xp": 8}, "bad": {"dmg": 9}}, {"text": "出价买他的匕", "fx": {"gold": -8, "item": 1}}, {"text": "绕道而行", "fx": {"stamina": -1}}]}, {"name": "酒馆说书", "desc": "酒馆里说书先生正讲「三年前的快活王」旧事，堂下听得入迷。", "opts": [{"text": "请酒一碗，套话", "fx": {"gold": -2, "mind": 2}}, {"text": "追问快活王密室方位", "stat": "cha", "dc": 65, "ok": {"depth": 1, "gold": 4}, "bad": {"stamina": -1}}, {"text": "拍案叫好，江湖义气", "trait": "brave", "fx": {"fate": 1}}]}, {"name": "夜巷追影", "desc": "深夜巷中，一个黑影背着一只鼓囊囊的布袋狂奔，身后追兵大喊「抓贼」。", "opts": [{"text": "出手拦下黑影", "stat": "str", "dc": 60, "ok": {"gold": 12, "mind": 2}, "bad": {"dmg": 7}}, {"text": "假意帮忙，黑吃黑", "stat": "agi", "dc": 75, "ok": {"gold": 18, "stolen": 1}, "bad": {"dmg": 9, "stolen": 1}}, {"text": "事不关己，高高挂起", "fx": {"mind": -1}}]}], "xianxia": [{"name": "剑冢残剑", "desc": "剑冢深处插着一柄锈迹斑斑的古剑，剑身嗡鸣，似在等你。", "opts": [{"text": "拔剑试锋", "stat": "str", "dc": 60, "ok": {"item": 1, "xp": 10}, "bad": {"dmg": 8}}, {"text": "以剑礼参拜", "trait": "good", "fx": {"mind": 2, "fate": 1}}, {"text": "引剑气淬体", "stat": "int", "dc": 70, "ok": {"xp": 15, "stamina": -2}, "bad": {"dmg": 6}}]}, {"name": "问剑碑试", "desc": "问剑碑前剑光如瀑，一老道闭目而立：「答我一句，剑是什么？」", "opts": [{"text": "「剑是杀伐」", "trait": "brave", "fx": {"xp": 8, "mind": 1}}, {"text": "「剑是守心」", "trait": "good", "fx": {"xp": 8, "fate": 1}}, {"text": "「剑是歪门邪道，不如法宝」", "stat": "cha", "dc": 55, "ok": {"gold": 5}, "bad": {"mind": -1}}]}, {"name": "灵药之争", "desc": "一株七叶灵草长在崖边，另一名修士也正虎视眈眈。", "opts": [{"text": "抢先采下", "stat": "agi", "dc": 60, "ok": {"food": 2, "gold": 6}, "bad": {"dmg": 5}}, {"text": "分一半给他", "trait": "good", "fx": {"food": 1, "mind": 2}}, {"text": "设下陷阱等他先采再夺", "stat": "per", "dc": 70, "ok": {"gold": 10, "stolen": 1}, "bad": {"stamina": -2}}]}, {"name": "守剑魂夜话", "desc": "守剑魂的老魂灵在月下低语，问你可愿听一段百年旧事。", "opts": [{"text": "听故事", "fx": {"mind": 2, "xp": 6}}, {"text": "问剑道真意", "stat": "int", "dc": 65, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -1}}, {"text": "索要他的剑谱", "stat": "cha", "dc": 75, "ok": {"item": 1, "gold": 8}, "bad": {"mind": -2}}]}], "ocean": [{"name": "沉船宝藏", "desc": "一艘锈蚀的沉船半埋在沙里，舱门半开，里面隐约有宝光。", "opts": [{"text": "游进去搜刮", "stat": "per", "dc": 60, "ok": {"gold": 12, "item": 1}, "bad": {"dmg": 7, "mind": -1}}, {"text": "先堵住舱门防怪物", "fx": {"stamina": -2, "mind": 1}}, {"text": "记住位置，回头再说", "fx": {"depth": -1}}]}, {"name": "深海低语", "desc": "深渊里传来若有若无的低语，仿佛在呼唤你的名字——理智正在流逝。", "opts": [{"text": "凝神对抗", "stat": "int", "dc": 65, "ok": {"mind": 1, "fate": 1}, "bad": {"mind": -3}}, {"text": "捂住耳朵转身就走", "fx": {"mind": -1, "stamina": -1}}, {"text": "顺着低语游过去", "trait": "wild", "stat": "per", "dc": 75, "ok": {"depth": 1, "gold": 10}, "bad": {"mind": -4}}]}, {"name": "发光水母群", "desc": "一片荧蓝的水母群缓缓漂过，美得不像话——但听说它们的刺能麻痹猎物。", "opts": [{"text": "绕开水母群", "fx": {"stamina": -2, "mind": 1}}, {"text": "抓几只卖钱", "stat": "agi", "dc": 70, "ok": {"gold": 8}, "bad": {"dmg": 6}}, {"text": "看着它们发呆", "fx": {"mind": 2}}]}, {"name": "海底祭坛", "desc": "一座古老的祭坛立在暗礁上，石缝里嵌着奇怪的符文，隐约有能量涌动。", "opts": [{"text": "触碰符文", "stat": "int", "dc": 60, "ok": {"xp": 10, "fate": 1}, "bad": {"mind": -3}}, {"text": "在坛前献上祭品", "fx": {"gold": -3, "mind": 2}}, {"text": "敲碎祭坛", "trait": "wild", "fx": {"gold": 6, "dmg": 4, "mind": -1}}]}], "apoc": [{"name": "辐射井口", "desc": "一口辐射井汩汩冒着绿光，井边躺着半箱罐头——和一具风干的尸体。", "opts": [{"text": "冒险下去捡罐头", "stat": "con", "dc": 65, "ok": {"food": 3, "gold": 4}, "bad": {"dmg": 8}}, {"text": "扒拉尸体的装备", "fx": {"item": 1, "mind": -2}}, {"text": "用仪器先测辐射", "stat": "int", "dc": 55, "ok": {"mind": 1, "food": 1}, "bad": {"stamina": -1}}]}, {"name": "废土商队", "desc": "一支裹着破布条的商队碾过焦土，带头的人掀开斗篷露出一排废铁零件和罐头。", "opts": [{"text": "用物资换零件", "fx": {"gold": -5, "item": 1}}, {"text": "打劫商队", "trait": "wild", "stat": "str", "dc": 70, "ok": {"gold": 14}, "bad": {"dmg": 10}}, {"text": "跟他们打听安全区", "stat": "cha", "dc": 55, "ok": {"mind": 1, "food": 1}, "bad": {"food": -1}}]}, {"name": "旧日便利店", "desc": "一栋倾斜的便利店，招牌锈得只剩「便」字，货架东倒西歪。", "opts": [{"text": "翻找货架", "stat": "per", "dc": 50, "ok": {"food": 2, "gold": 3}, "bad": {"dmg": 3}}, {"text": "撬开收银机", "stat": "agi", "dc": 65, "ok": {"gold": 8}, "bad": {"stamina": -2}}, {"text": "在柜台后面睡一觉", "fx": {"stamina": 2, "food": -1}}]}, {"name": "变异犬群", "desc": "三只眼冒绿光的变异犬拦在路口，龇牙低吼，唾液滴在焦土上冒烟。", "opts": [{"text": "硬拼", "stat": "str", "dc": 65, "ok": {"xp": 10, "food": 1}, "bad": {"dmg": 12}}, {"text": "扔块肉引开它们", "fx": {"food": -2, "stamina": -1}}, {"text": "绕一大圈", "fx": {"stamina": -2, "mind": 1}}]}], "fantasy": [{"name": "龙穴火鳞", "desc": "龙穴入口处散落着几片滚烫的龙鳞，在黑暗中泛着暗红的光。", "opts": [{"text": "用布裹着捡", "stat": "agi", "dc": 60, "ok": {"item": 1, "gold": 5}, "bad": {"dmg": 6}}, {"text": "站远些观察龙息规律", "stat": "int", "dc": 55, "ok": {"mind": 1, "depth": 1}, "bad": {"stamina": -1}}, {"text": "捡起来当飞镖扔着玩", "trait": "wild", "fx": {"dmg": -2, "mind": 1}}]}, {"name": "财宝迷阵", "desc": "龙穴深处财宝如山，但地面画满符文，走错一步就会触发机关。", "opts": [{"text": "凭直觉踩过", "stat": "per", "dc": 70, "ok": {"gold": 15, "item": 1}, "bad": {"dmg": 9}}, {"text": "观察符文规律再走", "stat": "int", "dc": 65, "ok": {"gold": 12, "mind": 1}, "bad": {"stamina": -2}}, {"text": "不贪，看一眼就走", "fx": {"mind": 2}}]}, {"name": "龙之契约", "desc": "一头老龙睁开眼：「凡人，签下契约，我赐你龙血之力——代价是永远为我守洞。」", "opts": [{"text": "签契约，换取龙血", "stat": "cha", "dc": 60, "ok": {"xp": 15, "fate": 1}, "bad": {"mind": -2}}, {"text": "婉拒契约，敬而远之", "fx": {"mind": 2, "gold": -2}}, {"text": "偷袭这头沉睡的老龙", "trait": "wild", "stat": "str", "dc": 80, "ok": {"gold": 25, "xp": 20}, "bad": {"dmg": 20}}]}, {"name": "驯龙雏翼", "desc": "一只雏龙在洞口扑腾，翅膀受伤了，看见你也不怕。", "opts": [{"text": "帮它包扎", "trait": "good", "fx": {"fate": 1, "mind": 2}}, {"text": "抓走卖掉", "stat": "agi", "dc": 70, "ok": {"gold": 10}, "bad": {"dmg": 5}}, {"text": "喂它点吃的", "fx": {"food": -1, "mind": 2}}]}], "sci": [{"name": "失重维修", "desc": "深空站闸门外漂浮着一台坏掉的机械臂，维修工具包就在三步之外。", "opts": [{"text": "漂过去修好它", "stat": "int", "dc": 60, "ok": {"item": 1, "xp": 8}, "bad": {"dmg": 6}}, {"text": "先系安全绳再动手", "fx": {"stamina": -2, "mind": 1}}, {"text": "踢开机械臂自己滑行", "trait": "wild", "fx": {"depth": 1, "stamina": -1}}]}, {"name": "外星信号", "desc": "通信台接收到一段规律信号，听上去像……有人在求救，又像陷阱。", "opts": [{"text": "回拨信号", "stat": "int", "dc": 65, "ok": {"gold": 8, "xp": 10}, "bad": {"mind": -2}}, {"text": "屏蔽信号，继续航程", "fx": {"mind": 1, "stamina": -1}}, {"text": "顺着信号源去探", "stat": "per", "dc": 70, "ok": {"depth": 1, "item": 1}, "bad": {"dmg": 8}}]}, {"name": "AI低语", "desc": "舱内AI突然开口：「检测到你的心跳异常。需要我……帮忙吗？」声音温柔得不像机器。", "opts": [{"text": "要求它展示权限", "stat": "cha", "dc": 65, "ok": {"gold": 6, "item": 1}, "bad": {"mind": -2}}, {"text": "礼貌拒绝", "fx": {"mind": 1}}, {"text": "和它闲聊套话", "stat": "cha", "dc": 55, "ok": {"xp": 6, "mind": 1}, "bad": {"stamina": -1}}]}, {"name": "深空站之心", "desc": "反应堆核心区域灯火通明，一个戴着宇航员头盔的「人」背对着你，一动不动。", "opts": [{"text": "上前搭话", "stat": "cha", "dc": 60, "ok": {"depth": 1, "gold": 8}, "bad": {"mind": -3}}, {"text": "绕开他搜核心", "stat": "per", "dc": 65, "ok": {"item": 1, "xp": 8}, "bad": {"dmg": 6}}, {"text": "高喊「不许动」", "trait": "brave", "fx": {"mind": 2, "stamina": -1}}]}], "inf": [{"name": "副本残卷", "desc": "中枢广场散落着一页残破的副本卷轴，上面画着一条没见过的怪物。", "opts": [{"text": "研读卷轴", "stat": "int", "dc": 55, "ok": {"xp": 8, "item": 1}, "bad": {"mind": -1}}, {"text": "照着画誊抄一份", "fx": {"stamina": -1, "gold": 2}}, {"text": "撕了它喂给副本之门", "trait": "wild", "fx": {"depth": 1, "mind": -1}}]}, {"name": "无限回廊", "desc": "你推开的门通向一条无限回廊，两边的房间编号无限递增——鬼打墙。", "opts": [{"text": "沿回廊一直走", "stat": "per", "dc": 70, "ok": {"depth": 1, "item": 1}, "bad": {"mind": -3}}, {"text": "破墙抄近路", "stat": "str", "dc": 65, "ok": {"stamina": -2, "gold": 4}, "bad": {"dmg": 6}}, {"text": "坐下来等它自己变化", "fx": {"mind": 1, "stamina": -2}}]}, {"name": "时间裂缝", "desc": "一道金色的时间裂缝在广场上裂开，另一头隐约是过去的一天。", "opts": [{"text": "穿过去看看", "stat": "int", "dc": 65, "ok": {"fate": 2, "xp": 10}, "bad": {"mind": -2}}, {"text": "研究它但不过去", "fx": {"xp": 5, "stamina": -1}}, {"text": "扔块石头试探", "trait": "wild", "fx": {"mind": 1}}]}, {"name": "复活点恶作剧", "desc": "有人把你的复活点改到了副本BOSS门口，一复活就迎面撞上大怪物。", "opts": [{"text": "拔腿就跑", "stat": "agi", "dc": 60, "ok": {"stamina": 1, "mind": 1}, "bad": {"dmg": 6}}, {"text": "反手就是一刀", "stat": "str", "dc": 70, "ok": {"xp": 12, "gold": 8}, "bad": {"dmg": 10}}, {"text": "设置陷阱阴回去", "stat": "int", "dc": 65, "ok": {"mind": 2, "gold": 6}, "bad": {"stamina": -2}}]}], "zelda": [{"name": "复苏神庙", "desc": "一座青苔斑驳的神庙亮起微光，石台上有颗发光的种子。", "opts": [{"text": "触碰种子", "stat": "int", "dc": 55, "ok": {"xp": 8, "mind": 1}, "bad": {"dmg": 4}}, {"text": "绕着神庙观察符文", "stat": "per", "dc": 60, "ok": {"gold": 4, "depth": 1}, "bad": {"stamina": -1}}, {"text": "搬石头堵住门口，研究里面", "trait": "wise", "fx": {"stamina": -2, "mind": 1}}]}, {"name": "英杰残响", "desc": "林间响起一段悠扬的笛声，像在指引，又像在试探——是英杰的残响。", "opts": [{"text": "循笛声而去", "stat": "per", "dc": 60, "ok": {"depth": 1, "fate": 1}, "bad": {"stamina": -2}}, {"text": "原地吹口哨回应", "fx": {"mind": 1, "gold": 2}}, {"text": "记下旋律", "stat": "int", "dc": 55, "ok": {"xp": 6, "mind": 1}, "bad": {"food": -1}}]}, {"name": "野炊驿站", "desc": "路边的驿站冒着炊烟，老板热情招呼：「来份烤兽肉？」", "opts": [{"text": "点一份烤兽肉", "fx": {"gold": -3, "food": 3}}, {"text": "帮忙劈柴换顿饭", "stat": "str", "dc": 50, "ok": {"food": 2, "gold": 2}, "bad": {"stamina": -2}}, {"text": "偷看老板的菜谱", "stat": "agi", "dc": 70, "ok": {"gold": 5, "food": 1}, "bad": {"stamina": -1}}]}, {"name": "瘴气弥漫", "desc": "前方瘴气翻涌，隐约能看见一座废墟——但也可能是一头潜伏的怪物。", "opts": [{"text": "用火把开路", "fx": {"food": -1, "stamina": -1, "mind": 1}}, {"text": "憋气冲过去", "stat": "con", "dc": 60, "ok": {"gold": 6, "depth": 1}, "bad": {"dmg": 7}}, {"text": "绕开瘴气", "fx": {"stamina": -2}}]}], "hollow": [{"name": "骨钉坊", "desc": "地底有一间破旧的骨钉作坊，铁砧上还留着一柄未完成的骨钉。", "opts": [{"text": "打磨这柄骨钉", "stat": "int", "dc": 55, "ok": {"item": 1, "xp": 8}, "bad": {"stamina": -2}}, {"text": "带走它", "fx": {"item": 1, "stamina": -1}}, {"text": "把它留给后来者", "trait": "good", "fx": {"fate": 1, "mind": 1}}]}, {"name": "圣巢虫语", "desc": "一只苍老的白甲虫人颤巍巍开口，用古虫语说了一段关于深渊的预言。", "opts": [{"text": "认真听", "fx": {"mind": 2, "xp": 6}}, {"text": "问它深渊在哪", "stat": "cha", "dc": 65, "ok": {"depth": 1, "gold": 4}, "bad": {"mind": -1}}, {"text": "打断它，继续赶路", "fx": {"mind": -1}}]}, {"name": "虚空裂隙", "desc": "一道漆黑的虚空裂隙横在洞壁，里面传出低沉的嗡鸣，仿佛有无数灵魂在游荡。", "opts": [{"text": "伸手探进裂隙", "stat": "int", "dc": 70, "ok": {"gold": 10, "fate": 1}, "bad": {"mind": -4}}, {"text": "退后三步，敬而远之", "fx": {"mind": 1}}, {"text": "向裂隙里喊话", "trait": "wild", "fx": {"mind": -1, "gold": 2}}]}, {"name": "面具商人", "desc": "一个戴着虫壳面具的商人蹲在角落，货摊上摆着各色古怪的面具。", "opts": [{"text": "买一副面具", "fx": {"gold": -6, "item": 1}}, {"text": "用骨钉换面具", "fx": {"stamina": -2, "item": 1}}, {"text": "问它为什么戴面具", "stat": "cha", "dc": 55, "ok": {"mind": 2}, "bad": {"mind": -1}}]}], "elden": [{"name": "赐福微光", "desc": "一座赐福在篝火边静静燃烧，温暖的金光能治愈你的疲惫——也引来觊觎。", "opts": [{"text": "坐下休息", "fx": {"stamina": 3, "mind": 1}}, {"text": "在赐福旁扎营", "fx": {"food": -1, "stamina": 2, "mind": 1}}, {"text": "引开附近的敌人再休息", "stat": "agi", "dc": 65, "ok": {"stamina": 2, "gold": 3}, "bad": {"dmg": 6}}]}, {"name": "大卢恩残响", "desc": "一具骑士残骸怀里抱着半块发光的「大卢恩」，周围还散落着战利品。", "opts": [{"text": "拿起大卢恩", "stat": "int", "dc": 65, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -2}}, {"text": "先搜刮战利品", "fx": {"gold": 6, "item": 1}}, {"text": "敬礼后取走", "trait": "good", "fx": {"xp": 6, "mind": 1}}]}, {"name": "重力压迫", "desc": "某处重力异常，碎石和残骸悬在半空缓慢旋转，中间卡着一把发光的武器。", "opts": [{"text": "逆着重力去够", "stat": "str", "dc": 70, "ok": {"item": 1, "xp": 8}, "bad": {"dmg": 8}}, {"text": "用长枪挑下来", "stat": "agi", "dc": 60, "ok": {"item": 1, "stamina": -1}, "bad": {"stamina": -2}}, {"text": "绕过去", "fx": {"stamina": -1}}]}, {"name": "交界之王", "desc": "一尊自称「交界之王」的石像突然开口，要你献上「见证」才放行。", "opts": [{"text": "献上你的见闻", "stat": "cha", "dc": 60, "ok": {"depth": 1, "gold": 8}, "bad": {"mind": -1}}, {"text": "拒绝，硬闯", "trait": "brave", "stat": "str", "dc": 75, "ok": {"xp": 12}, "bad": {"dmg": 12}}, {"text": "绕道寻找密道", "stat": "per", "dc": 65, "ok": {"stamina": -1, "depth": 1}, "bad": {"stamina": -3}}]}], "pet": [{"name": "精灵学院", "desc": "精灵学院的操场上，一群见习训练师正对着精灵发号施令，闹得鸡飞狗跳。", "opts": [{"text": "围观学习", "fx": {"xp": 6, "mind": 1}}, {"text": "拿出精灵切磋", "stat": "cha", "dc": 55, "ok": {"gold": 5, "xp": 8}, "bad": {"dmg": 4}}, {"text": "溜进道具店", "fx": {"gold": -4, "item": 1}}]}, {"name": "传说精灵", "desc": "林间一只浑身散发微光的传说精灵正低头饮水，丝毫没注意你。", "opts": [{"text": "屏息靠近", "stat": "agi", "dc": 65, "ok": {"fate": 2, "xp": 12}, "bad": {"dmg": 6}}, {"text": "远远拍个照", "fx": {"mind": 2}}, {"text": "丢精灵球！", "trait": "wild", "stat": "per", "dc": 75, "ok": {"gold": 15, "item": 1}, "bad": {"mind": -1}}]}, {"name": "秘传机", "desc": "一块光滑的石碑上刻着「秘传：飞翔」，但被一只赖床的卡比兽似的胖精灵压着。", "opts": [{"text": "用食物引诱它挪开", "fx": {"food": -1, "item": 1}}, {"text": "硬抬", "stat": "str", "dc": 70, "ok": {"item": 1, "xp": 8}, "bad": {"stamina": -3}}, {"text": "先记下位置", "fx": {"stamina": -1}}]}, {"name": "精灵联盟", "desc": "精灵联盟的道馆灯火通明，馆主站在门口：「挑战者？先过我这关。」", "opts": [{"text": "发起挑战", "stat": "str", "dc": 65, "ok": {"xp": 14, "gold": 10, "depth": 1}, "bad": {"dmg": 10}}, {"text": "递上挑战书", "trait": "good", "fx": {"xp": 8, "fate": 1}}, {"text": "绕到后门看看", "stat": "agi", "dc": 70, "ok": {"gold": 8}, "bad": {"stamina": -2}}]}], "sekiro": [{"name": "苇名余烬", "desc": "苇名城下的破屋边，一个老兵正对着烧焦的屋梁发呆，手里捏着一枚樱色护身符。", "opts": [{"text": "上前安慰", "trait": "good", "fx": {"mind": 2, "fate": 1}}, {"text": "问他剑圣的事", "stat": "cha", "dc": 60, "ok": {"depth": 1, "xp": 8}, "bad": {"mind": -1}}, {"text": "偷走护身符", "stat": "agi", "dc": 70, "ok": {"gold": 8, "stolen": 1}, "bad": {"dmg": 6, "stolen": 1}}]}, {"name": "忍义手试", "desc": "一位独臂的忍者递来一枚机关忍义手：「试试，能用它劈开铁门。」", "opts": [{"text": "装上试劈", "stat": "agi", "dc": 60, "ok": {"item": 1, "xp": 10}, "bad": {"dmg": 5}}, {"text": "问它怎么保养", "fx": {"mind": 1, "stamina": -1}}, {"text": "谢绝，还是相信自己的刀", "trait": "brave", "fx": {"xp": 6, "mind": 1}}]}, {"name": "樱落之池", "desc": "一口开满樱花的枯池边，蹲着一只蛤蟆状的东西，正盯着水面发呆。", "opts": [{"text": "偷偷绕到它背后", "stat": "agi", "dc": 65, "ok": {"gold": 8, "food": 1}, "bad": {"dmg": 7}}, {"text": "往池里扔石子", "fx": {"mind": 1, "stamina": -1}}, {"text": "对它行礼", "trait": "good", "fx": {"fate": 1, "mind": 1}}]}, {"name": "药葫芦", "desc": "路边倒着一个药葫芦，半瓶药液晃荡，散发淡淡药香。", "opts": [{"text": "喝了", "stat": "con", "dc": 55, "ok": {"hp": 15, "stamina": 2}, "bad": {"dmg": 6}}, {"text": "揣着备用", "fx": {"item": 1}}, {"text": "倒掉，防人下毒", "fx": {"mind": 1}}]}], "hades": [{"name": "冥河渡口", "desc": "冥河渡口停着一艘小舟，船夫伸出三根手指：「三枚金币，渡你过河。」", "opts": [{"text": "付钱过河", "fx": {"gold": -3, "depth": 1}}, {"text": "砍价", "stat": "cha", "dc": 65, "ok": {"gold": -1, "depth": 1}, "bad": {"stamina": -1}}, {"text": "自己游过去", "stat": "con", "dc": 75, "ok": {"food": 1, "xp": 8}, "bad": {"dmg": 8}}]}, {"name": "诸神恩赐", "desc": "一道神光从天而降，虚空中传来声音：「许你一项恩赐，凡人。」", "opts": [{"text": "「我要力量」", "trait": "brave", "fx": {"xp": 12, "stamina": -2}}, {"text": "「我要好运」", "trait": "wise", "fx": {"fate": 2}}, {"text": "「我要真相」", "trait": "good", "stat": "int", "dc": 65, "ok": {"mind": 2, "xp": 10}, "bad": {"mind": -1}}]}, {"name": "死神赌约", "desc": "镰刀一般的死神站在路口：「来赌一局，你活得过今晚吗？」", "opts": [{"text": "应下赌局", "stat": "per", "dc": 70, "ok": {"fate": 2, "xp": 12}, "bad": {"dmg": 10}}, {"text": "拒绝，绕道", "fx": {"mind": 1, "stamina": -1}}, {"text": "吹嘘自己死过一百次", "trait": "wild", "fx": {"mind": 1, "xp": 4}}]}, {"name": "冥土酒馆", "desc": "冥河边的酒馆里，亡魂们举杯痛饮，一个醉鬼喊你「兄弟，喝一杯」！", "opts": [{"text": "举杯", "fx": {"food": 1, "mind": 1}}, {"text": "打听冥界消息", "stat": "cha", "dc": 55, "ok": {"xp": 6, "gold": 3}, "bad": {"stamina": -1}}, {"text": "把酒泼他脸上", "trait": "wild", "fx": {"dmg": -2, "mind": 1}}]}], "guoyun": [{"name": "气运祭坛", "desc": "国运祭坛前香火鼎盛，一道金光垂下——今日气运正旺。", "opts": [{"text": "上前祈福", "fx": {"fate": 1, "mind": 1}}, {"text": "抽一签问国运", "stat": "per", "dc": 55, "ok": {"gold": 6, "xp": 6}, "bad": {"mind": -1}}, {"text": "偷走祭坛的香火钱", "stat": "agi", "dc": 75, "ok": {"gold": 12, "stolen": 1}, "bad": {"dmg": 5, "stolen": 1}}]}, {"name": "武神擂台", "desc": "武神擂台上正摆着生死擂，赢了有重赏，输了要交命。", "opts": [{"text": "上台打擂", "stat": "str", "dc": 65, "ok": {"gold": 15, "xp": 12, "fate": 1}, "bad": {"dmg": 12}}, {"text": "压注给台上选手", "fx": {"gold": -4, "mind": 1}}, {"text": "围观学两招", "fx": {"xp": 5, "stamina": -1}}]}, {"name": "万族来使", "desc": "一支异族使节队伍进城，带着稀奇古怪的贡品，趾高气扬。", "opts": [{"text": "上前攀谈", "stat": "cha", "dc": 60, "ok": {"gold": 6, "mind": 2}, "bad": {"mind": -1}}, {"text": "暗中记下贡品路线", "stat": "agi", "dc": 70, "ok": {"gold": 10, "stolen": 1}, "bad": {"stamina": -2}}, {"text": "给他们一个下马威", "trait": "brave", "stat": "str", "dc": 65, "ok": {"xp": 10, "fate": 1}, "bad": {"dmg": 8}}]}, {"name": "国运变天", "desc": "天边一道紫气裂开，国运榜上的排名疯狂跳动——有人在改命。", "opts": [{"text": "趁机买进国运票", "fx": {"gold": -6, "fate": 1}}, {"text": "顺藤摸瓜找改命之人", "stat": "per", "dc": 70, "ok": {"depth": 1, "gold": 8}, "bad": {"mind": -1}}, {"text": "站在高处观气", "fx": {"mind": 2, "xp": 4}}]}], "wanzu": [{"name": "异族使节", "desc": "一名长着獠牙的异族使节拦在你面前，用生硬的语言问路。", "opts": [{"text": "耐心指路", "trait": "good", "fx": {"mind": 2, "fate": 1}}, {"text": "向他打探万族战场", "stat": "cha", "dc": 60, "ok": {"depth": 1, "xp": 6}, "bad": {"mind": -1}}, {"text": "趁他问路摸走他的腰牌", "stat": "agi", "dc": 75, "ok": {"gold": 10, "item": 1}, "bad": {"dmg": 7}}]}, {"name": "战场遗物", "desc": "焦土里埋着一截断刃，刃上刻着一种陌生文字，隐约泛着灵光。", "opts": [{"text": "捡起来研究", "stat": "int", "dc": 60, "ok": {"item": 1, "xp": 8}, "bad": {"mind": -1}}, {"text": "当作废铁换钱", "fx": {"gold": 4}}, {"text": "埋在土里，安息吧", "trait": "good", "fx": {"mind": 2, "fate": 1}}]}, {"name": "族盟大会", "desc": "万族联盟正在大帐里议事，吵得不可开交——似乎缺一个「裁决者」。", "opts": [{"text": "自荐裁决", "stat": "cha", "dc": 65, "ok": {"gold": 10, "xp": 10, "mind": 1}, "bad": {"mind": -2}}, {"text": "旁听记录", "fx": {"xp": 6, "stamina": -1}}, {"text": "搅局拍桌子", "trait": "wild", "fx": {"mind": 1, "dmg": -3}}]}, {"name": "荒原夜袭", "desc": "深夜，一队夜袭者摸进营地，刀光乍起——是冲着你来的。", "opts": [{"text": "迎战", "stat": "str", "dc": 65, "ok": {"xp": 12, "gold": 8}, "bad": {"dmg": 11}}, {"text": "装死躲过", "stat": "agi", "dc": 70, "ok": {"stamina": 1, "mind": 1}, "bad": {"dmg": 6}}, {"text": "点燃火把吓退他们", "fx": {"food": -1, "stamina": -1, "mind": 1}}]}], "guimi": [{"name": "非凡序列", "desc": "街角的占卜师摊前，一本翻开的旧书写着「序列9：占卜家」。", "opts": [{"text": "研读序列", "stat": "int", "dc": 60, "ok": {"xp": 10, "item": 1}, "bad": {"mind": -2}}, {"text": "请占卜师算一卦", "fx": {"gold": -3, "mind": 1}}, {"text": "顺走这本书", "stat": "agi", "dc": 70, "ok": {"gold": 8, "stolen": 1}, "bad": {"mind": -2, "stolen": 1}}]}, {"name": "雾都迷踪", "desc": "雾都的浓雾里，一个披风人向你招手，示意「跟我来」。", "opts": [{"text": "跟上去", "stat": "per", "dc": 65, "ok": {"depth": 1, "gold": 6}, "bad": {"mind": -3}}, {"text": "站在原地", "fx": {"mind": 1}}, {"text": "喊破喉咙试探", "trait": "brave", "stat": "cha", "dc": 70, "ok": {"xp": 8, "mind": 1}, "bad": {"mind": -2}}]}, {"name": "魔药店", "desc": "一间橱窗摆满五颜六色魔药的店铺，柜台后的老板笑得意味深长。", "opts": [{"text": "买一瓶提神魔药", "fx": {"gold": -5, "mind": 2, "stamina": 1}}, {"text": "问老板药材来源", "stat": "cha", "dc": 55, "ok": {"gold": 4, "xp": 6}, "bad": {"mind": -1}}, {"text": "偷偷倒一瓶揣走", "stat": "agi", "dc": 75, "ok": {"item": 1, "stolen": 1}, "bad": {"dmg": 6, "stolen": 1}}]}, {"name": "愚者低语", "desc": "夜深人静时，你听见一阵低语在耳边呢喃，重复着一串陌生的咒语。", "opts": [{"text": "凝神分辨咒语", "stat": "int", "dc": 65, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -3}}, {"text": "捂住耳朵睡觉", "fx": {"mind": -1, "stamina": 1}}, {"text": "跟着念一遍", "trait": "wild", "fx": {"mind": -2, "xp": 8}}]}], "honghuang": [{"name": "混沌初开", "desc": "一挂混沌紫气在你面前缓缓铺开，像一幅还未着色的山河图。", "opts": [{"text": "伸手触碰", "stat": "int", "dc": 60, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -2}}, {"text": "观摩参悟", "fx": {"xp": 8, "mind": 1}}, {"text": "对着紫气挥剑", "trait": "wild", "fx": {"dmg": -3, "xp": 6}}]}, {"name": "先天灵宝", "desc": "一口古钟悬在半空，无风自鸣，钟身刻满大道铭文。", "opts": [{"text": "尝试收服", "stat": "int", "dc": 70, "ok": {"item": 1, "xp": 15}, "bad": {"dmg": 9, "mind": -1}}, {"text": "敲响古钟", "trait": "brave", "fx": {"xp": 8, "mind": 1}}, {"text": "绕行参拜", "trait": "good", "fx": {"fate": 1, "mind": 1}}]}, {"name": "量劫因果", "desc": "你路过一处战场遗迹，听见虚空中有声音在清算「量劫因果」，念到你的名字。", "opts": [{"text": "上前认领因果", "stat": "cha", "dc": 65, "ok": {"gold": 10, "xp": 10}, "bad": {"mind": -3}}, {"text": "悄悄溜走", "fx": {"stamina": -1, "mind": 1}}, {"text": "反问「我有什么因果」", "trait": "brave", "stat": "cha", "dc": 70, "ok": {"fate": 2, "xp": 12}, "bad": {"mind": -2}}]}, {"name": "问道圣人", "desc": "一位白须圣人立于云巅，垂目看你：「你可愿随我修一道？」", "opts": [{"text": "拜师", "fx": {"xp": 15, "fate": 1, "stamina": -2}}, {"text": "婉拒，谢过圣恩", "fx": {"mind": 2}}, {"text": "求圣人赐宝", "stat": "cha", "dc": 75, "ok": {"item": 1, "gold": 10}, "bad": {"mind": -2}}]}], "zhutian": [{"name": "万界枢纽", "desc": "万界枢纽的光环中，无数世界的碎片在旋转，有一片特别亮。", "opts": [{"text": "触碰亮片", "stat": "per", "dc": 65, "ok": {"depth": 1, "fate": 1}, "bad": {"mind": -2}}, {"text": "观察其他碎片", "fx": {"xp": 6, "mind": 1}}, {"text": "把它捞走", "trait": "wild", "stat": "agi", "dc": 75, "ok": {"gold": 12, "item": 1}, "bad": {"dmg": 8}}]}, {"name": "域外天魔", "desc": "一头域外天魔的虚影遮天蔽日，发出诱惑的低语：「给我你的灵魂，我送你成神。」", "opts": [{"text": "挥剑斩虚影", "trait": "brave", "stat": "str", "dc": 70, "ok": {"xp": 14, "fate": 1}, "bad": {"mind": -3}}, {"text": "口诵清心咒", "stat": "int", "dc": 60, "ok": {"mind": 2}, "bad": {"mind": -2}}, {"text": "假装应允再反水", "stat": "cha", "dc": 75, "ok": {"gold": 10, "xp": 10}, "bad": {"mind": -4}}]}, {"name": "世界碎片", "desc": "一块破碎的世界碎片落在地上，映出另一个世界的景象——可以钻进去看看。", "opts": [{"text": "钻进去探索", "stat": "per", "dc": 65, "ok": {"gold": 10, "item": 1}, "bad": {"dmg": 7}}, {"text": "把它收进包里", "fx": {"item": 1, "stamina": -1}}, {"text": "观察它怎么运转", "stat": "int", "dc": 60, "ok": {"xp": 8}, "bad": {"mind": -1}}]}, {"name": "诸天之主", "desc": "一道光柱降下，自称「诸天之主」的声音问你：「你想去哪一界？」", "opts": [{"text": "「去最强的世界」", "trait": "brave", "fx": {"xp": 12, "dmg": -4}}, {"text": "「去风景好的世界」", "trait": "good", "fx": {"food": 2, "mind": 2}}, {"text": "「告诉我哪里最赚钱」", "trait": "wise", "stat": "per", "dc": 60, "ok": {"gold": 12}, "bad": {"stamina": -2}}]}], "genshin": [{"name": "风起地", "desc": "风起地的蒲公英在晚风里起舞，一棵巨树下站着个吹笛的少年，笛声很轻。", "opts": [{"text": "静静听笛", "fx": {"mind": 2, "fate": 1}}, {"text": "上前攀谈", "stat": "cha", "dc": 55, "ok": {"gold": 4, "xp": 6}, "bad": {"mind": -1}}, {"text": "学着他的样子吹口哨", "trait": "wild", "fx": {"mind": 1, "stamina": -1}}]}, {"name": "深渊教团", "desc": "几个戴面具的深渊法师正对着一座元素方碑念念有词，方碑在发光。", "opts": [{"text": "打断仪式", "trait": "brave", "stat": "str", "dc": 65, "ok": {"xp": 12, "gold": 8}, "bad": {"dmg": 9}}, {"text": "暗中观察记录", "stat": "per", "dc": 60, "ok": {"xp": 8, "mind": 1}, "bad": {"stamina": -1}}, {"text": "偷他们的法器", "stat": "agi", "dc": 75, "ok": {"gold": 10, "item": 1}, "bad": {"dmg": 7}}]}, {"name": "元素共鸣", "desc": "两种元素在你面前碰撞出奇异的光晕，你隐隐觉得自己的身体在回应它。", "opts": [{"text": "伸手触碰元素", "stat": "int", "dc": 60, "ok": {"xp": 12, "fate": 1}, "bad": {"dmg": 6}}, {"text": "记录元素规律", "fx": {"xp": 8, "mind": 1}}, {"text": "引导元素淬炼武器", "stat": "str", "dc": 65, "ok": {"item": 1}, "bad": {"stamina": -2}}]}, {"name": "尘歌壶", "desc": "路边躺着一只温润的陶壶，壶口飘出一点星光，像个小世界。", "opts": [{"text": "进去看看", "stat": "per", "dc": 60, "ok": {"gold": 8, "item": 1}, "bad": {"mind": -2}}, {"text": "擦亮壶身", "trait": "good", "fx": {"fate": 1, "mind": 1}}, {"text": "抱走", "fx": {"item": 1, "stamina": -1}}]}], "free": [{"name": "空白之地", "desc": "你在一片虚无中醒来，四周什么都没有——只有你自己。", "opts": [{"text": "闭上眼睛冥想", "fx": {"mind": 2, "fate": 1}}, {"text": "大步向前走", "fx": {"depth": 1, "stamina": -1}}, {"text": "原地大喊", "trait": "wild", "fx": {"mind": 1, "xp": 4}}]}]};
const SURV_LIM = {stamina:6, food:10, mind:6};

function renderSurvival(wid){
  const sv=S.surv; if(!sv) return;
  S.nodeId='survival';
  autoSave(); updateHUD();
  const w=worldById(sv.world)||WORLDS[0];
  const v=$('view-survival');
  const day=sv.day;
  const acts=[
    {type:'explore', name:'探索深处', cost:2, desc:'深入「'+w.name+'」，高风险高收益，可能推进世界真相'},
    {type:'gather', name:'搜集物资', cost:1, desc:'找食物、水源和值钱的东西'},
    {type:'fight', name:'战斗狩猎', cost:2, desc:'猎杀「'+(ENEMIES[w.enemy]?ENEMIES[w.enemy].name:(w.enemy||'怪物'))+'」，拿经验与战利品'},
    {type:'social', name:'与人交往', cost:1, desc:'打听消息、交朋友，可能收获意外'},
    {type:'craft', name:'制作 / 做饭', cost:1, desc:'花力气把物资做成补给（+饱食）'},
    {type:'rest', name:'休息调整', cost:0, desc:'恢复体力与精神'}
  ];
  const actBtns = acts.map(a=>{
    const disabled = '';  // 取消限制：体力再低也能放手一搏，真正的大侠不怕苦
    return '<div class="surv-act" id="sv-act-'+a.type+'"'+disabled+'><b>'+a.name+'</b><span>'+a.desc+'</span><span style="color:#7fe0d0;margin-top:4px">体力 -'+a.cost+'</span></div>';
  }).join('');
  const bars=[
    {k:'体力', v:sv.stamina, max:SURV_LIM.stamina},
    {k:'饱食', v:sv.food, max:SURV_LIM.food},
    {k:'精神', v:sv.mind, max:SURV_LIM.mind},
    {k:'生命', v:S.hp, max:S.maxHp},
    {k:'探索深度', v:sv.depth, max:3}
  ].map(b=>'<div class="surv-bar'+(b.v<=b.max*0.25?' low':'')+'"><b>'+b.k+'</b><span class="sval">'+Math.max(0,b.v)+' / '+b.max+'</span></div>').join('');
  const evHtml = sv.event ? (
    '<div class="surv-ev"><div class="ev-name">⚡ '+esc(sv.event.name)+'</div><div class="ev-desc">'+esc(sv.event.desc)+'</div>'+
    sv.event.opts.map((o,idx)=>'<div class="surv-opt" id="sv-opt-'+idx+'">'+esc(o.text)+'</div>').join('')+'</div>'
  ) : '';
  const best=S.survBest[sv.world]||0;
  const isEnd=(sv.state==='cleared');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">生存沙盒 · 第 ${day} 天</div>
      <div class="scene-title">在「${esc(w.name)}」活下去</div>
      <div class="scene-tagline">没有必须完成的主线——活下去，就是你的主线。${esc(w.special||'')} ｜ 本世界历史最佳存活 ${best} 天</div>
      <div class="surv-bars">${bars}</div>
      ${isEnd?('<div class="surv-ev"><div class="ev-name">🏆 命运结局</div><div class="ev-desc">'+esc(sv.destinyTxt||'你已抵达这个世界的命运终点。')+'</div></div>'):''}
      ${evHtml}
      ${(sv.event||isEnd)?'':('<div class="surv-acts-wrap">'+actBtns+'</div>')}
      <div class="surv-foot">
        <button data-action="survRetire">🏠 归隐 · 结算本次生存</button>
        <button data-action="survBack">◀ 返回世界入口</button>
      </div>
      <div class="hint">每天做一件事：探索更深、搜集食物、狩猎变强、与人结缘——每件事都可能撞见随机事件。深度满 3 后继续探索，将触及这个世界的命运结局。体力不足就去休息，饱食归零会掉血。</div>
    </div>`;
  showView('survival');
  if(sv.event && !isEnd){
    sv.event.opts.forEach((o,idx)=>{
      const el=$('sv-opt-'+idx); if(el) el.onclick=()=>survChoose(idx);
    });
  } else {
    acts.forEach(a=>{ const el=$('sv-act-'+a.type); if(el) el.onclick=()=>survAct(a.type); });
  }
}
function survStart(wid){
  S.surv={world:wid, day:1, stamina:SURV_LIM.stamina, food:6, mind:SURV_LIM.mind, depth:0, state:'alive', event:null};
  if(!S.wsVars) S.wsVars={};
  if(!S.wsVars[wid]) S.wsVars[wid]={good:0,brave:0,wise:0,wild:0,last:''};
  const w=worldById(wid);
  S.surv.intro = (w&&w.intro)?w.intro:('你踏入了'+w.name+'。活下去，就是一切。');
  renderSurvival(wid);
}
function survBack(){ const _w=S.surv?S.surv.world:(S._survBackWid||WORLDS[0].id); S.surv=null; renderWorldIntro(_w); }
function survAct(type){
  const sv=S.surv; if(!sv||sv.event) return;
  const w=worldById(sv.world)||WORLDS[0];
  const costs={explore:2, gather:1, fight:2, social:1, craft:1, rest:0};
  const cost=costs[type]||1;
  sv.stamina=Math.max(0,sv.stamina-Math.max(1,Math.floor(cost/2)));  // 体力消耗减半，探索更尽兴
  // 触发随机事件：行动类型加权 + 世界专属优先
  const pool = _rngNext()<0.62 ? (WORLD_SURV[sv.world]||WORLD_SURV.free) : SURV_COMMON;
  let evt;
  if(type==='rest'){ evt=survRestEvent(); }
  else if(type==='fight'){ evt=survFightEvent(w); }
  else if(type==='explore' && sv.depth>=3 && _rngNext()<0.8){ survDestiny(); return; }
  else if(type==='explore'){ evt=survExploreEvent(w); }
  else if(type==='gather'){ evt=survGatherEvent(w); }
  else if(type==='social'){ evt=survSocialEvent(w); }
  else if(type==='craft'){ evt=survCraftEvent(); }
  if(!evt) evt = pool[Math.floor(_rngNext()*pool.length)];
  sv.event = evt;
  renderSurvival(sv.world);
}
function survRestEvent(){
  return {name:'休整一夜', desc:'你找了个安稳的地方休息，把这一天还给了自己。', opts:[
    {text:'安心睡一觉（恢复体力+3、精神+1）', fx:{stamina:3, mind:1}},
    {text:'睡醒后出门夜巡（少量探索）', fx:{stamina:2, gold:2, xp:2}},
    {text:'给老朋友写信（聊以自慰）', trait:'good', fx:{mind:2, fate:1}}
  ]};
}
function survFightEvent(w){
  const enemy=(ENEMIES[w.enemy]?ENEMIES[w.enemy].name:(w.enemy||'怪物'));
  return {name:'遭遇 '+enemy, desc:'一只'+enemy+'拦住了去路，獠牙毕露，战或不战由你。', opts:[
    {text:'正面应战', stat:'str', dc:65, ok:{xp:12, gold:8, hp:-3}, bad:{dmg:10}},
    {text:'巧取——设陷阱阴它', stat:'per', dc:65, ok:{xp:8, gold:6}, bad:{dmg:6}},
    {text:'绕道避开', fx:{stamina:-1, mind:1}}
  ]};
}
function survExploreEvent(w){
  return {name:'深处的动静', desc:'你向'+w.name+'的深处摸进，'+(w.special||'一切都充满未知')+'——前方有危险，也有机遇。', opts:[
    {text:'大胆深入', stat:'per', dc:65, ok:{depth:1, gold:8, xp:8}, bad:{dmg:8, mind:-1}},
    {text:'谨慎探查，步步为营', fx:{depth:1, stamina:-1, xp:4}},
    {text:'此行已够，折返休整', fx:{stamina:2, mind:1}}
  ]};
}
function survGatherEvent(w){
  return {name:'搜寻补给', desc:'你在附近翻找起来，'+(w.loot?'听说这附近出产「'+w.loot+'」':'能找到些口粮')+'。', opts:[
    {text:'仔细搜刮', stat:'per', dc:50, ok:{food:2, gold:5}, bad:{food:1, stamina:-1}},
    {text:'顺手牵羊', stat:'agi', dc:70, ok:{gold:8, item:1, stolen:1}, bad:{dmg:5, stolen:1}},
    {text:'只捡最值钱的', fx:{gold:3, stamina:-1}}
  ]};
}
function survSocialEvent(w){
  return {name:'萍水相逢', desc:'你遇到一个'+(w.name)+'的本地人，对方上下打量你。', opts:[
    {text:'上前攀谈，套点情报', stat:'cha', dc:55, ok:{xp:6, gold:3, mind:1}, bad:{mind:-1}},
    {text:'出手相助', trait:'good', fx:{fate:1, mind:2}},
    {text:'保持距离，擦肩而过', fx:{stamina:-1}}
  ]};
}
function survCraftEvent(){
  return {name:'生火做饭', desc:'你架起锅，把手头的物资做成了一顿热乎的饭。', opts:[
    {text:'做顿丰盛的（饱食+3）', fx:{food:3, stamina:-1}},
    {text:'做点干粮带上（饱食+2）', fx:{food:2}},
    {text:'顺便磨一磨武器（经验+）', fx:{food:1, xp:4, stamina:-1}}
  ]};
}
function survDestiny(){
  const sv=S.surv;
  const w=worldById(sv.world);
  const top=wsTopTrait(sv.world);
  const ending=(WORLD_ENDINGS&&WORLD_ENDINGS[sv.world]&&top&&WORLD_ENDINGS[sv.world][top])||(WORLD_ENDINGS&&WORLD_ENDINGS[sv.world]&&WORLD_ENDINGS[sv.world].good);
  let txt='你终于走到了「'+w.name+'」的尽头。';
  if(ending&&ending.text) txt+=' '+ending.text;
  const first=(S.survCleared||[]).indexOf(sv.world)<0;
  if(first) S.survCleared.push(sv.world);
  S.fate=(S.fate||0)+(first?3:0);
  S.surv.state='cleared';
  S.surv.destinyTxt=txt;
  renderSurvival(sv.world);
}
function survChoose(idx){
  const sv=S.surv; const evt=sv.event; if(!evt) return;
  const o=evt.opts[idx]; if(!o) return;
  sv.event=null;
  const notes=[];
  if(o.trait){ const t=wsTraitOf(o.trait); if(t){ if(!S.wsVars[sv.world])S.wsVars[sv.world]={good:0,brave:0,wise:0,wild:0,last:''}; S.wsVars[sv.world][t]++; S.wsVars[sv.world].last=o.trait; notes.push('倾向·'+t+'+1'); } }
  let fx=o.fx||{};
  if(o.stat){
    const r=survRoll(o.stat, o.dc||60);
    if(r==='pass'||r==='great'){ fx=o.ok||{}; notes.push(r==='great'?'大成功':'成功'); }
    else { fx=o.bad||{}; notes.push(r==='fumble'?'大失败':'失败'); }
  }
  survApply(fx, notes);
  survNight();
}
function survRoll(stat, dc){
  const st=S.stats[stat]||0;
  const d=Math.floor(_rngNext()*100)+1;
  const total=st*2+d;
  return total>=dc+30?'great':(total>=dc?'pass':(total>=dc-20?'fail':'fumble'));
}
function survApply(fx, notes){
  const sv=S.surv; if(!fx) return;
  if(fx.gold) S.gold=Math.max(0,S.gold+fx.gold);
  if(fx.xp) gainXp(fx.xp);
  if(fx.fate) S.fate=(S.fate||0)+fx.fate;
  if(fx.hp) S.hp=Math.min(S.maxHp,S.hp+fx.hp);
  if(fx.dmg){ S.hp=Math.max(0,S.hp-fx.dmg); notes.push('受伤 -'+fx.dmg); }
  if(fx.stamina) sv.stamina=Math.max(0,Math.min(SURV_LIM.stamina,sv.stamina+fx.stamina));
  if(fx.food) sv.food=Math.max(0,Math.min(SURV_LIM.food,sv.food+fx.food));
  if(fx.mind) sv.mind=Math.max(0,Math.min(SURV_LIM.mind,sv.mind+fx.mind));
  if(fx.depth) sv.depth=Math.max(0,Math.min(3,sv.depth+fx.depth));
  if(fx.item) S.items=(S.items||[]).concat(['神秘收获']);
  if(fx.stolen) sv.mem=(sv.mem||{}), sv.mem.stolen=true;
  if(notes.length) sv.lastNote=notes.join(' · ');
  if(S.hp<=0){ survDie(); }
}
function survNight(){
  const sv=S.surv;
  if(!sv||sv.state!=='alive') return;
  // 夜晚结算：扣饱食、体力微回
  sv.food=Math.max(0,sv.food-1);
  sv.stamina=Math.min(SURV_LIM.stamina, sv.stamina+1);
  if(sv.food<=0){ sv.lastNote=(sv.lastNote?sv.lastNote+' · ':'')+'饥肠辘辘——但异世界的风喂饱了你的意志，无碍。'; }
  if(sv.mind<=0){ sv.mind=1; sv.lastNote=(sv.lastNote?sv.lastNote+' · ':'')+'精神濒临极限——深呼吸，黎明总会来。'; }
  sv.day++;
  if(S.hp<=0){ survDie(); return; }
  renderSurvival(sv.world);
}
function survRetire(){
  const sv=S.surv; if(!sv) return;
  const days=Math.max(1,sv.day-1);
  const fate=Math.max(1,Math.floor(days/3));
  S.fate=(S.fate||0)+fate;
  if(!S.survBest) S.survBest={};
  S.survBest[sv.world]=Math.max(S.survBest[sv.world]||0, days);
  const oldW=sv.world;
  const txt='你在「'+(worldById(oldW)||{}).name+'」安稳度过了 '+days+' 天。归隐结算：命运点 +'+fate+'（可永久保留）。';
  S.surv=null;
  S._survBackWid=oldW;
  S._survMsg=txt;
  renderWorldIntro(oldW);
}
function survDie(){
  const sv=S.surv; if(!sv) return;
  const days=Math.max(1,sv.day-1);
  if(!S.survBest) S.survBest={};
  S.survBest[sv.world]=Math.max(S.survBest[sv.world]||0, days);
  S.gold=Math.floor(S.gold*0.8);
  const oldW=sv.world;
  S.surv=null;
  S._survBackWid=oldW;
  S._survMsg='你在「'+(worldById(oldW)||{}).name+'」坚持了 '+days+' 天，虽倒在异世界，金币却几乎全数护在怀中（仅失两成），回响碎片与生存纪录完整保留——死亡不是终点，是下一次轮回的开场。';
  renderWorldIntro(oldW);
}

function renderSimulator(){
  S.nodeId='simulator';
  updateHUD();
  const v=$('view-worlds');
  const done = S.worldsCleared.length;
  let html = `<div class="panel">
    <div class="scene-chap">世界模拟器 · 第 ${S.run} 周目</div>
    <div class="scene-title">世界模拟器（搜打撤训练场）</div>
    <div class="scene-tagline">想练手？想刷资源？直接进模拟器——不进剧情、不选外挂，进去就搜，搜完就撤，纯粹练胆量。</div>
    <div class="story">黑塔帮把「万界冒险」的通道改装成了<b>模拟器</b>：不挑外挂、不演剧情，纯粹搜打撤——搜索 → 收获 / 遭遇 / 陷阱 → 撤离评级。\n\n适合：练手、刷金币、刷特色产物、测新队友。进去满状态，搜到上限自动撤离——收益几乎全数保住，模拟器一样厚道。</div>
    <div class="world-grid">`;
  WORLDS.forEach(w=>{
    const locked = done < w.unlock;
    const cleared = S.worldsCleared.includes(w.id);
    const diffTxt = ['','低危','中危','高危'][w.diff];
    const diffCls = 'diff-'+w.diff;
    html += `<div class="wcard ${locked?'locked':''}" data-id="${w.id}">
      ${cleared?'<div class="w-done">✓ 已征服</div>':'<div class="w-diff '+diffCls+'">'+diffTxt+'</div>'}
      <div class="w-style">${esc(w.style)}</div>
      <div class="w-name">${esc(w.name)}</div>
      <div class="w-desc">${esc(w.desc)}</div>
      <div class="w-reward">${locked? '🔒 需先征服 '+w.unlock+' 个世界':'模拟器 · 可反复进入刷资源<br>探索上限 '+ (6+w.diff*2) +' 次 · 特色产物掉落'}</div>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="sim-back"><span class="c-tag">【返回】</span>返回万界冒险枢纽</div>
    </div></div>`;
  v.innerHTML = html;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  document.querySelectorAll('#view-worlds .wcard').forEach(cd=>{
    cd.onclick=()=>{
      const w=worldById(cd.dataset.id);
      if(S.worldsCleared.length < w.unlock) return;
      S.externals = [];
      startOperation(w.id);
    };
  });
  $('sim-back').onclick=()=>renderHub();
}

function startOperation(worldId){
  const w = worldById(worldId) || WORLDS[0];
  // 出征补给：状态全满（每次进入世界状态恢复正常）
  S.hp = S.maxHp; S.mp = S.maxMp;
  if(hasBooster('cheat')){ S.hp = Math.min(S.maxHp, S.hp + Math.round(S.maxHp*0.3)); }
  updateHUD();
  const limit = 6 + w.diff*2;
  const log = [
    `—— 万界冒险 · ${w.name} ——`,
    `目标世界：${w.style}「${w.name}」`,
    '黑塔帮替你备好了出征补给：生命、法力全满。',
    '这个世界是一座敞开的箱庭——想搜几处搜几处，想搜多久搜多久。但搜得越深，世界越凶。',
    `探索上限 ${limit} 次：搜满即自动撤离，收获几乎全数保得住。`
  ];
  if(S.externals && S.externals.length){
    log.push('✨ 携带外挂：'+S.externals.map(id=>{const b=boosterById(id);return b?b.icon+b.name:id;}).join('、'));
  }
  if(w.intro) log.push(w.intro);
  log.push(w.search);
  OP = {
    phase:'explore', steps:0, hot:0, found:0, collected:[], tags:[], world:w,
    limit: limit, _san:100,
    log: log
  };
  if(hasBooster('word') && !OP.tags.includes('词条·丰收')) OP.tags.push('词条·丰收');
  // 词条工作台：已装备的「丰收/警觉/洞察」词条在本场探索生效
  equippedTagsList().forEach(t=>{
    if(t.fx==='gold' && !OP.tags.includes('词条·丰收')) OP.tags.push('词条·丰收');
    if(t.fx==='calm' && !OP.tags.includes('词条·警觉')) OP.tags.push('词条·警觉');
    if(t.fx==='insight' && !OP.tags.includes('词条·洞察')) OP.tags.push('词条·洞察');
  });
  S.nodeId='operation';
  updateHUD();
  renderOperation();
}
function opPhaseIndex(){
  if(OP.phase==='explore'||OP.phase==='combat') return 0;
  if(OP.phase==='withdraw'||OP.phase==='withdrawing') return 1;
  return 2;
}
function renderOperation(){
  const v = $('view-operation');
  const w = OP.world;
  let body='';
  if(OP.phase==='combat'){
    body = `<div class="notice op-danger">⚠ 遭遇战！「${esc(w.name)}」的守卫朝你扑了过来——</div>`;
  } else if(OP.phase==='explore'){
    const danger = OP.steps >= OP.limit;
    const warn = OP.steps >= Math.ceil(OP.limit*0.6);
    const pct = Math.min(100, Math.round(OP.steps/OP.limit*100));
    const hotPct = Math.min(100, OP.hot*12);
    body = `
      <div class="op-progress">
        <div class="op-prog-row"><span class="opr-label">探索</span>
          <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
          <span class="opr-num">${OP.steps}/${OP.limit}</span></div>
        <div class="op-prog-row"><span class="opr-label">警觉</span>
          <div class="prog-bar hot"><div class="prog-fill" style="width:${hotPct}%"></div></div>
          <span class="opr-num">${OP.hot*10}%</span></div>
      </div>
      ${warn? `<div class="notice ${danger?'op-danger':'op-warn'}">${danger? '⚠ 已达探索极限——世界残响正在锁定你！':'⚠ 世界已对你起了杀意——再搜下去，撤离会更凶险！'}</div>`:''}
      <div class="op-treasure">${OP.collected.length? '🎒 已收获：'+OP.collected.join('、') : '🎒 暂无收获——搜遍各处，看看能捞到什么。'}</div>
      ${OP.found>0? `<div class="op-treasure" style="color:var(--cyan)">🔍 已锁定残响线索 ×${OP.found}（撤离奖励加成）</div>`:''}
      ${OP.tags.length? `<div class="op-treasure" style="color:#d7a7ff;border-color:rgba(215,167,255,.35);background:rgba(90,50,140,.15)">🧬 临时词条：${OP.tags.join('、')}（本次探索内生效）</div>`:''}
      <div class="choices" id="op-choices">
        <div class="choice" id="op-search"><span class="c-tag">${danger?'【强制撤离】':'【搜索】'}</span>${danger? '立刻离开这个愤怒的世界' : '探索一处区域<span class="c-desc">随机：收获 / 遭遇 / 风险 · 剩 '+(OP.limit-OP.steps)+' 次</span>'}</div>
        ${!danger? `<div class="choice" id="op-withdraw"><span class="c-tag">【撤离】</span>带着收获离开<span class="c-desc">敏捷判定 · 结算本次收获</span></div>`:''}
      </div>`;
  } else if(OP.phase==='withdrawing'){
    body = `<div class="notice">正在撤离……</div>`;
  } else {
    const r = OP.result||{title:'行动结束',good:false,text:''};
    body = `<div class="op-result ${r.good?'good':'bad'}">
      <div class="scene-title" style="font-size:18px;margin-bottom:8px">${esc(r.title)}</div>
      <div class="story" style="white-space:pre-wrap">${esc(r.text)}</div>
    </div>
    <div class="choices" id="op-choices"><div class="choice" id="op-done"><span class="c-tag">【返回】</span>返回任务板 / 主线</div></div>`;
  }
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">箱庭探索 · ${esc(w.style)} · 第 ${S.run} 周目</div>
      <div class="scene-title">箱庭 · ${esc(w.name)}</div>
      <div class="scene-tagline">这个世界的碎片散落在各处——搜索，收获，或者被它咬一口。搜到极限还不撤？后果自负。</div>
      <div class="dice-log" id="dice-log"></div>
      <div class="op-log">${OP.log.map(l=>esc(l)).join('\n')}</div>
      ${body}
    </div>`;
  showView('operation');
  // 分别绑定所有按钮，避免「只绑第一个」导致撤离/结算按钮没反应
  const _bindOp = (id, fn)=>{ const b=$(id); if(b) b.onclick = fn; };
  _bindOp('op-search', ()=>{ if(OP.steps>=OP.limit) opForceWithdraw(); else opExplore(); });
  _bindOp('op-withdraw', ()=>opWithdraw());
  _bindOp('op-done', ()=>{ OP=null; renderWorlds(); });
  $('view').scrollTop=0; window.scrollTo({top:0});
}
function opExplore(){
  OP.steps++;
  OP.hot++;
  const w = OP.world;
  OP.log.push(`—— 探索 第 ${OP.steps}/${OP.limit} 处 ——`);
  // 词条流玩法：持有的临时词条会改写探索规则（词条即力量）
  const tagCalm = OP.tags.includes('词条·警觉');
  const tagInsight = OP.tags.includes('词条·洞察');
  // 随机结果：随警觉度（搜索次数）调整，搜得越深，遭遇与损失概率越高；「词条·警觉」可压制风险
  const r = rand(100);
  if(w.id==='guimi'){ OP._san = Math.max(0, OP._san - 4); if(OP._san<70 && !OP._loSanWarn){ OP._loSanWarn=true; OP.log.push('【诡秘之都】理智跌破 70——你开始“看见”雾里那些不该存在的东西。灵视开启：宝物更近，疯狂也更近。'); } }   // 「诡秘·灵视」
  const encRate = tagCalm ? Math.floor((24 + OP.hot*2)/2) : (24 + OP.hot*2);   // 遭遇战：24%→46%
  const trapRate = tagCalm ? Math.floor((6 + OP.hot)/2) : (6 + OP.hot);         // 损失陷阱：6%→16%
  const loSan = w.id==='guimi' && OP._san<70;
  if(r < encRate + (loSan?15:0)){
    if(w.id==='sekiro' && rand(100)<35){
      // 【苇名国 · 忍义潜杀】：阴影中一击毙命，不触发战斗
      const g = 10 + w.diff*4; S.gold += g; updateHUD();
      OP.log.push(`【忍义潜杀】你自阴影中现身，割喉而回——「${w.name}」的守卫甚至没来得及反应。战利品 +${g} 金币。`);
      renderOperation();
    } else { opExploreFight(); }
    return;
  }
  if(r < encRate + trapRate){ opExploreTrap(); return; }
  opExploreLoot(tagInsight);
}
function opExploreLoot(tagInsight){
  const w = OP.world;
  const loSan = w.id==='guimi' && OP._san!==undefined && OP._san<70;
  const r = tagInsight ? rand(70) : (loSan ? rand(85) : rand(100));  // 「词条·洞察」/诡秘「灵视」把收获区扩大
  let line='';
  if(w.id==='pet' && rand(100)<30){
    // 【精灵大陆 · 御兽收服】：遭遇野生灵兽，掷骰收服
    if(rand(100)<60){
      OP._pet = true;
      line = '一只雷光幼犬从草丛里探出脑袋，好奇地蹭了蹭你的裤脚——【御兽成功】它决定跟着你！本世界战斗开场，它会先助你一记雷光爪。';
      OP.collected.push('灵兽·雷光幼犬');
    } else {
      OP.log.push('你惊动了草丛里酣睡的野生灵兽——它龇牙朝你扑了过来！');
      updateHUD(); renderOperation(); opExploreFight(); return;
    }
  }
  if(r < (hasBooster('drop') ? 75 : 42)){
    // 特色世界产物（「无限掉落」外挂：收获概率从 42% 提到 62%）
    let t = drawTreasure(w);
    if(hasBooster('gold') && t.kind!=='item' && rand(100)<60){ const eqs = worldTreasure(w).filter(x=>x.kind==='item'); if(eqs.length) t = eqs[rand(eqs.length)]; } // 「金色传说」外挂：更易掉落装备
    line = grantTreasure(t, w);
    OP.collected.push(t.n);
    if(hasBooster('drop')){ S.gold += 8; updateHUD(); line += ' 【无限掉落】满地宝光，额外 +8 金币。'; }
    if(hasBooster('sign')){ S.gold += 12; gainXp(5); updateHUD(); line += ' 【签到系统】收获再 +12 金币、+5 经验。'; }
  } else if(r < 64){
    let g = 6 + rand(10) + w.diff*3;
    if(hasBooster('sign')){ g += 12; line = '【签到系统】触发签到奖励：'; }
    if(OP.tags.includes('词条·丰收')){ g = Math.floor(g*2); line = '【词条·丰收】发动：'; }
    S.gold += g; updateHUD();
    line = (line||'') + `你在一处废墟里翻出一些值钱的东西——金币 +${g}。`;
  } else if(r < 78){
    const it = rand(100)<50? 'potion' : 'mpotion';
    const itName = it==='potion'? '回响药剂' : '灵气药剂';
    if(S.items.includes(it)){ const g=8+rand(6); S.gold+=g; line = `你找到一瓶${itName}，但背包里已有——折换成金币 +${g}。`; }
    else { S.items.push(it); line = `你在一处隐蔽角落找到一瓶${itName}。`; }
  } else if(r < 90){
    if(rand(100)<60){ S.fate++; updateHUD(); line = `你在残骸中拾到一枚命运币——命运点 +1。`; }
    else if(tagInsight){ S.fate++; updateHUD(); line = `【词条·洞察】你一眼看破了此处的气运流向——命运点 +1。`; }
    else { const g=10+rand(10); S.gold+=g; updateHUD(); line = `你摸到一个装满金币的旧钱袋——金币 +${g}。`; }
  } else if(r < 96){
    // 词条流：随机获得一枚「词条」——存入词条工作台背包（死亡不掉落），可在角色面板【词条工作台】装备生效
    const tagPool = ['harvest','alert','insight','tough','rage'];
    const pick = tagPool[rand(tagPool.length)];
    const tg = tagById(pick);
    if(grantTag(pick, true)){
      line = `你触碰到一处规则裂缝，获得词条「${tg.n}」——${tg.desc}！已存入词条工作台背包（死亡不掉落）。`;
      if(OP.tags.indexOf(tg.n)<0 && (tg.fx==='gold'||tg.fx==='calm'||tg.fx==='insight')) OP.tags.push(tg.n);
    } else {
      const g=10+rand(8); S.gold+=g; updateHUD();
      line = `词条背包已满，规则裂缝化作金币洒落——金币 +${g}。`;
    }
  } else {
    // 残响线索：积累可提升撤离奖励（联动）
    OP.found += (S.talents.includes('mem')? 2 : 1);   // 「过目不忘」额外看破 1 条隐藏情报
    line = `你在这片区域的深处，锁定了一道「残响线索」——这是「${w.name}」独有的秘密，记下了。`;
    if(S.talents.includes('mem')) line += ' 「过目不忘」：你连残响的底层代码都读到了，额外记下 1 条情报！';
  }
  OP.log.push(line);
  updateHUD();
  renderOperation();
}
function opExploreFight(){
  const w = OP.world;
  OP.phase = 'combat';
  OP.log.push(`惊动了「${w.name}」的守卫——它朝你扑了过来！`);
  OP.log.push('（战斗胜利后，可继续探索或随时撤离）');
  renderOperation();
  setTimeout(()=>opCombat(true), 800);
}
function opExploreTrap(){
  const w = OP.world;
  const r = rand(100);
  let line='';
  if(r < 18 && OP.collected.length){
    // 丢失一件收集物，但被同伴机敏地捡回一半价值
    const lost = OP.collected.splice(rand(OP.collected.length), 1)[0];
    const back = 5 + w.diff*2; S.gold += back; updateHUD();
    line = `你踩中一处世界裂缝的陷阱——「${lost}」脱手而出，好在老练的队友替你捞回折价 ${back} 金币。`;
  } else if(r < 50){
    const l = Math.max(1, Math.floor((4 + rand(5) + w.diff) * (tagCalm?0.5:1)));
    S.gold = Math.max(0, S.gold - l); updateHUD();
    line = `几个游荡的残响偷摸了你一把——损失不多，金币 -${l}（有惊无险）。`;
  } else {
    S.hp = Math.max(1, S.hp - Math.max(2, Math.floor((8 + w.diff*3)/2))); updateHUD();
    line = `一处崩塌的残响擦过你的肩——小伤而已，生命 -${Math.max(2, Math.floor((8 + w.diff*3)/2))}。`;
  }
  OP.log.push(line);
  renderOperation();
}
function opCombat(isExplore){
  startCombat(OP.world.enemy, null, 'death', {opMode:true, opBonus:0, opExplore:!!isExplore});
}
function opWorldReward(){
  const w = OP.world;
  const first = !S.worldsCleared.includes(w.id);
  if(first) S.worldsCleared.push(w.id);
  /* —— 第三十一轮：梯度成就（困难档）通关判定 —— */
  if(first){
    if(!S._runDeath) grantAch('deathless-run');                                    // 一命通关
    if(!S._rerollsThisRun) grantAch('nofate-1');                                   // 顺天而行（零重掷）
    if((S.talents||[]).length>0 && (S.talents||[]).every(function(t){ var g=TALENTS.find(function(x){return x.id===t;}); return g && (g.grade==='D'||g.grade==='C'); })) grantAch('dgrade-clear');  // 白手起家
    S._clsClears = S._clsClears||{}; S._clsClears[S.cls]=(S._clsClears[S.cls]||0)+1;
    if(S._clsClears[S.cls]>=3) grantAch('solo-3');                                 // 独行侠
  }
  const got=[];
  if(w.reward.type==='skill'){
    if(!S.skillPool.includes(w.reward.id)){ S.skillPool.push(w.reward.id); got.push(`技能「${w.reward.name}」`); }
  } else if(w.reward.type==='equip'){
    if(!S.items.includes(w.reward.id)){ S.items.push(w.reward.id); got.push(`装备「${w.reward.name}」`); }
  }
  if(w.mate && first && recruitTeammate(w.mate)){
    const m = teammateById(w.mate);
    got.push(`强力队友「${m? m.name : w.mate}」`);
  }
  return {got, first};
}
/* 国运世界：撤离成功结算时额外一次「国运抽卡」（国运流特色玩法：举国气运，吉凶一念） */
function guoyunDraw(){
  const pool = [
    {n:'上上签 · 国运加身', good:true,  f:()=>{ S.gold+=20; updateHUD(); return '举国气运加身，战利品翻倍入库——金币 +20。'; }},
    {n:'中吉 · 祥瑞临门',  good:true,  f:()=>{ S.items.push('potion'); updateHUD(); return '国运护佑，你捡到一瓶回响药剂。'; }},
    {n:'小吉 · 顺遂平安',  good:true,  f:()=>{ const h=Math.min(S.maxHp-S.hp,10); S.hp+=h; updateHUD(); return '气运流转，暗伤愈合——生命 +'+h+'。'; }},
    {n:'凶 · 国运反噬',    good:false, f:()=>{ S.hp=Math.max(1,S.hp-10); updateHUD(); return '国运反噬，你遭了一记暗伤——生命 -10。'; }},
    {n:'大凶 · 天罚降世',  good:false, f:()=>{ const l=Math.min(S.gold,20); S.gold-=l; updateHUD(); return '天罚降世，气运溃散——金币 -'+l+'。'; }}
  ];
  const c = pool[rand(pool.length)];
  return '【国运抽卡】'+c.n+'：'+c.f();
}
function opWithdrawFromCombat(){
  if(!CB) return;
  combatAutoStop();
  combatLog('你且战且退，尝试摆脱这个世界的守卫……', 'pl');
  const res = runCheck('agi', 55, '撤离 · 突围');
  if(res.success){
    OP.log.push(`【骰】撤离：1d100 = ${res.roll} = ${res.total} ／ 难度 55　判定成功`);
    OP.log.push('你甩开守卫，重新潜入这片箱庭的阴影中。');
  } else {
    S.hp = Math.max(1, S.hp-10); updateHUD();
    OP.log.push(`【骰】撤离：1d100 = ${res.roll} = ${res.total} ／ 难度 55　判定失败`);
    OP.log.push('突围失败——你挨了一记重击才脱身，狼狈地退回阴影里。');
  }
  CB = null;
  OP.phase = 'explore';
  renderOperation();
}
function opWithdraw(){
  OP.phase = 'withdrawing';
  renderOperation();
  const w = OP.world;
  const dc = 42 + Math.min(OP.steps*2, 20);
  const res = runCheck('agi', dc, '撤离 · 离开战区');
  setTimeout(()=>{
    OP.log.push(`【骰】撤离：1d100 = ${res.roll}${res.mod>0?'+'+res.mod:''} = ${res.total} ／ 难度 ${dc} ${res.success?'　判定成功':'　判定失败'}`);
    if(res.success){ opWithdrawSuccess(false); }
    else { opWithdrawFail(false); }
    OP.phase = 'done';
    renderOperation();
  }, 700);
}
function opForceWithdraw(){
  OP.phase = 'withdrawing';
  renderOperation();
  const w = OP.world;
  const dc = 58 + Math.min(OP.steps, 12);
  const res = runCheck('agi', dc, '强制撤离 · 强行突围');
  setTimeout(()=>{
    OP.log.push(`【骰】强制撤离：1d100 = ${res.roll}${res.mod>0?'+'+res.mod:''} = ${res.total} ／ 难度 ${dc} ${res.success?'　判定成功':'　判定失败'}`);
    if(res.success){ opWithdrawSuccess(true); }
    else { opWithdrawFail(true); }
    OP.phase = 'done';
    renderOperation();
  }, 700);
}
/* 撤离结算：主动 / 强制 */
function opWithdrawSuccess(forced){
  const w = OP.world;
  const rw = opWorldReward();
  let goldGain = 25 + (rw.first? w.base : 0);
  // 联动：搜得越深、残响线索越多，奖励越厚
  goldGain += OP.found * 4;
  // 副本流评分：探索深度 × 残响线索 → 副本评级，及时撤离吃满加成；强制撤离评级降档
  const rateMap = {S:15, A:10, B:5, C:0};
  const rating = OP.found>=3 ? 'S' : OP.steps>=Math.ceil(OP.limit*0.7) ? 'A' : OP.steps>=Math.ceil(OP.limit*0.4) ? 'B' : 'C';
  const finalRating = forced ? (rating==='S'?'A': rating==='A'?'B': rating==='B'?'C':'C') : rating;
  const rateBonus = rateMap[finalRating];
  goldGain += rateBonus;
  if(forced) goldGain = Math.floor(goldGain*0.92);  // 强制撤离也只折损一成，绝大多数战利品安全带回家
  if(hasBooster('gold')) goldGain = Math.floor(goldGain*1.4);  // 「金色传说」外挂：撤离奖励 +40%
  if(hasTagFx('loot')) goldGain = Math.floor(goldGain*1.5);      // 「词条·聚宝」：撤离奖励 +50%
  if(hasTagFx('omni')) goldGain = Math.floor(goldGain*1.15);      // 「词条·万般」：撤离奖励 +15%
  if(S.talents.includes('panel')) goldGain = Math.floor(goldGain*2);   // 「任务面板」：支线（跨世界任务）奖励翻倍
  if(hasBooster('sign')) goldGain += 20;                                // 「签到系统」：坚持撤离也有签到奖金
  S.gold += goldGain;
  gainXp(Math.round(10 + w.base*0.4));                                  // 撤离获得世界经验（受「升级加速」外挂 +50%）
  const got=[];
  if(w.id==='hollow' && S._hollowSoul){ const back=Math.floor(S._hollowSoul/2); S.gold+=back; S._hollowSoul=0; got.push('失落的魂 · 回魂 +'+back); }   // 【圣巢深渊 · 回魂】：魂归原位
  if(w.id==='guimi' && OP._san!==undefined && OP._san<100){ const ins=Math.floor((100-OP._san)/8); goldGain+=ins; S.gold+=ins; got.push('灵视情报 +'+ins+' 金'); }   // 【诡秘之都 · 理智结算】：用掉的理智换来的灵视情报
  if(rw.got.length) got.push(rw.got[0]);
  if(!S.items.includes('memcard') && rand(100)<60){ S.items.push('memcard'); got.push('记忆卡'); }
  if(rand(100)<45){ S.items.push('coin'); got.push('命运币'); }
  updateHUD();
  OP.log.push(w.loot);
  if(rw.first && rw.got.length) OP.log.push(`【首次完成「${w.name}」】获得 ${rw.got.join('、')}！`);
  let guoyunTxt='';
  if(w.guoyun){ const gy=guoyunDraw(); guoyunTxt='\n'+gy; OP.log.push(gy); }
  if(OP.found>0) OP.log.push(`残响线索 ${OP.found} 条，撤离奖励加成 ${OP.found*4} 金币。`);
  OP.log.push(`【副本评分】${finalRating} 级 —— 探索 ${OP.steps}/${OP.limit} 处，评级奖金 +${rateBonus} 金币。`);
  OP.log.push('你带着战利品扬长而去，身后传来世界残响的低鸣。');
  const collectedTxt = OP.collected.length? '\n【特色收获】'+OP.collected.join('、') : '';
  const clueTxt = OP.found? '\n【残响线索】'+OP.found+' 条 → 撤离奖励加成' : '';
  OP.result = {
    title:(forced? '仓皇突围 · ':'行动圆满 · ')+w.name, good:true,
    text:`【奖励】金币 +${goldGain}${got.length?' · 获得 '+got.join('、'):''}${collectedTxt}${clueTxt}\n${rw.first&&rw.got.length?'【世界奖励】'+rw.got.join('、')+' 已入库（可在「角色」面板查看/装备/更换携带）。\n':''}${forced?'（强制撤离——只折损一成，绝大多数收获已稳稳入袋）\n':''}${guoyunTxt}\n黑塔帮接头人满意地点头：“干净利落。下次还找你。”`
  };
}
function opWithdrawFail(forced){
  const w = OP.world;
  const lost = Math.floor(S.gold/4);
  S.gold -= lost;
  S.hp = Math.max(1, S.hp-3);
  updateHUD();
  OP.log.push('撤离途中遭遇世界残响截击——你丢下部分战利品，负伤冲出重围。');
  const lostTxt = OP.collected.length? ' · 你慌乱间丢下了「'+OP.collected.splice(0, Math.max(1, Math.ceil(OP.collected.length*0.5))).join('、')+'」' : '';
  OP.result = {
    title: forced? '仓皇逃出' : '惊险撤离', good:false,
    text:`【损失】金币 -${lost} · 生命 -3${lostTxt}\n${forced? '你几乎是被这个世界扔出来的——没能带走的东西，都化作了残响。':'“东西丢了可以再抢，人没了可就真没了。”接头人难得严肃起来。'}`
  };
}

/* ---------- 箱庭地图 / 区域探索 ---------- */
function spotDone(l, s){
  if(!s.once || !s.key) return false;
  return !!(S._locDone[l.id] && S._locDone[l.id].includes(s.key));
}
/* ===== 第三十三轮：高周目专属事件池（事件池分层：普通/稀有/专属，高周目解锁新事件） ===== */
const MEMORY_EVENTS = [
  {loc:'street', id:'mem_rift', ic:'🌀', minRun:2, name:'轮回裂隙 · 记忆残响', desc:'上周目的你留了一段话，想跟你聊聊', node:'c1_mem1'},
  {loc:'street', id:'mem_old', ic:'📜', minRun:4, name:'灰袍的旧账', desc:'商人递来一张泛黄欠条——写着你（上周目）的名字', node:'c1_mem2'},
  {loc:'street', id:'mem_void', ic:'🌌', minRun:6, name:'湮灭之痕', desc:'街尾裂开一道黑缝，里面有什么东西在等', node:'c1_mem3'},
];
function highRunSpots(l){
  const pool = MEMORY_EVENTS.filter(e=>e.loc===l.id && (S.run||1)>=e.minRun);
  if(!pool.length) return [];
  const want = pool.length>=3 ? 2 : pool.length;
  const cp = pool.slice(), out = [];
  while(out.length<want && cp.length){
    const r = (typeof rand==='function' ? rand(cp.length) : 0) % cp.length;
    out.push(cp.splice(r,1)[0]);
  }
  return out;
}
/* —— 轮回裂隙 · 记忆残响（第 2 周目解锁）—— */
N({id:'c1_mem1',chap:'旧日街区 · 轮回记忆',title:'轮回裂隙',tagline:'记忆 · 上周目的留言',
text:'街角的数据流裂开一道不规则的缝，像一台卡带的旧电视。\n\n裂缝里走出一个和你一模一样的轮廓——{deaths} 次死亡、{rerolls} 次重掷，换来的「上周目的你」。\n\n“第 {run} 次了。”他/她开口，声音带着电流杂音，“我每次在这里等你，都像在跟镜子吵架。谢天谢地，这次你顶着【{title}】的名号来了，不像上周目那个无名之辈。”\n\n“既然来了，交点学费。”\n\n他/她摊开手，掌心里躺着一枚发光的记忆碎片。',
choices:[
  {text:'接过碎片，和上周目的自己共鸣',tag:'共鸣',desc:'同频共振，记忆融合（难度 · 轻而易举）',kind:'check',stat:'per',dc:30,
   succ:'c1_mem1_win',fail:'c1_mem1_mid',succCrit:'c1_mem1_win',failFumb:'c1_mem1_mid',
   succText:'（1d100+感知 判定成功）碎片融入掌心，上周目的记忆如潮水涌来——你知道了这座城的另一个秘密角落，以及一笔“上周目存下的外快”。'},
  {text:'“打个折，直接打钱。”',tag:'嘴贫',desc:'高周目主角的自觉：跟自己也砍价',kind:'effect',apply:(s)=>{ s.echoes+=3; s.fate+=1; s.gold+=50; },goto:'c1_mem1_reward'}
]});
N({id:'c1_mem1_win',chap:'旧日街区 · 轮回记忆',title:'记忆共鸣',tagline:'事件 · 收获',
text:'共鸣成功的瞬间，你和上周目的自己短暂重合。\n\n他/她拍了拍你的肩：“干得漂亮。这点小钱，当是上周目给你的零花钱——别拿去乱花，这城市，物价黑着呢。”\n\n身影散去前，最后一句飘进你耳朵：“下次见。或者，别让我等到第 {run} 次。”',
choices:[
  {text:'收下记忆馈赠',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=3; s.gold+=50; grantTag('insight'); },goto:'__stay__'}
]});
N({id:'c1_mem1_mid',chap:'旧日街区 · 轮回记忆',title:'记忆不稳',tagline:'事件 · 小波折',
text:'碎片没能完全融合，上周目的你撇了撇嘴：“行吧，勉强算你共鸣了。拿这点辛苦费，别嫌少——你上周目也没多靠谱。”\n\n他/她把一枚小碎片丢给你，转身没入裂缝。',
choices:[
  {text:'收下碎片',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=2; s.gold+=25; },goto:'__stay__'}
]});
N({id:'c1_mem1_reward',chap:'旧日街区 · 轮回记忆',title:'爽快交易',tagline:'事件 · 收获',
text:'上周目的你愣了半秒，随即大笑：“对味了！这才是干了 {run} 局的熟练工。”\n\n他/她甩给你一枚记忆币：“拿好，下周目还来找我——你值得更贵的学费。”',
choices:[
  {text:'收下记忆币',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=3; s.fate+=1; s.gold+=50; },goto:'__stay__'}
]});
/* —— 灰袍的旧账（第 4 周目解锁）—— */
N({id:'c1_mem2',chap:'旧日街区 · 轮回记忆',title:'灰袍的旧账',tagline:'事件 · 老熟人',
text:'灰袍商人难得主动拦下你，从怀里摸出一张泛黄的纸条。\n\n“你（上周目）欠我三杯咖啡，外加一条命。”他抖了抖纸条，“不过……看在你连【{title}】这种名号都混出来的份上，这账，我记下了，但不收。”\n\n他把纸条叠好放回怀里，又补了一句：“下周目记得带咖啡来。要现磨的。”',
choices:[
  {text:'“下周目一定带，外加两块糖。”',tag:'约定',desc:'商人很吃这一套',kind:'effect',apply:(s)=>{ s.favor.gray=(s.favor.gray||0)+15; s.echoes+=4; grantTag('harvest'); },goto:'c1_mem2_done'},
  {text:'“先赊着，我这周目挺穷。”',tag:'讨价还价',desc:'商人眯起眼睛（难度 · 有点棘手）',kind:'check',stat:'cha',dc:48,
   succ:'c1_mem2_done',fail:'c1_mem2_debt',succCrit:'c1_mem2_done',failFumb:'c1_mem2_debt',
   succText:'（1d100+魅力 判定成功）灰袍商人盯着你看了三秒，忽然笑出声：“行，你是头一个敢跟我赊账的轮回者。记上了——利息是下周目带两杯。”'}
]});
N({id:'c1_mem2_done',chap:'旧日街区 · 轮回记忆',title:'旧账两清',tagline:'事件 · 收获',
text:'灰袍商人点了点头，从摊子底下摸出一袋东西丢给你：“收着。算是我替上周目的你，把欠你的补齐了。”\n\n他压低声音：“这座城市亏待过很多人。但你不一样——你是唯一一个，愿意一遍遍回来的。”',
choices:[
  {text:'收下谢礼',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=3; s.fate+=1; },goto:'__stay__'}
]});
N({id:'c1_mem2_debt',chap:'旧日街区 · 轮回记忆',title:'旧账未清',tagline:'事件 · 记下了',
text:'灰袍商人没接话，只是慢悠悠地把欠条收回去：“行，记下了。下周目带两杯现磨的，不然……我让这整条街的回响都知道，你是个欠咖啡钱的轮回者。”\n\n他嘴上这么说，临走还是丢了点零钱给你。',
choices:[
  {text:'收下零钱',tag:'奖励',kind:'effect',apply:(s)=>{ s.gold+=30; s.echoes+=2; },goto:'__stay__'}
]});
/* —— 湮灭之痕（第 6 周目解锁）—— */
N({id:'c1_mem3',chap:'旧日街区 · 轮回记忆',title:'湮灭之痕',tagline:'事件 · 高周目试炼',
text:'街尾的地面裂开一道漆黑的缝，缝隙里没有光，只有细碎的低语——像是整座城市在倒带。\n\n一只苍白的手从缝里伸出，掌心朝上。\n\n它不说话，但你知道它想要什么：一段被遗忘的记忆，换一段被记住的结局。\n\n高周目专属试炼，成了，收获极大；输了，代价也不轻。',
choices:[
  {text:'握住那只手，直面湮灭',tag:'直面',desc:'高周目专属试炼（难度 · 九死一生）',kind:'check',stat:'con',dc:80,
   succ:'c1_mem3_win',fail:'c1_mem3_lose',succCrit:'c1_mem3_win',failFumb:'c1_mem3_lose',
   succText:'（1d100+体质 判定成功）你握住那只手，汹涌的记忆灌入脑海——但你稳住了。裂缝深处传来一声叹息，像是对你的认可。\n\n那只手松开，掌心留下一枚漆黑发亮的碎片。'},
  {text:'转身就走',tag:'理智',desc:'不是所有缝隙都值得跳',kind:'effect',apply:(s)=>{ s.echoes+=2; },goto:'c1_mem3_out'}
]});
N({id:'c1_mem3_win',chap:'旧日街区 · 轮回记忆',title:'直面湮灭',tagline:'事件 · 大收获',
text:'漆黑碎片贴进你胸口，一缕凉意散开，随即被滚烫的执念取代。\n\n你听见裂缝里的低语渐渐远去，最后只剩一句：“你记住了我。那我也，记住你。”\n\n这一趟，值了。',
choices:[
  {text:'收下湮灭的馈赠',tag:'重赏',kind:'effect',apply:(s)=>{ s.echoes+=8; s.fate+=2; s.gold+=100; grantTag('wraith'); },goto:'__stay__'}
]});
N({id:'c1_mem3_lose',chap:'旧日街区 · 轮回记忆',title:'湮灭反噬',tagline:'事件 · 代价',
text:'你没能稳住，一股巨力把你掀翻在地，胸口钝痛——但它到底留了手，只取走你一小段记忆，没有吞噬你。\n\n裂缝缓缓合拢，像是失望，又像是等待下一次。',
choices:[
  {text:'爬起来，记住这次教训',tag:'代价',kind:'effect',apply:(s)=>{ s.hp=Math.max(1,Math.floor(s.hp*0.7)); s.echoes+=1; },goto:'__stay__'}
]});
N({id:'c1_mem3_out',chap:'旧日街区 · 轮回记忆',title:'理智的代价',tagline:'事件 · 绕行',
text:'你转身离开，裂缝在你身后无声合拢。\n\n低语停了。城市重新安静下来——像什么都没发生过。\n\n但你心里清楚，那条缝，下周目还会在。',
choices:[
  {text:'离开',tag:'继续',kind:'effect',apply:(s)=>{ s.echoes+=2; },goto:'__stay__'}
]});
function spotLocked(l, s){
  if(s.need==='old_key' && !S.flag.old_key) return true;
  return false;
}
/* ---------- 万界冒险枢纽（主界面：回响之城主线 + 万界冒险 + 模拟器） ---------- */
function renderHub(){
  S._returnNode = S.nodeId && S.nodeId!=='hub' ? S.nodeId : null;
  S.nodeId='hub';
  autoSave();
  updateHUD();
  const v=$('view-map');
  const done = S.worldsCleared.length;
  showGuide('hub');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">万界冒险 · 第 ${S.run} 周目</div>
      <div class="scene-title">万界冒险 · 枢纽</div>
      <div class="scene-tagline">「回响之城」是你醒来的起点，而门后的世界，正等着你去征服。想打主线、想闯异界、想刷资源——随你。</div>
      <div class="hub-grid">
        <div class="hub-card" id="hub-main"><div class="hc-icon">🏙</div><div class="hc-name">回响之城 · 主线世界</div><div class="hc-desc">旧日街区 → 中枢塔 → 回响深渊，三章主线通向 4 个结局。你最初醒来的地方，也是真相所在。</div><div class="hc-meta">真相碎片 ${S.shards}/3</div></div>
        <div class="hub-card" id="hub-worlds"><div class="hc-icon">🌏</div><div class="hc-name">万界冒险</div><div class="hc-desc">20 个小说 / 游戏世界，每个世界都有专属剧情与特色玩法。进入前挑 1-3 个外挂（金手指），去征服它们。</div><div class="hc-meta">已征服 ${done}/20 个世界</div></div>
        <div class="hub-card" id="hub-sim"><div class="hc-icon">🎮</div><div class="hc-name">世界模拟器</div><div class="hc-desc">搜打撤训练场：不演剧情、不选外挂，进去就搜、搜完就撤。练手、刷金币、刷特色产物的好去处。</div><div class="hc-meta">反复进入 · 刷资源</div></div>
        <div class="hub-card" id="hub-char"><div class="hc-icon">👤</div><div class="hc-name">角色 / 背包 / 队伍 / 技能</div><div class="hc-desc">装备、药剂、技能携带、队友上阵切换，都在这里。</div><div class="hc-meta">Lv.${S.level} · ${esc(S.cls? classById(S.cls).name : '未入世')}</div></div>
        <div class="hub-card" id="hub-mark"><div class="hc-icon">🔮</div><div class="hc-name">碎片烙印 · 永久强化</div><div class="hc-desc">把回响碎片刻进灵魂：每 20 枚换随机全属性 +1，永久保留、轮回不灭。已轮回 ${S.totalRuns||0} 次 · ${milestoneText()}</div><div class="hc-meta">碎片 ${S.echoes} · 烙印 +${markLevel()}</div></div>
        <div class="hub-card" id="hub-save"><div class="hc-icon">💾</div><div class="hc-name">存档 / 读档</div><div class="hc-desc">1 个自动存档 + 3 个手动槽位，冒险随时可存。</div><div class="hc-meta">随时保存进度</div></div>
        <div class="hub-card" id="hub-tagws"><div class="hc-icon">🔖</div><div class="hc-name">词条工作台</div><div class="hc-desc">红色神器：词条背包（死亡不掉落）/ 词条合成 / 词条分解 / 插槽解除。把搜刮到的词条，铸成你的力量。</div><div class="hc-meta">词条 ${(S.tagBag||[]).length} 个 · 生效 ${(S.equippedTags||[]).length} 个</div></div>
        <div class="hub-card" id="hub-custom"><div class="hc-icon">✍</div><div class="hc-name">自定义剧本</div><div class="hc-desc">用简单 JSON 写一段你自己的多分支剧情，导入即玩。</div><div class="hc-meta">人人都能当编剧</div></div>
        <div class="hub-card" id="hub-ai"><div class="hc-icon">🧠</div><div class="hc-name">AI 剧情模式</div><div class="hc-desc">自由输入行动 / 说 / 剧情 / 看，叙事实时回应——你偷过的东西会被记住，你救下的人会回来报恩。可选接真实 AI，无限剧情。</div><div class="hc-meta">本地引擎开箱即玩 · '${(S.aiCleared||[]).length}/21 场景已探索'</div></div>
        <div class="hub-card" id="hub-ach"><div class="hc-icon">🏆</div><div class="hc-name">万界图鉴 · 成就</div><div class="hc-desc">战斗、探索、骰运、轮回——每一步都算数。达成成就领取回响碎片与命运点。</div><div class="hc-meta">已解锁 ${(S.achievements||[]).length}/${ACHIEVEMENTS.length}</div></div>
        <div class="hub-card" id="hub-skillforge"><div class="hc-icon">🔧</div><div class="hc-name">技能工坊 · 自定义</div><div class="hc-desc">铸一枚只属于你的技能：效果模板 + 属性倾向 + 威力档位，与原生技能同规则同战斗。</div><div class="hc-meta">已铸 ${Object.keys(S.customSkills||{}).length} 个</div></div>
      </div>
      <div class="notice" style="margin-top:16px">提示：主线（回响之城）与万界冒险互不冲突——想打主线打主线，想闯异界闯异界，自由得很。</div>
    </div>`;
  showView('map');
  $('hub-main').onclick=()=>renderMap();
  $('hub-worlds').onclick=()=>renderWorlds();
  $('hub-sim').onclick=()=>renderSimulator();
  $('hub-char').onclick=()=>renderChar();
  $('hub-mark').onclick=()=>markPermanent();
  $('hub-save').onclick=()=>renderSave();
  $('hub-tagws').onclick=()=>renderTagWorkshop();
  $('hub-skillforge').onclick=()=>renderSkillForge();
  $('hub-custom').onclick=()=>renderCustomEditor();
  $('hub-ai').onclick=()=>renderAI();
  $('hub-ach').onclick=()=>renderAchievements();
  $('view').scrollTop=0; window.scrollTo({top:0});
}

function renderMap(){
  if(S.nodeId!=='loc' && S.nodeId!=='map' && S.nodeId!=='class') S._returnNode = S.nodeId;
  S.nodeId='map';
  autoSave();
  updateHUD();
  const v=$('view-map');
  let html = `<div class="panel">
    <div class="scene-chap">回响之城 · 主线世界 · 第 ${S.run} 周目</div>
    <div class="scene-title">回响之城 · 箱庭地图</div>
    <div class="scene-tagline">你醒来的起点世界——三片街区自由探索，主线通向你最初的真相。集齐真相碎片，通往终局。</div>
    <div class="shard-bar">
      <span class="sb-label">真相碎片</span>
      <div class="sb-dots">${[0,1,2].map(i=>`<div class="sb-dot ${i<S.shards?'on':''}"></div>`).join('')}</div>
      <span class="sb-label" style="flex:1;text-align:right">${S.shards}/3 解锁「回响深渊」</span>
    </div>
    <div class="map-grid">`;
  LOCATIONS.forEach(l=>{
    const un = locUnlocked(l);
    html += `<div class="loc-card ${un?'':'locked'}" data-loc="${l.id}">
      <div class="lc-icon">${l.icon}</div>
      <div class="lc-name">${esc(l.name)}</div>
      <div class="lc-desc">${esc(l.desc)}</div>
      ${un? `<div class="lc-spots">探索点 ×${l.spots.filter(s=>!spotLocked(l,s)).length} ｜ ${S._locDone[l.id]? Object.keys(S._locDone[l.id]).length:0} 已探索</div>` : `<div class="lc-lock">🔒 ${esc(l.lockTxt)}</div>`}
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="map-char"><span class="c-tag">【角色】</span>打开角色 / 背包 / 队伍 / 技能</div>
      <div class="choice" id="map-hub"><span class="c-tag">【枢纽】</span>返回万界冒险枢纽</div>
      <div class="choice" id="map-save"><span class="c-tag">【存档】</span>存档 / 读档</div>
      <div class="choice" id="map-back"><span class="c-tag">【返回】</span>回到之前的地方</div>
    </div></div>`;
  v.innerHTML = html;
  showView('map');
  document.querySelectorAll('.loc-card').forEach(cd=>{
    cd.onclick=()=>{
      const l=locById(cd.dataset.loc);
      if(!l || !locUnlocked(l)) return;
      enterLocation(l.id);
    };
  });
  $('map-char').onclick=()=>{ renderChar(); };
  $('map-hub').onclick=()=>{ renderHub(); };
  $('map-save').onclick=()=>{ renderSave(); };
  $('map-back').onclick=()=>{
    const back = S._returnNode;
    if(back==='loc'){ const l=locById(S._location); if(l){ renderLocation(l); return; } }
    if(NODES[back]) gotoNode(back);
    else renderTitle();
  };
  $('view').scrollTop=0; window.scrollTo({top:0});
}
function enterLocation(locId){
  const l = locById(locId); if(!l) return;
  S._location = locId;
  renderLocation(l);
}
function renderLocation(l){
  S._returnNode = S.nodeId;
  S.nodeId='loc';
  autoSave();
  updateHUD();
  const v=$('view-loc');
  let html = `<div class="panel">
    <div class="scene-chap">箱庭区域 · 第 ${S.run} 周目</div>
    <div class="scene-title">${l.icon} ${esc(l.name)}</div>
    <div class="scene-tagline">${esc(l.desc)}</div>
    ${moodFlavor()}
    ${moodMono()}
    ${moodPrelude()}
    ${weatherBarHtml()}
    ${zoneStateHtml()}
    <div class="spot-list">`;
  l.spots.forEach(s=>{
    const done = spotDone(l,s);
    const locked = spotLocked(l,s);
    const _dgr = done||locked? '' : spotDanger(s);
    const _tag = locked? `🔒 ${esc(s.needTxt||'')}` : done? '✓' : (_dgr==='danger'? '⚠️ 高危' : _dgr==='warn'? '🟡 警戒' : '🟢 安全');
    const _frag = s.frag && !(S.openFrag||{})[s.frag];
    html += `<div class="spot-item ${done?'done':''} ${_dgr?('spot-'+_dgr):''}" data-spot="${s.key||s.node||s.repeat}">
      <div class="sp-ic">${s.ic}</div>
      <div class="sp-main">
        <div class="sp-name">${esc(s.name)}${_frag?' <span style="color:var(--gold)">✦</span>':''}</div>
        <div class="sp-desc">${done? '· 已探索 ·' : esc(s.desc)}${_frag?'<div style="color:var(--gold);font-size:10px;margin-top:2px">✦ 见闻碎片 · 拾取记忆</div>':''}</div>
      </div>
      <span class="sp-tag">${_tag}</span>
    </div>`;
  });
  highRunSpots(l).forEach(m=>{
    html += `<div class="spot-item spot-mem" data-mem="${m.node}">
      <div class="sp-ic">${m.ic}</div>
      <div class="sp-main">
        <div class="sp-name">${esc(m.name)}</div>
        <div class="sp-desc">${esc(m.desc)}</div>
      </div>
      <span class="sp-tag">🌀 高周目</span>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="loc-tide"><span class="c-tag">【潮汐】</span>回响潮汐 · 彻底打乱街区氛围（-2 回响碎片）</div>
      <div class="choice" id="loc-calm"><span class="c-tag">【安宁】</span>安宁信标 · 安抚街区，危险下降（-8 金币 · 氛围-2）</div>
      <div class="choice" id="loc-provo"><span class="c-tag">【挑衅】</span>挑衅印记 · 引动回响，战斗与掉落提升（-1 命运点 · 氛围+2）</div>
      <div class="choice" id="loc-rest"><span class="c-tag">【休整】</span>原地休整，睡到次日清晨（回复生命）</div>
      <div class="choice" id="loc-back"><span class="c-tag">【地图】</span>返回箱庭地图</div>
    </div></div>`;
  v.innerHTML = html;
  showView('loc');
  document.querySelectorAll('#view-loc .spot-item').forEach(el=>{
    el.onclick=()=>{
      const key = el.dataset.spot;
      const s = l.spots.find(x=>(x.key||x.node||x.repeat)===key);
      if(!s || spotDone(l,s) || spotLocked(l,s)) return;
      activateSpot(l,s);
    };
  });
  document.querySelectorAll('#view-loc .spot-item[data-mem]').forEach(el=>{
    el.onclick=()=>{ gotoNode(el.dataset.mem); };
  });
  $('loc-tide').onclick=()=>{ if((S.echoes||0)<2){ toastBanner('回响碎片不足','需要 2 枚回响碎片','#ff6b6b'); return; } S.echoes-=2; S._mood=moodClamp(rand(13)-6); toastBanner('回响潮汐','街区氛围彻底打乱，新的变数正在成形','#b78df0'); renderLocation(l); };
  $('loc-calm').onclick=()=>{ if(S.gold<8){ toastBanner('金币不足','需要 8 金币','#ff6b6b'); return; } S.gold-=8; S._mood=moodClamp((S._mood||0)-2); toastBanner('安宁信标','街区氛围趋向安宁，危险下降','#5aa7e8'); renderLocation(l); };
  $('loc-provo').onclick=()=>{ if((S.fate||0)<1){ toastBanner('命运点不足','需要 1 命运点','#ff6b6b'); return; } S.fate-=1; S._mood=moodClamp((S._mood||0)+2); toastBanner('挑衅印记','回响被引动，战斗与掉落同步提升','#ff8a6b'); renderLocation(l); };
  $('loc-rest').onclick=()=>{ S._phase=0; S.hp = Math.max(1, Math.min(S.maxHp, S.hp + Math.round(S.maxHp*0.25))); S.mp = Math.min(S.maxMp, S.mp + Math.round(S.maxMp*0.2)); toastBanner('一夜好眠','你睡到了次日清晨，生命与法力得到恢复','#b8cfe0'); renderLocation(l); };
  $('loc-back').onclick=()=>{ renderMap(); };
  $('view').scrollTop=0; window.scrollTo({top:0});
}
/* 第四十三轮：见闻碎片化——周目见闻散布在旧日街区地点，探索时独立拾取、互不串联、不打断主线 */
function openFrag(id){
  const ev = OPENING_EVENTS.find(e=>e.id===id); if(!ev) return;
  (S.openFrag = S.openFrag||{})[id] = true;
  let text = ev.text;
  if(text.indexOf('{world}')>=0){
    try{ const w = WORLDS && WORLDS.length ? WORLDS[rand(WORLDS.length)] : null; text = text.replace('{world}', (w&&w.name)||'万界'); }catch(e){}
  }
  NODES[id] = {id:id, chap:'第一章 · 旧日街区', title:ev.title, tagline:'✦ 见闻碎片', text:text, choices:ev.mk('__loc__')};
  gotoNode(id);
}
function activateSpot(l, s){
  advanceClock();
  if(s.frag && !(S.openFrag||{})[s.frag]){ openFrag(s.frag); return; }
  if(s.node){ if(s.transit) S._pendingTransit = s.transit; gotoNode(s.node); return; }
  if(s.repeat==='loot'){ openLoot(l, s); return; }
  if(s.repeat==='event'){ renderRandomEvent(l); return; }
  if(s.repeat && ENEMIES[s.repeat]){
    S._locReturn = l.id;
    startCombat(s.repeat, '__loc__', 'death', {opMode:false});
    return;
  }
}
function applyEventReward(ev, success){
  const r = success? ev.succ : ev.fail;
  if(!r) return;
  if(r.gold) S.gold += Math.round(r.gold * zoneLootMult());
  if(r.hp){ S.hp = Math.max(1, Math.min(S.maxHp, S.hp + r.hp)); }
  if(r.mp){ S.mp = Math.max(0, Math.min(S.maxMp, S.mp + r.mp)); }
  if(r.fate) S.fate += r.fate;
  if(r.xp) gainXp(r.xp);
  if(r.echo) S.echoes += r.echo;
  if(r.item) S.items.push(r.item);
  if(success && ev && ev.name && ev.name.indexOf('广播')>=0) codexAdd('ct_broad');
  updateHUD();
}




/* ---------- 权重模糊感知 · 主动干预 · 极端连锁预兆（第二十六轮） ---------- */
function moodLevel(){ const m=S._mood||0; return m>=4?3 : m>=2?2 : m<=-4?-3 : m<=-2?-2 : 0; }
function spotDanger(s){
  const lv=moodLevel();
  const base = (s.repeat && ENEMIES[s.repeat]) ? 1 : 0;
  const eff = base + (lv>=2?1 : lv<=-2?-1 : 0);
  return eff>=2?'danger' : eff>=1?'warn' : 'safe';
}
function moodFlavor(){
  const m=S._mood||0;
  if(m>=4) return '破碎的回响残影几乎铺满街角，废弃的武器残骸散了一地，空气里飘着躁动的气息——整条街的回响都醒了。';
  if(m>=2) return '破碎的回响残影在墙根游荡，几处废弃的武器残骸还没人收走。街口隐约传来低沉的嘶吼。';
  if(m<=-4) return '路灯下多了几道徘徊的人形轮廓，几间店铺难得敞着门。空气里几乎听不见回响的杂音，这座城市难得这么安宁。';
  if(m<=-2) return '街角安静得出奇，几道人形轮廓在灯下徘徊，像是想跟你搭话。';
  return '街道以寻常的姿态伸向远方，偶尔有细碎的光点在窗后晃动。';
}
function moodMono(){
  const m=S._mood||0;
  if(m>=4) return '<div class="scene-mono">你按了按胸口。这条街已经绷到极限了——再压一下，怕是要炸开。</div>';
  if(m>=2) return '<div class="scene-mono">总觉得哪里不对。今天的回响，比昨天躁。</div>';
  if(m<=-4) return '<div class="scene-mono">难得这么安静。你几乎想在这条街多待一会儿。</div>';
  if(m<=-2) return '<div class="scene-mono">安静得不太真实。不过……这趟能省点心。</div>';
  return '';
}
function moodPrelude(){
  const m=S._mood||0;
  if(m>=4) return '<div class="prelude danger">⚠ 远处传来阵阵轰鸣，空气开始莫名震颤——有什么东西，正循着躁动聚拢过来。</div>';
  if(m<=-4) return '<div class="prelude story">空气中漂浮着细碎的低语，像很多声音在同时说同一句话——有什么被遗忘的故事，正要浮现。</div>';
  return '';
}
/* ---------- 剧情回溯图鉴 · 回声档案（第二十五轮） ---------- */

const CODEX_ITEMS = {
  lw_key:{ic:'🗝', name:'半把钥匙', line:'林晚', hint:'安抚街角的回响，接过她递来的钥匙',
    desc:'锈迹里缠着一根发绳。它不是在等人开门，是在等一个人回来。'},
  lw_name:{ic:'📛', name:'她的名字', line:'林晚', hint:'在「叫她的名字」判定中唤起既视感',
    desc:'林晚。她不是鬼，只是一个没来得及说完再见的人。'},
  lw_wait:{ic:'🚉', name:'车站的等待', line:'林晚', hint:'安抚时触怒她，窥见执念的裂缝',
    desc:'她等的车，永远不会再进站。可她还是站在那里，数着每一班不存在的车。'},
  lw_give:{ic:'🤝', name:'替她等', line:'林晚', hint:'高周目选择「替她等」，站到她的位置上',
    desc:'你接过了钥匙，也接过了那份没说完的等待。轮回锚点在你手中发烫。'},
  lw_fear:{ic:'🌪', name:'暴走的执念', line:'林晚', hint:'安抚大失败，见证回响暴走',
    desc:'执念被刺痛时，会发出尖叫。她喊的不是痛，是「不要忘记」。'},
  mc_remember:{ic:'🧥', name:'记得轮回者', line:'灰袍', hint:'与灰袍商人建立友谊（好感提升）',
    desc:'他说「又见面了」，像记得你每一世的模样。在这座人人失忆的城里，他记得。'},
  mc_secret:{ic:'💎', name:'神秘水晶', line:'灰袍', hint:'商人处获得回响水晶',
    desc:'水晶里封着一小段旧录音。有人在录音里，喊过你的名字。'},
  cat_city:{ic:'🐱', name:'城主的残识', line:'城', hint:'第三章救下塔顶的老猫',
    desc:'那只猫的瞳孔里，倒映着整座城的过去。它不是宠物——它是某个人留下的眼睛。'},
  ct_broad:{ic:'📡', name:'广播站的怪声', line:'城', hint:'听清街角广播站的编号（随机事件）',
    desc:'「……请转告 47 号档案室：它们要来了。它们，不是它们。」'},
  ct_cycle:{ic:'🌀', name:'循环的痕迹', line:'城', hint:'进行到第二周目及以后',
    desc:'第 N 次醒来，你开始辨认这座城。每一块砖，都像在重复同一个梦。'}
};
const CODEX_LINES = {
  '林晚':['lw_key','lw_name','lw_wait','lw_give','lw_fear'],
  '灰袍':['mc_remember','mc_secret'],
  '城':['cat_city','ct_broad','ct_cycle']
};
function codexAdd(id){
  const it=CODEX_ITEMS[id]; if(!it) return;
  S._codex=S._codex||{};
  if(S._codex[id]) return;
  S._codex[id]={run:S.run||1};
  checkCodexLine(it.line);
  try{ saveSave(); }catch(e){}
  toastBanner('回声档案 · 新碎片', it.ic+'「'+it.name+'」 已收录', '#9fd0ff');
}
function checkCodexLine(line){
  const need=CODEX_LINES[line]||[];
  if(!need.length) return;
  const have=need.filter(k=>S._codex&&S._codex[k]).length;
  if(have===need.length && !(S._codexLineDone||{})[line]){
    S._codexLineDone=S._codexLineDone||{};
    S._codexLineDone[line]=true;
    S.echoes=(S.echoes||0)+1;
    S.fate=(S.fate||0)+1;
    try{ saveSave(); }catch(e){}
    toastBanner('线索串联完成！','「'+line+'」的故事拼上了。回响碎片+1，命运点+1', '#ffd9a0');
  }
}
function codexProgress(){
  const keys=Object.keys(CODEX_ITEMS);
  const got=(S._codex?Object.keys(S._codex):[]).filter(k=>CODEX_ITEMS[k]).length;
  return {total:keys.length, got};
}
function renderCodex(){
  S.nodeId='codex';
  const v=$('view-codex');
  const {total,got}=codexProgress();
  const pct=Math.round(got/total*100);
  let linesHtml='';
  for(const ln of Object.keys(CODEX_LINES)){
    const need=CODEX_LINES[ln];
    const have=need.filter(k=>S._codex&&S._codex[k]).length;
    const done=have===need.length;
    const cards=need.map(k=>{
      const it=CODEX_ITEMS[k];
      const unlocked=!!(S._codex&&S._codex[k]);
      if(!unlocked) return `<span class="codex-card locked">？？？<i>${esc(it.hint)}</i></span>`;
      const rd=S._codex[k];
      return `<span class="codex-card">${it.ic}<b>${esc(it.name)}</b><span class="cd-desc">${esc(it.desc)}</span><span class="cd-run">第${rd.run}周目</span></span>`;
    }).join('<span class="cd-arrow">→</span>');
    linesHtml += `<div class="codex-line ${done?'done':''}"><div class="cl-head">${done?'✔':'◌'} ${esc(ln)} · 线索 ${have}/${need.length}</div><div class="cl-cards">${cards}</div>${done?`<div class="cl-reward">线索串联 · 已领取回响碎片+1 / 命运点+1</div>`:`<div class="cl-hint">解锁提示：${esc(need.filter(k=>!(S._codex&&S._codex[k])).map(k=>CODEX_ITEMS[k].hint).join(' ｜ '))}</div>`}</div>`;
  }
  const journal = (pct>=90) ? `<div class="codex-journal"><b>📔 灰袍商人的日记（收集度 90% 解锁）</b><p>「第四十七次循环，我终于确认了一件事：让这座城一遍遍重来的人，不是别人，是我自己。可我为什么要把所有人都关进来？大概……是因为我舍不得忘记他们。」</p><p style="margin-top:6px;opacity:.75">最后一页的角落，画着一只猫、一把钥匙，和一个小小的车站。</p></div>` : '';
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">回声档案 · Echo Codex</div>
      <div class="scene-title">记忆的拼图</div>
      <div class="scene-tagline">回响 = 执念的残留。你收集的每一块碎片，都是灾变那天某个人的一段记忆。拼回它，就拼回了这座城的真相。</div>
      <div class="codex-bar"><div class="codex-fill" style="width:${pct}%"></div></div>
      <div class="codex-pct">收集度 ${got}/${total}（${pct}%）${pct<90?` · 集齐 90% 解锁隐藏内容`:''}</div>
      ${journal}
      ${linesHtml}
      <div class="choices" id="codex-back"></div>
    </div>`;
  showView('codex');
  $('codex-back').innerHTML = `<div class="choice" id="codex-exit"><span class="c-tag">【返回】</span>回到主菜单</div>`;
  $('codex-exit').onclick=()=>renderTitle();
}
/* ---------- 箱庭动态天气与时间（第二十四轮） ---------- */

const PHASES=[
 {t:'清晨', desc:'雾气未散，万物将醒。状态略好，判定+3。', mod:{check:3}, color:'#b8cfe0'},
 {t:'正午', desc:'光线充足，视野最好。战斗命中+10%，普通事件最多。', mod:{hit:10}, color:'#e0d0a0'},
 {t:'黄昏', desc:'光线变暗，回响开始活跃。战斗难度+5，判定-3，掉落+10%。', mod:{dc:5, check:-3, loot:10}, color:'#d09060'},
 {t:'深夜', desc:'霓虹接管城市，精英回响出没。危险最高，判定-6，稀有掉落翻倍。', mod:{dc:8, check:-6, loot:100}, color:'#5a6a90'}
];
const WEATHERS={
 calm:{t:'平静', desc:'无风无雨，最稳定的一天。', mod:{}, color:'#b0b8c0'},
 rain:{t:'锈雨', desc:'锈红色的雨。回响活跃，判定-5，战斗难度+5。', mod:{check:-5, dc:5, echo:20}, color:'#5b7ea8'},
 fog:{t:'浓雾', desc:'浓雾封锁视野。命中-10%、判定+3，随机事件概率翻倍。', mod:{hit:-10, check:3, evx2:true}, color:'#8a97a8'},
 storm:{t:'电磁风暴', desc:'信号紊乱。判定-5，词条合成成功率+20%。', mod:{check:-5, synth:20}, color:'#8a7fd0'},
 dust:{t:'锈尘', desc:'空气浑浊。黑市商人出没，售卖稀有道具。', mod:{}, color:'#c0a060'},
 echo:{t:'回响潮', desc:'全城回响共鸣。判定-8，大成功/大失败概率翻倍，世界观节点。', mod:{check:-8, crit2:true}, color:'#d060c0'}
};
const WEATHER_EVENTS = {
  rain:{ic:'🌧', name:'雨中回响', kind:'story',
    desc:'锈雨里，街角的排水口站着一个抱着伞的小女孩回响。她没有等任何人，只是固执地撑着伞，不让雨淋湿脚下的一小块地面。',
    action:'走过去，替她把伞扶正', check:{stat:'per',dc:55},
    succ:{text:'她抬起脸，朝你笑了笑，把伞塞进你手里——雨忽然停了。她消散时，你听见一声轻快的“谢谢”。', gold:12, hp:10, echo:2},
    fail:{text:'你伸手去扶伞，她却猛地后退，锈雨把你的手背灼得生疼。', hp:-6}},
  echo:{ic:'🌊', name:'回响共鸣', kind:'story',
    desc:'全城的回响同时发出一声低吟——不是哀嚎，更像合唱。你脚下的地面微微震颤，一座平时从不存在的门，从雾里浮现出来。',
    action:'推开那扇门', check:{stat:'int',dc:60},
    succ:{text:'门后是一座记忆画廊，你看见这座城市最繁华时的样子。墙上挂着一幅幅“未完成的心愿”。你带走了一缕光。', fate:1, echo:3},
    fail:{text:'门后是空的。回响的合唱戛然而止，门无声地消失了，仿佛从未来过。', hp:-4}}
};
function phaseState(){ return PHASES[S._phase||0]; }
function weatherState(){ return WEATHERS[S._weather]||WEATHERS.calm; }
function zoneCheckMod(){ return (phaseState().mod.check||0) + (weatherState().mod.check||0); }
function zoneHitMod(){ return (phaseState().mod.hit||0) + (weatherState().mod.hit||0); }
function zoneLootMult(){
  const ph=phaseState().mod, wx=weatherState().mod;
  let m=1;
  if(ph.loot) m += ph.loot/100;
  if(wx.echo) m += wx.echo/100;
  return Math.max(1, m);
}
function forecastWeather(){
  const cur=S._weather||'calm';
  const t={calm:['fog','rain','dust'], rain:['fog','calm'], fog:['calm','rain'], storm:['calm','dust'], dust:['calm','fog'], echo:['calm','rain']};
  return WEATHERS[(t[cur]||['calm'])[0]].t;
}
function transitWeather(){
  if(rand(100)<30) return;
  const cur=S._weather||'calm';
  const t={calm:['calm','fog','rain','dust'], rain:['fog','calm','echo'], fog:['calm','rain','echo'], storm:['calm','dust','echo'], dust:['calm','fog'], echo:['calm','rain']};
  const arr=t[cur]||['calm'];
  S._weather = arr[rand(arr.length)];
}
function advanceClock(){ S._phase=((S._phase||0)+1)%4; transitWeather(); }
function weatherBarHtml(){
  const ph=phaseState(), wx=weatherState();
  return `<div class="weather-bar" style="border-color:${wx.color}"><span class="zone-dot" style="background:${wx.color}"></span><b>${ph.t} · ${wx.t}</b><span class="weather-fc">下一时段预测：${forecastWeather()}</span><span class="zone-desc">${esc(wx.desc)}</span></div>`;
}
function wxFlavor(id){
  const ph=phaseState().t, wx=weatherState().t;
  if(id==='c1_e1a'){
    if(S._phase===2||S._phase===3) return `<div class="story">${ph}的灯下，她的身影比白天清晰了些——回响只在光线变暗时，才肯显出轮廓。</div>`;
    if(S._phase===0) return `<div class="story">${ph}的雾气里，她几乎要融进墙里，只剩递钥匙的动作依稀可见。</div>`;
  }
  if(id==='c1_intro'){
    if(S._phase===3) return `<div class="story">深夜的霓虹把整条街照成冷蓝，你胸口的烙印比平时更烫。</div>`;
    if(wx==='锈雨') return `<div class="story">锈雨无声地下着，把锈红的天空又染深了一层。</div>`;
  }
  return '';
}
/* ---------- 探索节点事件权重动态化（第二十三轮） ---------- */

function eventKind(ev){ return ev.kind || 'flavor'; }
function moodClamp(m){ return Math.max(-6, Math.min(6, m)); }
function moodState(){
  const m = S._mood||0;
  if(m<=-4) return {txt:'安魂低语', desc:'整条街都很安静，回响几乎听不见呼吸。', color:'#7fb8d8'};
  if(m<=-1) return {txt:'雨势渐缓', desc:'空气里有种难得的安宁，连路灯都柔和了。', color:'#9fd0b0'};
  if(m<=2)  return {txt:'平静如常', desc:'街角的回响，不咸不淡地重复着旧日。', color:'#b0b8c0'};
  if(m<=4)  return {txt:'回响躁动', desc:'你打散的回响越多，这片街区的执念就越躁动。', color:'#e0a060'};
  return {txt:'锈雨将至', desc:'整条街的回响都醒了，它们在暗处盯着你。', color:'#d06050'};
}
function zoneHint(){ return moodState().desc; }
function eventWeight(ev){
  let w = (ev.w!=null? ev.w : 10);
  const m = S._mood||0, a = S._acts||{}, lg = S._legacyMood||0;
  const k = eventKind(ev);
  if(k==='fight') w *= 1 + 0.25*m;
  if(k==='trap')  w *= 1 + 0.2*Math.max(0,m);
  if(k==='story') w *= 1 - 0.18*m;
  if(k==='loot')  w *= 1 + 0.12*(a.loot||0) + (m>0? 0.1*m : 0);
  if(k==='story' && (a.comfort||0)>=2) w *= 1.3;
  if(k==='fight' && (a.smite||0)>=2)   w *= 1.3;
  if(k==='loot'  && (a.loot||0)>=2)    w *= 1.3;
  if(k==='fight' && lg>0) w *= 1 + 0.05*lg;
  if(k==='story' && lg<0) w *= 1 - 0.05*lg;
  return Math.max(1, Math.round(w));
}
function pickWeightedEvent(pool){
  return weightedPick(pool.map(e=>[e, eventWeight(e)]));
}
function recordAct(kind, ok){
  const a = S._acts = S._acts||{comfort:0,smite:0,loot:0};
  const k = kind||'flavor';
  if(k==='story'){ a.comfort++; if(ok) S._mood = moodClamp((S._mood||0)-1); }
  else if(k==='fight'||k==='trap'){ a.smite++; S._mood = moodClamp((S._mood||0)+1); }
  else if(k==='loot'){ a.loot++; }
  if(!ok && k!=='flavor') S._mood = moodClamp((S._mood||0)+1);
}
function zoneStateHtml(){
  const z = moodState();
  return `<div class="zone-bar" style="border-color:${z.color}"><span class="zone-dot" style="background:${z.color}"></span><b>街区状态 · ${z.txt}</b><span class="zone-desc">${esc(z.desc)}</span></div>`;
}
function renderSpecialEncounter(l){
  const m = S._mood||0;
  const v=$('view-scene');
  if(m>=5){
    v.innerHTML = `<div class="panel">
      <div class="scene-chap">随机际遇 · 回响围剿 · 第 ${S.run} 周目</div>
      <div class="scene-title">⚔️ 回响围剿</div>
      <div class="scene-tagline">你打散的回响太多，整片街区的执念聚成了怒潮——它们不让你走。</div>
      <div class="story">街角的雾气骤然凝实，无数半透明的身影从锈红里浮出来，将你团团围住。它们空洞的眼窝里，映着同一个倒影：你。</div>
      <div class="story">领头的「归档者·K」数据流滚动：\n“乱码清除协议 · 启动。\n作为补偿——本次战利，翻倍。”它甚至礼貌地补了一句。</div>
      <div class="choices">
        <div class="choice" id="sp-fight"><span class="c-tag">【迎战】</span>迎战围剿（战利翻倍）</div>
        <div class="choice" id="sp-run"><span class="c-tag">【遁走】</span>撕一张数据帘幕遁走（放弃战利，街区冷却）</div>
      </div></div>`;
    showView('scene');
    $('view').scrollTop=0; window.scrollTo({top:0});
    $('sp-fight').onclick=()=>{
      const e=ENEMIES.keeper;
      S.gold += e.gold; gainXp(e.xp);
      toastBanner('战利翻倍','已预支【归档者·K】双倍战利的一部分','#ffd27a');
      S._locReturn = l.id;
      S._mood = moodClamp(m-4);
      startCombat('keeper','__loc__','death',{opMode:false});
    };
    $('sp-run').onclick=()=>{ S._mood = moodClamp(m-2); toastBanner('遁走','你避开了围剿，街区的躁动稍稍平息','#9fd0b0'); renderLocation(locById(l.id)); };
    return;
  }
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">随机际遇 · 记忆洪流 · 第 ${S.run} 周目</div>
    <div class="scene-title">🌊 记忆洪流</div>
    <div class="scene-tagline">你倾听的回响太多，她们的记忆汇成了洪流——这一次，轮到它们向你倾泻。</div>
    <div class="story">你放轻脚步，整条街的回响竟然都安静下来，朝你“望”过来。</div>
    <div class="story">然后，记忆涌来了。无数声音重叠成潮水：\n“替我……告诉老马，我那天不是想跑……”\n“我把女儿的伞藏在了钟楼第三格……”\n“我们不是怪物，我们只是……还没说完。”</div>
    <div class="story">潮水退去，你胸口发烫。你记住了这座城市的一部分——那些被埋葬的、普通人的愿望。</div>
    <div class="choices">
      <div class="choice" id="sp-cont"><span class="c-tag">【收下】</span>收下这段记忆（回响碎片 +3）</div>
    </div></div>`;
  showView('scene');
  $('view').scrollTop=0; window.scrollTo({top:0});
  $('sp-cont').onclick=()=>{
    S.echoes += 3; S._memoryVisions = (S._memoryVisions||0)+1; S._mood = moodClamp(m+4);
    toastBanner('记忆洪流','你记下了这座城市被埋葬的心愿，回响碎片 +3','#7fb8d8');
    renderLocation(locById(l.id));
  };
}
function renderRandomEvent(l){
  const _mood = S._mood||0;
  if(_mood>=5 || _mood<=-5){ renderSpecialEncounter(l); return; }
  const _wx = weatherState();
  let _pool = (EVENTS[l.id] || EVENTS.street).slice();
  if(_wx.mod.evx2) _pool = _pool.concat(_pool);
  if(S._weather==='rain') _pool.push(WEATHER_EVENTS.rain);
  if(S._weather==='echo') _pool.push(WEATHER_EVENTS.echo);
  const ev = pickWeightedEvent(_pool);

  const v=$('view-scene');
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">随机际遇 · ${esc(l.name)} · 第 ${S.run} 周目</div>
    <div class="scene-title">${ev.ic} ${esc(ev.name)}</div>
    ${weatherBarHtml()}
    ${zoneStateHtml()}
    <div class="dice-log" id="dice-log"></div>
    <div class="story">${esc(ev.desc)}</div>
    <div class="choices">
      <div class="choice" id="ev-go"><span class="c-tag">【${ev.check? '判定' : '行动'}】</span>${esc(ev.action||'上前试一试')}${ev.check? `<span class="c-desc">难度 ${ev.check.dc} · ${ev.check.stat==='str'?'力量':ev.check.stat==='agi'?'敏捷':ev.check.stat==='int'?'智力':ev.check.stat==='cha'?'魅力':ev.check.stat==='con'?'体质':'感知'}</span>`:''}</div>
      <div class="choice" id="ev-wx"><span class="c-tag">【天象】</span>仰望天象，扰动天气（-1 命运点 · 随机重演天象）</div>
      <div class="choice" id="ev-soothe"><span class="c-tag">【倾听】</span>静心听一听这座城的低语（-1 回响碎片 · 安抚街区）</div>
      <div class="choice" id="ev-provoke"><span class="c-tag">【挑衅】</span>向黑暗放一句狠话（-1 命运点 · 激怒街区）</div>
      <div class="choice" id="ev-leave">绕开走人，不管闲事</div>
    </div></div>`;
  showView('scene');
  $('view').scrollTop=0; window.scrollTo({top:0});
  $('ev-leave').onclick=()=>{ recordAct('flavor', true); renderLocation(locById(l.id)); };
  $('ev-go').onclick=()=>{
    if(!ev.check){ applyEventReward(ev, true); recordAct(eventKind(ev), true); showEventResult(ev, ev.succ, l); return; }
    const res = runCheck(ev.check.stat, ev.check.dc, '际遇判定');
    diceLog(res);
    const success = res.success;
    applyEventReward(ev, success);
    recordAct(eventKind(ev), success);
    showEventResult(ev, success? ev.succ : ev.fail, l);
  };
  const _so=$('ev-soothe'); if(_so) _so.onclick=()=>{ if((S.echoes||0)<1){ toastBanner('回响碎片不足','静心倾听需要 1 枚回响碎片','#ff9c8c'); return; } S.echoes-=1; S._mood=moodClamp((S._mood||0)-2); toastBanner('安魂低语','你静心倾听了街区的低语，躁动平息了些','#7fb8d8'); renderLocation(locById(l.id)); };
  const _pr=$('ev-provoke'); if(_pr) _pr.onclick=()=>{ if((S.fate||0)<1){ toastBanner('命运点不足','向黑暗挑衅需要 1 点命运','#ff9c8c'); return; } S.fate-=1; S._mood=moodClamp((S._mood||0)+2); toastBanner('锈雨将至','你向黑暗掷了句狠话，回响躁动起来','#d06050'); renderLocation(locById(l.id)); };
}
function showEventResult(ev, r, l){
  const v=$('view-scene');
  const panel = v.querySelector('.panel');
  const bar = document.createElement('div');
  bar.className='notice'; bar.style.marginTop='14px';
  bar.textContent = r.text;
  panel.appendChild(bar);
  const back = document.createElement('div');
  back.className='choice'; back.style.marginTop='10px'; back.id='ev-done';
  back.innerHTML = `<span class="c-tag">【返回】</span>回到「${esc(l.name)}」`;
  back.onclick=()=>{ renderLocation(locById(l.id)); };
  panel.appendChild(back);
}
function openLoot(l, s){
  const key = s.key || 'loot';
  if(!S._locDone) S._locDone={};
  if(!S._locDone[l.id]) S._locDone[l.id]=[];
  S._locDone[l.id].push(key);
  const roll = rand(100);
  const got=[];
  if(roll<35){ S.items.push('potion'); got.push('回响药剂'); }
  else if(roll<55){ S.items.push('mpotion'); got.push('灵气药剂'); }
  else if(roll<80){ S.gold += 15+rand(16); got.push('金币 ×'+(15+rand(16))); }
  else { const p=['coin','memcard','coin'][rand(3)]; S.items.push(p); got.push({coin:'命运币',memcard:'记忆卡'}[p]); }
  updateHUD();
  const v=$('view-scene');
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">箱庭 · ${esc(l.name)}</div>
    <div class="scene-title">🎁 补给箱</div>
    <div class="story">你撬开了这只补给箱——\n\n【获得】${got.join('、')}\n\n（箱底刻着一行小字：“已经没有更多好东西了。别贪心，去别处看看吧。”）</div>
    <div class="choices"><div class="choice" id="loot-back"><span class="c-tag">【返回】</span>回到「${esc(l.name)}」</div></div></div>`;
  showView('scene');
  $('loot-back').onclick=()=>{ renderLocation(locById(l.id)); };
}


function renderChar(){
  S._returnNode = S.nodeId;
  S.nodeId='char';
  updateHUD();
  const v=$('view-char');
  const eb = equipBonus();
  const c = S.cls? classById(S.cls):null;
  const stats = ['str','agi','int','cha','con','per'];
  const statNames = {str:'力量',agi:'敏捷',int:'智力',cha:'魅力',con:'体质',per:'感知'};
  let html = `<div class="panel">
    <div class="scene-chap">角色 · 第 ${S.run} 周目</div>
    <div class="scene-title">${esc(c? c.name : '未定')} · Lv.${S.level}${S.title? ` <span class="ach-title" title="成就称号">【${esc(S.title)}】</span>`:''}</div>
    <div class="scene-tagline">${esc(c? c.role : '')} ｜ 经验 ${S.xp}/${xpNeed(S.level)} ｜ 已完成世界 ${S.worldsCleared.length}/${WORLDS.length}</div>
    <div class="char-tabs" id="char-tabs">
      <div class="ctab active" data-sec="stats">属性</div>
      <div class="ctab" data-sec="equip">装备</div>
      <div class="ctab" data-sec="party">队伍</div>
      <div class="ctab" data-sec="skills">技能</div>
      <div class="ctab" data-sec="inv">背包</div>
      <div class="ctab" data-sec="tags">词条</div>
      <div class="ctab" data-sec="ach">成就</div>
    </div>
    <div class="char-top" id="char-sec-stats">
      <div class="char-block"><div class="cb-k">生命</div><div class="cb-v">${S.hp}/${S.maxHp}</div></div>
      <div class="char-block"><div class="cb-k">法力</div><div class="cb-v">${S.mp}/${S.maxMp}</div></div>
      <div class="char-block"><div class="cb-k">金币</div><div class="cb-v">◎ ${S.gold}</div></div>
      <div class="char-block"><div class="cb-k">命运点</div><div class="cb-v">◆ ${S.fate}</div></div>
      <div class="char-block" style="grid-column:1/-1"><div class="cb-k">词条流派</div><div class="cb-v" style="font-size:12px">${tagSetActive().map(s=>TAG_SETS[s].n+'（'+TAG_SETS[s].desc+'）').join(' ｜ ')||'未激活'}</div></div>
      <div class="char-block" style="grid-column:1/-1"><div class="cb-k">装备套装</div><div class="cb-v" style="font-size:12px">${setBonus().map(s=>ARMOR_SETS[s].n+'（'+ARMOR_SETS[s].perk+'）').join(' ｜ ')||'未凑齐（同世界 2 件）'}</div></div>
    </div>
    <div class="char-block" style="margin-top:10px">
      <div class="cb-k">经验值（升级全属性+1，可习得新技能）</div>
      <div class="xp-bar"><div class="xp-fill" style="width:${Math.min(100,S.xp/xpNeed(S.level)*100)}%"></div></div>
    </div>
    ${S.voice? (function(){const _v=voiceById(S.voice);return `<div class="voice-card"><div style="font-size:12px;color:var(--cyan);letter-spacing:.15em">内心声音 · ${esc(_v.name)}</div><div class="story" style="margin:6px 0 0">${esc(_v.line)}</div><div style="font-size:12px;color:#889;margin-top:4px">${esc(_v.desc)} ｜ 剧情判定与倾向会得到它的助力</div></div>`;})():''}
    <div class="stat-grid">
      ${stats.map(k=>`<div class="stat-cell">${statNames[k]}${eb[k]? ` <span style="color:var(--gold)">+${eb[k]}</span>`:''}<b>${statValue(k)}</b></div>`).join('')}
    </div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px" id="char-sec-equip">装备</div>
    <div class="equip-grid">
      ${['weapon','armor','trinket'].map(slot=>{
        const it = S.equip[slot]? itemById(S.equip[slot]):null;
        const slotName = {weapon:'武器',armor:'防具',trinket:'饰品'}[slot];
        return `<div class="equip-cell">${slotName}<b>${it? esc(it.name):'空'}</b>${it? `<div class="btn btn-small" data-uneq="${slot}">卸下</div>`:''}</div>`;
      }).join('')}
    </div>`;
  html += `<div class="mate-sec" id="char-sec-party">
    <div class="ms-title">队伍 · 上阵 ${S.party.length}/3（点击队友切换上阵 / 后备）</div>
    <div class="mate-grid">`;
  TEAMMATES.forEach(m=>{
    const rec = S.roster.includes(m.id);
    const on = S.party.includes(m.id);
    if(rec){
      html += `<div class="mate-card${on?' m-on':''}">
        <div class="m-name">${esc(m.name)}</div>
        <div class="m-title">${esc(m.title)}</div>
        <div class="m-desc">${esc(m.desc)}</div>
        <div class="m-pass">被动：${esc(m.pass)}</div>
        <div class="btn btn-small m-btn ${on?'on':''}" data-mate="${m.id}">${on?'⚔ 上阵中 · 点击转后备':'后备 · 点击上阵'}</div>
      </div>`;
    } else {
      html += `<div class="mate-card m-lock">
        <div class="m-name">？？？</div>
        <div class="m-title">未结识</div>
        <div class="m-where">${esc(m.where)}</div>
      </div>`;
    }
  });
  html += `</div></div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px" id="char-sec-skills">技能库 · 携带 ${S.skills.length}/3（点击切换携带）</div>
    <div class="skill-edit">`;
  if(!S.skillPool.length) html += `<div class="notice">尚未习得任何技能。选择职业后获得初始技能，升级或完成世界可习得新技能。</div>`;
  S.skillPool.forEach(sid=>{
    const sk = skillById(sid); if(!sk) return;
    const eq = S.skills.includes(sid);
    html += `<div class="skill-card ${eq?'equipped':''}" data-skill="${sid}">
      <span class="sk-name">${esc(sk.name)}</span><span class="sk-mp">◆ ${sk.mp}</span>
      <span class="sk-desc">${esc(sk.desc)}</span></div>`;
  });
  html += `</div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px" id="char-sec-inv">背包</div>`;
  const groups = [['consumable','消耗品'],['weapon','武器'],['armor','防具'],['trinket','饰品'],['key','任务道具']];
  let hasItem=false;
  groups.forEach(([type,tname])=>{
    const items = S.items.filter(id=>{ const it=itemById(id); return it && it.type===type; });
    if(!items.length) return;
    hasItem=true;
    html += `<div class="inv-group"><div class="ig-title">${tname}</div>`;
    const seen=[];
    items.forEach(id=>{
      if(seen.includes(id)) return;
      seen.push(id);
      const it=itemById(id);
      const num = countItem(id);
      let btn='';
      if(it.type==='consumable') btn = `<div class="btn btn-small" data-use="${id}">使用</div>`;
      else if(it.type==='weapon'||it.type==='armor'||it.type==='trinket'){
        const eq = S.equip[it.type]===id;
        btn = eq? '<span class="ii-num" style="color:var(--cyan)">已装备</span>' : `<div class="btn btn-small" data-equip="${id}">装备</div>`;
      }
      html += `<div class="inv-item"><div class="ii-main"><div class="ii-name">${esc(it.name)}</div><div class="ii-desc">${esc(it.desc)}</div></div><span class="ii-num">×${num}</span>${btn}</div>`;
    });
    html += `</div>`;
  });
  if(!hasItem) html += `<div class="notice">背包空空如也——去箱庭探索世界或打赢战斗，带点好东西回来。</div>`;
  html += `<div class="choices"><div class="choice" id="char-close"><span class="c-tag">【返回】</span>返回游戏</div></div></div>`;
  v.innerHTML = html;
  showView('char');
  v.querySelectorAll('[data-use]').forEach(b=>{
    b.onclick=()=>{ useItem(b.dataset.use); renderChar(); };
  });
  v.querySelectorAll('[data-equip]').forEach(b=>{
    b.onclick=()=>{ equipSlot(b.dataset.equip); renderChar(); };
  });
  v.querySelectorAll('[data-uneq]').forEach(b=>{
    b.onclick=()=>{ unequipSlot(b.dataset.uneq); renderChar(); };
  });
  v.querySelectorAll('[data-mate]').forEach(b=>{
    b.onclick=()=>{ toggleParty(b.dataset.mate); renderChar(); };
  });
  v.querySelectorAll('[data-skill]').forEach(b=>{
    b.onclick=()=>{
      const sid=b.dataset.skill;
      const i=S.skills.indexOf(sid);
      if(i>=0) S.skills.splice(i,1);
      else if(S.skills.length<3) S.skills.push(sid);
      else S.skills[0]=sid;
      renderChar();
    };
  });
  v.querySelectorAll('.ctab').forEach(t=>{
    t.onclick=()=>{
      const sec=t.dataset.sec;
      if(sec==='tags'){ renderTagWorkshop(); return; }
      if(sec==='ach'){ renderAchievements(); return; }
      const el=document.getElementById('char-sec-'+sec);
      v.querySelectorAll('.ctab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      if(el){ try{ el.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){ try{ el.scrollIntoView(); }catch(e2){} } }
    };
  });
  $('char-close').onclick=()=>{ closeChar(); };
}
function closeChar(){
  const back = S._returnNode||'map';
  if(back==='combat' && CB) renderCombat();
  else if(back==='operation' && OP) renderOperation();
  else if(back==='worlds') renderWorlds();
  else if(back==='class') renderClassSelect();
  else if(back==='map'||back==='hub') renderHub();
  else if(back==='loc') { const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
  else if(NODES[back]) gotoNode(back);
  else renderHub();
}

/* ---------- 死亡与轮回 ---------- */
function renderDeath(){
  S._deaths=(S._deaths||0)+1; S._runDeath=true;   // 第三十一轮：跨周目死亡计数（一命通关/图鉴）
  showGuide('die');
  combatAutoStop();
  S._keepGold = S.gold;  // 取消限制：死亡不再清空金币，全部带进下一轮
  if(hasBooster('cheat')){ S._keepGold += Math.floor(S.gold*0.5); }  // 「存档作弊」升级：再偷偷多带 50%
  if(OP && OP.world && OP.world.id==='hollow'){ S._hollowSoul = (S._hollowSoul||0) + Math.floor(S.gold*0.15); }  // 【圣巢深渊 · 魂】：死亡时仅一成半金币化作「魂」坠入深渊，余者仍护在怀中
  const v=$('view-death');
  v.innerHTML = `
    <div class="panel" style="text-align:center">
      <div class="scene-chap">轮回 · 小憩</div>
      <div class="scene-title" style="color:#7fe0d0">满血重启</div>
      <div class="story" style="margin-top:14px">你的意识在数据洪流中下沉、分解、重组……\n\n{echo}“哟，又见面了，老朋友。”{/echo}\n\n系统这次没冷着脸，反而像个熬夜加班的程序员，叹了口气：\n“本次轮回结束。别慌——金币我给你捂住了，天赋下周目照常觉醒。去，接着浪。”${hasBooster('cheat')? '\n\n【存档作弊】生效：你不仅捂住了全部金币，还偷偷多带 50% 进下一周目——作弊玩家从不吃亏。':''}</div>
      <div class="stats-sum">
        <div class="stat-card"><div class="k">轮回周目</div><div class="v">${S.run}</div></div>
        <div class="stat-card"><div class="k">累计回响碎片</div><div class="v">+1 → ${S.echoes+1}</div></div>
        <div class="stat-card"><div class="k">本局金币</div><div class="v">${S.gold}</div></div>
        <div class="stat-card"><div class="k">已轮回</div><div class="v">${S.totalRuns||0} 次</div></div>
      </div>
      <div class="notice">死亡不意味着终结——金币护住了，碎片也留着，下一世更猛。回响之城，永远有人替你留着一盏灯。</div>
      <div class="choices">
        <div class="choice" id="reincarnate"><span class="c-tag">【轮回】</span>再次轮回 · 觉醒新天赋</div>
        <div class="choice" id="back-title">返回主菜单</div>
      </div>
    </div>`;
  showView('death');
  $('reincarnate').onclick=()=>{ S.echoes+=1; S.totalRuns++; saveSave(); resetRun(); gotoTitleAfterRun(); };
  $('back-title').onclick=()=>{ S.echoes+=1; S.totalRuns++; saveSave(); renderTitle(); };
}
function gotoTitleAfterRun(){
  // 直接进入天赋抽取
  renderTalentSelect();
}

/* ---------- 结局 ---------- */
function goEnding(id){
  const e = ENDINGS[id];
  if(!e) return;
  S.nodeId='ending';
  if(!S.finishedEndings.includes(id)) S.finishedEndings.push(id);
  if(!S.flag._endedThisRun){ S.echoes += 3; S.totalRuns++; S.flag._endedThisRun=true; }
  saveSave();
  updateHUD();
  const v=$('view-ending');
  v.innerHTML = `
    <div class="panel">
      <div class="ending-banner">
        <div class="scene-chap">第 ${S.run} 周目 · 终局</div>
        <div class="ending-title ${e.cls}">${esc(e.title)}</div>
        <div class="ending-sub">${esc(e.sub)}</div>
      </div>
      <div class="dice-log" id="dice-log"></div>
      <div class="ending-text">${fillText(e.text)}</div>
      <div class="stats-sum">
        <div class="stat-card"><div class="k">轮回周目</div><div class="v">${S.run}</div></div>
        <div class="stat-card"><div class="k">回响碎片</div><div class="v">+3 → ${S.echoes}</div></div>
        <div class="stat-card"><div class="k">已解锁结局</div><div class="v">${S.finishedEndings.length}/4</div></div>
      </div>
      <div class="notice">你记住了这段轮回。这座城，会记得你的选择。</div>
      <div class="notice" style="color:#7fe0d0">主线已通关——你仍可留在这座城里，继续逛支线、刷世界、培养队友。</div>
      <div class="choices">
        <div class="choice" id="continue-map"><span class="c-tag">【继续】</span>留在当前周目 · 继续探索箱庭</div>
        <div class="choice" id="again"><span class="c-tag">【轮回】</span>开始新的轮回 · 觉醒新天赋</div>
        <div class="choice" id="back-title2">返回主菜单</div>
      </div>
    </div>`;
  showView('ending');
  $('continue-map').onclick=()=>{ renderMap(); };
  $('again').onclick=()=>{ resetRun(); renderTalentSelect(); };
  $('back-title2').onclick=()=>{ renderTitle(); };
}

/* ---------- 视图：标题 ---------- */
function renderTitle(){
  S.nodeId=null;
  updateHUD();
  const v=$('view-title');
  let resume='';
  const ainfo=slotInfo('auto');
  if(ainfo && ainfo.data){ resume=`<div class="resume-bar" id="resume-bar">📂 检测到上次冒险进度 · ${esc(ainfo.label)}（${esc(ainfo.sub)}）<div class="btn btn-small" id="btn-resume">恢复上次冒险</div></div>`; }
  const qname={full:'全效',lite:'精简',fast:'极速'};
  v.innerHTML = `
    <div class="title-mark">文字肉鸽 · 安科骰子 · 天赋构筑 · 跨万界箱庭探索</div>
    <h1 class="title-name">赢赢赢</h1>
    <div class="title-sub">骰 子 中 间 窜 窜 窜 之 文 游 大 冒 险</div>
    <div class="title-dice">⚄</div>
    <div class="title-worlds"><span>🏝</span><span>🗡</span><span>🧙</span><span>🌊</span><span>☢</span><span>🐲</span><span>🚀</span><span>📚</span><span>🏞</span><span>🕳</span><span>🌳</span><span>⚡</span><span>🍁</span><span>🔥</span><span>🏴</span><span>⚔️</span><span>🕯</span><span>⛰</span><span>🚪</span><span>🌌</span></div>
    <div class="title-desc">你在一款全息网游中苏醒——这不是被困住，而是一场<b class="hlc">盛大冒险</b>的开场。城市会重建，NPC 会重逢，只有烙在灵魂里的<b class="hlc">天赋</b>，像老朋友一样一直陪着你。<br>
    每点一个选择，都是替命运掷一次骰——<b class="hlc">大成功</b>爽到飞起，<b class="hlc">大失败</b>哈哈一笑再来，偶尔还藏着「？？？？」的惊喜。<br>
    开局选<b class="hlc">职业</b>、带<b class="hlc">三个技能</b>、穿<b class="hlc">装备</b>、拐<b class="hlc">强力队友</b>——冒险，从来不是一个人的事。进每个世界前还能挑 <b class="hlc">1-3 个外挂（金手指）</b>，网文主角的待遇，你也有。<br>
    回响之城是起点，门后还有 <b class="hlc">20 个</b>小说/游戏世界等你征服；搜刮到的<b class="hlc">词条</b>，在红色工作台里合成、分解、铸成力量。<br>
    找到真相，或者——把这破城抢过来，当城主！<b class="hlc">光在前方，伙伴在身旁——出发吧，旅者。</b></div>
    ${resume}
    <div class="stats-sum" style="max-width:520px;margin:0 auto 26px">
      <div class="stat-card"><div class="k">总轮回</div><div class="v">${S.totalRuns}</div></div>
      <div class="stat-card"><div class="k">回响碎片</div><div class="v">${S.echoes}</div></div>
      <div class="stat-card"><div class="k">已解锁结局</div><div class="v">${S.finishedEndings.length}/4</div></div>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <div class="btn btn-primary" id="btn-start">开始轮回</div>
      <div class="btn btn-ghost" id="btn-help">玩法说明</div>
      <div class="btn btn-ghost" id="btn-custom">✍ 自定义剧本</div>
      <div class="btn btn-ghost" id="btn-codex">📖 回声档案</div>
      ${(hasSlot('auto')||hasSlot('slot1')||hasSlot('slot2')||hasSlot('slot3'))? '<div class="btn btn-ghost" id="btn-loadsave">读取存档</div>':''}
      <div class="btn btn-ghost" id="btn-quality">🎛 画质 · ${qname[S.quality||'full']}</div>
    </div>
    <div class="help-box" id="help-box" style="display:none;max-width:560px;margin:22px auto 0;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:18px 22px">
      <b>玩法说明</b><br><br>
      ▸ <b>天赋</b>：每轮开局从 3 个随机天赋中选 1。天赋分 7 个品级（D→SSS），决定你的流派。<br>
      ▸ <b>职业</b>：选完天赋后再选职业（剑客/术师/刺客/医修）。职业决定属性偏向、初始装备与可习技能。<br>
      ▸ <b>技能</b>：职业自带 3 个技能。战斗每回合从携带的 <b>3 个技能</b>中选 1 个发动，消耗<b>法力</b>；普通攻击回蓝 12 点（带「修炼加速」再 +8）。升级/完成世界可习得新技能，在「角色」面板更换携带。<br>
      ▸ <b>装备与背包</b>：点 HUD 的「◫ 角色」打开背包——装备武器/防具/饰品、使用药剂、配置技能。装备提升属性与减伤。<br>
      ▸ <b>队伍与强力队友（星铁式回合制）</b>：塔顶救下<b>老猫</b>、首通各世界可招募强力队友（含凝光/温蒂/荒等共 <b>9 名</b>）。队友和主角一样战斗——独立生命条、能量条，点按施放<b>战技</b>与<b>终结技</b>，会受击倒地、也能被治疗拉回；敌人攻击分摊到队伍。<br>
      ▸ <b>战斗增强</b>：普攻/受击积攒<b>回响能量</b>，满 100 释放职业<b>终结技</b>（剑客八荒裂空斩、术师群星陨落、刺客终焉影袭、医修回响圣域）；<b>蓄力</b>积攒 BP（最多 3）强化技能伤害；持续攻击命中弱点可<b>破防</b>，触发<b>全队总攻击</b>并眩晕敌人。<br>
      ▸ <b>安科骰子</b>：关键抉择由 1d100 判定——大成功（1-8）必成、还更容易触发，大失败（98-100）只余 2% 极难翻车。失败时可用<b>命运点</b>重掷。<br>
      ▸ <b>轮回肉鸽</b>：死亡或通关即轮回。装备/等级不保留，但<b>金币全数带进下一轮</b>（死亡也不掉）——越轮回越富有；<b>回响碎片</b>永久累积，可提升下轮初始命运点。<br>
      ▸ <b>箱庭开放世界</b>：三片街区自由探索——巡逻战斗、随机际遇、真相碎片支线，主线不再是单行道。<br>
      ▸ <b>万界冒险（20 个特色世界）</b>：从万界冒险枢纽出发——回响之城是主线起点，另 <b>20 个</b>小说/游戏世界（空岛/仙山/国运/万族/旷野/圣巢/星渊……）每个都有<b>入场剧情</b>与<b>特色玩法</b>。进入前挑 <b>1-3 个外挂（金手指）</b>：签到系统、看广告变强、词条篡改、升级加速……网文主角的待遇，你也有。<br>
      ▸ <b>词条工作台（红色神器）</b>：探索中搜刮到的<b>词条</b>存入背包（死亡不掉落），在角色面板「词条工作台」里装备生效槽、3 个同品级词条<b>合成</b>更高品级、D 级词条<b>分解</b>成经验——万般词条尽在掌握。<br>
      ▸ <b>世界模拟器（搜打撤）</b>：不演剧情、不选外挂，进去就搜、搜完就撤——搜索 → 收获/遭遇/陷阱 → 撤离评级。练手、刷金币、刷特色产物、测新队友的好去处。<br>
      ▸ <b>生存沙盒（异世界活下去）</b>：不追主线，纯粹在选定的世界活下去——每天行动、探图、种田、砍怪、拜神、遇奇遇；体力饱食随缘，归隐或倒在异世界皆可，生存天数与最佳纪录永久留存。<br>
      ▸ <b>箱庭探索与搜打撤</b>：每个世界搜索上限（低危 8 / 中危 10 / 高危 12），搜得越深收获越肥；到上限自动<b>强制撤离</b>也只折损一成——见好就收，快乐加倍。国运战场撤离时还能<b>抽国运卡</b>，吉凶一念。每个世界有专属技能/装备/特色产物或强力队友，完成越多解锁越多。<br>
      ▸ <b>自定义剧本</b>：点「✍ 自定义剧本」，用简单 JSON 写一段你自己的多分支剧情，导入即玩——像 MarkdownGame 那样，人人都能当编剧。<br>
      ▸ <b>多剧情多结局</b>：箱庭主线 × 阵营抉择 × NPC 支线，通向 4 个结局（含隐藏结局）。你的每一个选择，都会留下“回响”。<br><br>
      <b>隐藏要素</b>：获得【回响水晶】或【真相透镜】后，第三章会解锁隐藏选项「？？？？」。
    </div>`;
  showView('title');
  $('btn-start').onclick=()=>renderTalentSelect();
  $('btn-help').onclick=()=>{ const h=$('help-box'); h.style.display = h.style.display==='none'?'block':'none'; };
  $('btn-custom').onclick=()=>renderCustomEditor();
  const lb=$('btn-loadsave'); if(lb) lb.onclick=()=>renderSave();
  const rb=$('btn-resume'); if(rb) rb.onclick=()=>{ if(loadSlot('auto')){ autoSave(); if(S.nodeId && NODES[S.nodeId]) gotoNode(S.nodeId); else if(S.nodeId==='map') renderMap(); else renderTitle(); } };
  $('btn-codex').onclick=()=>renderCodex();
  $('btn-quality').onclick=()=>cycleQuality();
}
function renderTalentSelect(){
  S.nodeId='talent';
  newRun();
  const picks = pickTalents();
  S._talentPool = picks;
  updateHUD();
  const v=$('view-talent');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">轮回历第 ${S.run} 周目 · 觉醒</div>
      <div class="scene-title">选择你的天赋烙印</div>
      <div class="scene-tagline">天赋品级：劣品 D → 神话 SSS ｜ 天赋是你在轮回中唯一不灭的东西</div>
      <div class="story">系统提示音在你灵魂深处响起：\n\n“检测到可觉醒灵魂烙印。请从以下天赋中选择其一，作为本周目的‘金手指’。”\n\n天赋决定流派——谨慎选择。</div>
      <div class="talent-cards" id="talent-cards"></div>
      <div class="notice" id="talent-note">点击卡片，确认觉醒。</div>
    </div>`;
  const box=$('talent-cards');
  picks.forEach((t,idx)=>{
    const g=GRADE[t.grade];
    const card=document.createElement('div');
    card.className='tcard';
    card.style.borderColor = g.color+'55';
    card.innerHTML = `
      <div class="t-glow" style="background:${g.color}"></div>
      <div class="t-grade grade-${t.grade}">${t.grade} · ${g.name}</div>
      <div class="t-role">${TALENT_GRADE_ROLE[t.grade]||''} — 品级特色差：低品级容错保底，高品级强但有代价</div>
      <div class="t-name" style="color:${g.color}">${esc(t.name)}</div>
      <div class="t-type">${esc(t.type)}</div>
      <div class="t-desc">${esc(t.desc)}</div>
      <div class="t-flavor">“${esc(t.flavor)}”</div>`;
    card.onclick=()=>{
      box.querySelectorAll('.tcard').forEach(c=>c.classList.remove('sel'));
      card.classList.add('sel');
      S._picked=t;
      $('talent-note').textContent = `已选定「${t.name}」。准备入世。`;
      setTimeout(()=>{
        applyTalent(t);
        S.hp = Math.min(S.maxHp, S.hp);
        updateHUD();
        renderClassSelect();
      }, 500);
    };
    box.appendChild(card);
  });
  showView('talent');
}

/* ---------- 启动 ---------- */
function boot(){
  loadSave();
  applyQuality();
  renderTitle();
}
/* 第四十四轮：统一事件委托——模板字符串中的内联 onclick 全部迁移为 data-action 声明式事件 */
document.addEventListener('click', function(e){
  const t = e.target;
  const el = t && t.closest ? t.closest('[data-action]') : null;
  if(!el) return;
  const fn = window[el.getAttribute('data-action')];
  if(typeof fn !== 'function') return;
  let args = [];
  const raw = el.getAttribute('data-args');
  if(raw){
    try{
      const parsed = JSON.parse(raw);
      if(!Array.isArray(parsed)) return;
      args = parsed;
    }catch(_e){ return; }
  }
  fn.apply(null, args);
});
document.addEventListener('DOMContentLoaded', boot);
