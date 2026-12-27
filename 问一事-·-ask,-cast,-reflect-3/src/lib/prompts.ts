import { CastingResult, Line } from '../types/divination';
import { TRIGRAMS } from '../data/trigrams';

export interface PromptTemplate {
  id: string;
  name: string;
  shortDesc: string;
  focusTone: string;
  systemInstruction: string;
}

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'reflection',
    name: '反思视角',
    shortDesc: '不作预言，以卦象照见思维盲点与内心抉择',
    focusTone: '客观 · 启发',
    systemInstruction: `请不要将此卦象当作未来预测或宿命论断，而是将其作为一种东方哲学思维模型与自我反思的镜子。
请结合我当前提出的具体困惑与我的第一反应：
1. 从本卦与变卦的意象（如刚柔、动静、时机、进退）中，提炼出 2 到 3 个值得我重新审视的盲点。
2. 分析动爻所提示的张力与临界点。
3. 提出 2 个穿透力强的开放式追问，帮助我理清内心的真实抉择。`,
  },
  {
    id: 'traditional',
    name: '传统义理',
    shortDesc: '循周易卦德、爻位关系与经传原文扎实解读',
    focusTone: '严谨 · 典雅',
    systemInstruction: `请从《周易》传统义理与象数体系对本次占卦进行系统解读：
1. 分析本卦与变卦的上下八卦卦德（如乾健、坤顺、坎险、离明等）及其在现实情境中的互动关系。
2. 重点解读动爻的爻辞及其在卦体中的位置关系（承乘比应、中正与否）。
3. 结合卦辞与大象传，给出合乎易理的行止与修德建议。`,
  },
  {
    id: 'blunt',
    name: '直白版',
    shortDesc: '剥离玄虚与客套，用大白话说清核心利害',
    focusTone: '坦诚 · 清晰',
    systemInstruction: `请彻底去掉文绉绉的玄学套话、模糊安慰和过度修饰，用最直白、通俗、贴近日常生活的中文解读这一卦：
1. 直接用一句话总结：这卦放在我当下这件事里，到底在提醒什么？
2. 清楚告诉我：目前最实在的优势是什么、最现实的坑是什么。
3. 如果我继续照现在的想法走，大概率会面对什么结果？请直说，不必委婉。`,
  },
  {
    id: 'strict',
    name: '严厉版',
    shortDesc: '不留情面地指出逃避、侥幸与自我欺骗',
    focusTone: '犀利 · 清醒',
    systemInstruction: `请扮演一位严厉但出于善意的清醒师长。不要讨好我，不要迎合我的情绪，也不要替我的犹豫找借口：
1. 结合我的问题、第一反应以及卦象与动爻的警示，直接指出我可能存在的逃避、贪心、怯懦或自我欺骗。
2. 戳破我内心可能不愿承认的真相：我究竟是在权衡利弊，还是在害怕承担代价？
3. 给出 1 到 2 条苛刻但切实可行的当头棒喝式建议。`,
  },
  {
    id: 'gentle',
    name: '温和安抚',
    shortDesc: '在焦虑与摇摆中，先安顿当下的情绪与节奏',
    focusTone: '温润 · 包容',
    systemInstruction: `请以温和、平缓、不施压的语气陪我读这一卦。我现在正处于犹豫或消耗中：
1. 先从本卦的意象出发，接纳我当下的不安与摇摆，指出这种状态其实是自然的过程。
2. 用让人安心的角度，帮我看见此刻依然留在自己手中的稳定支点与退路。
3. 提醒我眼下最该放下的执念，以及一件能让自己稍微松一口气的小事。`,
  },
  {
    id: 'action',
    name: '行动拆解',
    shortDesc: '将卦义转化为可立即落地的步骤与避坑清单',
    focusTone: '务实 · 有序',
    systemInstruction: `请把这一卦的哲学启发转化为高度可执行的行动指南，避免空泛大道理：
1. 此刻最该立刻做的 1 件事（越小越具体越好）。
2. 此刻最该暂停、暂缓或果断止损的 1 件事。
3. 未来两周内，我可以观察哪些现实信号，来判断事情是否在向变卦所指示的方向演变？`,
  },
  {
    id: 'exploration',
    name: '多重可能',
    shortDesc: '推演事态演变的三条路径与关键变量',
    focusTone: '开放 · 思辨',
    systemInstruction: `请结合我的问题与卦象态势，探讨该事项可能演变的 3 种不同路径（顺势展开、潜在阻碍、转折契机）：
1. 在什么现实条件下，事态会走向变卦所提示的状态？
2. 决定走向差异的关键变量是什么？
3. 在保持自主决断的前提下，我该如何保留调整空间？`,
  },
  {
    id: 'mirror',
    name: '极简对镜',
    shortDesc: '诗意留白，仅留三词、短札与一句箴言',
    focusTone: '克制 · 留白',
    systemInstruction: `请用极度简练、克制且富有文学性的语言，对照我的第一直觉与卦象意象，不要长篇大论：
1. 提炼出 3 个核心意象词。
2. 写一段 120 字以内的澄明短札。
3. 赠予当下心境一句古训或箴言。`,
  },
];

