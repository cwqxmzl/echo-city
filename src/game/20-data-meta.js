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
