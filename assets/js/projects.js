/* 作品集数据：老林 · 掌上作品集 */
window.PORTFOLIO = {
  profile: {
    name: "老林",
    role: "独立产品 · 小程序 / H5 / iOS",
    wechat: "Westson_Lin",
    email: "472245791@qq.com",
    github: "https://github.com/westsonGoogle",
    qr: "assets/img/wechat-qr.jpg"
  },

  projects: [
    {
      id: "toolbox",
      no: "01",
      cat: "mini",
      catLabel: "微信小程序",
      layout: "phone",
      accent: "#5448E8",
      soft: "#ECEAFB",
      stageBg: "#ECEAFB",
      cover: "assets/img/toolbox-home.jpg",
      coverAlt: "实用工具小程序首页：18 个工具网格",
      title: "实用工具",
      sub: "18 个即用工具的轻量小程序",
      en: "DAILY TOOLBOX · SINGLE-PAGE MINI PROGRAM",
      status: "单页 SPA · 本地优先",
      statusTone: "ready",
      tagline: "一个页面、18 个工具：算一算、记一记、管一管，打开就用，数据只留在手机里。",
      desc: "计算器、单位换算、生活算账、待办清单、习惯打卡、番茄钟、密码本、记账、AA 分账等工具收进一个原生小程序；数据存本地，密码本加密保存，另预留 AI 助手入口。",
      highlights: [
        "18 个工具 · 单页 SPA，三列圆角磁贴",
        "本地 wx.storage 存储（tb_ 前缀），离线可用",
        "密码本 crypto-js 加密，支持备份与恢复",
        "AI 助手云函数：免费 3 次 + 广告奖励（每日上限 20 次）"
      ],
      metrics: [
        { v: "18", l: "个即用工具" },
        { v: "1", l: "页 SPA" },
        { v: "本地", l: "数据存储" },
        { v: "25+5", l: "番茄钟分钟" }
      ],
      tech: ["原生微信小程序", "单页 SPA", "crypto-js", "微信云开发", "wx.storage"],
      links: [],
      gallery: [
        { src: "assets/img/toolbox-home.jpg", cap: "工具首页：18 个工具三列排布，长按可置顶" },
        { src: "assets/img/toolbox-calc.jpg", cap: "计算器：标准计算与历史记录" },
        { src: "assets/img/toolbox-money.jpg", cap: "生活算账：等额本息月供、折扣、汇率与单价" },
        { src: "assets/img/toolbox-habit.jpg", cap: "习惯打卡：按周打点，统计连续天数" }
      ],
      detail: {
        intro: "实用工具是一个「打开就能用」的工具集合：只做一个页面，用工具数组驱动 18 个工具的入口与面板，减少页面跳转；数据默认存在本机，不依赖服务器。",
        points: [
          { t: "工具箱首页", d: "三列圆角磁贴承载 18 个工具，长按可置顶常用项；顶部按当前时段问候，紫蓝渐变顶栏 + 浅灰底保持轻快。" },
          { t: "本地存储", d: "所有业务数据写入 wx.storage，统一使用 tb_ 前缀；「数据与设置」可查看占用、导出备份与一键恢复。" },
          { t: "隐私工具", d: "密码本用 crypto-js 加密后落盘，兼容旧版 2000 次与新版 10000 次迭代并自动升级；记账、AA 分账、便签等敏感数据只在本机。" },
          { t: "专注与习惯", d: "番茄钟采用 25 分钟专注 + 5 分钟休息循环；习惯打卡按周一至周日打点，实时计算连续天数；待办、倒数日、日期间隔补齐时间管理场景。" },
          { t: "AI 能力预留", d: "云函数 ai 用 ai_usage / ai_tokens 两个集合管理次数与用量：免费 3 次，看激励广告换次数，每日上限 20 次；前端直连 OpenAI 兼容接口，入口可随时开关。" }
        ]
      }
    },
    {
      id: "booking",
      no: "02",
      cat: "mini",
      catLabel: "微信小程序",
      layout: "phone",
      accent: "#C8552A",
      soft: "#FBF0EA",
      stageBg: "#F7E9E1",
      cover: "assets/img/booking-home.jpg",
      coverAlt: "预约会员小程序模板首页：木白美学",
      title: "预约 + 会员小程序模板",
      sub: "美业门店预约与会员系统模板",
      en: "BOOKING & MEMBERSHIP · MINI PROGRAM TEMPLATE",
      status: "云开发模板 · 可复用交付",
      statusTone: "ready",
      tagline: "一次开发，卖 N 次：换客户只改 3 个色值、1 个配置文件和服务数据。",
      desc: "面向美业、美甲、护理门店的「预约 + 会员」小程序模板：8 个页面、4 个云函数、6 个集合；用数据库事务 + 占位文档解决同技师同时段并发超卖。",
      highlights: [
        "8 个页面覆盖用户端 + 商家管理端",
        "事务 + 占位文档，同技师同时段只成功一单",
        "requestId 幂等，重复提交不重复占位",
        "3 个色值 + 1 个配置文件换肤，已备墨绿 / 藏蓝主题"
      ],
      metrics: [
        { v: "8", l: "个页面" },
        { v: "4", l: "个云函数" },
        { v: "6", l: "个数据集合" },
        { v: "0", l: "并发超卖" }
      ],
      tech: ["原生微信小程序", "微信云开发", "云函数", "数据库事务", "token 换肤"],
      links: [],
      gallery: [
        { src: "assets/img/booking-home.jpg", cap: "首页：品牌区、轮播、四个快捷入口与推荐服务" },
        { src: "assets/img/booking-list.jpg", cap: "全部服务：分类筛选与服务卡片" },
        { src: "assets/img/booking-create.jpg", cap: "预约下单：日期、时段、人数与联系人" },
        { src: "assets/img/booking-member.jpg", cap: "会员中心：会员卡、储值档、权益与优惠券" },
        { src: "assets/img/booking-admin.jpg", cap: "商家管理端：预约流转与服务管理" }
      ],
      detail: {
        intro: "一套可以直接交付给门店客户的小程序模板：首页、服务列表、服务详情、在线预约、我的预约、会员中心、个人中心与商家管理端。目标是「一次开发，卖 N 次」——换客户只改 3 个色值、1 个配置文件和服务数据，不动业务代码。",
        points: [
          { t: "门店首页", d: "品牌区 + 渐变轮播（新客专享 / 深层补水 / 会员储值）+ 公告 + 4 个快捷入口 + 推荐服务横滑 + 门店卡 + 立即预约 CTA；示例品牌「木白美学 · 静安店」。" },
          { t: "预约链路", d: "服务列表 / 详情 → 选日期与时段 → 到店人数、联系人与备注 → 提交；云函数按技师 + 日期 + 时段返回可约状态，已满时段置灰不可选。" },
          { t: "并发防超卖", d: "slot_locks 用「技师_日期_时段」作为 _id，事务内完成读占用 → 判断 → +1 → 写单；取消预约在同一事务里 -1 释放名额；requestId 保证重试幂等。" },
          { t: "会员中心", d: "深色渐变会员卡展示储值余额、积分与等级；提供充 2000 送 300 等储值档、会员权益与优惠券列表。" },
          { t: "商家管理端", d: "按日期查看预约，待确认 / 已确认 / 已完成三态流转，支持确认、拒绝、完成、取消与一键拨号；同时可管理服务上下架。" },
          { t: "模板化交付", d: "config/site.js 集中门店信息，tokens.wxss 三个色值换肤；README 附部署步骤、集合说明、常见问题与后续加购项。" }
        ]
      }
    },
    {
      id: "dream",
      no: "03",
      cat: "mini",
      catLabel: "微信小程序",
      layout: "phone",
      accent: "#C9A227",
      soft: "#F6EFD8",
      stageBg: "#1B1B33",
      cover: "assets/img/dream-home.jpg",
      coverAlt: "星梦阁小程序首页：黄历、每日一签与今日星座运势",
      title: "星梦阁",
      sub: "周公解梦 · 星座解读小程序",
      en: "DREAM & HOROSCOPE · MINI PROGRAM",
      status: "数据全本地 · 离线可用",
      statusTone: "ready",
      tagline: "深蓝夜空与烫金宋体，把解梦、抽签、星座运势和配对装进一只手机。",
      desc: "暗色 #1a1a2e + 金色 #d4af37 的国风占卜小程序：黄历宜忌、每日一签、12 星座今日运势与 144 组配对，内容全部内置，无网络请求。",
      highlights: [
        "128 条梦境词条，9 大分类（人物 / 动物 / 自然 …）",
        "33 支签文，分上上 / 上吉 / 中吉 / 中平 / 下下五档",
        "12 星座性格与今日运势，含幸运色、数字、宝石",
        "12 × 12 = 144 组星座配对评分与相处建议"
      ],
      metrics: [
        { v: "128", l: "条解梦词条" },
        { v: "9", l: "大梦境分类" },
        { v: "33", l: "支签文" },
        { v: "144", l: "组星座配对" }
      ],
      tech: ["原生微信小程序", "TypeScript", "SCSS", "本地数据", "自定义 tabBar"],
      links: [],
      gallery: [
        { src: "assets/img/dream-home.jpg", cap: "首页：黄历宜忌、每日一签与今日星座运势" },
        { src: "assets/img/dream-dream.jpg", cap: "周公解梦：9 大分类与热门梦境" },
        { src: "assets/img/dream-horoscope.jpg", cap: "星座详情：今日评分、四维指数与幸运提示" },
        { src: "assets/img/dream-match.jpg", cap: "星座配对：92 分配对指数与相处建议" }
      ],
      detail: {
        intro: "星梦阁是一个用深蓝夜空与烫金宋体做出来的国风占卜小程序。所有内容（解梦、签文、星座与配对）都以本地数据的形式内置，不依赖任何接口，离线也能完整使用。",
        points: [
          { t: "首页仪表盘", d: "今日日期 / 农历 / 干支，宜忌双色标签；每日一签显示签等、签题与签诗；今日星座运势横滑选择 12 星座，展示综合 / 爱情 / 事业 / 财运星级与幸运色、数字、方位、速配。" },
          { t: "周公解梦", d: "9 大分类共 128 条梦境，支持关键词搜索与热门梦境榜单；详情页给出吉凶、心理暗示与传统解梦解读。" },
          { t: "星座体系", d: "每个星座包含性格、爱情、事业、财运、健康与幸运数字 / 颜色 / 宝石；每日运势按日期生成，并提供 12 星座速查。" },
          { t: "星座配对", d: "任意两个星座组合出分，分为天作之合 / 非常般配 / 比较般配 / 需要努力 / 挑战较大五档，配套配对总结、爱情与婚姻分析和相处建议，支持一键交换。" },
          { t: "抽签与记录", d: "摇签动画结束后出签，并写入当日运势；「我的」页与历史记录可回看抽签、运势与解梦记录。" }
        ]
      }
    },
    {
      id: "card",
      no: "04",
      cat: "mini",
      catLabel: "微信小程序",
      layout: "phone",
      accent: "#079C55",
      soft: "#E4F6EC",
      stageBg: "#E6F5EC",
      cover: "assets/img/card-home.jpg",
      coverAlt: "打牌计分器小程序首页：创建房间与加入房间",
      title: "打牌计分器",
      sub: "多人牌局实时记分小程序",
      en: "CARD SCOREKEEPER · REAL-TIME MINI PROGRAM",
      status: "云开发 · 实时同步",
      statusTone: "ready",
      tagline: "一间房、一张桌、一部手机记分：谁赢谁输，散场自动算清。",
      desc: "面向朋友牌局的多人实时记分小程序：创建 / 加入房间、每一笔输赢实时同步、自动汇总积分与结算，还能一键生成结算海报。",
      highlights: [
        "房间制：房间号 / 游戏类型 / 底分 / 最大人数",
        "WebSocket 实时同步 + 轮询兜底，多人同时在线记分",
        "每次记录选择赢家、输家（可多选）、分数与备注",
        "结束自动算分与结算，支持复制结算与生成海报"
      ],
      metrics: [
        { v: "9", l: "个页面" },
        { v: "4", l: "个云函数" },
        { v: "实时", l: "同步记分" },
        { v: "1 键", l: "生成结算" }
      ],
      tech: ["原生微信小程序", "微信云开发", "WebSocket", "云数据库", "云函数"],
      links: [],
      gallery: [
        { src: "assets/img/card-home.jpg", cap: "首页：创建房间 / 加入房间与核心功能说明" },
        { src: "assets/img/card-room.jpg", cap: "房间详情：成员积分与每一笔历史记录" },
        { src: "assets/img/card-score.jpg", cap: "记一笔：选赢家、多选输家、分数与备注" },
        { src: "assets/img/card-settle.jpg", cap: "游戏结算：自动汇总输赢，支持复制与生成海报" }
      ],
      detail: {
        intro: "打牌计分器是为朋友牌局做的实时记分小程序。一个房间对应一桌牌，所有成员共享同一份积分与记录；配合微信云开发与 WebSocket，多人同时记分也能实时刷新。",
        points: [
          { t: "开房与进房", d: "创建房间填房间名、游戏类型、底分和最大人数；好友输入房间号加入，登录并绑定手机号后进入。" },
          { t: "房间详情", d: "一屏看清房间信息、成员列表（房主标识、实时积分）与历史记录；房主可开始 / 结束游戏，进行中随时「记一笔」。" },
          { t: "记一笔", d: "先选赢家，再勾选一位或多位输家，输入分数并备注（自摸 / 点炮等），确认后所有成员实时更新。" },
          { t: "实时同步", d: "房间详情建立 WebSocket 监听变更，同时保留轮询兜底，弱网或切后台也不会漏掉记录。" },
          { t: "结算与留存", d: "结束后汇总每人积分并自动计算输赢，支持复制结算文本或生成结算海报；历史记录长期保存在云数据库。" }
        ]
      }
    },
    {
      id: "huacaiju",
      no: "05",
      cat: "web",
      catLabel: "H5 / Web",
      layout: "browser",
      accent: "#D9A400",
      soft: "#FAF0CF",
      stageBg: "#1A1530",
      cover: "assets/img/huacaiju-home.jpg",
      coverAlt: "画猜局首页：今晚开个画猜局",
      browserUrl: "huacaiju · 今晚开个画猜局",
      title: "画猜局",
      sub: "面对面你画我猜 · 实时多人 H5",
      en: "HUACAIJU · REAL-TIME PARTY GAME",
      status: "已上线 · 可试玩",
      statusTone: "live",
      tagline: "一台手机建房，朋友扫码就进；不用下载、不用注册的实时多人派对游戏。",
      desc: "2–16 人轮流作画、抢答计分，支持局域网离线运行与公网部署；同一套房间系统可以投到电视 / 电脑大屏，结算后自动生成可保存分享的战报长图。",
      highlights: [
        "2–16 人实时对局，手机 + 大屏双端同步",
        "1374 个原创词、25 个分类、三档难度",
        "断线暂停、房主自动移交、旁观席兜底",
        "一键生成战报 PNG，含排名、称号与画作"
      ],
      metrics: [
        { v: "2–16", l: "人实时对局" },
        { v: "1374", l: "个原创词条" },
        { v: "25", l: "个词库分类" },
        { v: "4", l: "种结算称号" }
      ],
      tech: ["Vue 3", "TypeScript", "Express", "Socket.IO", "Playwright"],
      links: [
        { type: "demo", label: "在线试玩", url: "https://westsongoogle.github.io/huacaiju/" },
        { type: "github", label: "GitHub", url: "https://github.com/westsonGoogle/huacaiju" }
      ],
      gallery: [
        { src: "assets/img/huacaiju-home.jpg", cap: "首页：今晚开个画猜局" },
        { src: "assets/img/huacaiju-screen.jpg", cap: "大屏模式：画布、计时环、实时比分与现场弹幕" },
        { src: "assets/img/huacaiju-draw.jpg", cap: "手机画板：8 色 3 档笔粗，实时同步" },
        { src: "assets/img/huacaiju-results.jpg", cap: "大屏结算：领奖台、称号与灵魂画廊" },
        { src: "assets/img/huacaiju-poster.jpg", cap: "一键生成的本局战报长图" },
        { src: "assets/img/huacaiju-mobile.jpg", cap: "手机端首页：建房 / 加入房间" }
      ],
      detail: {
        intro: "画猜局是一款为线下聚会设计的实时多人 H5 游戏：房主用手机建一个 4 位数的房间，朋友扫码或输入房间号就能加入。它没有下载、没有注册，甚至在同一个 Wi-Fi 下断网也能玩，并且专门为「投屏到电视」做了独立的大屏端。",
        points: [
          { t: "完整回合引擎", d: "画手 3 选 1（可换一批，15 秒不选自动选第一个）→ 限时作画 → 抢答 → 揭晓 → 下一位；房主可设每回合 45 / 60 / 90 秒、每人 1–3 轮与难度。" },
          { t: "实时画板", d: "8 色、3 档笔粗、橡皮、撤销、清空；笔画实时同步给所有玩家和大屏，断线重连后自动回放快照。" },
          { t: "计分与结算", d: "首个猜中得 100 + 剩余秒数 × 2，画手得 60 + 剩余秒数 × 1；结算页有领奖台、4 个称号、灵魂画廊和一键战报长图。" },
          { t: "大屏模式 /screen", d: "大画布 + 计时环 + 实时比分 + 现场弹幕 + 扫码牌，结算时展示领奖台与全部画作。" },
          { t: "弱网与异常兜底", d: "画手掉线暂停并保留剩余时间，20 秒不回来自动跳过；房主掉线自动移交；中途可进旁观席、下一局自动上场。" },
          { t: "词库与回归校验", d: "1374 个原创词覆盖 25 个分类与三档难度，支持别名判定；check:words 校验重词、别名冲突和难度池，多套模拟脚本覆盖边界场景。" }
        ]
      }
    },
    {
      id: "stock",
      no: "06",
      cat: "web",
      catLabel: "H5 / Web",
      layout: "browser",
      accent: "#E0A21A",
      soft: "#FAF0CF",
      stageBg: "#0B111B",
      cover: "assets/img/stock-scan.jpg",
      coverAlt: "尾盘狙击候选池界面：筛选参数与漏斗",
      browserUrl: "127.0.0.1:8848 · 尾盘狙击",
      title: "尾盘狙击",
      sub: "策略筛选与验证器 · 本地 Web 工具",
      en: "TAIL-SESSION SCANNER · SCREEN & VALIDATE",
      status: "本地工具 · 结论已证伪",
      statusTone: "local",
      tagline: "不告诉你买什么，先帮你验证一套「尾盘低吸、次日溢价」的方法到底赚不赚钱。",
      desc: "按 8 步筛选法实现的本地 A 股工具：实时扫描候选池、分时强度与买点判断、时间锁与大盘闸门；更重要的是一套诚实的回测模块，用 134 个信号证伪了它自己的前提。",
      highlights: [
        "8 步筛选漏斗：5584 → 24 → 15 → 9 → 2",
        "09:00–14:30 时间锁 + 三指标大盘闸门",
        "近 30 个交易日、134 个信号历史回测",
        "结论：次日开盘平均 −0.99%，不要实盘"
      ],
      metrics: [
        { v: "−0.99%", l: "次日开盘均值" },
        { v: "23.1%", l: "开盘胜率" },
        { v: "134", l: "回测信号数" },
        { v: "0 依赖", l: "仅 Python 标准库" }
      ],
      tech: ["Python 标准库", "原生 JavaScript", "新浪 / 腾讯公开行情", "本地日 K 缓存"],
      links: [],
      gallery: [
        { src: "assets/img/stock-scan.jpg", cap: "尾盘候选池：筛选参数与逐级漏斗" },
        { src: "assets/img/stock-verify.jpg", cap: "策略验证页：134 个信号的回测结论与六项统计" }
      ],
      detail: {
        intro: "这套工具原本是为「尾盘定型期低吸、次日早盘惯性溢价卖出」的 8 步战法写的选股器，后来重心转向策略验证：它现在的主要价值，是用真实数据告诉你这套方法在样本内并不成立。",
        points: [
          { t: "8 步筛选", d: "14:30 后操作 / 涨幅 3–5% / 近 20 日至少 1 次涨停 / 量比 > 1 / 换手 5–10% / 总市值 50–200 亿 / 分时站上均线 / 创新高后回踩不破；所有阈值都可在页面调整并记在本地。" },
          { t: "三道防线", d: "时间锁：交易日 09:00–14:30 服务端直接不返回代码和名称；大盘闸门：上证、创业板涨跌幅与上证 5 日线命中 2 条及以上就遮住候选池；验证模块：实盘跟踪 + 历史回测。" },
          { t: "回测结论（2026-12-05）", d: "近 30 个交易日、134 个信号：次日开盘平均 −0.99%、开盘胜率 23.1%；次日收盘平均 −0.92%、胜率 40.3%；同期全市场基准 −0.20%。唯一为正的是次日盘中最高平均 +2.65%，但那要求恰好卖在冲高那一刻。" },
          { t: "工程实现", d: "server.py 只用 Python 标准库，提供扫描、策略验证、CSV 导出与后台任务；行情来自新浪与腾讯的公开免 Key 接口，日 K 按天缓存在 .cache/，重复扫描不重复请求。" },
          { t: "为什么值得展示", d: "它把「证伪自己」写进 README 第一屏：先证明有正期望，再谈实盘。页面底部的风险提示与历史验证数字始终可见。" }
        ]
      }
    },
    {
      id: "ios",
      no: "07",
      cat: "ios",
      catLabel: "iOS 应用",
      layout: "phone",
      accent: "#9DC31B",
      soft: "#EEF7D3",
      stageBg: "#0A1220",
      cover: "assets/img/ios-tennis.jpg",
      coverAlt: "iOS 网球计分界面：盘分局分与得分按钮",
      title: "网球记 · 主裁计分",
      sub: "iOS 原生赛事记分 APP",
      en: "TENNIS & PICKLEBALL SCORING · iOS",
      status: "iOS 原生 · V1.3.1",
      statusTone: "ready",
      tagline: "给网球与匹克球主裁用的口袋记分台：盘、局、分与发球权，一拍都不乱。",
      desc: "使用 Objective-C + UIKit 开发的 iOS 原生计分 APP，对接赛事业务系统；覆盖授权码登录、按日期与场地的赛事列表、网球与匹克球两套计分规则，以及赛后数据提交。",
      highlights: [
        "网球：盘 / 局 / 分多级计分，占先 / 无占先 / 抢七可选",
        "匹克球：独立 25 分制，发球权与发球轮换",
        "双打站位交换、交换发球、交换场地、暂停与撤销",
        "授权码登录记住赛事品牌；比赛数据提交赛事系统"
      ],
      metrics: [
        { v: "V1.3.1", l: "正式版本" },
        { v: "27", l: "个源文件" },
        { v: "10", l: "个界面 XIB" },
        { v: "2", l: "大球类规则" }
      ],
      tech: ["Objective-C", "UIKit", "XIB", "Auto Layout", "HTTP 接口对接"],
      links: [],
      gallery: [
        { src: "assets/img/ios-login.jpg", cap: "授权码登录：选择网球 / 匹克球，记住赛事品牌" },
        { src: "assets/img/ios-matches.jpg", cap: "今日赛事：日期、场地、队伍与进行状态" },
        { src: "assets/img/ios-tennis.jpg", cap: "网球计分：盘 / 局 / 分，发球方与占先制" },
        { src: "assets/img/ios-pickleball.jpg", cap: "匹克球计分：25 分制与发球方提示" }
      ],
      detail: {
        intro: "网球记 · 主裁计分是一款面向赛事主裁的 iOS 原生记分 APP（V1.3.1）。应用对接外部赛事业务系统，我负责 iOS 裁判计分端的设计与实现：用 Objective-C + UIKit + XIB 构建登录、赛事列表、比赛设置和计分主界面等模块，并把每一场的记分过程与结果回传到赛事后端。",
        points: [
          { t: "登录与赛事", d: "输入赛事品牌与手机号 / 授权码登录，可选网球或匹克球；支持「记住赛事品牌与授权码」。登录后按日期与场地展示赛事列表、开始时间与进行状态。" },
          { t: "网球计分", d: "盘 / 局 / 分多级计分，支持占先制、无占先（金球）、抢七与发球得分制等规则；界面同步显示发球方、盘分、局分与当前分。" },
          { t: "匹克球计分", d: "独立的 25 分制模式，发球权、发球员与发球轮换规则单独处理，与网球规则互不干扰。" },
          { t: "主裁操作", d: "双打左右站位交换、交换发球、交换场地、暂停、撤销上一分；对局中提示局点 / 盘点 / 破发点等关键分，并提供呼报比分提示。" },
          { t: "数据回传", d: "每次得分生成操作日志（operationSn 等字段），比赛结束后确认提交，把盘分、局分、胜者与球员数据写入赛事系统；界面适配不同长度的球员姓名。" }
        ]
      }
    }
  ]
};