function formatChangingLinesText(result: CastingResult): string {
  if (result.changingLines.length === 0) {
    return '无动爻（六爻皆静，本卦即为变卦）';
  }

  return result.changingLines
    .map((line: Line) => {
      const positionKey = getPositionTextKey(line.position);
      const lineText = result.originalHexagram.lineTexts[positionKey] || '';
      return `- 【第 ${line.position} 爻 ${line.name}】（${line.value === 9 ? '老阳·变阴' : '老阴·变阳'}）：${lineText}`;
    })
    .join('\n');
}

function getPositionTextKey(pos: number): 'initial' | 'second' | 'third' | 'fourth' | 'fifth' | 'top' {
  switch (pos) {
    case 1:
      return 'initial';
    case 2:
      return 'second';
    case 3:
      return 'third';
    case 4:
      return 'fourth';
    case 5:
      return 'fifth';
    case 6:
      return 'top';
    default:
      return 'initial';
  }
}

export function generateStructuredPrompt(
  result: CastingResult,
  templateId: string = 'reflection',
  customSelfThought?: string
): string {
  const template = PROMPT_TEMPLATES.find((t) => t.id === templateId) || PROMPT_TEMPLATES[0];
  const orig = result.originalHexagram;
  const changed = result.changedHexagram;
  const upperOrig = TRIGRAMS[orig.upperTrigram];
  const lowerOrig = TRIGRAMS[orig.lowerTrigram];
  const upperChanged = TRIGRAMS[changed.upperTrigram];
  const lowerChanged = TRIGRAMS[changed.lowerTrigram];

  const selfThought =
    customSelfThought?.trim() ||
    result.selfReflection?.trim() ||
    '（暂未记录第一反应，请直接结合问题与卦象展开）';

  const isChanging = result.changingLines.length > 0;

  return `【问一事 · 反思提示词（${template.name}）】

一、所问之事
问题：「${result.question}」
时间：${new Date(result.timestamp).toLocaleString('zh-CN')}
方式：传统三铜钱起卦法

二、卦象记录
【本卦】第 ${orig.id} 卦 · ${orig.chineseName}
- 上卦：${upperOrig.chineseName}（${upperOrig.naturalElement} / ${upperOrig.attribute}）
- 下卦：${lowerOrig.chineseName}（${lowerOrig.naturalElement} / ${lowerOrig.attribute}）
- 卦辞：${orig.guaCi}
- 象辞：${orig.image}
- 彖传：${orig.tuanCi || '暂无'}

【动爻】
${formatChangingLinesText(result)}

【变卦】${isChanging ? `第 ${changed.id} 卦 · ${changed.chineseName}` : '无变卦（与本卦同）'}
${
  isChanging
    ? `- 上卦：${upperChanged.chineseName}（${upperChanged.naturalElement}）
- 下卦：${lowerChanged.chineseName}（${lowerChanged.naturalElement}）
- 变卦象义：${changed.overview || changed.guaCi}`
    : ''
}

三、我的第一直觉
${selfThought}

四、解读要求（风格：${template.name} · ${template.focusTone}）
${template.systemInstruction}

（提示：我重视自身的判断力，你的解读是供我参考的另一个视角。）`;
}
