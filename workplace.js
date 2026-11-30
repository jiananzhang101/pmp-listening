window.WORKPLACE_GROUPS = [
  {
    id: "meeting",
    title: "会议",
    items: [
      { id: "mt1", en: "Let's start with the art status for this week's update.", zh: "我们先看这周更新的美术进度。", point: "周会开头，主持人拉齐交付状态" },
      { id: "mt2", en: "Can we keep this meeting to fifteen minutes?", zh: "这个会能控制在 15 分钟吗？", point: "会前或会中，有人在收时间" },
      { id: "mt3", en: "Who owns the event assets?", zh: "活动资源谁负责？", point: "会上确认负责人，避免没人认领" },
      { id: "mt4", en: "Let's park that and come back after standup.", zh: "这个先放一放，站会后再回来。", point: "讨论跑题时，先记下再继续" },
      { id: "mt5", en: "I need a clear owner before we leave this room.", zh: "散会前我需要一个明确的负责人。", point: "会议收尾，不让事项悬空" },
      { id: "mt6", en: "Can you walk us through what is blocked?", zh: "你把卡住的部分讲一下。", point: "进度会，只听阻塞，不听空泛进展" },
      { id: "mt7", en: "We are not deciding the creative here. We need the delivery plan.", zh: "这里不拍创意，我们要的是交付计划。", point: "协调会把话题拉回落地" },
      { id: "mt8", en: "Same time tomorrow if these assets are still open.", zh: "这些资源要是还没关，明天同一时间再对。", point: "会末约下一次跟进" }
    ]
  },
  {
    id: "smalltalk",
    title: "闲聊",
    items: [
      { id: "st1", en: "How was your weekend?", zh: "周末过得怎么样？", point: "周一见面，最常见的开场" },
      { id: "st2", en: "Did you catch the match last night?", zh: "昨晚的比赛你看了吗？", point: "同事之间很自然的寒暄" },
      { id: "st3", en: "Are you in the office today, or working from home?", zh: "你今天在办公室，还是在家？", point: "约面对面评审前先确认人在哪" },
      { id: "st4", en: "Coffee before we jump into the art review?", zh: "美术评审前要不要先去拿杯咖啡？", point: "会前几分钟的邀约" },
      { id: "st5", en: "How is the new season treating you?", zh: "这个新赛季你还撑得住吗？", point: "赛季忙碌时同事之间的问候" },
      { id: "st6", en: "I like the kit colors this year.", zh: "我喜欢今年的球衣配色。", point: "聊到游戏内容时的轻松一句" },
      { id: "st7", en: "I have to run to another call, but it was good to see you.", zh: "我得去下一个会了，不过见到你真好。", point: "走廊或会后抽身离开" },
      { id: "st8", en: "Have you had lunch yet?", zh: "你吃午饭了吗？", point: "中午碰到同事时的问候" }
    ]
  },
  {
    id: "art",
    title: "美术需求",
    items: [
      { id: "ar1", en: "The design doc is in English and Chinese. Can you confirm the art requirements?", zh: "设计文档有中英文。你能确认一下美术需求吗？", point: "接到需求后，先书面和口头对齐" },
      { id: "ar2", en: "A partner just sent a new art request. Can you split it into tasks?", zh: "合作方刚丢来一条新的美术需求。你能拆成任务吗？", point: "外部需求进入，需要拆解和跟踪" },
      { id: "ar3", en: "This player item needs a model, a render, and a graphic.", zh: "这个球员道具要模型、渲染，还要一张平面。", point: "一条需求里有多个美术模块" },
      { id: "ar4", en: "Write the spec so art and engineering read the same thing.", zh: "把说明写清楚，让美术和程序读到的是同一件事。", point: "交接前的书面确认" },
      { id: "ar5", en: "The brief changed. Do not start the new version until we confirm the scope.", zh: "简报改了。范围确认之前，先别开新版本。", point: "需求变更时先停，再收范围" },
      { id: "ar6", en: "Can you hand this batch to the India team today?", zh: "这批今天能交给印度团队吗？", point: "跨地区美术的交接" },
      { id: "ar7", en: "We need the crest in three sizes, plus the source file.", zh: "队徽要三个尺寸，源文件也要。", point: "交付清单里的具体规格" },
      { id: "ar8", en: "The annotation is missing, so art cannot start.", zh: "标注还没有，美术开不了工。", point: "缺信息时，制作会停下来" },
      { id: "ar9", en: "Please track this request until it is handed off.", zh: "这条需求请跟到交接完。", point: "协调岗要闭环，不是只传一下" },
      { id: "ar10", en: "This icon is small, but it still needs a check before it ships.", zh: "这个图标很小，发出去之前还是要核对。", point: "小资源也容易漏" }
    ]
  },
  {
    id: "plan",
    title: "排期",
    items: [
      { id: "pl1", en: "Everything is urgent. What actually has to ship this week?", zh: "每件事都很急。这周真正必须上的是什么？", point: "优先级被问到时的原话" },
      { id: "pl2", en: "The season update and the live event are hitting the same artists.", zh: "赛季更新和运营活动撞上了同一批美术。", point: "资源冲突，需要排顺序" },
      { id: "pl3", en: "If we cannot do all of it, what do we cut first?", zh: "如果做不完，先砍哪一块？", point: "容量不够时的取舍" },
      { id: "pl4", en: "Can you give me a date, not a range?", zh: "给我一个日期，不要一个区间。", point: "对方要可承诺的节点" },
      { id: "pl5", en: "We are over capacity. Sequence the kit, the card, and the event.", zh: "产能超了。球衣、球员卡和活动排个顺序。", point: "多条内容撞在同一周" },
      { id: "pl6", en: "Move the lower priority items to the next version.", zh: "优先级低的放到下一个版本。", point: "用版本拆分保住上线日" },
      { id: "pl7", en: "I need the milestones before Friday.", zh: "周五之前我要看到里程碑。", point: "排期要落到节点" },
      { id: "pl8", en: "Do we still have time for review after production?", zh: "制作完之后，还有时间评审吗？", point: "排期里要给检查留空" }
    ]
  },
  {
    id: "risk",
    title: "风险",
    items: [
      { id: "rk1", en: "Flag it early, and bring a proposal with the risk.", zh: "早点报出来，报风险的时候带一个方案。", point: "上级期望的预警方式" },
      { id: "rk2", en: "QA found a visual bug the day before release.", zh: "上线前一天，测试发现了一个视觉问题。", point: "发布前的紧急同步" },
      { id: "rk3", en: "The vendor is late. What is the impact on the event date?", zh: "供应商晚了。对活动日期有什么影响？", point: "延期要讲影响，不只讲原因" },
      { id: "rk4", en: "The spec and the file do not match.", zh: "说明和文件对不上。", point: "有人发现了交付风险" },
      { id: "rk5", en: "Who else needs to know before this becomes a problem?", zh: "在这变成问题之前，还有谁需要知道？", point: "升级同步的对象" },
      { id: "rk6", en: "Do not wait for me to ask. Send the status.", zh: "别等我来问。把状态发出来。", point: "上级不盯细节时的要求" },
      { id: "rk7", en: "What is the fallback if the hero art slips?", zh: "主视觉如果延期，备选是什么？", point: "要一个能继续交付的退路" },
      { id: "rk8", en: "Is this a ship blocker, or can it go in the next patch?", zh: "这是上线阻塞，还是可以放进下一个补丁？", point: "判断修还是放行" }
    ]
  },
  {
    id: "live",
    title: "赛季与活动",
    items: [
      { id: "lv1", en: "The holiday event art has to be live before match week.", zh: "节日活动的美术必须在比赛周之前上线。", point: "赛历卡着活动日期" },
      { id: "lv2", en: "The reward art changed halfway through the sprint.", zh: "冲刺做到一半，奖励美术改了。", point: "活动内容中途变更" },
      { id: "lv3", en: "Which language and platform versions are still missing?", zh: "还有哪个语言、哪个平台的版本没到？", point: "上线前查漏" },
      { id: "lv4", en: "The kit update cannot move. The event can be split.", zh: "球衣更新不能动。活动可以拆开上。", point: "固定内容和可拆内容分开" },
      { id: "lv5", en: "Player cards refresh in the same week as the crest.", zh: "球员卡和队徽在同一周刷新。", point: "赛季内容扎堆" },
      { id: "lv6", en: "This season ships on a fixed date.", zh: "这个赛季的上线日期是定死的。", point: "日期不能因为制作往后再滑" },
      { id: "lv7", en: "After release, watch the live assets for one day.", zh: "上线之后，线上资源再看一天。", point: "发布后的短时盯防" },
      { id: "lv8", en: "The event icon is wrong on one platform.", zh: "活动图标在一个平台上是错的。", point: "线上问题的具体反馈" }
    ]
  },
  {
    id: "global",
    title: "跨团队",
    items: [
      { id: "gl1", en: "Please leave a written handoff. They are in another time zone.", zh: "留一份书面交接。他们在另一个时区。", point: "异步协作，不能只靠当面说" },
      { id: "gl2", en: "The China and India artists are on the same event.", zh: "中国和印度的美术在做同一场活动。", point: "两边要看到同一份任务" },
      { id: "gl3", en: "Can you say that again in English?", zh: "你能用英文再说一遍吗？", point: "会上临时切语言" },
      { id: "gl4", en: "I will follow whatever language you switch to.", zh: "你切到哪种语言，我就跟着哪种。", point: "对方说明自己的沟通方式" },
      { id: "gl5", en: "Put the decision in the ticket so nobody misses it overnight.", zh: "把决定写进工单，免得夜里有人错过。", point: "跨时区把结论留下" },
      { id: "gl6", en: "Their standup is our evening. Send the notes.", zh: "他们的站会是我们的晚上。把纪要发出来。", point: "全球团队的时间差" },
      { id: "gl7", en: "Be direct about the request, and clear about the date.", zh: "需求说直接一点，日期说清楚。", point: "跨文化沟通时的提醒" },
      { id: "gl8", en: "Confirm they understood the scope, not just the deadline.", zh: "确认他们理解的是范围，不只是截止日期。", point: "交接后要回确认" }
    ]
  },
  {
    id: "update",
    title: "向上同步",
    items: [
      { id: "up1", en: "Give me the path and the result. Skip the idea.", zh: "给我路径和结果。想法就不用讲了。", point: "运营或负责人要落地，不要空泛创意" },
      { id: "up2", en: "What did you personally deliver?", zh: "你个人交付了什么？", point: "追问角色边界" },
      { id: "up3", en: "Is this on track for the event date?", zh: "活动日期还赶得上吗？", point: "一句状态确认" },
      { id: "up4", en: "What do you need from me?", zh: "你需要我做什么？", point: "同步时对方在要一个请求" },
      { id: "up5", en: "In one minute: what slipped, and what is the new plan?", zh: "一分钟：什么晚了，新计划是什么？", point: "延期的短更新" },
      { id: "up6", en: "I do not need every task. I need the risk.", zh: "不用每条任务都报。我要的是风险。", point: "向上只讲例外" },
      { id: "up7", en: "Close the loop even if I do not ask.", zh: "就算我没问，你也要把这件事闭环。", point: "对自我驱动的要求" },
      { id: "up8", en: "Tell me what you will not finish before the date.", zh: "日期之前完成不了的，先告诉我。", point: "提前说做不到的部分" }
    ]
  }
];
