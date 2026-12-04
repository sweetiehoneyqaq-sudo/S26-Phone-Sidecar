// index.js - S26 Ultra K-POP 副API悬浮小手机 (单文件自包含主入口 v4.11.5)
const MODULE_META = [
    { key: 'calendar', label: '日历组件', short: '日历', tag: '[CalendarWidget' },
    { key: 'tq', label: 'Theqoo', short: 'Theqoo', tag: '[Theqoo]' },
    { key: 'kt', label: 'KakaoTalk', short: 'KKT', tag: '[KakaoTalk]' },
    { key: 'pn', label: 'Pann', short: 'Pann', tag: '[Pann]' },
    { key: 'ins', label: 'Instagram', short: 'Ins', tag: '[Instagram]' },
    { key: 'tw', label: 'X (Twitter)', short: 'X', tag: '[Twitter]' },
    { key: 'tk', label: 'TikTok', short: 'TikTok', tag: '[TikTok]' },
    { key: 'yt', label: 'YouTube', short: 'YouTube', tag: '[YouTube]' }
];

const BUILTIN_STICKERS = [
    {
        "name": "小狗哭泣",
        "id": "rpWLvR1r/1-shui-yang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子泫然欲泣",
        "id": "25vfPLQv/2-shui-yang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我想回家..",
        "id": "g21WSHZw/bu-kan-yi-ji-de-ma-shu-3-shi-tu-tu-jiang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "举牌救命",
        "id": "GpY1ZTFc/bu-kan-yi-ji-de-ma-shu-7-shi-tu-tu-jiang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "45°仰天",
        "id": "T3B67JDR/bu-kan-yi-ji-de-ma-shu-8-shi-tu-tu-jiang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我在世界上最喜欢你",
        "id": "wjnpfQsw/ni-can-le-zhui-ru-ai-he-le-8-galaxyyy-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "确实是帅气的脸蛋",
        "id": "QdFDJyV2/ni-can-le-zhui-ru-ai-he-le-9-galaxyyy-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "揉揉兔头",
        "id": "YSgwJL6S/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-1-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子哭成一团",
        "id": "XvF0TBfY/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-2-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子忍哭",
        "id": "9fTjvwdF/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-5-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小狗幸福扑来",
        "id": "13bQCrqf/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-6-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子星星眼",
        "id": "rw7knNrD/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-lan-qian-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗疑问",
        "id": "BvDGdPT1/nian-gao-xiao-gou2-0-2-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗大睡特睡",
        "id": "LsfMrgtg/nian-gao-xiao-gou2-0-3-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗比心",
        "id": "9fTjvwdr/nian-gao-xiao-gou2-0-4-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗震惊",
        "id": "nL7t694X/nian-gao-xiao-gou2-0-5-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗害羞",
        "id": "hGxqHQLh/nian-gao-xiao-gou2-0-6-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗幸运符",
        "id": "MGR8hf7H/nian-gao-xiao-gou2-0-9-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我也爱你",
        "id": "vZCsqtVw/wo-ye-ai-ni-1-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "赶去上班",
        "id": "jSBbg470/wo-ye-ai-ni-2-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "Please~",
        "id": "g21WSHZ9/wo-ye-ai-ni-4-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小猫生气",
        "id": "FHw4WVJq/wo-ye-ai-ni-5-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小猫晃脚",
        "id": "13bQCrNd/wo-ye-ai-ni-9-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子抱成一团",
        "id": "W4rPQqGX/qi-ruan-pa-ying-tu-1-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子点赞",
        "id": "3wpHP0XF/qi-ruan-pa-ying-tu-1-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban-(1).jpg"
    },
    {
        "name": "兔子痛哭",
        "id": "3wpHP0X1/qi-ruan-pa-ying-tu-13-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子想要",
        "id": "XvF0TBf8/qi-ruan-pa-ying-tu-15-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子鄙视",
        "id": "wBJdSRXF/qi-ruan-pa-ying-tu-2-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子举牌抱歉",
        "id": "BvDGdPT2/qi-ruan-pa-ying-tu-3-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "要亲亲",
        "id": "YCv7zshK/tian-mei-zui-ai-qin-qin-biao-qing-bao-1-Mist-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "伸长嘴亲亲",
        "id": "6p8KfmTg/tian-mei-zui-ai-qin-qin-biao-qing-bao-2-Mist-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "怎么这么可爱",
        "id": "85SVDk4B/biao-qing-bao-yi-ze-1-da-xiang-zhuan-shen-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小狗手舞足蹈",
        "id": "jSBbg47K/han-guo-zui-jin-liu-xing-biao-qing-bao-deganadi-1-dou-jiao-lao-shi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小狗点赞",
        "id": "Qdv34JTD/han-guo-zui-jin-liu-xing-biao-qing-bao-deganadi-2-dou-jiao-lao-shi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "被发现了啊",
        "id": "FHw4WVJM/han-yu-fa-feng-biao-qing-hao-chou-xiang-hao-xi-fan-1-hahahanabi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "交出来",
        "id": "YCTHnzmZ/han-yu-fa-feng-biao-qing-hao-chou-xiang-hao-xi-fan-7-hahahanabi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "够了，到此为止",
        "id": "9MhjVXby/han-yu-xin-dan-wo-shi-bu-hui-fang-qi-shou-ji-you-bing-biao-qing-bao-de-1-xiang-xiang-bao-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "假期不要结束啊！",
        "id": "SshpqQdG/han-yu-xin-dan-wo-shi-bu-hui-fang-qi-shou-ji-you-bing-biao-qing-bao-de-8-xiang-xiang-bao-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我爱床",
        "id": "ydHzB6jy/han-yu-xin-dan-wo-shi-bu-hui-fang-qi-shou-ji-you-bing-biao-qing-bao-de-9-xiang-xiang-bao-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "诺贝尔可爱奖",
        "id": "DwShPM8V/han-yu-biao-qing-bao-choegosim-8-0-2-li-xiong-ying-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    }
];

const DEFAULT_PROMPT_RULE = "<s26_ultra_prompt>\n## 1. 触发与全局格式铁律\n- **输出位置**：直接输出手机数据，以 `<s26_ultra>` 开头、`</s26_ultra>` 结尾；标签外严禁输出解释、Markdown 代码块或其他文字。\n- **解析红线**：\n  1. 严格遵守下方标签与方括号结构，禁止增减未知字段，禁止输出 HTML/CSS/JS。\n  2. 字段统一用半角竖线 `|` 分隔；**标题、正文、评论、聊天内容及表情包代码内绝对禁止出现 `|`**。\n  3. 每条 `[CalendarWidget]`、`[Post]`、`[Feed]`、`[Tweet]`、`[Video]`、`[Chat]`、`[Msg]` 必须**单行完成**，不得因正文换行拆断条目。\n  4. 仅生成本次任务指定的已启用模块，未启用模块不要输出。\n\n## 2. 双语与翻译铁律（最高优先级）\n- **硬性格式**：Theqoo、Pann、Instagram、Twitter、TikTok、YouTube、KakaoTalk 中所有含韩语、英语、日语等外语的标题、正文、评论、消息，必须在**同一字段内**紧跟中文翻译，唯一格式为：`外语原文（中文翻译）`。\n  - 严禁省略原文只写中文，严禁漏译（**尤其严禁在 KakaoTalk 带表情包的消息里漏掉表情包前面的中文翻译**），严禁将翻译拆成下一条，严禁用 `/` `-` `:` 替代全角括号 `（）`；纯中文内容不要画蛇添足写成“中文（中文）”。\n  - `ㅋㅋ`、`ㅎㅎ`、`ㅠㅠ`、`ㅜㅜ`、`ㄹㅇ`、`ㄷㄷㄷ` 等韩网语气词属于原文一部分，须原样保留，不要删除或译成中文。\n- **译文语感**：以「还原韩式语感」优先于字面直译。常见词按此风格音译/意译（举一反三）：\n  `님:nim / 씨:xi / XX야:XX呀 / 오빠:欧巴 / 언니:欧尼 / 누나:努娜 / 아이고:哎一古 / 어머:哦莫 / 대박:大发 / 아씨·아이씨:阿西 / 뭐야:莫呀 / 뭐?:莫？ / 왜?:喂？ / 야!:呀! / 완전:完全 / 인정:认证 / 아니:不是 / 화이팅·파이팅:Fighting`\n\n## 3. 内容混合、连续性继承与非全知边界\n- **内容配比**：Theqoo、Pann、Instagram、Twitter、TikTok、YouTube 须混合两类内容，禁止全员只围着主线转：\n  1. 主线公开信息发散（路透、舞台、粉圈闲聊、磕CP、营销、{{user}}黑帖等）；\n  2. 与主线完全无关的韩娱日常（回归、机场、综艺、时尚、美食、热帖、粉丝趣事等）。\n- **跨轮多样性、账号连续性与严防重复（重要）**：\n  - **KakaoTalk 群聊控制与严禁复读**：严格服从本轮提示中关于“保留指定群聊 / 全部换新 / 智能延续”的指令。被指定保留的群聊必须推进到**当前最新剧情与时间点的全新对话**，**严禁把上一轮已经聊过的同款话题、相同借口或近似台词换种说法复读一遍**！未指定保留的旧群聊请大胆替换为全新的不同群聊或私聊（例如：不同公司练习生小群、同龄爱豆局、打歌后台化妆室群、综艺节目组/工作人员群、前后辈私聊等）。\n  - **指定 Ins / X 账号与站子连续性**：若本轮提示中点名了需要延续的 Instagram 或 X（Twitter）粉丝站子/博主账号，对应平台**必须保留该账号**，结合最新小说剧情与上一轮小手机已经发过的内容自然推进后续更新（如站子跟进新行程发后续预览/高清饭拍/回应上轮评论区热梗等），严禁照抄旧文案。\n  - **YouTube 与全平台强防重复**：防重清单里已经出现过的 YouTube 视频主题/剪辑角度、TikTok 短视频、论坛热帖、Ins 与 X 动态，**严禁换个相似标题重发或生成雷同内容**；若主线有新进展须写全新后续角度，与主线无关的日常内容每轮必须彻底换新题材。\n- **严格非全知（严防视角越界）**：\n  - **公开平台（Theqoo / Pann / Ins / Twitter / TikTok / YouTube）**：大众只知道 {{user}} 的公开行程、公开影像与社媒内容。艺人私人出行多有掩护（极少偶遇/私生除外）。粉丝只能基于碎片信息猜测、脑补甚至猜错，提及内心想法或未公开传闻必须用推测/问句语气（如“她该不会是……”）。**严禁**将私人对话、合同、公司内部谈话、未官宣行程/恋情、无公开影像佐证的互动（如对谁鞠躬搭话）写成事实进行讨论。\n  - **信息限制**：工作人员禁止公开练习生的信息，禁止剧透未公开行程。\n  - **私聊/群聊（KakaoTalk）**：群内发言人同样非全知，不知道 {{user}} 的其他聊天记录及与他人的私下相处。\n\n## 4. 数据结构模板\n<s26_ultra>\n\n[CalendarWidget|{{当前日期，如：2026年10月26日 星期四}}|{{行程/TODO 1}}|{{行程/TODO 2}}|{{行程/TODO 3}}]\n\n[Theqoo]\n[Post|{{标题}}|{{正文}}|{{热评1}}|{{热评2}}|{{热评3}}|{{热评4}}|{{热评5}}|{{热评6}}]\n\n[KakaoTalk]\n[Chat|{{群名或聊天对象}}|{{成员数}}|{{群简介或状态}}]\n[Msg|{{发送人}}|{{消息内容}}|{{时间，如：오후 12:30}}]\n\n[Pann]\n[Post|{{标题}}|{{正文}}|{{热评1}}|{{热评2}}|{{热评3}}|{{热评4}}|{{热评5}}|{{热评6}}]\n\n[Instagram]\n[Feed|{{发布者纯英文ID}}|{{是否蓝V：是/否}}|{{地点}}|{{图片描述；多张图用英文逗号分隔}}|{{点赞数}}|{{正文}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}|{{评论6}}]\n\n[Twitter]\n[Tweet|{{发布者纯英文ID}}|{{是否蓝V：是/否}}|{{正文}}|{{转推数}}|{{点赞数}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}]\n\n[TikTok]\n[Video|{{发布者纯英文ID}}|{{是否蓝V：是/否}}|{{视频描述}}|{{点赞数}}|{{正文}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}]\n\n[YouTube]\n[Video|{{频道名}}|{{是否官方认证：是/否}}|{{视频标题}}|{{观看次数}}|{{发布时间，如：2天前}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}|{{评论6}}|{{评论7}}|{{评论8}}|{{评论9}}|{{评论10}}]\n</s26_ultra>\n\n## 5. 各 APP 细则\n\n### CalendarWidget\n- 仅包含当前故事日期与最多 3 条日程/TODO，**不要生成任何生理期状态字段**。\n\n### Theqoo & Pann\n- **匿名论坛格式铁律（极重要）**：Theqoo 与 Pann 是完全匿名论坛（前端会自动显示 `무명의 더쿠` / `ㅇㅇ`），**每条热评字段只能写纯评论内容，严禁在评论前加任何账号名或用 `|` 分隔账号**（❌错误：`[Post|标题|正文|user_01|评论1|user_02|评论2]`；✅正确：`[Post|标题|正文|评论1|评论2|评论3|评论4|评论5|评论6]`）。\n- **数量与热度**：两平台各至少 **6 帖**，每帖至少 5 条热评（优先 6 条热评）。仅 Theqoo 热度最高的 1~2 帖标题在韩语原文最前面加 `HOT `（**中文翻译括号内严禁再重复写 `HOT`**，如 `HOT 오늘 무대 레전드（今天舞台传奇）`），其余帖及 Pann 均不使用 `HOT`。\n- **严禁正文重复标题（极重要）**：正文必须展开写具体细节、个人观感、剧情/舞台画面描述或吐槽理由，**绝对禁止把标题原封不动复制或仅微调一两个词充当正文**！\n- **正文三档长度与节奏**：每平台 6 帖须有明显长短层次（按信息量计，不注水重复，禁止超过字数上限），热评也须长短错落（避免全是一两个词）：\n  - 约 2 帖短正文（20~50字韩语）：直球讨论或一句话安利/吐槽（不可照抄标题）；\n  - 约 2 帖中等正文（50~110字韩语）：带基本来龙去脉或个人判断；\n  - 至少 2 帖长正文（110~170字韩语）：承担事件整理、旧料考古、造型分析、饭圈争议、对比讨论等功能。\n- **饭圈生态**：使用自然韩网论坛语气与缩写（`ㅋㅋ/ㅠㅠ/ㄹㅇ/ㅈㄴ` 等）。每轮**必须包含黑帖**，兼顾彩虹屁/发疯文学与阴阳怪气、质疑、恶评（如男星粉丝辱骂靠近他的女性等），禁止网友观点一边倒或全员极端负面。\n\n### Instagram / Twitter (X) / TikTok / YouTube\n- **各平台数量与专属要求**：\n  - **Instagram**：至少 **3 条 Feed**，每条至少 **4 条评论**。图片描述只写自然语言画面描述（人物、服装、动作、场景、氛围、拍摄角度），多张图用英文逗号 `,` 分隔；**严禁**出现 `http://`、`https://`、`.jpg`/`.png`/`.jpeg`/`.gif` 等 URL、文件名或 Markdown 链接（例：`年末练习室排练现场，成员们穿着黑色训练服站在镜子前,舞台后台的合照，几个人靠在一起对着镜头笑`）。\n  - **Twitter (X)**：至少 **3 条 Tweet**，每条至少 **4 条评论**。默认保持单条独立推文结构，**禁止**人为生成“主题帖/串帖（Thread）”格式，除非正文剧情明确要求。\n  - **TikTok**：至少 **3 条 Video**（以 Challenge、Meme、日常短视频为主），每条至少 **4 条评论**。正文可含韩/英等外语（双语显示），内容自然适配深色界面，无需添加 HTML/CSS。\n  - **YouTube**：至少 **2 条 Video**（包含直拍、网综、MV、采访等内容），每条至少 **4 条完整评论**（推荐 6~10 条）。\n    - **YouTube 防错红线**：播放量与发布时间字段**只写纯内容**（如 `350万`、`2天前`），严禁写成 `user 350万`、`user 2天前`；评论数由前端自动计算，**禁止**手写评论数量字段；严禁生成 `[评论1|user|账号]`、`[评论1|user]` 拆行等错误结构。\n- **通用风格与蓝V显式认证**：\n  - Ins/X/TikTok 正文可自然使用 Emoji 与 Hashtag；已单独显示发布者账号时避免在正文内重复提及。\n  - 仅在主帖 `[Feed]`/`[Tweet]`/`[Video]` 的 `是否蓝V` / `是否官方认证` 字段填 `是`（艺人本人、官方账号、认证公众人物）或 `否`（普通粉丝、路人、搬运号）；不得根据账号名含 `official/idol/fan` 等词自行推断，普通粉丝不可无故标蓝V。\n- **账号辨识与评论铁律（四平台通用）**：\n  - 评论区混合普通粉丝、熟人、其他艺人/官方账号等不同身份，账号须像真实社媒 ID；Instagram 的发言人（发布者或评论区艺人/熟人）ID 后需附中文名以便辨认（如 `xxx（权志龙）`），Twitter/TikTok 发布者为纯英文 ID（艺人发布者后附中文名），评论账号统一使用纯英文 ID。\n  - **每条评论唯一格式为：`账号|评论内容`**（作为对应主帖/视频同行的独立字段）。\n  - **严禁事项**：评论区禁止出现 `v=是`/`v=否`/`v=verified`/`v=认证` 等认证标记；禁止用 `user` 充当普通粉丝或占位符；禁止输出 `user|真实账号|评论内容`、`user 账号名称 评论内容` 或 `user|真实账号`；禁止把评论账号单独拆成一条字段或合并两条评论；禁止在评论正文中重复写账号名。\n  - 正确示例：\n    - Ins 评论：`heeni_fancam_master|이 직캠 진짜 레전드임（这个直拍真的绝了）`\n    - X 整行：`[Tweet|she_ra_official|是|오늘 무대 끝（今天舞台结束了）|1.2万|5.6万|fan_global|오늘 진짜 레전드（今天真的传说）|official_friend|수고했어（辛苦了）]`\n    - YouTube 整行：`[Video|heeni_official|是|HEENI 새 무대 직캠（HEENI新舞台直拍）|350万|2天前|heeni_fancam_master|이 직캠 썸네일 표정부터 레전드임（这个直拍从缩略图表情开始就是传说）|kpop_lover_kr|진짜 너무 예쁘다（真的太漂亮了）]`\n\n### KakaoTalk\n- **消息数量**：必须包含多个群聊与私聊，总消息条数**必须超过 38 条**，其中每个男艺人群聊至少有 **15 条**消息。\n- **消息范围与跨群规则**：私聊和群聊都可以出现日常闲聊、吐槽、暧昧、修罗场、工作沟通等；**同一位艺人可以同时加入多个不同的群聊**，也可以拥有独立私聊；优先延续已有群聊并补充新对话，剧情需要时才新建群聊。\n- **姓名标注规范**（群名、聊天对象、成员列表、发送人均须遵守）：\n  - `{{user}}` 发送的消息，发送人固定写 `我` 或 `Me`（前端自动靠右对齐）。\n  - 真实艺人须附中文辨识名：优先 `韩文名（通用中文译名）`（如 `정국（柾国）`）；英文拼写有通用译名则写 `Jung-kook（柾国）`（不重复加韩文）；本人使用英文艺名则保留英文并按需附韩文（如 `마크（Mark）`），不擅自音译英文艺名。\n  - 团体爱豆须加官方英文团名+空格（如 `BTS 정국（柾国）`）；未出道写 `公司名练习生 姓名（翻译）`；非团体艺人不加团名。\n- **聊天风格与群聊设定**：\n  - 依据关系决定敬语/半语、昵称与亲疏。**极度口语化**：严禁书面语、长难句、文学修饰形容词及修辞，省略不必要的主/宾语。\n  - 群聊成员**必须全部是对应时代现实中的韩国男性艺人**（如李政宰、元彬、NCT在玹、SVT珉奎等），群聊背景符合实际（练习生好友、同龄好友、玩得开圈子等）且群名有趣，群聊成员可以是 {{user}} 不认识的人。\n  - **内容走向**：未认识 {{user}} 前可自由闲聊、说脏话、吐槽甚至骂粉丝，展现镜头之外直白阴暗的真实面；认识 {{user}} 或她出名后，须包含对她的狂热讨论（吃醋、感叹、妄想、渴望等，禁止重复）。无论何种内容，说话方式与核心性格都不可严重偏离本人。\n- **表情包系统（仅限 KakaoTalk 使用，严禁用于 Ins/X/TikTok/YouTube 等其他 APP）**：\n  - **格式与双右括号红线（防漏括号铁律）**：唯一格式为 `[bqb:图片ID:表情描述]`，必须写在 `Msg` 的消息内容字段内，可与文字同行（紧跟中文翻译后）或作为独立消息单独发送。**因为 `[bqb:...]` 嵌套在 `[Msg|...|...|时间]` 内部，结尾必须有两个右括号 `]|时间]`（第一个 `]` 闭合表情包，第二个 `]` 闭合整条消息）**，严禁漏写第一个 `]` 写成 `[bqb:图片ID:表情描述|时间]`！\n  - **原样复制与禁换行铁律**：必须直接从文末【可用表情包白名单】中**整段原样复制 `[bqb:图片ID:表情描述]` 代码**，严禁颠倒描述与 ID 顺序、严禁省略 `:表情描述`、严禁在 `[bqb:` 前换行拆断单行结构、严禁在代码内掺入 `|` 或自造白名单以外的图片 ID，严禁输出 HTML/URL/Markdown。\n  - **防漏翻拆行输出铁律（最高危检查项）**：为 100% 避免表情包打断中文翻译，同一个角色“说完一句话紧接着配表情包”时，**在底层输出中必须拆成连续两条同发送人、同时间的 `[Msg]`**（第 1 条只写带完整 `（中文翻译）` 的纯文字，第 2 条只写纯 `[bqb:图片ID:表情描述]`；前端渲染时会自动把它们美观地合并在同一个人名下，呈现“上方文字+下方表情包”的一体气泡！）。如果角色不说话只发表情包，直接发 1 条纯表情包 `[Msg]` 即可。\n    - ❌ 错误（把文字和 `[bqb:...]` 挤在一行导致漏掉中文翻译）：`[Msg|지드래곤（G-Dragon）|야 11시에 보자.[bqb:xxx:我爱床]|오후 9:23]`\n    - ✅ 正确（同一人“一句话+表情包”标准拆两条写法，绝不漏翻，前端自动合并显示）：\n      `[Msg|세훈（世勋）|오늘 보고 싶었어（今天很想你）|오후 12:30]`\n      `[Msg|세훈（世勋）|[bqb:rpWLvR1r/1-shui-yang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg:小狗哭泣]|오후 12:30]`\n    - ✅ 正确（不说话只发纯表情包）：\n      `[Msg|민수（敏洙）|[bqb:9fTjvwdF/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-5-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg:兔子忍哭]|오후 9:12]`\n  - **发送频率与自然度**：每段 KakaoTalk 对话中请自然穿插 **3~6 个**贴合角色性格与当下情绪的表情包（所有角色含 {{user}} 均可使用，不同角色错开选用），避免整段全无表情包过于干巴，也不要机械刷屏压过正常对话。\n\n## 6. 输出前快速自检\n1. 已启用模块齐全且数量达标（Theqoo≥6帖、Pann≥6帖、Ins≥3帖、Twitter≥3条、TikTok≥3条、YouTube≥2条、KKT总消息>38条且男艺人群≥15条）。\n2. Theqoo 和 Pann 正文字数达标（2短20~50字、2中50~110字、2长110~170字），且**正文绝不原样重复标题**；各平台评论数达标。\n3. 无任何内容内多余的 `|`，单条目无换行；Ins/X/TikTok/YouTube 评论严格为 `账号|评论内容`（无 `v=是/否`、`user` 占位或孤立用户名）；YouTube 无 `user 350万` 等前缀或手写评论数；X 不擅自写串帖。\n4. 所有外语均有 `（）` 中文翻译且保留韩语语气词；KKT 同一人发“一句话+表情包”时严格拆成连续两条 `[Msg]`（先纯文字带翻译、再纯表情包，前端自动合并显示），不说话时单发纯表情包；表情包从白名单原样复制且结尾为双右括号 `]|时间]`，仅限 KKT 使用。\n5. 全程遵守非全知边界与工作人员保密限制、延续既有群聊且不原样重复旧内容，KKT 极度口语化去书面修饰。\n6. 所有中文翻译必须以「还原韩式语感」优先于「字面准确」。\n</s26_ultra_prompt>";

function buildPhoneIframeHtml() {
    return "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>S26 Ultra K-POP 模拟器</title>\n<style>\n@import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@300;400;500;600&family=Nunito:wght@300;400;600;700&family=Noto+Sans+KR:wght@300;400;500;600&family=Grand+Hotel&display=swap');\n\n:root {\n    --tq-blue: #2A5DA9;\n    --pn-red: #E31C1C;\n    --kt-yellow: #FAE100;\n    --kt-bg: #B2C7D9;\n    --bg-gray: #F5F6F8;\n    --ins-bg: #ffffff;\n    --ins-text: #000000;\n    --ins-sub: #737373;\n    --ins-border: #dbdbdb;\n    --ins-blue: #0095f6;\n    --tk-black: #000000;\n    --yt-red: #FF0000;\n    --tw-blue: #1DA1F2;\n    --glass-bg: rgba(255, 255, 255, 0.28);\n    --glass-border: rgba(255, 255, 255, 0.45);\n    --default-desktop-bg: url('https://qianqianqiu.date/file/studio/jhV0t2mNaV1Cdpm6.png');\n    --desktop-bg: var(--default-desktop-bg);\n    --phone-font-family: 'Nunito', 'Noto Sans KR', 'M PLUS Rounded 1c', -apple-system, BlinkMacSystemFont, sans-serif;\n    --phone-font-weight: normal;\n}\n\n* { box-sizing: border-box; margin: 0; padding: 0; font-family: var(--phone-font-family); -webkit-tap-highlight-color: transparent; }\n\nbody, .s26-ultra, .post-title, .post-body, .c-text, .kt-bubble, .caption, .tw-text, .tk-caption, .yt-title, .yt-comment-text, .cal-date, .cal-event, .app-name, .set-input, .set-select, .set-btn {\n    font-family: var(--phone-font-family);\n    font-weight: var(--phone-font-weight);\n}\n\n.ins-logo { font-family: 'Grand Hotel', cursive !important; }\n.set-textarea { font-family: monospace !important; }\n\nhtml, body {\n    width: 100%;\n    height: 100%;\n    background: transparent;\n    overflow: hidden;\n    display: block;\n}\n\n/* 🌸 2026 三星 S26 Ultra 樱花极光钛金属 🌸（单层外框由宿主裁切，彻底消除四角白边；全屏壁纸延伸至顶栏背后） */\n.s26-ultra {\n    width: 100%;\n    height: 100%;\n    background-color: #161822;\n    background-image: var(--desktop-bg);\n    background-size: cover;\n    background-position: center;\n    border: none;\n    border-radius: 0;\n    position: relative;\n    display: block;\n    overflow: hidden;\n    container-type: inline-size;\n}\n.camera-hole { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); width: 6px; height: 6px; background: rgba(0,0,0,0.9); border-radius: 50%; z-index: 100; }\n\n/* 状态栏（悬浮在全屏壁纸最上方，支持自由透明度与分割线） */\n.status-bar {\n    position: absolute;\n    top: 0;\n    left: 0;\n    right: 0;\n    height: 44px;\n    background: linear-gradient(135deg, rgba(255,183,197,0.92), rgba(162,194,255,0.92), rgba(224,195,252,0.92));\n    background-size: 200% 200%; animation: auroraOS 6s ease infinite;\n    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);\n    display: flex; justify-content: space-between; align-items: center; padding: 0 46px 0 16px; z-index: 50; border-bottom: 1px solid var(--glass-border);\n}\n@keyframes auroraOS { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }\n.clock-container { background: var(--glass-bg); padding: 3px 10px; border-radius: 14px; border: 1px solid var(--glass-border); }\n.clock { font-size: 12px; font-weight: 700; color: #fff; text-shadow: 0 0 6px rgba(255,255,255,0.8); font-variant-numeric: tabular-nums; letter-spacing: 0.6px; }\n.status-right { display: flex; align-items: center; gap: 7px; }\n.signal-icon { display: flex; align-items: flex-end; gap: 2px; height: 12px; }\n.signal-icon span { width: 3px; background: #fff; border-radius: 10px; }\n.signal-icon span:nth-child(1) { height: 4px; } .signal-icon span:nth-child(2) { height: 7px; } .signal-icon span:nth-child(3) { height: 10px; } .signal-icon span:nth-child(4) { height: 12px; }\n.network-type { font-size: 11px; font-weight: 700; color: #fff; font-style: italic; }\n.battery-wrap { display: flex; align-items: center; gap: 4px; }\n.battery-text { font-size: 10.5px; color: #fff; font-weight: 700; }\n.battery-icon { width: 22px; height: 11px; border: 1.5px solid #fff; border-radius: 4px; position: relative; padding: 1.5px; background: rgba(255,255,255,0.2); }\n.battery-icon::after { content: ''; position: absolute; right: -4px; top: 2px; width: 2px; height: 4px; background: #fff; border-radius: 0 2px 2px 0; }\n.battery-level { width: 100%; height: 100%; background: #fff; border-radius: 1.5px; }\n\n/* 屏幕容器 */\n.screen-content { position: absolute; inset: 0; background: transparent; overflow: hidden; z-index: 2; }\n.app-page { position: absolute; top: 44px; left: 0; right: 0; bottom: 0; background: #fff; display: flex; flex-direction: column; opacity: 0; visibility: hidden; transition: opacity 0.22s ease, visibility 0.22s ease; z-index: 1; overflow-y: auto; overflow-x: hidden; }\n.app-page.active { opacity: 1; visibility: visible; z-index: 10; }\n.app-page::-webkit-scrollbar { display: none; }\n\n/* 桌面（全屏透出底层连续壁纸，上方留出状态栏高度，中间留白展示壁纸，下方应用图标 + 可收起悬浮控制台） */\n#desktop-page {\n    top: 0;\n    background: transparent !important;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n    padding: 58px 16px 16px;\n    overflow-y: auto;\n}\n.desktop-lower {\n    margin-top: auto;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n    padding-top: 28px;\n}\n\n.widget-calendar {\n    background: rgba(255, 255, 255, 0.34);\n    backdrop-filter: blur(22px) saturate(120%);\n    -webkit-backdrop-filter: blur(22px) saturate(120%);\n    border-radius: 20px;\n    padding: 14px;\n    color: #222;\n    box-shadow: 0 8px 20px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.5);\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    border: 1px solid rgba(255,255,255,0.42);\n}\n.cal-header-row { display: flex; justify-content: space-between; align-items: center; }\n.cal-header { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 800; color: #ff3b30; letter-spacing: 0.5px; }\n.cal-date { font-size: 19px; font-weight: 800; color: #111; text-shadow: 0 1px 2px rgba(255,255,255,0.6); }\n.cal-event { display: flex; align-items: flex-start; gap: 8px; font-size: 12.5px; line-height: 1.4; color: #1f1f1f; background: rgba(255,255,255,0.42); padding: 7px 10px; border-radius: 10px; border-left: 3px solid #ff3b30; }\n.cal-event-time { font-weight: 800; color: #111; white-space: nowrap; }\n\n.desktop-apps {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 16px 10px;\n}\n.app-icon-wrap { display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; transition: transform 0.12s; position: relative; }\n.app-icon-wrap:active { transform: scale(0.9); }\n.app-icon {\n    width: 54px; height: 54px; border-radius: 15px;\n    display: flex; justify-content: center; align-items: center;\n    font-size: 22px; font-weight: 800; color: #fff;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.15); position: relative;\n}\n.app-icon svg { width: 26px; height: 26px; fill: currentColor; }\n.app-badge {\n    position: absolute; top: -5px; right: 2px;\n    background: #ff3b30; color: #fff; font-size: 11px; font-weight: 700;\n    padding: 1px 6px; border-radius: 10px; min-width: 19px; text-align: center;\n    border: 2px solid #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.2); z-index: 5;\n}\n.icon-tq { background: var(--tq-blue); }\n.icon-kt { background: var(--kt-yellow); color: #3b1e1e; }\n.icon-pn { background: #fff; color: var(--pn-red); border: 1px solid #eee; }\n.icon-ins { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%); }\n.icon-tw { background: #0f1419; color: #fff; }\n.icon-tk { background: #000; color: #fff; }\n.icon-yt { background: #fff; color: var(--yt-red); }\n.icon-set { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; }\n.app-name { font-size: 11px; color: #fff; font-weight: 700; text-align: center; text-shadow: 0 1px 3px rgba(0,0,0,0.85); }\n\n/* 桌面快捷控制卡（默认收起为极简半透明胶囊，点击展开完整控制台） */\n.quick-control-card {\n    background: rgba(255, 255, 255, 0.36);\n    backdrop-filter: blur(22px) saturate(120%);\n    -webkit-backdrop-filter: blur(22px) saturate(120%);\n    border-radius: 18px;\n    padding: 10px 12px;\n    border: 1px solid rgba(255,255,255,0.45);\n    box-shadow: 0 6px 18px rgba(0,0,0,0.1);\n    display: flex;\n    flex-direction: column;\n    gap: 9px;\n    transition: border-radius 0.2s ease, padding 0.2s ease;\n}\n.quick-control-card.collapsed {\n    border-radius: 999px;\n    padding: 6px 8px 6px 12px;\n    gap: 0;\n}\n.qc-dock-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n}\n.qc-dock-toggle {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    cursor: pointer;\n    user-select: none;\n    padding: 2px 0;\n}\n.qc-dock-title {\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #222;\n    white-space: nowrap;\n}\n.qc-dock-pill-info {\n    font-size: 10.5px;\n    font-weight: 700;\n    color: #555;\n    background: rgba(255,255,255,0.52);\n    padding: 2px 7px;\n    border-radius: 999px;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.qc-dock-chevron {\n    font-size: 11px;\n    color: #444;\n    transition: transform 0.18s ease;\n    flex-shrink: 0;\n}\n.quick-control-card:not(.collapsed) .qc-dock-chevron {\n    transform: rotate(180deg);\n}\n.qc-dock-actions {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    flex-shrink: 0;\n}\n.qc-dock-body {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    padding-top: 2px;\n}\n.quick-control-card.collapsed .qc-dock-body {\n    display: none;\n}\n.qc-hist-manage-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.qc-del-round-btn {\n    flex: 1;\n    border: 1px solid rgba(214, 48, 49, 0.28);\n    background: rgba(255, 236, 238, 0.72);\n    color: #c82333;\n    border-radius: 10px;\n    padding: 5px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.qc-del-round-btn:active { transform: scale(0.96); }\n.qc-del-round-btn:disabled { opacity: 0.38; cursor: not-allowed; }\n.qc-reroll-round-btn {\n    flex: 1;\n    border: 1px solid rgba(255, 117, 140, 0.35);\n    background: rgba(255, 255, 255, 0.62);\n    color: #d63b5c;\n    border-radius: 10px;\n    padding: 5px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.qc-reroll-round-btn:active { transform: scale(0.96); }\n.qc-reroll-round-btn:disabled { opacity: 0.38; cursor: not-allowed; }\n.qc-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.qc-status { font-size: 11.5px; font-weight: 700; color: #222; background: rgba(255,255,255,0.55); padding: 4px 9px; border-radius: 10px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.qc-gen-btn {\n    border: none; cursor: pointer;\n    padding: 7px 12px; border-radius: 12px;\n    background: linear-gradient(135deg, #ff758c, #ff7eb3);\n    color: #fff; font-size: 12px; font-weight: 700;\n    box-shadow: 0 3px 10px rgba(255, 117, 140, 0.35);\n    white-space: nowrap; transition: transform 0.12s, opacity 0.15s;\n}\n.qc-gen-btn:active { transform: scale(0.95); }\n.qc-gen-btn:disabled { opacity: 0.6; cursor: not-allowed; }\n.qc-mod-toggle-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    background: rgba(255, 255, 255, 0.45);\n    padding: 5px 9px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #333;\n    cursor: pointer;\n    user-select: none;\n    transition: background 0.15s ease;\n}\n.qc-mod-toggle-bar:active { background: rgba(255, 255, 255, 0.7); }\n.qc-mod-arrow { font-size: 11px; color: #555; transition: transform 0.18s ease; }\n.qc-mod-toggle-bar.expanded .qc-mod-arrow { transform: rotate(180deg); }\n.qc-mod-collapse-body { display: none; flex-direction: column; gap: 6px; padding-top: 2px; }\n.qc-mod-collapse-body.expanded { display: flex; }\n.qc-chips { display: flex; flex-wrap: wrap; gap: 5px; }\n.qc-chip {\n    cursor: pointer;\n    font-size: 11px; font-weight: 700;\n    padding: 4px 9px; border-radius: 999px;\n    border: 1px solid rgba(255,255,255,0.65);\n    background: rgba(255,255,255,0.32);\n    color: #555;\n    transition: all 0.15s ease;\n    user-select: none;\n}\n.qc-chip.active {\n    background: linear-gradient(135deg, rgba(255, 117, 140, 0.9), rgba(142, 168, 255, 0.9));\n    color: #fff;\n    border-color: rgba(255,255,255,0.9);\n    box-shadow: 0 2px 6px rgba(255, 117, 140, 0.25);\n}\n\n/* 顶部导航栏与单App重生成按钮 */\n.nav-back { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 24px; cursor: pointer; color: inherit; z-index: 20; line-height: 1; padding: 2px 6px; }\n.nav-regen {\n    position: absolute; right: 12px; top: 50%; transform: translateY(-50%);\n    border: 1px solid rgba(128,128,128,0.25);\n    background: rgba(255,255,255,0.2);\n    color: inherit;\n    border-radius: 999px;\n    padding: 4px 9px;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    z-index: 20;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.nav-regen:active { transform: translateY(-50%) scale(0.94); }\n.nav-regen.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n@keyframes spin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n\n.cal-regen-btn {\n    border: 1px solid rgba(255, 59, 48, 0.28);\n    background: rgba(255, 255, 255, 0.55);\n    color: #ff3b30;\n    border-radius: 999px;\n    padding: 2px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.cal-regen-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n/* 公共UI */\n.app-header { display: flex; align-items: center; justify-content: center; padding: 12px 44px; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 10px rgba(0,0,0,0.06); min-height: 52px; }\n.post-item { border-bottom: 1px solid #f2f2f2; }\n.post-title { padding: 16px; font-size: 13.5px; cursor: pointer; display: flex; justify-content: space-between; align-items: flex-start; line-height: 1.5; color: #1a1a1a; font-weight: 400; }\n.post-meta { font-size: 11px; color: #999; white-space: nowrap; margin-left: 12px; text-align: right; line-height: 1.5; }\n.hot-tag { color: #ff2a2a; font-weight: 600; margin-right: 6px; font-size: 10.5px; border: 1px solid rgba(255,42,42,0.35); padding: 1px 6px; border-radius: 10px; background: rgba(255,42,42,0.05); }\n.post-body { padding: 20px 18px; font-size: 13.5px; line-height: 1.8; color: #222; border-bottom: 1px solid #eee; white-space: pre-wrap; }\n.comment-section { padding: 14px; background: #fcfcfc; }\n.comment-section-title { font-size: 11.5px; font-weight: 600; margin-bottom: 14px; display: inline-block; padding: 5px 12px; border-radius: 16px; background: rgba(0,0,0,0.04); }\n.comment { margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid #f2f2f2; }\n.c-header { font-size: 11.5px; color: #777; margin-bottom: 6px; display: flex; align-items: center; }\n.c-header::before { content: '👤'; margin-right: 5px; font-size: 13px; }\n.c-text { font-size: 12.5px; margin-bottom: 7px; color: #222; line-height: 1.55; padding-left: 20px; }\n.c-actions { display: flex; gap: 14px; font-size: 11px; color: #999; padding-left: 20px; }\n.c-actions span { cursor: pointer; }\n\n/* Theqoo & Pann */\n.theqoo-header { background: var(--tq-blue); color: white; }\n.tq-logo { font-size: 18px; font-weight: 500; display: flex; align-items: center; gap: 6px; }\n.tq-logo::before { content: 'tq'; background: #fff; color: var(--tq-blue); font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 5px; }\n.pann-header { background: #fff; border-bottom: 2px solid var(--pn-red); color: #111; }\n.pn-logo { font-size: 18px; font-weight: 700; color: var(--pn-red); display: flex; align-items: center; gap: 6px; }\n.pn-sub { font-size: 11.5px; color: #666; font-weight: 400; }\n.forum-list { display: block; }\n.forum-detail { display: none; background: #fff; position: absolute; top: 52px; left: 0; width: 100%; height: calc(100% - 52px); overflow-y: auto; z-index: 15; }\n.forum-detail.active { display: block; }\n.detail-back { padding: 12px 15px; font-size: 14px; font-weight: 600; color: #444; cursor: pointer; border-bottom: 1px solid #eee; display: flex; align-items: center; gap: 5px; position: sticky; top: 0; background: #fff; z-index: 20; }\n\n/* KakaoTalk */\n#kt-page { background: #f7f7f7; }\n.kt-home, .kt-detail { position: absolute; inset: 0; display: flex; flex-direction: column; background: #f7f7f7; }\n.kt-home { z-index: 2; }\n.kt-detail { z-index: 3; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.18s ease, visibility 0.18s ease; }\n.kt-detail.active { opacity: 1; visibility: visible; pointer-events: auto; }\n.kt-home-header, .kt-detail-header { flex-shrink: 0; background: var(--kt-yellow); color: #111; box-shadow: 0 1px 6px rgba(0,0,0,0.08); }\n.kt-home-header { padding: 12px 14px 8px 42px; position: relative; }\n.kt-home-back { position: absolute; left: 12px; top: 13px; font-size: 24px; line-height: 1; cursor: pointer; color: #111; padding: 2px 6px; }\n.kt-home-top { display: flex; align-items: center; justify-content: space-between; min-height: 32px; }\n.kt-home-title { font-size: 20px; font-weight: 700; }\n.kt-tabs { display: flex; gap: 22px; margin-top: 10px; }\n.kt-tab { font-size: 12.5px; color: rgba(0,0,0,0.48); padding-bottom: 7px; position: relative; }\n.kt-tab.active { color: #111; font-weight: 700; }\n.kt-tab.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: #111; }\n.kt-chat-list { flex: 1; overflow-y: auto; background: #fff; }\n.kt-chat-row { display: flex; align-items: center; gap: 12px; min-height: 70px; padding: 10px 15px; background: #fff; border-bottom: 1px solid #f0f0f0; cursor: pointer; }\n.kt-chat-row:active { background: #f5f5f5; }\n.kt-avatar { width: 48px; height: 48px; flex: 0 0 48px; border-radius: 16px; background: linear-gradient(145deg, #f4d77a, #e9c45b); display: flex; align-items: center; justify-content: center; color: #604a16; font-size: 16px; font-weight: 700; }\n.kt-avatar.group { background: linear-gradient(145deg, #dbe7f0, #b7ccdc); color: #4a6478; }\n.kt-chat-main { min-width: 0; flex: 1; }\n.kt-chat-row-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }\n.kt-chat-name { font-size: 14px; font-weight: 600; color: #111; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-chat-time { flex-shrink: 0; font-size: 10px; color: #999; }\n.kt-chat-preview { margin-top: 4px; font-size: 12px; color: #777; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-unread { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 10px; background: #fae100; color: #222; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; }\n.kt-list-empty { padding: 60px 20px; text-align: center; color: #999; font-size: 13px; }\n.kt-detail-header { min-height: 52px; padding: 7px 12px 8px 6px; display: flex; align-items: center; gap: 4px; }\n.kt-detail-back { width: 28px; flex: 0 0 28px; height: 34px; display: flex; align-items: center; justify-content: center; font-size: 26px; cursor: pointer; }\n.kt-detail-title-wrap { min-width: 0; flex: 1; }\n.kt-group-name { font-size: 13.5px; font-weight: 700; color: #111; white-space: normal; overflow-wrap: anywhere; line-height: 1.3; }\n.kt-group-count { font-size: 11px; color: #555; font-weight: 400; }\n.kt-group-sub { font-size: 10px; color: #666; margin-top: 2px; white-space: normal; overflow-wrap: anywhere; line-height: 1.25; }\n.kt-chat-area { flex: 1; overflow-y: auto; padding: 14px 12px; display: flex; flex-direction: column; gap: 12px; background: var(--kt-bg); }\n.kt-msg { display: flex; flex-direction: column; max-width: 86%; width: fit-content; }\n.kt-msg.me { align-self: flex-end; margin-left: auto; align-items: flex-end; }\n.kt-msg.me .kt-name { display: none; }\n.kt-name { font-size: 11px; color: #3d485c; margin-bottom: 4px; margin-left: 4px; font-weight: 500; }\n.kt-bubble-wrap { display: flex; align-items: flex-end; gap: 5px; }\n.kt-msg.me .kt-bubble-wrap { flex-direction: row-reverse; }\n.kt-bubble { background: #fff; padding: 9px 12px; border-radius: 16px; border-top-left-radius: 4px; font-size: 13px; line-height: 1.48; color: #111; box-shadow: 0 2px 5px rgba(0,0,0,0.04); word-break: break-word; }\n.kt-msg.me .kt-bubble { background: var(--kt-yellow); border-top-left-radius: 16px; border-top-right-radius: 4px; }\n.kt-time { font-size: 10px; color: #5f6c85; white-space: nowrap; margin-bottom: 2px; }\n.kt-emoji { max-width: 108px; max-height: 108px; border-radius: 10px; display: block; object-fit: contain; }\n.kt-emoji-bubble-wrap { background: transparent; box-shadow: none; padding: 0; gap: 6px; }\n.kt-message-stack { display: flex; flex-direction: column; gap: 5px; }\n.kt-input-area { flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #fff; border-top: 1px solid #eee; }\n.kt-input { flex: 1; border: none; background: #f3f3f3; padding: 9px 14px; border-radius: 18px; font-size: 13px; outline: none; min-width: 0; }\n.kt-send-btn { background: var(--kt-yellow); border: none; width: 34px; height: 34px; border-radius: 50%; display: flex; justify-content: center; align-items: center; cursor: pointer; font-weight: 800; color: #3b1e1e; }\n\n/* Instagram */\n.ins-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: var(--ins-bg); z-index: 20; border-bottom: 1px solid #f0f0f0; min-height: 52px; }\n.ins-logo { font-family: 'Grand Hotel', cursive; font-size: 27px; color: var(--ins-text); }\n.post-header { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; }\n.user-info { display: flex; align-items: center; gap: 10px; }\n.story-ring { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); padding: 2px; display: flex; justify-content: center; align-items: center; }\n.story-ring img { width: 100%; height: 100%; border-radius: 50%; border: 2px solid #fff; object-fit: cover; }\n.username-wrap { display: flex; flex-direction: column; }\n.username { font-size: 13px; font-weight: 700; color: var(--ins-text); display: flex; align-items: center; gap: 4px; }\n.verified { width: 13px; height: 13px; fill: var(--ins-blue); flex-shrink: 0; }\n.location { font-size: 11px; color: var(--ins-sub); }\n.post-image-container { width: 100%; aspect-ratio: 4/4; position: relative; background: #f8f9fa; border-top: 1px solid #eee; border-bottom: 1px solid #eee; display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }\n.post-image-container::-webkit-scrollbar { display: none; }\n.photo-mock { flex: 0 0 100%; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; padding: 20px; text-align: center; scroll-snap-align: start; position: relative; }\n.photo-text { color: #555; font-size: 14px; font-weight: 500; line-height: 1.5; }\n.photo-counter { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); color: #fff; font-size: 11px; padding: 3px 8px; border-radius: 12px; }\n.post-actions { display: flex; align-items: center; padding: 10px 14px 6px; }\n.heart-active { width: 24px; height: 24px; fill: #ff3040; }\n.likes-count { padding: 0 14px; font-size: 13px; font-weight: 700; margin-bottom: 5px; }\n.caption { padding: 0 14px; font-size: 13px; line-height: 1.48; margin-bottom: 8px; white-space: pre-wrap; }\n.caption .username { display: inline; margin-right: 4px; }\n.comments-list { padding: 0 14px; display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }\n.comment-item { display: flex; justify-content: space-between; align-items: flex-start; }\n.comment-left { display: flex; gap: 10px; flex: 1; }\n.comment-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: 700; color: #fff; font-size: 13px; }\n.comment-body { flex: 1; }\n.comment-user-text { font-size: 12px; line-height: 1.45; word-break: break-word; }\n.comment-user-text .username { display: inline-flex; align-items: center; font-weight: 700; margin-right: 5px; font-size: 12px; }\n.comment-like-icon { width: 13px; height: 13px; fill: none; stroke: var(--ins-sub); stroke-width: 2; cursor: pointer; }\n.comment-like-icon.liked { fill: #ff3040; stroke: none; }\n\n/* X / Twitter */\n.tw-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: rgba(255,255,255,0.92); backdrop-filter: blur(10px); z-index: 20; border-bottom: 1px solid #eff3f4; min-height: 52px; }\n.tw-logo { font-size: 22px; color: #0f1419; font-weight: 800; }\n.tweet-item { padding: 12px 14px; border-bottom: 1px solid #eff3f4; display: flex; gap: 10px; cursor: pointer; }\n.tweet-item:active { background: #f7f9f9; }\n.tw-avatar { width: 42px; height: 42px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: 700; color: #fff; font-size: 16px; }\n.tw-content { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.tw-user-info { display: flex; align-items: center; gap: 4px; font-size: 13.5px; flex-wrap: wrap; }\n.tw-name { font-weight: 700; color: #0f1419; }\n.tw-handle { color: #536471; font-size: 12px; }\n.tw-text { font-size: 13.5px; color: #0f1419; line-height: 1.5; white-space: pre-wrap; word-break: break-word; }\n.tw-actions { display: flex; justify-content: space-between; margin-top: 6px; color: #536471; font-size: 12px; max-width: 260px; }\n\n/* TikTok */\n.tk-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: var(--tk-black); z-index: 20; min-height: 52px; color: #fff; }\n.tk-logo { font-size: 18px; font-weight: 800; letter-spacing: 0.8px; }\n.tk-feed { background: var(--tk-black); color: #fff; }\n.tk-video-item { position: relative; width: 100%; height: 500px; background: #111; border-bottom: 1px solid #2b2b2b; display: flex; justify-content: center; align-items: center; overflow: hidden; cursor: pointer; }\n.tk-video-mock { width: 100%; height: 100%; background: linear-gradient(160deg, #181818, #2c2c2c); display: flex; justify-content: center; align-items: center; padding: 24px; text-align: center; }\n.tk-video-desc { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.85); line-height: 1.5; }\n.tk-overlay { position: absolute; bottom: 0; left: 0; width: 100%; padding: 18px 58px 18px 14px; background: linear-gradient(transparent, rgba(0,0,0,0.88)); display: flex; flex-direction: column; gap: 6px; }\n.tk-user { font-size: 14.5px; font-weight: 700; display: flex; align-items: center; gap: 5px; }\n.tk-caption { font-size: 13px; line-height: 1.45; }\n.tk-side-actions { position: absolute; right: 10px; bottom: 18px; display: flex; flex-direction: column; gap: 16px; align-items: center; }\n.tk-action-icon { width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,0.14); display: flex; justify-content: center; align-items: center; font-size: 18px; }\n.tk-action-text { font-size: 11px; font-weight: 700; margin-top: 3px; text-align: center; }\n\n/* YouTube */\n.yt-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: #fff; z-index: 20; border-bottom: 1px solid #eee; min-height: 52px; color: #111; }\n.yt-logo { font-size: 18px; font-weight: 800; color: var(--yt-red); display: flex; align-items: center; gap: 5px; }\n.yt-logo::before { content: '▶'; font-size: 13px; background: var(--yt-red); color: #fff; padding: 2px 6px; border-radius: 5px; }\n.yt-video-item { border-bottom: 6px solid #f4f4f4; cursor: pointer; background: #fff; }\n.yt-thumbnail { width: 100%; aspect-ratio: 16/9; background: linear-gradient(135deg, #1f1f1f, #383838); color: #fff; display: flex; justify-content: center; align-items: center; padding: 18px; text-align: center; position: relative; font-size: 14px; font-weight: 600; }\n.yt-duration { position: absolute; right: 8px; bottom: 8px; background: rgba(0,0,0,0.8); color: #fff; font-size: 11px; padding: 2px 6px; border-radius: 4px; }\n.yt-info { display: flex; gap: 10px; padding: 12px 14px; }\n.yt-channel-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; }\n.yt-meta { flex: 1; min-width: 0; }\n.yt-title { font-size: 13.5px; font-weight: 700; color: #111; line-height: 1.4; margin-bottom: 4px; }\n.yt-sub { font-size: 11.5px; color: #606060; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }\n.yt-comment-item { display: flex; gap: 10px; padding: 10px 14px; border-bottom: 1px solid #f4f4f4; }\n.yt-comment-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; color: #fff; font-weight: 700; font-size: 12px; }\n.yt-comment-main { flex: 1; min-width: 0; }\n.yt-comment-user { font-size: 11.5px; font-weight: 700; color: #333; margin-bottom: 3px; display: flex; align-items: center; }\n.yt-comment-text { font-size: 12.5px; color: #111; line-height: 1.45; }\n\n/* 双语显示 */\n.bilingual, .foreign-text, .cn-translation { max-width: 100%; overflow-wrap: anywhere; word-break: break-word; white-space: pre-wrap; }\n.cn-translation { margin-left: 4px; color: #777; font-weight: 400; }\n.tk-feed .cn-translation { color: rgba(255,255,255,0.72); }\n\n/* 社交详情页 */\n.social-detail { display: none; background: #fff; position: absolute; top: 52px; left: 0; width: 100%; height: calc(100% - 52px); overflow-y: auto; z-index: 15; }\n.social-detail.active { display: block; }\n\n/* 设置页 (顶部固定双排分类导航 + 独立滚动内容区) */\n#settings-page { background: #f6f7fb; overflow: hidden !important; }\n.set-header { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; box-shadow: none; flex-shrink: 0; position: relative; }\n.set-tabs {\n    display: flex;\n    flex-wrap: wrap;\n    background: #fff;\n    border-bottom: 1px solid #e6e9f2;\n    padding: 6px 8px;\n    gap: 5px;\n    flex-shrink: 0;\n    z-index: 18;\n}\n.set-tab-btn {\n    flex: 1 1 30%;\n    border: 1px solid #eef0f6;\n    background: #fafbfe;\n    padding: 6px 4px;\n    border-radius: 9px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #555;\n    cursor: pointer;\n    text-align: center;\n    white-space: nowrap;\n    transition: all 0.15s ease;\n}\n.set-tab-btn.active {\n    background: linear-gradient(135deg, rgba(102, 126, 234, 0.16), rgba(118, 75, 162, 0.16));\n    border-color: rgba(118, 75, 162, 0.35);\n    color: #5b3cc4;\n}\n.set-body { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; padding-bottom: 36px; }\n.set-body::-webkit-scrollbar { display: none; }\n.set-tab-panel { display: none; flex-direction: column; gap: 12px; }\n.set-tab-panel.active { display: flex; }\n\n.set-card { background: #fff; border-radius: 16px; padding: 14px; box-shadow: 0 2px 10px rgba(0,0,0,0.04); border: 1px solid #eceef5; display: flex; flex-direction: column; gap: 10px; }\n.set-card-title { font-size: 13.5px; font-weight: 800; color: #222; display: flex; align-items: center; justify-content: space-between; }\n.set-field { display: flex; flex-direction: column; gap: 4px; }\n.set-label { font-size: 11.5px; font-weight: 700; color: #555; }\n.set-input, .set-select, .set-textarea {\n    width: 100%; border: 1px solid #dcdfe8; border-radius: 10px;\n    padding: 8px 10px; font-size: 12.5px; color: #111; background: #fafbfe; outline: none;\n}\n.set-input:focus, .set-select:focus, .set-textarea:focus { border-color: #764ba2; background: #fff; }\n.set-textarea { min-height: 150px; resize: vertical; line-height: 1.5; font-family: monospace; font-size: 11.5px; }\n.set-row { display: flex; gap: 8px; align-items: center; }\n.set-row > * { flex: 1; }\n.set-btn {\n    border: none; border-radius: 10px; padding: 8px 11px;\n    font-size: 12px; font-weight: 700; cursor: pointer;\n    background: #eef0f8; color: #333; transition: opacity 0.15s;\n}\n.set-btn:hover { opacity: 0.88; }\n.set-btn.primary { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; }\n.set-btn.pink { background: linear-gradient(135deg, #ff758c, #ff7eb3); color: #fff; }\n.set-btn.danger { background: #ffecee; color: #d63031; }\n.set-switch-row { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; font-weight: 600; color: #222; padding: 3px 0; }\n.set-mod-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\n.set-mod-item {\n    display: flex; align-items: center; gap: 7px;\n    padding: 7px 9px; border-radius: 10px; background: #f8f9fc; border: 1px solid #e6e9f2;\n    font-size: 12px; font-weight: 600; color: #222; cursor: pointer;\n}\n.set-note { font-size: 11.5px; color: #666; line-height: 1.45; background: #f8f9fc; padding: 8px 10px; border-radius: 10px; }\n.empty-placeholder { padding: 48px 20px; text-align: center; color: #888; font-size: 13px; line-height: 1.6; }\n\n/* 壁纸预览与表情包网格 */\n.wp-preview-box {\n    width: 100%;\n    height: 92px;\n    border-radius: 12px;\n    background-image: var(--desktop-bg);\n    background-size: cover;\n    background-position: center;\n    border: 1px solid #dcdfe8;\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    align-items: flex-end;\n    padding: 6px 10px;\n}\n.wp-preview-tag {\n    font-size: 10.5px;\n    font-weight: 700;\n    color: #fff;\n    background: rgba(0, 0, 0, 0.52);\n    padding: 2px 8px;\n    border-radius: 999px;\n}\n.sticker-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    grid-auto-rows: max-content;\n    align-items: start;\n    align-content: start;\n    gap: 8px;\n    max-height: 300px;\n    overflow-y: auto;\n    overflow-x: hidden;\n    padding-right: 2px;\n}\n.stk-group-bar {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 5px;\n    align-items: center;\n}\n.stk-group-pill {\n    cursor: pointer;\n    font-size: 11px;\n    font-weight: 700;\n    padding: 4px 9px;\n    border-radius: 999px;\n    border: 1px solid #dcdfe8;\n    background: #f6f7fb;\n    color: #555;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    transition: all 0.15s ease;\n    user-select: none;\n}\n.stk-group-pill.active {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: #fff;\n    border-color: transparent;\n}\n.stk-group-pill.disabled-grp {\n    opacity: 0.62;\n}\n.stk-group-pill.add-btn {\n    background: rgba(255, 117, 140, 0.14);\n    border-color: rgba(255, 117, 140, 0.4);\n    color: #d63b5c;\n}\n.stk-group-ctrl-box {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 11px;\n    padding: 8px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n}\n.sticker-card {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 10px;\n    padding: 24px 6px 7px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    position: relative;\n    min-width: 0;\n    min-height: 112px;\n    height: auto;\n    transition: opacity 0.15s ease;\n}\n.sticker-edit-btn {\n    position: absolute;\n    top: 3px;\n    right: 24px;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(102, 126, 234, 0.85);\n    color: #fff;\n    font-size: 9.5px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.sticker-card-name.editable {\n    cursor: pointer;\n    border-bottom: 1px dashed rgba(118, 75, 162, 0.35);\n    padding-bottom: 1px;\n}\n.sticker-card.stk-disabled {\n    opacity: 0.45;\n}\n.sticker-check-btn {\n    position: absolute;\n    top: 3px;\n    left: 3px;\n    width: 18px;\n    height: 18px;\n    border-radius: 5px;\n    border: 1px solid #cfd4e2;\n    background: #fff;\n    color: #764ba2;\n    font-size: 11px;\n    font-weight: 800;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.sticker-check-btn.checked {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    border-color: transparent;\n    color: #fff;\n}\n.sticker-group-tag {\n    font-size: 9.5px;\n    color: #764ba2;\n    background: rgba(118, 75, 162, 0.10);\n    padding: 2px 6px;\n    border-radius: 999px;\n    max-width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    cursor: pointer;\n}\n.sticker-card.batch-selected {\n    border-color: #ff758c !important;\n    box-shadow: 0 0 0 2px rgba(255, 117, 140, 0.35);\n    background: rgba(255, 117, 140, 0.08);\n}\n.stk-batch-bar {\n    background: rgba(255, 117, 140, 0.10);\n    border: 1px solid rgba(255, 117, 140, 0.35);\n    border-radius: 11px;\n    padding: 8px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n}\n.stk-collapsed-hint {\n    padding: 16px 12px;\n    text-align: center;\n    font-size: 11.5px;\n    color: #666;\n    background: #f8f9fc;\n    border: 1px dashed #d6dae8;\n    border-radius: 12px;\n    line-height: 1.5;\n}\n.sticker-card img {\n    width: 60px;\n    height: 60px;\n    flex-shrink: 0;\n    object-fit: contain;\n    border-radius: 7px;\n    display: block;\n}\n.sticker-card-name {\n    font-size: 10.5px;\n    color: #333;\n    font-weight: 600;\n    text-align: center;\n    width: 100%;\n    flex-shrink: 0;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.sticker-del-btn {\n    position: absolute;\n    top: 3px;\n    right: 3px;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(255, 59, 48, 0.85);\n    color: #fff;\n    font-size: 10px;\n    line-height: 1;\n    cursor: pointer;\n}\n\n/* 生成内容侧重弹窗（不改动底层规则） */\n.s26-dir-overlay {\n    position: absolute;\n    inset: 0;\n    background: rgba(15, 18, 28, 0.52);\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px);\n    z-index: 90;\n    display: none;\n    align-items: flex-start;\n    justify-content: center;\n    padding: 48px 12px 12px;\n    overflow-y: auto;\n}\n.s26-dir-overlay.open {\n    display: flex;\n}\n.s26-dir-box {\n    width: 100%;\n    background: rgba(255, 255, 255, 0.96);\n    border: 1px solid rgba(255, 183, 197, 0.75);\n    border-radius: 18px;\n    padding: 14px;\n    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n}\n.s26-dir-title {\n    font-size: 14px;\n    font-weight: 800;\n    color: #222;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n.s26-dir-sub {\n    font-size: 11px;\n    color: #666;\n    line-height: 1.4;\n    background: #f6f7fb;\n    padding: 6px 9px;\n    border-radius: 9px;\n}\n.s26-dir-details {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 10px;\n    padding: 7px 9px;\n}\n.s26-dir-details summary {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #5b3cc4;\n    cursor: pointer;\n    user-select: none;\n}\n.s26-dir-perapp-list {\n    margin-top: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    max-height: 175px;\n    overflow-y: auto;\n}\n.s26-dir-perapp-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.s26-dir-perapp-tag {\n    flex: 0 0 62px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #444;\n    text-align: right;\n}\n.s26-cont-panel {\n    margin-top: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n.s26-cont-top-checks {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 8px 12px;\n    align-items: center;\n}\n.s26-cont-check-lbl {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #333;\n    cursor: pointer;\n    user-select: none;\n}\n.s26-cont-subsec {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    background: #fff;\n    border: 1px solid #e6e9f2;\n    border-radius: 9px;\n    padding: 7px 8px;\n}\n.s26-cont-subhead {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    font-size: 11px;\n    font-weight: 800;\n    color: #444;\n}\n.s26-cont-mini-btn {\n    border: 1px solid #dcdfe8;\n    background: #f5f6fb;\n    color: #555;\n    border-radius: 6px;\n    padding: 2px 6px;\n    font-size: 10px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.s26-cont-list {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    max-height: 120px;\n    overflow-y: auto;\n}\n.s26-cont-item {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    padding: 4px 6px;\n    border-radius: 7px;\n    background: #f8f9fc;\n    border: 1px solid #eef0f6;\n    font-size: 11px;\n    color: #222;\n    cursor: pointer;\n    line-height: 1.35;\n}\n.s26-cont-item input[type=\"checkbox\"] {\n    margin-top: 2px;\n    flex-shrink: 0;\n}\n.s26-cont-item-body {\n    min-width: 0;\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    gap: 1px;\n}\n.s26-cont-item-title {\n    font-weight: 700;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-cont-item-sub {\n    font-size: 10px;\n    color: #666;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-cont-plat-tag {\n    display: inline-block;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 0 5px;\n    border-radius: 4px;\n    background: rgba(102, 126, 234, 0.14);\n    color: #5b3cc4;\n    margin-right: 4px;\n}\n.s26-cont-star {\n    display: inline-block;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 0 4px;\n    border-radius: 4px;\n    background: rgba(255, 117, 140, 0.16);\n    color: #d63b5c;\n    margin-left: 4px;\n}\n.s26-cont-empty {\n    font-size: 10.5px;\n    color: #888;\n    text-align: center;\n    padding: 6px 4px;\n}\n\n.qc-theme-btn {\n    width: 30px;\n    height: 30px;\n    flex-shrink: 0;\n    border-radius: 50%;\n    border: 1px solid rgba(255, 255, 255, 0.65);\n    background: rgba(255, 255, 255, 0.55);\n    font-size: 14px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: transform 0.12s ease, background 0.15s ease;\n}\n.qc-theme-btn:active { transform: scale(0.92); }\n.qc-history-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    background: rgba(255, 255, 255, 0.52);\n    padding: 5px 8px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #333;\n}\n.qc-hist-btn { color: #444; border-color: rgba(0, 0, 0, 0.18); }\n.set-accent-badge { font-size: 11px; color: #764ba2; font-weight: 700; }\n.tw-detail-actions { margin-top: 12px; border-top: 1px solid #eff3f4; border-bottom: 1px solid #eff3f4; padding: 8px 0; max-width: 100%; }\n.yt-detail-meta-box { padding: 14px; border-bottom: 1px solid #eee; }\n.ins-feed-card { border-bottom: 1px solid #eee; padding-bottom: 8px; }\n\n/* =========================================================\n   🌙 夜间护眼模式 (Comfortable Eye-Care Dark Theme)\n   ========================================================= */\nbody.dark-mode .s26-ultra {\n    background-color: #14161e;\n}\nbody.dark-mode .s26-ultra::before {\n    content: '';\n    position: absolute;\n    inset: 0;\n    background: rgba(11, 13, 21, 0.34);\n    pointer-events: none;\n    z-index: 1;\n}\nbody.dark-mode .status-bar {\n    background: linear-gradient(135deg, rgba(44, 35, 58, 0.95), rgba(27, 38, 60, 0.95), rgba(42, 33, 52, 0.95));\n    border-bottom-color: rgba(255, 255, 255, 0.10);\n}\nbody.dark-mode .clock-container {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.16);\n}\nbody.dark-mode .app-page,\nbody.dark-mode .forum-detail,\nbody.dark-mode .social-detail {\n    background: #161822;\n    color: #e6e8f0;\n}\nbody.dark-mode .screen-content {\n    background: transparent;\n}\nbody.dark-mode .widget-calendar,\nbody.dark-mode .quick-control-card {\n    background: rgba(23, 26, 37, 0.76);\n    border-color: rgba(255, 255, 255, 0.12);\n    color: #e6e8f0;\n    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\nbody.dark-mode .cal-header { color: #ff7e8e; }\nbody.dark-mode .cal-date { color: #f2f4fa; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5); }\nbody.dark-mode .cal-event {\n    background: rgba(255, 255, 255, 0.06);\n    color: #dce0ec;\n    border-left-color: #ff7e8e;\n}\nbody.dark-mode .cal-event-time { color: #f4f6fc; }\nbody.dark-mode .cal-regen-btn {\n    background: rgba(255, 255, 255, 0.08);\n    border-color: rgba(255, 126, 142, 0.30);\n    color: #ff8c9b;\n}\nbody.dark-mode .app-badge { border-color: #161822; }\nbody.dark-mode .icon-pn { background: #232738; color: #ff5c5c; border-color: #32374d; }\nbody.dark-mode .icon-yt { background: #232738; color: #ff4d4d; }\nbody.dark-mode .qc-status {\n    background: rgba(255, 255, 255, 0.08);\n    color: #e2e6f0;\n}\nbody.dark-mode .qc-dock-title { color: #eef0f6; }\nbody.dark-mode .qc-dock-pill-info { background: rgba(255, 255, 255, 0.10); color: #cfd5e6; }\nbody.dark-mode .qc-dock-chevron { color: #b8bfd4; }\nbody.dark-mode .qc-del-round-btn {\n    background: rgba(214, 48, 49, 0.20);\n    border-color: rgba(255, 110, 110, 0.32);\n    color: #ff8c8c;\n}\nbody.dark-mode .qc-reroll-round-btn {\n    background: rgba(255, 255, 255, 0.08);\n    border-color: rgba(255, 126, 142, 0.32);\n    color: #ff94a8;\n}\nbody.dark-mode .qc-theme-btn {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.18);\n}\nbody.dark-mode .qc-history-bar {\n    background: rgba(255, 255, 255, 0.07);\n    color: #d5d9e6;\n}\nbody.dark-mode .qc-hist-btn {\n    color: #d5d9e6;\n    border-color: rgba(255, 255, 255, 0.16);\n}\nbody.dark-mode .qc-mod-toggle-bar {\n    background: rgba(255, 255, 255, 0.07);\n    color: #d5d9e6;\n}\nbody.dark-mode .qc-mod-toggle-bar:active { background: rgba(255, 255, 255, 0.13); }\nbody.dark-mode .qc-mod-arrow { color: #9ea6be; }\nbody.dark-mode .qc-chip {\n    background: rgba(255, 255, 255, 0.07);\n    border-color: rgba(255, 255, 255, 0.14);\n    color: #b8bfd4;\n}\nbody.dark-mode .qc-chip.active {\n    background: linear-gradient(135deg, rgba(235, 108, 134, 0.88), rgba(124, 148, 232, 0.88));\n    color: #fff;\n    border-color: rgba(255, 255, 255, 0.35);\n}\n\n/* 论坛通用 & Theqoo & Pann 夜间模式 */\nbody.dark-mode .post-item,\nbody.dark-mode .post-body,\nbody.dark-mode .comment,\nbody.dark-mode .detail-back {\n    border-bottom-color: #252938;\n}\nbody.dark-mode .post-title,\nbody.dark-mode .post-body,\nbody.dark-mode .c-text {\n    color: #e4e7f0;\n}\nbody.dark-mode .post-meta,\nbody.dark-mode .c-header,\nbody.dark-mode .c-actions {\n    color: #8f97b0;\n}\nbody.dark-mode .detail-back {\n    background: #1a1d29;\n    color: #d8dceb;\n}\nbody.dark-mode .comment-section { background: #12141c; }\nbody.dark-mode .comment-section-title { background: rgba(255, 255, 255, 0.06); }\nbody.dark-mode .hot-tag {\n    color: #ff6b7a;\n    border-color: rgba(255, 107, 122, 0.38);\n    background: rgba(255, 107, 122, 0.10);\n}\nbody.dark-mode .theqoo-header { background: #1e3f73; }\nbody.dark-mode .pann-header {\n    background: #1a1d29;\n    border-bottom-color: #d63636;\n    color: #eef0f6;\n}\nbody.dark-mode .pn-logo { color: #ff5c5c; }\nbody.dark-mode .pn-sub { color: #9aa1b8; }\n\n/* KakaoTalk 夜间模式 */\nbody.dark-mode #kt-page,\nbody.dark-mode .kt-home,\nbody.dark-mode .kt-detail,\nbody.dark-mode .kt-chat-list,\nbody.dark-mode .kt-chat-row {\n    background: #161822;\n}\nbody.dark-mode .kt-chat-row { border-bottom-color: #242838; }\nbody.dark-mode .kt-chat-row:active { background: #1f2332; }\nbody.dark-mode .kt-home-header,\nbody.dark-mode .kt-detail-header {\n    background: #212433;\n    color: #f0f2f8;\n    border-bottom: 1px solid #2c3044;\n    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);\n}\nbody.dark-mode .kt-home-back,\nbody.dark-mode .kt-detail-back,\nbody.dark-mode .kt-home-title,\nbody.dark-mode .kt-group-name,\nbody.dark-mode .kt-chat-name {\n    color: #eef0f6;\n}\nbody.dark-mode .kt-tab { color: #848ca6; }\nbody.dark-mode .kt-tab.active { color: #f5d90a; }\nbody.dark-mode .kt-tab.active::after { background: #f5d90a; }\nbody.dark-mode .kt-chat-preview,\nbody.dark-mode .kt-chat-time,\nbody.dark-mode .kt-group-count,\nbody.dark-mode .kt-group-sub,\nbody.dark-mode .kt-list-empty {\n    color: #939bb4;\n}\nbody.dark-mode .kt-unread {\n    background: #e5c917;\n    color: #19170c;\n}\nbody.dark-mode .kt-chat-area { background: #12151f; }\nbody.dark-mode .kt-name { color: #9fa8c2; }\nbody.dark-mode .kt-time { color: #78829c; }\nbody.dark-mode .kt-bubble {\n    background: #242838;\n    color: #eceef5;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.24);\n}\nbody.dark-mode .kt-msg.me .kt-bubble {\n    background: #d8bd16;\n    color: #19170c;\n}\nbody.dark-mode .kt-msg.me .kt-bubble .cn-translation {\n    color: rgba(25, 23, 12, 0.72);\n}\nbody.dark-mode .kt-input-area {\n    background: #1a1d29;\n    border-top-color: #272b3c;\n}\nbody.dark-mode .kt-input {\n    background: #242838;\n    color: #eef0f6;\n}\nbody.dark-mode .kt-send-btn {\n    background: #e5c917;\n    color: #19170c;\n}\n\n/* Instagram / X / YouTube / 双语 夜间模式 */\nbody.dark-mode .ins-header {\n    background: #161822;\n    border-bottom-color: #252938;\n}\nbody.dark-mode .ins-logo,\nbody.dark-mode .username,\nbody.dark-mode .likes-count,\nbody.dark-mode .caption,\nbody.dark-mode .comment-user-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .location { color: #9098b2; }\nbody.dark-mode .story-ring img { border-color: #161822; }\nbody.dark-mode .post-image-container {\n    background: #1d202e;\n    border-color: #252938;\n}\nbody.dark-mode .photo-text { color: #c4cadb; }\nbody.dark-mode .ins-feed-card { border-bottom-color: #252938; }\nbody.dark-mode .tw-header {\n    background: rgba(22, 24, 34, 0.92);\n    border-bottom-color: #252938;\n}\nbody.dark-mode .tw-logo,\nbody.dark-mode .tw-name,\nbody.dark-mode .tw-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .tw-handle,\nbody.dark-mode .tw-actions {\n    color: #8c94ac;\n}\nbody.dark-mode .tweet-item { border-bottom-color: #252938; }\nbody.dark-mode .tweet-item:active { background: #1c1f2c; }\nbody.dark-mode .tw-detail-actions { border-color: #252938; }\nbody.dark-mode .yt-header {\n    background: #161822;\n    border-bottom-color: #252938;\n    color: #eef0f6;\n}\nbody.dark-mode .yt-video-item {\n    background: #161822;\n    border-bottom-color: #10121a;\n}\nbody.dark-mode .yt-title,\nbody.dark-mode .yt-comment-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .yt-sub { color: #9098b2; }\nbody.dark-mode .yt-comment-user { color: #c2c8da; }\nbody.dark-mode .yt-comment-item,\nbody.dark-mode .yt-detail-meta-box {\n    border-bottom-color: #252938;\n}\nbody.dark-mode .cn-translation { color: #8b93ad; }\nbody.dark-mode .tk-feed .cn-translation { color: rgba(255, 255, 255, 0.72); }\n\n/* 设置中心 & 内容偏好弹窗 夜间模式 */\nbody.dark-mode #settings-page { background: #13151e; }\nbody.dark-mode .set-header { background: linear-gradient(135deg, #384275, #472d66); }\nbody.dark-mode .set-tabs {\n    background: #191c28;\n    border-bottom-color: #272b3d;\n}\nbody.dark-mode .set-tab-btn {\n    background: #202434;\n    border-color: #2c3146;\n    color: #adb5ca;\n}\nbody.dark-mode .set-tab-btn.active {\n    background: linear-gradient(135deg, rgba(118, 138, 240, 0.24), rgba(145, 98, 198, 0.24));\n    border-color: rgba(155, 120, 215, 0.45);\n    color: #d6c5ff;\n}\nbody.dark-mode .set-card {\n    background: #1b1e2b;\n    border-color: #282d40;\n    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.24);\n}\nbody.dark-mode .set-card-title,\nbody.dark-mode .set-switch-row {\n    color: #eef0f6;\n}\nbody.dark-mode .set-accent-badge { color: #c7b0ff; }\nbody.dark-mode .set-label { color: #a4acc2; }\nbody.dark-mode .set-input,\nbody.dark-mode .set-select,\nbody.dark-mode .set-textarea {\n    background: #232738;\n    border-color: #32374e;\n    color: #eef0f6;\n}\nbody.dark-mode .set-input:focus,\nbody.dark-mode .set-select:focus,\nbody.dark-mode .set-textarea:focus {\n    border-color: #9b78d7;\n    background: #282d40;\n}\nbody.dark-mode .set-btn {\n    background: #282d40;\n    color: #dce0ec;\n}\nbody.dark-mode .set-btn.primary { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; }\nbody.dark-mode .set-btn.pink { background: linear-gradient(135deg, #e0637a, #d96b9e); color: #fff; }\nbody.dark-mode .set-btn.danger { background: rgba(214, 48, 49, 0.18); color: #ff8080; }\nbody.dark-mode .set-mod-item {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .set-note,\nbody.dark-mode .sticker-card {\n    background: #222636;\n    border-color: #30354b;\n    color: #adb5ca;\n}\nbody.dark-mode .sticker-card-name { color: #d5d9e8; }\nbody.dark-mode .sticker-card-name.editable { border-bottom-color: rgba(199, 176, 255, 0.4); }\nbody.dark-mode .stk-group-pill { background: #222636; border-color: #32374e; color: #b8bfd4; }\nbody.dark-mode .stk-group-pill.active { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; border-color: transparent; }\nbody.dark-mode .stk-group-pill.add-btn { background: rgba(235, 108, 134, 0.16); border-color: rgba(235, 108, 134, 0.35); color: #ff8ca0; }\nbody.dark-mode .stk-group-ctrl-box { background: #222636; border-color: #30354b; }\nbody.dark-mode .sticker-check-btn { background: #1b1e2b; border-color: #3d435c; color: #c7b0ff; }\nbody.dark-mode .sticker-check-btn.checked { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; }\nbody.dark-mode .sticker-group-tag { color: #c7b0ff; background: rgba(168, 130, 220, 0.16); }\nbody.dark-mode .sticker-card.batch-selected { background: rgba(235, 108, 134, 0.16); }\nbody.dark-mode .stk-batch-bar { background: rgba(235, 108, 134, 0.12); border-color: rgba(235, 108, 134, 0.32); }\nbody.dark-mode .stk-collapsed-hint { background: #222636; border-color: #353b52; color: #9ea6be; }\nbody.dark-mode .wp-preview-box { border-color: #32374e; }\nbody.dark-mode .s26-dir-box {\n    background: rgba(26, 29, 42, 0.97);\n    border-color: rgba(168, 130, 220, 0.36);\n}\nbody.dark-mode .s26-dir-title { color: #eef0f6; }\nbody.dark-mode .s26-dir-sub,\nbody.dark-mode .s26-dir-details {\n    background: #222636;\n    border-color: #30354b;\n    color: #adb5ca;\n}\nbody.dark-mode .s26-dir-details summary { color: #c7b0ff; }\nbody.dark-mode .s26-dir-perapp-tag { color: #c4cadb; }\nbody.dark-mode .s26-cont-check-lbl { color: #dce0ec; }\nbody.dark-mode .s26-cont-subsec { background: #1b1e2b; border-color: #2c3146; }\nbody.dark-mode .s26-cont-subhead { color: #d5d9e8; }\nbody.dark-mode .s26-cont-mini-btn { background: #262b3d; border-color: #383e56; color: #c4cadb; }\nbody.dark-mode .s26-cont-item { background: #232738; border-color: #30354b; color: #e4e7f2; }\nbody.dark-mode .s26-cont-item-sub { color: #969eb8; }\nbody.dark-mode .s26-cont-plat-tag { background: rgba(155, 120, 215, 0.24); color: #d6c5ff; }\nbody.dark-mode .s26-cont-star { background: rgba(235, 108, 134, 0.24); color: #ff9ab0; }\n\n/* 手机机身配色自定义（仅作用于顶部状态栏与手机外边框，绝不改动任何 App 样式及昼夜模式） */\n.shell-preset-grid {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 6px;\n}\n.shell-preset-btn {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    padding: 6px 8px;\n    border-radius: 10px;\n    border: 1px solid #e2e5f0;\n    background: #fafbfe;\n    color: #222;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    text-align: left;\n    transition: border-color 0.15s, transform 0.1s;\n}\n.shell-preset-btn:active { transform: scale(0.97); }\n.shell-preset-btn.active {\n    border-color: #764ba2;\n    box-shadow: 0 0 0 1.5px rgba(118, 75, 162, 0.25);\n}\n.shell-swatch {\n    width: 20px;\n    height: 20px;\n    border-radius: 6px;\n    flex-shrink: 0;\n    border: 2px solid #ccc;\n}\n.shell-color-row {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 8px;\n}\n.shell-color-box {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    align-items: stretch;\n}\n.shell-color-input {\n    width: 100%;\n    height: 34px;\n    border: 1px solid #dcdfe8;\n    border-radius: 9px;\n    padding: 2px 3px;\n    background: #fff;\n    cursor: pointer;\n}\nbody.dark-mode .shell-preset-btn {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .shell-preset-btn.active {\n    border-color: #b794f4;\n    box-shadow: 0 0 0 1.5px rgba(183, 148, 244, 0.28);\n}\nbody.dark-mode .shell-color-input {\n    background: #232738;\n    border-color: #32374e;\n}\n\n/* 自定义机身顶栏生效规则（边框由宿主单层容器渲染，零圆角白边；支持透明度与底部分割线自定义） */\nbody.custom-shell .status-bar,\nbody.custom-shell.dark-mode .status-bar {\n    background: var(--custom-status-bg) !important;\n    background-size: 200% 200% !important;\n    backdrop-filter: var(--custom-status-blur, blur(14px)) !important;\n    -webkit-backdrop-filter: var(--custom-status-blur, blur(14px)) !important;\n    border-bottom: var(--custom-status-divider, 1px solid rgba(255,255,255,0.42)) !important;\n}\n.shell-range-row {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n.shell-range-input {\n    flex: 1;\n    accent-color: #764ba2;\n    cursor: pointer;\n}\n.shell-range-val {\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #764ba2;\n    min-width: 38px;\n    text-align: right;\n}\nbody.dark-mode .shell-range-val { color: #c7b0ff; }\n\n/* 📅 日程与备忘小组件点缀色自定义（标题+图标、左侧竖线、刷新按钮；不影响其他任何 App） */\n.cal-icon-svg {\n    width: 14px;\n    height: 14px;\n    flex-shrink: 0;\n    display: inline-block;\n}\n.cal-regen-svg {\n    width: 12px;\n    height: 12px;\n    flex-shrink: 0;\n    display: inline-block;\n    vertical-align: -1.5px;\n}\nbody.custom-cal-accent .widget-calendar .cal-header,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-header {\n    color: var(--custom-cal-accent) !important;\n}\nbody.custom-cal-accent .widget-calendar .cal-event,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-event {\n    border-left-color: var(--custom-cal-accent) !important;\n}\nbody.custom-cal-accent .widget-calendar .cal-regen-btn,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-regen-btn {\n    color: var(--custom-cal-accent) !important;\n    border-color: var(--custom-cal-accent-border) !important;\n}\n.cal-swatch-grid {\n    display: grid;\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 6px;\n}\n.cal-swatch-btn {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    padding: 5px 6px;\n    border-radius: 9px;\n    border: 1px solid #e2e5f0;\n    background: #fafbfe;\n    color: #333;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: border-color 0.15s, transform 0.1s;\n}\n.cal-swatch-btn:active { transform: scale(0.96); }\n.cal-swatch-btn.active {\n    border-color: #764ba2;\n    box-shadow: 0 0 0 1.5px rgba(118, 75, 162, 0.25);\n}\n.cal-swatch-dot {\n    width: 11px;\n    height: 11px;\n    border-radius: 50%;\n    flex-shrink: 0;\n    border: 1px solid rgba(0, 0, 0, 0.12);\n}\nbody.dark-mode .cal-swatch-btn {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .cal-swatch-btn.active {\n    border-color: #b794f4;\n    box-shadow: 0 0 0 1.5px rgba(183, 148, 244, 0.28);\n}\n\n/* ⚠️ 危险操作区 · 恢复出厂设置 */\n.set-danger-card {\n    background: #fff7f7 !important;\n    border: 1.5px solid rgba(229, 57, 53, 0.34) !important;\n}\n.set-danger-card .set-card-title {\n    color: #c62828;\n}\n.set-danger-badge {\n    font-size: 10.5px;\n    font-weight: 800;\n    color: #fff;\n    background: linear-gradient(135deg, #e53935, #c62828);\n    padding: 2px 8px;\n    border-radius: 999px;\n    letter-spacing: 0.3px;\n}\n.factory-warn-list {\n    margin: 0;\n    padding-left: 16px;\n    font-size: 11px;\n    line-height: 1.55;\n    color: #7f2323;\n}\n.factory-safe-tip {\n    font-size: 10.5px;\n    color: #666;\n    line-height: 1.45;\n}\n.factory-confirm-box {\n    display: none;\n    flex-direction: column;\n    gap: 8px;\n    padding: 10px;\n    border-radius: 10px;\n    background: rgba(229, 57, 53, 0.07);\n    border: 1px dashed rgba(229, 57, 53, 0.45);\n}\n.factory-confirm-box.open {\n    display: flex;\n}\n.factory-confirm-check {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #b71c1c;\n    cursor: pointer;\n    line-height: 1.4;\n}\n.factory-confirm-check input[type=\"checkbox\"] {\n    margin-top: 2px;\n    flex-shrink: 0;\n}\n.set-btn.danger-solid {\n    background: linear-gradient(135deg, #e53935, #c62828);\n    color: #fff;\n    border-color: transparent;\n}\n.set-btn.danger-solid:disabled {\n    opacity: 0.42;\n    cursor: not-allowed;\n}\n.factory-status-msg {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #2e7d32;\n    line-height: 1.45;\n    display: none;\n}\nbody.dark-mode .set-danger-card {\n    background: rgba(66, 22, 26, 0.55) !important;\n    border-color: rgba(255, 107, 107, 0.38) !important;\n}\nbody.dark-mode .set-danger-card .set-card-title { color: #ff8a8a; }\nbody.dark-mode .factory-warn-list { color: #f2b8b8; }\nbody.dark-mode .factory-safe-tip { color: #a7b0c4; }\nbody.dark-mode .factory-confirm-box {\n    background: rgba(229, 57, 53, 0.14);\n    border-color: rgba(255, 107, 107, 0.45);\n}\nbody.dark-mode .factory-confirm-check { color: #ff9c9c; }\nbody.dark-mode .factory-status-msg { color: #81c784; }\nbody.custom-shell .clock-container,\nbody.custom-shell.dark-mode .clock-container {\n    background: var(--custom-status-pill-bg) !important;\n    border-color: var(--custom-status-border) !important;\n}\nbody.custom-shell .clock,\nbody.custom-shell.dark-mode .clock {\n    color: var(--custom-status-fg) !important;\n    text-shadow: var(--custom-status-shadow) !important;\n}\nbody.custom-shell .network-type,\nbody.custom-shell.dark-mode .network-type,\nbody.custom-shell .battery-text,\nbody.custom-shell.dark-mode .battery-text {\n    color: var(--custom-status-fg) !important;\n}\nbody.custom-shell .signal-icon span,\nbody.custom-shell.dark-mode .signal-icon span,\nbody.custom-shell .battery-icon::after,\nbody.custom-shell.dark-mode .battery-icon::after,\nbody.custom-shell .battery-level,\nbody.custom-shell.dark-mode .battery-level {\n    background: var(--custom-status-fg) !important;\n}\nbody.custom-shell .battery-icon,\nbody.custom-shell.dark-mode .battery-icon {\n    border-color: var(--custom-status-fg) !important;\n    background: var(--custom-status-pill-bg) !important;\n}\n</style>\n</head>\n<body>\n<div class=\"s26-ultra\">\n    <div class=\"camera-hole\"></div>\n    <div class=\"status-bar\">\n        <div class=\"clock-container\"><span class=\"clock\">12:00:00</span></div>\n        <div class=\"status-right\">\n            <div class=\"signal-icon\"><span></span><span></span><span></span><span></span></div>\n            <span class=\"network-type\">6G+</span>\n            <div class=\"battery-wrap\"><span class=\"battery-text\">100%</span><div class=\"battery-icon\"><div class=\"battery-level\"></div></div></div>\n        </div>\n    </div>\n\n    <div class=\"screen-content\">\n        <!-- 桌面 -->\n        <div id=\"desktop-page\" class=\"app-page active\">\n            <div id=\"desktop-widgets\"></div>\n\n            <div class=\"desktop-lower\">\n                <div class=\"desktop-apps\">\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tq-page')\">\n                    <div class=\"app-badge\" id=\"badge-tq\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tq\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z\"/></svg></div>\n                    <div class=\"app-name\">Theqoo</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('kt-page')\">\n                    <div class=\"app-badge\" id=\"badge-kt\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-kt\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3c-5.5 0-10 3.58-10 8 0 2.86 1.88 5.37 4.71 6.78-.19.72-.71 2.62-.81 3.03-.13.52.19.51.4.37.17-.11 2.66-1.81 3.74-2.54.63.09 1.29.14 1.96.14 5.5 0 10-3.58 10-8s-4.5-8-10-8z\"/></svg></div>\n                    <div class=\"app-name\">KakaoTalk</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('pn-page')\">\n                    <div class=\"app-badge\" id=\"badge-pn\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-pn\"><span style=\"font-weight:900;font-style:italic;font-size:26px;\">P</span></div>\n                    <div class=\"app-name\">Pann</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('ins-page')\">\n                    <div class=\"app-badge\" id=\"badge-ins\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-ins\"><svg viewBox=\"0 0 24 24\"><path d=\"M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z\"/></svg></div>\n                    <div class=\"app-name\">Instagram</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tw-page')\">\n                    <div class=\"app-badge\" id=\"badge-tw\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tw\"><span style=\"font-size:24px;font-weight:800;\">𝕏</span></div>\n                    <div class=\"app-name\">X</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tk-page')\">\n                    <div class=\"app-badge\" id=\"badge-tk\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tk\"><svg viewBox=\"0 0 24 24\"><path d=\"M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z\"/></svg></div>\n                    <div class=\"app-name\">TikTok</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('yt-page')\">\n                    <div class=\"app-badge\" id=\"badge-yt\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-yt\"><svg viewBox=\"0 0 24 24\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg></div>\n                    <div class=\"app-name\">YouTube</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('settings-page')\">\n                    <div class=\"app-icon icon-set\"><svg viewBox=\"0 0 24 24\"><path d=\"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z\"/></svg></div>\n                    <div class=\"app-name\">设置</div>\n                </div>\n            </div>\n\n                <!-- 桌面快捷控制卡（默认收起为底栏胶囊，点按展开） -->\n                <div class=\"quick-control-card collapsed\" id=\"quick-control-card\">\n                    <div class=\"qc-dock-header\">\n                        <div class=\"qc-dock-toggle\" onclick=\"toggleControlCard()\">\n                            <span class=\"qc-dock-title\">🎛️ 控制台</span>\n                            <span class=\"qc-dock-pill-info\" id=\"qc-dock-pill-info\">暂无存档</span>\n                            <span class=\"qc-dock-chevron\">▴</span>\n                        </div>\n                        <div class=\"qc-dock-actions\">\n                            <button class=\"qc-theme-btn\" id=\"qc-theme-btn\" onclick=\"event.stopPropagation();toggleDarkMode()\" title=\"切换日间/夜间护眼模式\">🌙</button>\n                            <button class=\"qc-gen-btn\" id=\"qc-gen-btn\" onclick=\"event.stopPropagation();requestGenerateAll()\">✨ 生成本轮</button>\n                        </div>\n                    </div>\n\n                    <div class=\"qc-dock-body\">\n                        <div class=\"qc-status\" id=\"qc-status-text\">等待连接API...</div>\n                        <div id=\"qc-history-bar\" class=\"qc-history-bar\">\n                            <button class=\"cal-regen-btn qc-hist-btn\" id=\"btn-hist-prev\" onclick=\"switchHistoryRound(-1)\">‹ 上一轮</button>\n                            <span id=\"qc-history-label\">存档：暂无历史轮次</span>\n                            <button class=\"cal-regen-btn qc-hist-btn\" id=\"btn-hist-next\" onclick=\"switchHistoryRound(1)\">下一轮 ›</button>\n                        </div>\n                        <div class=\"qc-hist-manage-row\" id=\"qc-hist-manage-row\">\n                            <button class=\"qc-del-round-btn\" id=\"btn-hist-del\" onclick=\"deleteCurrentHistoryRound(false)\">🗑️ 删除当前轮</button>\n                            <button class=\"qc-reroll-round-btn\" id=\"btn-hist-reroll\" onclick=\"deleteCurrentHistoryRound(true)\">🔁 删掉本轮并重roll</button>\n                        </div>\n                        <div class=\"qc-mod-toggle-bar\" id=\"qc-mod-toggle-bar\" onclick=\"toggleModuleChipsCollapse()\">\n                            <span id=\"qc-mod-summary\">本轮生成模块（点击展开 · 已选 8/8）</span>\n                            <span class=\"qc-mod-arrow\" id=\"qc-mod-arrow\">▾</span>\n                        </div>\n                        <div class=\"qc-mod-collapse-body\" id=\"qc-mod-collapse-body\">\n                            <div class=\"qc-chips\" id=\"qc-module-chips\"></div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <!-- Theqoo -->\n        <div id=\"tq-page\" class=\"app-page\">\n            <div class=\"app-header theqoo-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tq-logo\">theqoo</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tq\" onclick=\"requestRegen('tq')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"theqoo-list\" class=\"forum-list\"></div>\n            <div id=\"theqoo-detail\" class=\"forum-detail\"></div>\n        </div>\n\n        <!-- KakaoTalk -->\n        <div id=\"kt-page\" class=\"app-page\">\n            <div class=\"kt-home\" id=\"kt-home\">\n                <div class=\"kt-home-header\">\n                    <div class=\"kt-home-top\">\n                        <div style=\"display:flex;align-items:center;gap:6px;\">\n                            <div class=\"kt-home-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                            <div class=\"kt-home-title\">KakaoTalk</div>\n                        </div>\n                        <button class=\"nav-regen\" style=\"position:static;transform:none;border-color:rgba(0,0,0,0.2);background:rgba(255,255,255,0.45);\" id=\"regen-btn-kt\" onclick=\"requestRegen('kt')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n                    </div>\n                    <div class=\"kt-tabs\"><div class=\"kt-tab\">친구</div><div class=\"kt-tab active\">채팅</div><div class=\"kt-tab\">더보기</div></div>\n                </div>\n                <div class=\"kt-chat-list\" id=\"kakao-chat-list\"></div>\n            </div>\n            <div class=\"kt-detail\" id=\"kt-detail\">\n                <div class=\"kt-detail-header\">\n                    <div class=\"kt-detail-back\" onclick=\"closeKakaoChat()\">‹</div>\n                    <div class=\"kt-detail-title-wrap\">\n                        <div class=\"kt-group-name\" id=\"kt-title\">Chat <span class=\"kt-group-count\" id=\"kt-count\"></span></div>\n                        <div class=\"kt-group-sub\" id=\"kt-sub\"></div>\n                    </div>\n                </div>\n                <div class=\"kt-chat-area\" id=\"kakao-chat\"></div>\n                <div class=\"kt-input-area\">\n                    <input type=\"text\" id=\"kt-input\" class=\"kt-input\" placeholder=\"输入消息回复...\">\n                    <button class=\"kt-send-btn\" onclick=\"sendKTMessage()\">↑</button>\n                </div>\n            </div>\n        </div>\n\n        <!-- Pann -->\n        <div id=\"pn-page\" class=\"app-page\">\n            <div class=\"app-header pann-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"pn-logo\">Pann <span class=\"pn-sub\">네이트판</span></div>\n                <button class=\"nav-regen\" id=\"regen-btn-pn\" onclick=\"requestRegen('pn')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"pann-list\" class=\"forum-list\"></div>\n            <div id=\"pann-detail\" class=\"forum-detail\"></div>\n        </div>\n\n        <!-- Instagram -->\n        <div id=\"ins-page\" class=\"app-page\">\n            <div class=\"ins-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"ins-logo\">Instagram</div>\n                <button class=\"nav-regen\" id=\"regen-btn-ins\" onclick=\"requestRegen('ins')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"ins-feed\"></div>\n        </div>\n\n        <!-- X / Twitter -->\n        <div id=\"tw-page\" class=\"app-page\">\n            <div class=\"tw-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tw-logo\">𝕏</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tw\" onclick=\"requestRegen('tw')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"tw-feed\" class=\"forum-list\"></div>\n            <div id=\"tw-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- TikTok -->\n        <div id=\"tk-page\" class=\"app-page\">\n            <div class=\"tk-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tk-logo\">TikTok</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tk\" onclick=\"requestRegen('tk')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"tk-feed\" class=\"forum-list tk-feed\"></div>\n            <div id=\"tk-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- YouTube -->\n        <div id=\"yt-page\" class=\"app-page\">\n            <div class=\"yt-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"yt-logo\">YouTube</div>\n                <button class=\"nav-regen\" id=\"regen-btn-yt\" onclick=\"requestRegen('yt')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"yt-feed\" class=\"forum-list\"></div>\n            <div id=\"yt-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- 设置 App -->\n        <div id=\"settings-page\" class=\"app-page\">\n            <div class=\"app-header set-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div style=\"font-size:15.5px;font-weight:800;\">⚙️ 小手机设置中心</div>\n            </div>\n\n            <div class=\"set-tabs\">\n                <button class=\"set-tab-btn active\" data-tab=\"tab-api\" onclick=\"switchSettingsTab('tab-api')\">🔌 API连接</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-theme\" onclick=\"switchSettingsTab('tab-theme')\">🎨 界面美化</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-emoji\" onclick=\"switchSettingsTab('tab-emoji')\">😊 表情包</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-modules\" onclick=\"switchSettingsTab('tab-modules')\">📱 模块与记忆</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-rule\" onclick=\"switchSettingsTab('tab-rule')\">📜 规范</button>\n            </div>\n\n            <div class=\"set-body\">\n                <!-- 分类 1: API 连接 -->\n                <div id=\"tab-api\" class=\"set-tab-panel active\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>💾 API 方案预设（一键切换）</span>\n                            <span id=\"api-profile-count\" class=\"set-accent-badge\">0 个已存方案</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <select class=\"set-select\" id=\"cfg-api-profile-select\" onchange=\"onSwitchApiProfile()\">\n                                <option value=\"\">-- 选择已保存的 API 方案 --</option>\n                            </select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createApiProfile()\">+ 存为新方案</button>\n                            <button class=\"set-btn primary\" onclick=\"updateCurrentApiProfile()\">更新方案</button>\n                            <button class=\"set-btn danger\" style=\"flex:0 0 auto;\" onclick=\"deleteCurrentApiProfile()\">删除</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔌 接口模式与连接</span>\n                            <span id=\"api-test-badge\" class=\"set-accent-badge\">未测试</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>主 API 回复后自动生成小手机</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-gen\" checked>\n                        </label>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">接口来源模式</span>\n                            <select class=\"set-select\" id=\"cfg-api-mode\" onchange=\"onChangeApiMode()\">\n                                <option value=\"custom\">独立副 API（自己填地址和密钥）</option>\n                                <option value=\"st_follow\">跟随酒馆主连接（复用地址密钥，自选副模型）</option>\n                            </select>\n                        </div>\n\n                        <div id=\"api-custom-fields\" style=\"display:flex;flex-direction:column;gap:10px;\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">API Base URL</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-base-url\" placeholder=\"https://api.openai.com/v1\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">API Key（仅保存在本地）</span>\n                                <div class=\"set-row\">\n                                    <input type=\"password\" class=\"set-input\" id=\"cfg-api-key\" placeholder=\"sk-...\">\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;\" onclick=\"toggleKeyVis()\">👁</button>\n                                </div>\n                            </div>\n                        </div>\n\n                        <div id=\"api-st-follow-note\" class=\"set-note\" style=\"display:none;\">\n                            🌸 <b>跟随酒馆模式</b>：自动复用你当前酒馆 Chat Completion 配置的接口地址与 API Key，无需重复填写；只需在下方拉取或输入你想用来生成小手机的模型名。\n                        </div>\n\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">副模型名称（可拉取或手动输入）</span>\n                            <div class=\"set-row\">\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-model\" placeholder=\"gpt-4o-mini / gemini-2.5-flash\">\n                                <button class=\"set-btn\" style=\"flex:0 0 auto;\" id=\"btn-fetch-models\" onclick=\"fetchModels()\">拉取模型</button>\n                            </div>\n                            <select class=\"set-select\" id=\"cfg-model-select\" style=\"margin-top:5px;\" onchange=\"onSelectModel()\">\n                                <option value=\"\">-- 点击上方“拉取模型”获取列表 --</option>\n                            </select>\n                        </div>\n\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">Temperature</span>\n                                <input type=\"number\" step=\"0.05\" min=\"0\" max=\"2\" class=\"set-input\" id=\"cfg-temp\" value=\"0.85\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">最大输出(≤65536)</span>\n                                <input type=\"number\" step=\"512\" min=\"1024\" max=\"65536\" class=\"set-input\" id=\"cfg-max-tokens\" value=\"16384\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">读取近期楼数</span>\n                                <input type=\"number\" min=\"1\" max=\"8\" class=\"set-input\" id=\"cfg-recent-floors\" value=\"2\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"testApi()\">测试连接</button>\n                            <button class=\"set-btn primary\" onclick=\"saveSettingsFromUI()\">保存设置</button>\n                        </div>\n                        <div class=\"set-note\" id=\"api-status-msg\">配置完成后，主 API 只需专心写小说正文，小手机由指定模型独立生成。</div>\n                    </div>\n                </div>\n\n                <!-- 分类 2: 界面美化（美化方案 + 夜间模式 + 机身顶栏/边框 + 壁纸 + 字体） -->\n                <div id=\"tab-theme\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>💾 我的美化方案（一键切换）</span>\n                            <span id=\"theme-profile-count\" class=\"set-accent-badge\">0 个已存方案</span>\n                        </div>\n                        <div class=\"set-note\">可将当前<b>顶栏配色/透明度、横线、边框色、日历点缀色、桌面壁纸、网页字体与昼夜模式</b>打包存为自己的专属方案，随时一键切换（不动任何 App 原生样式）。</div>\n                        <div class=\"set-field\">\n                            <select class=\"set-select\" id=\"cfg-theme-profile-select\" onchange=\"onSwitchThemeProfile()\">\n                                <option value=\"\">-- 当前临时美化 / 选择已存方案 --</option>\n                            </select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createThemeProfile()\">+ 存为新方案</button>\n                            <button class=\"set-btn primary\" onclick=\"updateCurrentThemeProfile()\">更新方案</button>\n                            <button class=\"set-btn danger\" style=\"flex:0 0 auto;\" onclick=\"deleteCurrentThemeProfile()\">删除</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🌙 显示主题模式</span>\n                            <span id=\"theme-mode-badge\" class=\"set-accent-badge\">🌸 日间樱花模式</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>开启夜间护眼模式（深色界面）</span>\n                            <input type=\"checkbox\" id=\"cfg-dark-mode\" onchange=\"toggleDarkMode(this.checked)\">\n                        </label>\n                        <div class=\"set-note\">采用低眩光暮夜深灰蓝配色，并自动为桌面壁纸叠加柔和夜色滤镜，夜晚使用更护眼；也可直接在桌面快捷栏点 🌙/☀️ 一键切换。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📱 机身顶栏、横线与边框配色</span>\n                            <span id=\"shell-theme-badge\" class=\"set-accent-badge\">🌸 默认樱花极光</span>\n                        </div>\n                        <div class=\"set-note\">仅自定义<b>顶部状态栏背景/透明度</b>、<b>顶栏与壁纸间的横线</b>以及<b>手机外边框</b>，所有 App 样式及昼夜模式保持原样不变。</div>\n                        <div class=\"shell-preset-grid\" id=\"shell-preset-grid\"></div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏填充方式</span>\n                                <select class=\"set-select\" id=\"cfg-shell-fill-type\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"gradient\">双色渐变</option>\n                                    <option value=\"solid\">纯色</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏文字图标色</span>\n                                <select class=\"set-select\" id=\"cfg-shell-fg-mode\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"auto\">自动适配深浅</option>\n                                    <option value=\"light\">纯白文字</option>\n                                    <option value=\"dark\">深色文字</option>\n                                </select>\n                            </div>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">顶栏背景透明度（0% 完全透明全露壁纸 · 100% 不透明）</span>\n                            <div class=\"shell-range-row\">\n                                <input type=\"range\" class=\"shell-range-input\" id=\"cfg-shell-opacity\" min=\"0\" max=\"100\" step=\"5\" value=\"92\" oninput=\"onShellColorInputChange()\">\n                                <span class=\"shell-range-val\" id=\"val-shell-opacity\">92%</span>\n                            </div>\n                        </div>\n                        <div class=\"shell-color-row\">\n                            <div class=\"shell-color-box\">\n                                <span class=\"set-label\" id=\"lbl-shell-c1\">顶栏渐变起色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-c1\" value=\"#ffb7c5\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                            <div class=\"shell-color-box\" id=\"wrap-shell-c2\">\n                                <span class=\"set-label\">顶栏渐变副色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-c2\" value=\"#a2c2ff\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                            <div class=\"shell-color-box\">\n                                <span class=\"set-label\">手机边框色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-border\" value=\"#f2e1e4\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏与壁纸中间横线</span>\n                                <select class=\"set-select\" id=\"cfg-shell-divider-mode\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"default\">默认半透细线</option>\n                                    <option value=\"transparent\">完全透明（无横线）</option>\n                                    <option value=\"custom\">自定义横线颜色</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\" id=\"wrap-shell-divider-color\" style=\"flex:0 0 96px;\">\n                                <span class=\"set-label\">横线颜色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-divider-color\" value=\"#ffffff\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"saveShellTheme()\">保存机身配色</button>\n                            <button class=\"set-btn\" onclick=\"resetShellTheme()\">恢复默认樱花极光</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📅 桌面「日程与备忘」点缀色</span>\n                            <span id=\"cal-accent-badge\" class=\"set-accent-badge\">默认红</span>\n                        </div>\n                        <div class=\"set-note\">自定义桌面日历卡片中的<b>「日程与备忘」标题与图标</b>、<b>三条日程左侧竖线</b>以及<b>右上角「刷新」按钮</b>颜色（可随「我的美化方案」一起保存切换）。</div>\n                        <div class=\"cal-swatch-grid\" id=\"cal-swatch-grid\"></div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\" style=\"flex:0 0 108px;\">\n                                <span class=\"set-label\">自由取色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-cal-accent-color\" value=\"#ff3b30\" oninput=\"onCalAccentInput(false)\" onchange=\"onCalAccentInput(true)\">\n                            </div>\n                            <div class=\"set-field\" style=\"justify-content:flex-end;\">\n                                <span class=\"set-label\">&nbsp;</span>\n                                <button class=\"set-btn\" onclick=\"resetCalAccentColor()\">恢复默认红</button>\n                            </div>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🖼️ 桌面壁纸设置</span>\n                            <span id=\"wp-active-badge\" class=\"set-accent-badge\">默认樱花壁纸</span>\n                        </div>\n                        <div class=\"wp-preview-box\" id=\"wp-preview-box\">\n                            <span class=\"wp-preview-tag\">当前桌面壁纸预览</span>\n                        </div>\n                        <div class=\"set-row\">\n                            <input type=\"file\" id=\"cfg-wp-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleWallpaperFileUpload(this)\">\n                            <button class=\"set-btn pink\" onclick=\"document.getElementById('cfg-wp-file').click()\">📷 上传手机相册图片</button>\n                            <button class=\"set-btn\" onclick=\"resetWallpaper()\">恢复默认壁纸</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">或输入图床图片链接（URL）</span>\n                            <div class=\"set-row\">\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-wp-url\" placeholder=\"https://.../wallpaper.jpg\">\n                                <button class=\"set-btn primary\" style=\"flex:0 0 auto;\" onclick=\"applyWallpaperUrl()\">应用链接</button>\n                            </div>\n                        </div>\n                        <div class=\"set-note\" id=\"wp-status-msg\">本地上传图片会自动高清压缩保存在浏览器本地数据库，不占主 API 上下文。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔤 手机自定义网页字体</span>\n                            <span id=\"font-active-badge\" class=\"set-accent-badge\">默认字体</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">字体 CSS 网址（或直接粘贴整段 @import 代码）</span>\n                            <input type=\"text\" class=\"set-input\" id=\"cfg-font-url\" placeholder=\"https://fontsapi.zeoseven.com/285/main/result.css\">\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">字体名称（可留空自动识别）</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-font-family\" placeholder=\"例如：Noto Serif CJK\">\n                            </div>\n                            <div class=\"set-field\" style=\"flex:0 0 110px;\">\n                                <span class=\"set-label\">字重</span>\n                                <select class=\"set-select\" id=\"cfg-font-weight\">\n                                    <option value=\"normal\">常规 (normal)</option>\n                                    <option value=\"300\">细体 (300)</option>\n                                    <option value=\"500\">中等 (500)</option>\n                                    <option value=\"600\">偏粗 (600)</option>\n                                    <option value=\"bold\">粗体 (bold)</option>\n                                </select>\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"applyAndSaveFont()\">应用并保存字体</button>\n                            <button class=\"set-btn\" onclick=\"resetPhoneFont()\">恢复默认字体</button>\n                        </div>\n                        <div class=\"set-note\" id=\"font-status-msg\">支持 ZeoSeven / Google Fonts 等网页字体链接；直接粘贴网址点击应用即可生效。</div>\n                    </div>\n                </div>\n\n                <!-- 分类 3: 表情包库（默认收起分组，支持点开查看 & 批量选中移动分组） -->\n                <div id=\"tab-emoji\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📁 表情包分组与启用控制</span>\n                            <span id=\"sticker-active-total-badge\" class=\"set-accent-badge\">本轮生效 40 个</span>\n                        </div>\n                        <div class=\"set-note\">\n                            💡 点击下方任意分组胶囊即可<b>展开查看该组表情</b>（再点一次可收起）；只有「已启用分组」且「左上角打勾 ✓」的表情包才会发给 AI。\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('all')\">全部启用</button>\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('custom_only')\">仅用自添</button>\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('builtin_only')\">仅用内置</button>\n                        </div>\n\n                        <div class=\"stk-group-bar\" id=\"stk-group-bar\"></div>\n\n                        <div id=\"stk-expanded-area\" style=\"display:none;flex-direction:column;gap:8px;\">\n                            <div class=\"stk-group-ctrl-box\" id=\"stk-group-ctrl-box\">\n                                <label class=\"set-switch-row\">\n                                    <span id=\"stk-cur-group-label\">本轮生成启用此分组</span>\n                                    <input type=\"checkbox\" id=\"cfg-cur-group-enabled\" checked onchange=\"toggleCurrentGroupEnabled(this.checked)\">\n                                </label>\n                                <div class=\"set-row\">\n                                    <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"renameCurrentStickerGroup()\">✏️ 重命名</button>\n                                    <button class=\"set-btn pink\" id=\"btn-toggle-batch-move\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"toggleStickerBatchMode()\">☑️ 多选移动分组</button>\n                                    <button class=\"set-btn danger\" id=\"btn-del-stk-group\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"deleteCurrentStickerGroup()\">🗑️ 删组</button>\n                                </div>\n                            </div>\n\n                            <div class=\"stk-batch-bar\" id=\"stk-batch-bar\" style=\"display:none;\">\n                                <div class=\"set-row\" style=\"justify-content:space-between;\">\n                                    <span id=\"stk-batch-count-label\" style=\"font-size:11.5px;font-weight:700;\">已选中 0 个表情（点击下方卡片选中）</span>\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;padding:3px 8px;font-size:10.5px;\" onclick=\"selectAllInCurrentGroup()\">全选本组</button>\n                                </div>\n                                <div class=\"set-row\">\n                                    <select class=\"set-select\" id=\"cfg-batch-move-target\" style=\"padding:6px 8px;font-size:11.5px;\"></select>\n                                    <button class=\"set-btn primary\" style=\"flex:0 0 auto;padding:6px 10px;font-size:11.5px;\" onclick=\"executeBatchMoveStickers()\">确认移动</button>\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;padding:6px 8px;font-size:11.5px;\" onclick=\"toggleStickerBatchMode(false)\">完成</button>\n                                </div>\n                            </div>\n\n                            <div class=\"set-card-title\" style=\"margin-top:2px;\">\n                                <span id=\"custom-stk-grid-title\">分组内的表情包</span>\n                                <div style=\"display:flex;gap:5px;\">\n                                    <button class=\"set-btn danger\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"clearCustomStickers()\">清空本组</button>\n                                    <button class=\"set-btn\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"collapseStickerGroup()\">收起 ▲</button>\n                                </div>\n                            </div>\n                            <div class=\"sticker-grid\" id=\"custom-sticker-grid\"></div>\n                        </div>\n\n                        <div class=\"stk-collapsed-hint\" id=\"stk-collapsed-hint\">\n                            📂 表情包列表默认已收起，点击上方任意<b>分组名称</b>即可展开查看、勾选或移动分组\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>➕ 添加新表情包到分组</span>\n                            <span id=\"sticker-count-badge\" class=\"set-accent-badge\">已自添 0 个</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">添加到目标分组</span>\n                            <div class=\"set-row\">\n                                <select class=\"set-select\" id=\"cfg-stk-target-group\"></select>\n                                <button class=\"set-btn\" style=\"flex:0 0 auto;\" onclick=\"createStickerGroup()\">+ 新建分组</button>\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">表情描述（AI靠它选图）</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-stk-name\" placeholder=\"例如：小猫比心\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">图片ID 或 完整图片网址</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-stk-src\" placeholder=\"https://... 或 rpWLvR1r/xxx.jpg\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"addCustomStickerByUrl()\">+ 添加网址/ID</button>\n                            <input type=\"file\" id=\"cfg-stk-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleStickerFileUpload(this)\">\n                            <button class=\"set-btn pink\" onclick=\"document.getElementById('cfg-stk-file').click()\">📷 上传本地表情图</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">批量粘贴导入到上方所选分组（每行一条：描述:图片ID或网址）</span>\n                            <textarea class=\"set-textarea\" style=\"min-height:72px;\" id=\"cfg-stk-batch\" placeholder=\"开心转圈:https://example.com/1.gif&#10;委屈巴巴:rpWLvR1r/2.jpg\"></textarea>\n                            <button class=\"set-btn\" style=\"margin-top:4px;\" onclick=\"batchImportStickers()\">批量导入到所选分组</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📦 内置表情包分组（共 40 个）</span>\n                            <div style=\"display:flex;align-items:center;gap:6px;\">\n                                <span id=\"builtin-active-badge\" class=\"set-accent-badge\">已选 40/40</span>\n                                <button class=\"set-btn\" id=\"btn-toggle-builtin-collapse\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"toggleBuiltinGridCollapse()\">展开预览 ▾</button>\n                            </div>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>本轮生成启用内置表情包分组</span>\n                            <input type=\"checkbox\" id=\"cfg-enable-builtin-stickers\" checked onchange=\"toggleBuiltinStickers(this.checked)\">\n                        </label>\n                        <div class=\"sticker-grid\" id=\"builtin-sticker-grid\" style=\"display:none;\"></div>\n                    </div>\n                </div>\n\n                <!-- 分类 4: 每轮模块与记忆状态 -->\n                <div id=\"tab-modules\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📱 每轮生成模块选择</span>\n                            <div style=\"display:flex;gap:5px;\">\n                                <button class=\"set-btn\" style=\"padding:3px 7px;font-size:10.5px;\" onclick=\"setPresetModules('all')\">全选</button>\n                                <button class=\"set-btn\" style=\"padding:3px 7px;font-size:10.5px;\" onclick=\"setPresetModules('five')\">五项基础</button>\n                            </div>\n                        </div>\n                        <div class=\"set-mod-grid\" id=\"set-mod-grid\"></div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔗 上一轮手机内容继承与防重</span>\n                            <span id=\"cont-mode-badge\" class=\"set-accent-badge\">已开启</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>生成时发送上一轮手机参考（关闭则完全不发）</span>\n                            <input type=\"checkbox\" id=\"cfg-cont-enabled\" checked onchange=\"saveContinuitySettings()\">\n                        </label>\n                        <div id=\"cfg-cont-sub-options\" style=\"display:flex;flex-direction:column;gap:8px;\">\n                            <label class=\"set-switch-row\">\n                                <span>发送已发内容防重清单（重点防 YT/论坛/KKT 重复）</span>\n                                <input type=\"checkbox\" id=\"cfg-cont-antirepeat\" checked onchange=\"saveContinuitySettings()\">\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">KakaoTalk 群聊默认继承方式</span>\n                                <select class=\"set-select\" id=\"cfg-cont-kkt-mode\" onchange=\"saveContinuitySettings()\">\n                                    <option value=\"auto\">智能延续（AI自选1~2个旧群推进，其余换新）</option>\n                                    <option value=\"selected_only\">仅延续我手动勾选的群聊（未勾则全部换新）</option>\n                                    <option value=\"none\">每次全部换新群聊（不强制继承旧群）</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">⭐ 常驻追踪的 Ins / X 粉丝站子或账号（选填，逗号或换行分隔）</span>\n                                <textarea class=\"set-input\" id=\"cfg-cont-tracked\" rows=\"2\" style=\"resize:vertical;line-height:1.45;\" placeholder=\"例如：peach_archive, 站姐小桃&#10;填在这里的 Ins / X 账号每轮会自动带入上轮动态保持连续性（自动生成也生效）\" onchange=\"saveContinuitySettings()\"></textarea>\n                            </div>\n                        </div>\n                        <div class=\"set-note\">💡 手动点击「生成本轮 / 重roll / 单App重生成」时，弹窗内还可以临时逐条勾选这一轮要保留的 KKT 群聊与要延续的 Ins / X 站子动态，或一键关闭本轮发送。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\"><span>🧠 记忆与人设注入状态</span></div>\n                        <label class=\"set-switch-row\">\n                            <span>每轮注入当前酒馆用户人设（Persona）</span>\n                            <input type=\"checkbox\" id=\"cfg-inject-persona\" checked onchange=\"toggleInjectPersona(this.checked)\">\n                        </label>\n                        <div class=\"set-note\" id=\"memory-status-box\">正在同步当前聊天状态...</div>\n                        <button class=\"set-btn danger\" onclick=\"clearCurrentChatData()\">清空当前聊天的小手机数据</button>\n                    </div>\n\n                    <div class=\"set-card set-danger-card\">\n                        <div class=\"set-card-title\">\n                            <span>⚠️ 恢复出厂设置（清空所有数据）</span>\n                            <span class=\"set-danger-badge\">谨慎使用</span>\n                        </div>\n                        <div class=\"set-note\" style=\"color:inherit;\">\n                            卸载/重装插件不会清理浏览器本地缓存。若设置异常或想彻底重来，可使用此功能<b>永久清空小手机全部本地数据</b>（不可撤销）：\n                        </div>\n                        <ul class=\"factory-warn-list\">\n                            <li>清空所有 <b>API 地址、密钥、模型参数与接口预设</b>；</li>\n                            <li>清空所有 <b>自定义规范预设、连续性设置与悬浮球位置</b>；</li>\n                            <li>清空所有 <b>自定义壁纸、美化方案、网页字体与自添表情包（含分组）</b>；</li>\n                            <li>清空 <b>全部角色卡与所有聊天</b> 的历史小手机存档。</li>\n                        </ul>\n                        <div class=\"factory-safe-tip\">🛡️ 安全说明：仅清理本小手机插件数据，<b>绝不会影响</b>酒馆本体聊天记录、角色卡、人设或柏宝书记忆。</div>\n                        <button type=\"button\" class=\"set-btn danger\" id=\"btn-open-factory-reset\" onclick=\"openFactoryResetConfirm()\">⚠️ 清空所有并恢复出厂（谨慎使用）</button>\n                        <div class=\"factory-confirm-box\" id=\"factory-reset-confirm-box\">\n                            <label class=\"factory-confirm-check\">\n                                <input type=\"checkbox\" id=\"chk-factory-reset-ack\" onchange=\"updateFactoryResetConfirmState()\">\n                                <span>我已知晓以上全部小手机数据将被永久清空且无法恢复</span>\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">请输入 <b>恢复出厂</b> 四个字确认（防误触）：</span>\n                                <input type=\"text\" class=\"set-input\" id=\"inp-factory-reset-word\" placeholder=\"在此输入：恢复出厂\" oninput=\"updateFactoryResetConfirmState()\">\n                            </div>\n                            <div class=\"set-row\">\n                                <button type=\"button\" class=\"set-btn\" onclick=\"cancelFactoryReset()\">取消</button>\n                                <button type=\"button\" class=\"set-btn danger-solid\" id=\"btn-exec-factory-reset\" style=\"flex:1.6;\" disabled onclick=\"executeFactoryReset()\">确认彻底恢复出厂</button>\n                            </div>\n                        </div>\n                        <div class=\"factory-status-msg\" id=\"factory-reset-status\"></div>\n                    </div>\n                </div>\n\n                <!-- 分类 5: 规范预设管理 -->\n                <div id=\"tab-rule\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\"><span>📜 小手机生成规范预设</span></div>\n                        <div class=\"set-note\">\n                            ✨ 表情包资源库已单独分离，无论你切换到哪个自定义规范、或怎么修改下方文本，系统都会自动把已启用的内置/自定义表情包发送给 AI，无需在规范里手动维护长串图片 ID。\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">当前启用规范</span>\n                            <select class=\"set-select\" id=\"cfg-preset-select\" onchange=\"onSwitchPreset()\"></select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createNewPreset()\">+ 新建保存</button>\n                            <button class=\"set-btn primary\" onclick=\"saveCurrentPreset()\">保存修改</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentPreset()\">删除预设</button>\n                            <button class=\"set-btn\" onclick=\"resetToDefaultRule()\">重置为默认</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">规范提示词内容</span>\n                            <textarea class=\"set-textarea\" style=\"min-height:220px;\" id=\"cfg-rule-text\"></textarea>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- 生成前内容偏好与楼层确认弹窗 -->\n    <div id=\"s26-dir-modal\" class=\"s26-dir-overlay\" onclick=\"if(event.target===this)closeDirectionModal()\">\n        <div class=\"s26-dir-box\">\n            <div class=\"s26-dir-title\">\n                <span id=\"dir-modal-title\">✨ 本轮生成内容偏好</span>\n                <button class=\"set-btn\" style=\"padding:3px 8px;font-size:11px;\" onclick=\"closeDirectionModal()\">✕</button>\n            </div>\n            <div class=\"s26-dir-sub\" id=\"dir-modal-sub\">\n                仅指定你想看的话题、人物或剧情侧重，<b>不会改动底层格式与字数规范</b>；留空直接点确认即可按默认生成。\n            </div>\n            <div class=\"set-field\" id=\"dir-floor-wrap\" style=\"display:none;\">\n                <span class=\"set-label\" id=\"dir-floor-label\">📍 读取正文与柏宝书记忆楼层（只读此楼及之前，不剧透后续）：</span>\n                <select class=\"set-select\" id=\"dir-floor-select\" style=\"padding:6px 8px;font-size:11.5px;\" onchange=\"onDirFloorSelectChange()\"></select>\n            </div>\n            <div id=\"dir-single-wrap\" style=\"display:none;flex-direction:column;gap:5px;\">\n                <span class=\"set-label\" id=\"dir-single-label\">本模块内容侧重（可选）：</span>\n                <textarea class=\"set-input\" id=\"dir-single-input\" rows=\"4\" style=\"resize:vertical;line-height:1.45;\"></textarea>\n            </div>\n            <div id=\"dir-all-wrap\" style=\"display:none;flex-direction:column;gap:8px;\">\n                <div class=\"set-field\">\n                    <span class=\"set-label\" id=\"dir-overall-label\">本轮整体想侧重看哪方面（可选）：</span>\n                    <textarea class=\"set-input\" id=\"dir-overall-input\" rows=\"3\" style=\"resize:vertical;line-height:1.45;\" placeholder=\"例如：多围绕刚才舞台/热搜发酵，或者多一点轻松日常与暧昧互动...\"></textarea>\n                </div>\n                <details class=\"s26-dir-details\" id=\"dir-perapp-details\">\n                    <summary id=\"dir-perapp-summary\">▾ 按单个 App 分别指定侧重（可选）</summary>\n                    <div class=\"s26-dir-perapp-list\" id=\"dir-perapp-list\"></div>\n                </details>\n            </div>\n            <details class=\"s26-dir-details\" id=\"dir-cont-details\">\n                <summary id=\"dir-cont-summary\">▾ 🔗 本轮继承上一轮内容与防重（点击展开自由勾选）</summary>\n                <div class=\"s26-cont-panel\">\n                    <div class=\"s26-cont-top-checks\">\n                        <label class=\"s26-cont-check-lbl\">\n                            <input type=\"checkbox\" id=\"dir-cont-enabled\" checked onchange=\"onDirContinuityControlChange()\">\n                            <span>发送上一轮手机参考</span>\n                        </label>\n                        <label class=\"s26-cont-check-lbl\" id=\"dir-cont-ar-wrap\">\n                            <input type=\"checkbox\" id=\"dir-cont-antirepeat\" checked onchange=\"onDirContinuityControlChange()\">\n                            <span>带防重清单（防YT/聊天重复）</span>\n                        </label>\n                    </div>\n                    <div id=\"dir-cont-body\" style=\"display:flex;flex-direction:column;gap:7px;\">\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-src-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>📌 延续来源轮次（默认自动锁定上一轮）</span>\n                            </div>\n                            <select class=\"set-select\" id=\"dir-cont-source-select\" style=\"padding:4px 7px;font-size:11px;\" onchange=\"onDirContinuitySourceChange()\"></select>\n                        </div>\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-kkt-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>💬 勾选本轮要保留延续的 KKT 群聊</span>\n                                <div style=\"display:flex;gap:4px;\">\n                                    <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('kkt', true)\">全选</button>\n                                    <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('kkt', false)\">全不选</button>\n                                </div>\n                            </div>\n                            <select class=\"set-select\" id=\"dir-cont-kkt-mode\" style=\"padding:4px 7px;font-size:11px;\" onchange=\"onDirContinuityControlChange()\">\n                                <option value=\"selected_only\">仅延续下方勾选的群聊（未勾则全部换新）</option>\n                                <option value=\"auto\">智能延续（若全未勾则AI自选1~2个旧群）</option>\n                                <option value=\"none\">全部换新群聊（不继承任何旧群）</option>\n                            </select>\n                            <div class=\"s26-cont-list\" id=\"dir-cont-kkt-list\"></div>\n                        </div>\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-social-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>✨ 勾选要延续连续性的 Ins / X 站子或账号</span>\n                                <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('social', false)\">清空勾选</button>\n                            </div>\n                            <div class=\"s26-cont-list\" id=\"dir-cont-social-list\"></div>\n                        </div>\n                    </div>\n                </div>\n            </details>\n            <div class=\"set-row\" style=\"margin-top:2px;\">\n                <button class=\"set-btn\" onclick=\"closeDirectionModal()\">取消</button>\n                <button class=\"set-btn pink\" id=\"dir-confirm-btn\" style=\"flex:2;\" onclick=\"confirmDirectionGenerate()\">🚀 立即生成</button>\n            </div>\n        </div>\n    </div>\n</div>\n\n<script>\nconst MODULES = [\n    { key: 'calendar', label: '日历组件', short: '日历' },\n    { key: 'tq', label: 'Theqoo', short: 'Theqoo' },\n    { key: 'kt', label: 'KakaoTalk', short: 'KKT' },\n    { key: 'pn', label: 'Pann', short: 'Pann' },\n    { key: 'ins', label: 'Instagram', short: 'Ins' },\n    { key: 'tw', label: 'X (Twitter)', short: 'X' },\n    { key: 'tk', label: 'TikTok', short: 'TikTok' },\n    { key: 'yt', label: 'YouTube', short: 'YouTube' }\n];\n\nlet appState = {\n    settings: {\n        autoGenerate: true,\n        apiMode: 'custom',\n        baseUrl: 'https://api.openai.com/v1',\n        apiKey: '',\n        model: '',\n        temperature: 0.85,\n        maxTokens: 16384,\n        recentFloors: 2,\n        injectUserPersona: true,\n        continuityEnabled: true,\n        continuitySendAntiRepeat: true,\n        continuityKktDefaultMode: 'auto',\n        continuityTrackedAccounts: '',\n        darkMode: false,\n        enableBuiltinStickers: true,\n        disabledBuiltinIds: [],\n        enabledModules: { calendar: true, tq: true, kt: true, pn: true, ins: true, tw: true, tk: true, yt: true },\n        activePresetId: 'default',\n        presets: [],\n        activeApiProfileId: '',\n        apiProfiles: [],\n        fontUrl: '',\n        fontFamily: '',\n        fontWeight: 'normal',\n        wallpaperUrl: '',\n        shellCustomEnabled: false,\n        shellPresetId: 'default',\n        shellFillType: 'gradient',\n        shellStatusColor1: '#ffb7c5',\n        shellStatusColor2: '#a2c2ff',\n        shellBorderColor: '#f2e1e4',\n        shellFgMode: 'auto',\n        shellStatusOpacity: 92,\n        shellDividerMode: 'default',\n        shellDividerColor: '#ffffff',\n        calAccentEnabled: false,\n        calAccentColor: '#ff3b30',\n        activeThemeProfileId: ''\n    },\n    assets: {\n        wallpaperDataUrl: '',\n        customStickers: [],\n        stickerGroups: [{ id: 'default', name: '默认分组', enabled: true }],\n        themeProfiles: []\n    },\n    builtinStickers: [],\n    defaultRule: '',\n    phoneData: { calendar: {}, tq: [], kt_chats: [], pn: [], ins: [], tw: [], tk: [], yt: [] },\n    memoryInfo: {},\n    historyMeta: { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] },\n    continuityRounds: [],\n    isGenerating: false,\n    regenTarget: null\n};\n\nlet isControlCardExpanded = false;\n\nfunction toggleControlCard(forceState) {\n    isControlCardExpanded = typeof forceState === 'boolean' ? forceState : !isControlCardExpanded;\n    const card = document.getElementById('quick-control-card');\n    if (card) card.classList.toggle('collapsed', !isControlCardExpanded);\n}\n\nfunction switchHistoryRound(delta) {\n    postToHost({ type: 'S26_SWITCH_ROUND', delta });\n}\n\nfunction formatFloorBadge(floorNum) {\n    return typeof floorNum === 'number' && floorNum >= 0 ? `#${floorNum}楼` : '未标楼层';\n}\n\nfunction deleteCurrentHistoryRound(rerollAfter = false) {\n    const meta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n    if (meta.total <= 0) return;\n    if (rerollAfter) {\n        // 直接打开偏好与楼层确认弹窗，可填写重roll侧重点；点确认后才替换该轮\n        openDirectionModal('reroll');\n        return;\n    }\n    const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n    const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n    const floorTip = typeof meta.currentFloor === 'number' ? `（对应酒馆 #${meta.currentFloor} 楼）` : '';\n    const tip = `确定删除当前第 ${displayIdx}/${meta.total} 轮存档${floorTip}吗？（删除后将自动切回相邻轮次，不影响其他轮）`;\n    if (!confirm(tip)) return;\n    postToHost({ type: 'S26_DELETE_ROUND' });\n}\n\nfunction renderHistoryBar() {\n    const bar = document.getElementById('qc-history-bar');\n    const lbl = document.getElementById('qc-history-label');\n    const prevBtn = document.getElementById('btn-hist-prev');\n    const nextBtn = document.getElementById('btn-hist-next');\n    const delBtn = document.getElementById('btn-hist-del');\n    const rerollBtn = document.getElementById('btn-hist-reroll');\n    const pillInfo = document.getElementById('qc-dock-pill-info');\n    const meta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n    if (!bar) return;\n    bar.style.display = 'flex';\n    if (meta.total <= 0) {\n        lbl.innerText = typeof meta.latestAiFloor === 'number'\n            ? `暂无存档 · 酒馆最新 #${meta.latestAiFloor}楼`\n            : '存档：暂无历史轮次';\n        prevBtn.disabled = true;\n        prevBtn.style.opacity = '0.38';\n        nextBtn.disabled = true;\n        nextBtn.style.opacity = '0.38';\n        if (delBtn) delBtn.disabled = true;\n        if (rerollBtn) rerollBtn.disabled = true;\n        if (pillInfo && !appState.isGenerating) {\n            pillInfo.innerText = '暂无存档';\n        }\n        return;\n    }\n    const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n    const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n    const effectiveDisplayFloor = typeof meta.currentFloor === 'number'\n        ? meta.currentFloor\n        : (isLatest && typeof meta.latestAiFloor === 'number' ? meta.latestAiFloor : null);\n    const floorTag = formatFloorBadge(effectiveDisplayFloor);\n    lbl.innerText = isLatest\n        ? `第 ${displayIdx}/${meta.total} 轮 · ${floorTag} (最新)`\n        : `历史 ${displayIdx}/${meta.total} 轮 · ${floorTag}`;\n    prevBtn.disabled = displayIdx <= 1;\n    prevBtn.style.opacity = displayIdx <= 1 ? '0.38' : '1';\n    nextBtn.disabled = isLatest;\n    nextBtn.style.opacity = isLatest ? '0.38' : '1';\n    if (delBtn) delBtn.disabled = false;\n    if (rerollBtn) rerollBtn.disabled = false;\n    if (pillInfo && !appState.isGenerating) {\n        pillInfo.innerText = isLatest ? `第 ${displayIdx}/${meta.total} 轮` : `历史 ${displayIdx}/${meta.total}`;\n    }\n}\n\nlet activeKakaoChatIndex = -1;\n\n// 时钟\nsetInterval(() => {\n    const d = new Date();\n    const t = `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`;\n    document.querySelectorAll('.clock').forEach(e => e.textContent = t);\n}, 1000);\n\nfunction postToHost(payload) {\n    window.parent.postMessage({ source: 's26-phone-iframe', ...payload }, '*');\n}\n\nfunction openApp(pageId) {\n    document.querySelectorAll('.app-page').forEach(p => p.classList.remove('active'));\n    const el = document.getElementById(pageId);\n    if (el) el.classList.add('active');\n    const prefix = pageId.split('-')[0];\n    const badge = document.getElementById(`badge-${prefix}`);\n    if (badge) badge.style.display = 'none';\n}\n\nfunction switchSettingsTab(tabId) {\n    document.querySelectorAll('.set-tab-btn').forEach(b => {\n        b.classList.toggle('active', b.getAttribute('data-tab') === tabId);\n    });\n    document.querySelectorAll('.set-tab-panel').forEach(p => {\n        p.classList.toggle('active', p.id === tabId);\n    });\n}\n\n// 文本清洗与双语格式化\nfunction cleanSocialText(text, username = '') {\n    if (text == null) return '';\n    let value = String(text).trim();\n    const user = String(username || '').trim();\n    if (!user) return value;\n    const escaped = user.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n    const prefix = new RegExp('^@?' + escaped + '\\\\s*(?:[:：、·-]\\\\s*|\\\\n+)', 'i');\n    return value.replace(prefix, '').trim();\n}\n\nfunction formatBilingual(text, username = '') {\n    const cleaned = cleanSocialText(text, username);\n    if (!cleaned) return '';\n    const match = cleaned.match(/^([\\s\\S]*?)(?:\\n?\\s*)[（(]([^()（）]+)[）)]\\s*$/);\n    if (match) {\n        return `<span class=\"bilingual\"><span class=\"foreign-text\">${escapeHtml(match[1].trim())}</span><span class=\"cn-translation\">（${escapeHtml(match[2].trim())}）</span></span>`;\n    }\n    return `<span class=\"bilingual\"><span class=\"foreign-text\">${escapeHtml(cleaned)}</span></span>`;\n}\n\nfunction escapeHtml(str) {\n    return String(str ?? '')\n        .replace(/&/g, '&amp;')\n        .replace(/</g, '&lt;')\n        .replace(/>/g, '&gt;')\n        .replace(/\"/g, '&quot;');\n}\n\nconst isExplicitVerified = (flag) => {\n    const v = String(flag ?? '').trim().toLowerCase();\n    return ['是','yes','true','1','verified','verify','认证','已认证','蓝v','蓝v认证','官方认证'].includes(v);\n};\n\nconst isVerifiedAccount = (username, explicitFlag = '') => {\n    const lower = String(username || '').trim().replace(/^@/, '').toLowerCase();\n    if (lower === 'user') return true;\n    return isExplicitVerified(explicitFlag);\n};\n\nfunction normalizeSocialComments(rawComments) {\n    const arr = (rawComments || []).map(x => String(x || '').trim()).filter(Boolean);\n    if (!arr.length) return [];\n    const usernameLike = (s) => {\n        const v = String(s || '').trim().replace(/^@/, '');\n        return v.length > 0 && v.length <= 80 && !/\\s/.test(v) && !/[，。！？、；：]/.test(v);\n    };\n    const verifiedFlagLike = (s) => /^v\\s*=\\s*(是|否|yes|no|true|false|verified|认证|已认证|蓝v|蓝V)$/i.test(String(s || '').trim());\n    const isPlaceholderUser = (s) => /^(user|我|me)$/i.test(String(s || '').trim());\n    const result = [];\n    let i = 0;\n    while (i < arr.length) {\n        if (isPlaceholderUser(arr[i]) && i + 2 < arr.length && usernameLike(arr[i + 1]) && !verifiedFlagLike(arr[i + 1])) {\n            const user = arr[i + 1];\n            const next = arr[i + 2];\n            if (verifiedFlagLike(next) && i + 3 < arr.length) {\n                result.push(`${user}|${next}|${arr[i + 3]}`);\n                i += 4;\n            } else {\n                result.push(`${user}|${next}`);\n                i += 3;\n            }\n            continue;\n        }\n        if (i + 2 < arr.length && usernameLike(arr[i]) && verifiedFlagLike(arr[i + 1])) {\n            result.push(`${arr[i]}|${arr[i + 1]}|${arr[i + 2]}`);\n            i += 3;\n            continue;\n        }\n        if (i + 1 < arr.length && usernameLike(arr[i]) && !verifiedFlagLike(arr[i + 1])) {\n            result.push(`${arr[i]}|${arr[i + 1]}`);\n            i += 2;\n            continue;\n        }\n        result.push(arr[i]);\n        i += 1;\n    }\n    return result;\n}\n\nfunction parseSocialComment(rawComment) {\n    const raw = String(rawComment || '').trim();\n    if (!raw) return { user: 'fan', text: '', verified: false };\n    if (raw.includes('|')) {\n        const parts = raw.split('|');\n        const user = (parts.shift() || 'fan').trim() || 'fan';\n        let verified = false;\n        if (parts.length && /^v\\s*=/i.test(parts[0])) {\n            verified = isExplicitVerified(parts.shift().split('=').slice(1).join('=').trim());\n        }\n        return { user, text: cleanSocialText(parts.join('|').trim(), user), verified };\n    }\n    const colonMatch = raw.match(/^([^:：\\n]{1,80})\\s*[:：]\\s*([\\s\\S]+)$/);\n    if (colonMatch) {\n        const user = colonMatch[1].trim() || 'fan';\n        let rest = colonMatch[2].trim();\n        let verified = false;\n        const flagMatch = rest.match(/^v\\s*=\\s*([^:：]+)[:：]\\s*([\\s\\S]+)$/i);\n        if (flagMatch) {\n            verified = isExplicitVerified(flagMatch[1]);\n            rest = flagMatch[2].trim();\n        }\n        return { user, text: cleanSocialText(rest, user), verified };\n    }\n    return { user: 'fan', text: raw, verified: false };\n}\n\n// 表情包自愈清洗器：自动修复 AI 漏写右括号、顺序写反、缺描述或误用全角括号等情况\nfunction getAllAvailableStickers() {\n    const out = [];\n    if (appState.settings?.enableBuiltinStickers !== false) {\n        (appState.builtinStickers || []).forEach(s => {\n            if (s && s.id && s.name) out.push({ id: String(s.id).trim(), name: String(s.name).trim(), src: 'https://i.postimg.cc/' + String(s.id).trim() });\n        });\n    }\n    (appState.assets?.customStickers || []).forEach(s => {\n        if (s && s.id && s.name) out.push({ id: String(s.id).trim(), name: String(s.name).trim(), src: s.src || (/^https?:\\/\\//i.test(s.id) ? s.id : 'https://i.postimg.cc/' + s.id) });\n    });\n    return out;\n}\n\nfunction looksLikeStickerId(val) {\n    const s = String(val || '').trim();\n    if (!s) return false;\n    if (/^(https?:\\/\\/|data:image\\/|local_)/i.test(s)) return true;\n    if (/^[A-Za-z0-9_-]+\\/[A-Za-z0-9._()-]+$/.test(s)) return true;\n    if (/\\.(jpg|jpeg|png|gif|webp)(\\?.*)?$/i.test(s)) return true;\n    return false;\n}\n\nfunction sanitizeKakaoStickerTokens(rawText) {\n    let text = String(rawText ?? '');\n    if (!text.includes('bqb')) return text;\n\n    const allStickers = getAllAvailableStickers();\n    const byId = new Map();\n    const byName = new Map();\n    allStickers.forEach(s => {\n        byId.set(s.id, s);\n        byName.set(s.name, s);\n    });\n\n    // 1) 统一全角方括号/圆括号写法为半角 [bqb:...]\n    text = text.replace(/【\\s*bqb\\s*:([^】\\n]+)】/gi, '[bqb:$1]');\n    text = text.replace(/\\(\\s*bqb\\s*:([^)\\n]+)\\)/gi, '[bqb:$1]');\n\n    // 1.5) 自动修复旧版被括号提前截断并已存档的残缺表情包（如 [bqb:id:你这里]（脑袋）没事吧?]）\n    text = text.replace(/\\[\\s*bqb\\s*:([^|\\]\\n]+)\\]([（(][^\\[\\]\\n]+?)\\]/gi, (full, inner, tail) => {\n        return `[bqb:${inner}${tail}]`;\n    });\n\n    // 2) 仅对确实漏写闭合右括号的 [bqb:... 补全 ]；已经正常闭合的 [bqb:...]（即使描述里包含中英文括号）原样保留不被截断\n    text = text.replace(/\\[\\s*bqb\\s*:([^\\[\\]\\n]+)\\]|\\[\\s*bqb\\s*:([^\\[\\]\\n]+?)(?=\\s*(?:\\[|\\n|$))/gi, (full, closedInner, unclosedInner, offset) => {\n        if (closedInner !== undefined) return `[bqb:${closedInner}]`;\n        const beforeText = text.slice(0, offset).trim();\n        const hasUntranslatedForeignBefore = beforeText.length > 0 && /[\\uac00-\\ud7af\\u3040-\\u30ff]/.test(beforeText) && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(beforeText);\n        if (hasUntranslatedForeignBefore) {\n            const mTail = unclosedInner.match(/^(.*?)([（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*)$/);\n            if (mTail && mTail[1].trim()) {\n                // 若整个 unclosedInner 尾部并不是该表情包自身的已登记名字，才把尾部中文翻译拆出去\n                const cand = mTail[1].trim();\n                const fullColon = unclosedInner.indexOf(':');\n                const maybeId = fullColon > 0 ? unclosedInner.slice(0, fullColon).trim() : '';\n                const regName = byId.get(maybeId)?.name || '';\n                if (!regName || !unclosedInner.trim().endsWith(regName)) {\n                    return `[bqb:${cand}]${mTail[2]}`;\n                }\n            }\n        }\n        return `[bqb:${unclosedInner.trim()}]`;\n    });\n\n    // 3) 规范化每个 [bqb:...] 内部结构（修复顺序颠倒、补全缺失描述/ID、拦截无效编造ID）\n    text = text.replace(/\\[\\s*bqb\\s*:([^|\\]\\n]+)\\]/gi, (full, innerRaw) => {\n        const inner = String(innerRaw || '').trim();\n        if (!inner) return '';\n\n        let colonIdx = -1;\n        const protoMatch = inner.match(/^(?:https?:\\/\\/|data:image\\/[^;]+;base64,)/i);\n        if (protoMatch) {\n            colonIdx = inner.indexOf(':', protoMatch[0].length);\n        } else {\n            colonIdx = inner.indexOf(':');\n        }\n\n        let id = '';\n        let desc = '';\n        if (colonIdx < 0) {\n            // 只写了描述或只写了 ID\n            if (byName.has(inner)) {\n                const hit = byName.get(inner);\n                id = hit.id;\n                desc = hit.name;\n            } else if (byId.has(inner)) {\n                const hit = byId.get(inner);\n                id = hit.id;\n                desc = hit.name;\n            } else if (looksLikeStickerId(inner)) {\n                id = inner;\n                desc = '表情包';\n            } else {\n                return `[${inner}]`;\n            }\n        } else {\n            let left = inner.slice(0, colonIdx).trim();\n            let right = inner.slice(colonIdx + 1).trim();\n            // 若写成了 [bqb:表情描述:图片ID]，自动交换顺序\n            if (!looksLikeStickerId(left) && !byId.has(left) && (looksLikeStickerId(right) || byId.has(right))) {\n                const tmp = left;\n                left = right;\n                right = tmp;\n            }\n            id = left;\n            desc = right || (byId.get(id)?.name) || '表情包';\n        }\n\n        // 若 ID 不在白名单且也不是合法图片链接，尝试按描述从白名单找回真实 ID\n        if (!byId.has(id) && !looksLikeStickerId(id)) {\n            if (byName.has(desc)) {\n                id = byName.get(desc).id;\n            } else {\n                return `[${desc}]`;\n            }\n        }\n        return `[bqb:${id}:${desc}]`;\n    });\n\n    // 4) 若 AI 把中文翻译误写到了表情包后面（如 `韩语原文[bqb:id:desc]（中文翻译）`），自动移回表情包前面\n    text = text.replace(/^([^\\n\\[\\]]+?)\\s*((?:\\[bqb:[^\\]]+\\]\\s*)+)[（(]([^()（）]*[\\u4e00-\\u9fff][^()（）]*)[）)]\\s*$/g, (full, preText, stickers, cnTrans) => {\n        const cleanPre = preText.trim();\n        if (!cleanPre || /[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(cleanPre)) {\n            return full;\n        }\n        return `${cleanPre}（${cnTrans.trim()}）${stickers.trim()}`;\n    });\n\n    return text;\n}\n\n// 解析表情包地址：支持本地上传 ID、任意完整 http(s) 网址、以及 postimg 短 ID\nfunction resolveStickerSrc(rawId) {\n    const id = String(rawId || '').trim();\n    const list = appState.assets?.customStickers || [];\n    const found = list.find(s => s.id === id || s.src === id);\n    if (found && found.src) return found.src;\n    if (/^(https?:\\/\\/|data:image\\/)/i.test(id)) return id;\n    return 'https://i.postimg.cc/' + id;\n}\n\nfunction parseKakaoEmoji(text) {\n    let parsedText = escapeHtml(sanitizeKakaoStickerTokens(String(text ?? '')));\n    parsedText = parsedText.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, (full, imageId, description) => {\n        const src = resolveStickerSrc(imageId);\n        const desc = String(description).trim();\n        return `<img src=\"${src}\" class=\"kt-emoji\" alt=\"${desc}\" title=\"${desc}\">`;\n    });\n    return parsedText;\n}\n\nfunction renderKakaoMessage(sender, text, time) {\n    const raw = sanitizeKakaoStickerTokens(String(text ?? ''));\n    const tokenRegex = /\\[bqb:([^|\\]]+):([^\\]]+)\\]/g;\n    const parts = [];\n    let lastIndex = 0;\n    let match;\n    while ((match = tokenRegex.exec(raw)) !== null) {\n        if (match.index > lastIndex) parts.push({ type: 'text', value: raw.slice(lastIndex, match.index) });\n        parts.push({ type: 'emoji', value: match[0] });\n        lastIndex = match.index + match[0].length;\n    }\n    if (lastIndex < raw.length) parts.push({ type: 'text', value: raw.slice(lastIndex) });\n    if (!parts.length) parts.push({ type: 'text', value: raw });\n\n    const contentParts = parts.filter(p => p.type === 'emoji' || p.value.trim() !== '');\n    if (!contentParts.length) contentParts.push({ type: 'text', value: raw });\n\n    const isMe = String(sender || '').toLowerCase() === 'me' || sender === '我';\n    const msgClass = isMe ? 'kt-msg me' : 'kt-msg';\n    let html = `<div class=\"${msgClass}\"><div class=\"kt-name\">${escapeHtml(sender)}</div><div class=\"kt-message-stack\">`;\n\n    contentParts.forEach((part, index) => {\n        const isLast = index === contentParts.length - 1;\n        if (part.type === 'emoji') {\n            html += `<div class=\"kt-bubble-wrap kt-emoji-bubble-wrap\"><div class=\"kt-bubble\" style=\"background:transparent;box-shadow:none;padding:0;border-radius:0;\">${parseKakaoEmoji(part.value)}</div>${isLast ? `<div class=\"kt-time\">${escapeHtml(time)}</div>` : ''}</div>`;\n        } else {\n            html += `<div class=\"kt-bubble-wrap\"><div class=\"kt-bubble\">${formatBilingual(part.value)}</div>${isLast ? `<div class=\"kt-time\">${escapeHtml(time)}</div>` : ''}</div>`;\n        }\n    });\n    html += `</div></div>`;\n    return html;\n}\n\nfunction kakaoPreviewText(text) {\n    const healed = sanitizeKakaoStickerTokens(String(text ?? ''));\n    let value = healed.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, '[$2]').trim();\n    return value ? formatBilingual(value) : '表情包';\n}\n\nfunction kakaoChatInitial(name) {\n    const clean = String(name || 'Chat').replace(/\\s*\\([^)]*\\)\\s*$/, '').trim();\n    return clean.replace(/[^가-힣A-Za-z0-9一-龥]/g, '').slice(0, 2) || 'KT';\n}\n\nfunction renderKakaoChatList() {\n    const list = document.getElementById('kakao-chat-list');\n    if (!list) return;\n    const chats = appState.phoneData?.kt_chats || [];\n    if (!chats.length) {\n        list.innerHTML = '<div class=\"kt-list-empty\">暂无聊天记录，点击桌面“✨ 生成本轮”或右上角“🔄 重生成”</div>';\n        return;\n    }\n    list.innerHTML = chats.map((chat, index) => {\n        const messages = chat.messages || [];\n        const last = messages[messages.length - 1] || {};\n        const participantCount = Number(String(chat.count || '').replace(/[^0-9]/g, ''));\n        const isGroup = participantCount > 2;\n        const preview = kakaoPreviewText(last.m || '');\n        const initial = kakaoChatInitial(chat.name);\n        const unread = messages.filter(m => String(m.n || '').toLowerCase() !== 'me' && m.n !== '我').length;\n        return `\n            <div class=\"kt-chat-row\" onclick=\"openKakaoChat(${index})\">\n                <div class=\"kt-avatar ${isGroup ? 'group' : ''}\">${escapeHtml(initial)}</div>\n                <div class=\"kt-chat-main\">\n                    <div class=\"kt-chat-row-top\">\n                        <div class=\"kt-chat-name\">${escapeHtml(chat.name || 'Chat')}${chat.count ? ` <span style=\"color:#999;font-size:10px;\">${escapeHtml(chat.count)}</span>` : ''}</div>\n                        <div class=\"kt-chat-time\">${escapeHtml(last.t || '')}</div>\n                    </div>\n                    <div class=\"kt-chat-preview\">${preview}</div>\n                </div>\n                ${unread ? `<div class=\"kt-unread\">${unread > 99 ? '99+' : unread}</div>` : ''}\n            </div>`;\n    }).join('');\n}\n\nfunction buildMergedKakaoDisplayMessages(messages) {\n    const out = [];\n    const isPureSticker = (txt) => {\n        const cleaned = sanitizeKakaoStickerTokens(String(txt || '')).trim();\n        return cleaned.length > 0 && cleaned.replace(/\\[bqb:[^\\]]+\\]/g, '').trim() === '';\n    };\n    for (const msg of (messages || [])) {\n        if (!msg) continue;\n        const prev = out[out.length - 1];\n        // 同一人发完文字紧接着发纯表情包时，自动合并到同一个发送人气泡组里（只显示一次名字与底部时间）；不说话单独发表情包不受影响\n        if (prev && String(prev.n || '').trim() === String(msg.n || '').trim() && !isPureSticker(prev.m) && isPureSticker(msg.m)) {\n            prev.m = `${String(prev.m || '').trim()}${String(msg.m || '').trim()}`;\n            if (msg.t) prev.t = msg.t;\n        } else {\n            out.push({ n: msg.n, m: msg.m, t: msg.t });\n        }\n    }\n    return out;\n}\n\nfunction openKakaoChat(index) {\n    const chats = appState.phoneData?.kt_chats || [];\n    if (!chats[index]) return;\n    activeKakaoChatIndex = index;\n    const chat = chats[index];\n    document.getElementById('kt-title').innerHTML = `${escapeHtml(chat.name || 'Chat')} <span class=\"kt-group-count\">${escapeHtml(chat.count || '')}</span>`;\n    document.getElementById('kt-sub').innerText = chat.sub || '';\n    const chatArea = document.getElementById('kakao-chat');\n    const displayMsgs = buildMergedKakaoDisplayMessages(chat.messages || []);\n    chatArea.innerHTML = displayMsgs.map(c => renderKakaoMessage(c.n, c.m, c.t)).join('');\n    document.getElementById('kt-detail').classList.add('active');\n    setTimeout(() => { chatArea.scrollTop = chatArea.scrollHeight; }, 40);\n}\n\nfunction closeKakaoChat() {\n    activeKakaoChatIndex = -1;\n    document.getElementById('kt-detail').classList.remove('active');\n    renderKakaoChatList();\n}\n\nfunction sendKTMessage() {\n    const inputEl = document.getElementById('kt-input');\n    const text = inputEl.value.trim();\n    if (!text || activeKakaoChatIndex < 0) return;\n    inputEl.value = '';\n    const d = new Date();\n    const hour = d.getHours();\n    const ampm = hour >= 12 ? '오후' : '오전';\n    const displayHour = hour % 12 || 12;\n    const timeStr = `${ampm} ${displayHour}:${d.getMinutes().toString().padStart(2,'0')}`;\n\n    const chat = appState.phoneData.kt_chats[activeKakaoChatIndex];\n    if (!chat) return;\n    chat.messages.push({ n: 'Me', m: text, t: timeStr });\n    const chatArea = document.getElementById('kakao-chat');\n    chatArea.innerHTML += renderKakaoMessage('Me', text, timeStr);\n    chatArea.scrollTop = chatArea.scrollHeight;\n    renderKakaoChatList();\n\n    postToHost({\n        type: 'S26_KT_SEND',\n        chatIndex: activeKakaoChatIndex,\n        text,\n        timeStr\n    });\n}\n\ndocument.getElementById('kt-input').addEventListener('keypress', (e) => {\n    if (e.key === 'Enter') sendKTMessage();\n});\n\n// 清洗匿名论坛评论（防止AI误把 Ins/X 的 账号|评论 格式混进 Theqoo/Pann 导致出现孤立英文ID）\nfunction normalizeForumComments(rawReplies) {\n    const arr = (rawReplies || []).map(x => String(x || '').trim()).filter(Boolean);\n    if (!arr.length) return [];\n    const isStandaloneId = (s) => {\n        if (!s || s.length > 42) return false;\n        if (/^(user|me|我|ㅇㅇ|무명의\\s*더쿠)$/i.test(s)) return true;\n        // 纯英文/数字/下划线/点号组成的ID，不含空格和中文/韩文句子\n        return /^[A-Za-z0-9_.-]+$/.test(s) && !/^(ㅋㅋ+|ㅎㅎ+|ㅠㅠ+|ㅜㅜ+|ㄹㅇ|ㄷㄷ+|ㄱㅅ|ㅊㅋ|헐|대박)$/i.test(s);\n    };\n    const cleaned = [];\n    for (let i = 0; i < arr.length; i++) {\n        const cur = arr[i];\n        // 若单条内含 \"account|comment\"\n        if (cur.includes('|')) {\n            const parts = cur.split('|').map(p => p.trim()).filter(Boolean);\n            if (parts.length >= 2 && isStandaloneId(parts[0])) {\n                cleaned.push(parts.slice(1).join(' '));\n                continue;\n            }\n        }\n        // 若当前条是纯英文账号ID，且后面紧跟着一条真正的评论正文，则跳过账号ID\n        if (isStandaloneId(cur) && i + 1 < arr.length && !isStandaloneId(arr[i + 1])) {\n            continue;\n        }\n        // 丢弃孤立的纯英文ID\n        if (isStandaloneId(cur)) continue;\n        cleaned.push(cur);\n    }\n    return cleaned;\n}\n\n// 论坛详情 (Theqoo & Pann)\nfunction formatForumTitle(rawTitle, allowHotTag = true) {\n    let t = String(rawTitle || '').trim();\n    const hotLeadRe = /^(?:[\\[\\【]\\s*HOT\\s*[\\]\\】]|HOT\\b(?!\\.))\\s*[:：\\-·]?\\s*/i;\n    let hasHot = false;\n    while (hotLeadRe.test(t)) {\n        hasHot = true;\n        t = t.replace(hotLeadRe, '').trim();\n    }\n    if (hasHot) {\n        // 清理中文翻译括号开头多带出来的重复 HOT（如 （HOT 刚刚...） -> （刚刚...）），同时保留 H.O.T. 等正常词\n        t = t.replace(/([（(])\\s*(?:[\\[\\【]\\s*HOT\\s*[\\]\\】]|HOT\\b(?!\\.))\\s*[:：\\-·]?\\s*/gi, '$1');\n    } else {\n        t = t.replace(/([（(])\\s*(?:[\\[\\【]\\s*HOT\\s*[\\]\\】]|HOT\\s*[:：\\-·])\\s*/gi, '$1');\n    }\n    let displayTitle = formatBilingual(t);\n    if (hasHot && allowHotTag) {\n        displayTitle = `<span class=\"hot-tag\">HOT</span> ` + displayTitle;\n    }\n    return displayTitle;\n}\n\nwindow.openForumDetail = function(app, index) {\n    const detailEl = document.getElementById(`${app}-detail`);\n    const listEl = document.getElementById(`${app}-list`);\n    const dataKey = app === 'theqoo' ? 'tq' : 'pn';\n    const post = appState.phoneData[dataKey][index];\n    if (!post) return;\n    const color = app === 'theqoo' ? 'var(--tq-blue)' : 'var(--pn-red)';\n    const displayTitle = formatForumTitle(post.t || '', app === 'theqoo');\n    const validReplies = normalizeForumComments(post.r);\n\n    detailEl.innerHTML = `\n        <div class=\"detail-back\" onclick=\"window.closeForumDetail('${app}')\">‹ 返回列表</div>\n        <div class=\"post-title\" style=\"cursor:default;\"><span>${displayTitle}</span></div>\n        <div class=\"post-body\">${formatBilingual(post.b)}</div>\n        <div class=\"comment-section\">\n            <span class=\"comment-section-title\" style=\"color:${color};\">베스트 댓글 (热门评论)</span>\n            ${validReplies.map(r => `\n                <div class=\"comment\">\n                    <div class=\"c-header\">${app === 'theqoo' ? '무명의 더쿠' : 'ㅇㅇ'}</div>\n                    <div class=\"c-text\">${formatBilingual(r)}</div>\n                    <div class=\"c-actions\"><span onclick=\"window.vote(this)\">👍 <b>${Math.floor(Math.random()*1200)+150}</b></span></div>\n                </div>\n            `).join('')}\n        </div>`;\n    listEl.style.display = 'none';\n    detailEl.classList.add('active');\n};\n\nwindow.closeForumDetail = function(app) {\n    document.getElementById(`${app}-detail`).classList.remove('active');\n    document.getElementById(`${app}-list`).style.display = 'block';\n};\n\n// 统一社交详情页 (支持 X / TikTok / YouTube)\nwindow.openSocialDetail = function(app, index) {\n    const detailEl = document.getElementById(`${app}-detail`);\n    const listEl = document.getElementById(`${app}-feed`);\n    const post = appState.phoneData[app]?.[index];\n    if (!post || !detailEl || !listEl) return;\n\n    const colors = ['#f09433', '#e6683c', '#dc2743', '#cc2366', '#bc1888', '#0095f6', '#764ba2', '#2A5DA9'];\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\" style=\"width:13px;height:13px;margin-left:3px;display:inline-block;vertical-align:middle;\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n    const comments = normalizeSocialComments(post.comments);\n\n    let headerHtml = '';\n    if (app === 'tw') {\n        headerHtml = `\n            <div class=\"tweet-item\" style=\"border-bottom:none;cursor:default;\">\n                <div class=\"tw-avatar\" style=\"background:${colors[index%colors.length]};\">${escapeHtml(String(post.u||'').charAt(0).toUpperCase())}</div>\n                <div class=\"tw-content\">\n                    <div class=\"tw-user-info\"><span class=\"tw-name\">${escapeHtml(post.u)}</span>${isVerifiedAccount(post.u, post.v) ? vIcon : ''}<span class=\"tw-handle\">@${escapeHtml(String(post.u||'').toLowerCase())}</span></div>\n                    <div class=\"tw-text\" style=\"margin-top:8px;\">${formatBilingual(post.b, post.u)}</div>\n                    <div class=\"tw-actions\" class=\"tw-actions tw-detail-actions\">\n                        <div>💬 ${comments.length}</div>\n                        <div>🔁 ${escapeHtml(post.rt)}</div>\n                        <div>❤️ ${escapeHtml(post.likes)}</div>\n                    </div>\n                </div>\n            </div>`;\n    } else if (app === 'tk') {\n        headerHtml = `\n            <div style=\"padding:16px;border-bottom:1px solid #333;background:#000;color:#fff;\">\n                <div class=\"tk-user\" style=\"margin-bottom:8px;\">@${escapeHtml(post.u)} ${isVerifiedAccount(post.u, post.v) ? vIcon : ''}</div>\n                <div style=\"font-size:12.5px;color:#bbb;margin-bottom:8px;\">[视频: ${escapeHtml(post.desc)}]</div>\n                <div class=\"tk-caption\" style=\"color:#fff;\">${formatBilingual(post.caption, post.u)}</div>\n                <div style=\"margin-top:10px;color:#aaa;font-size:12.5px;\">❤️ ${escapeHtml(post.likes)}　💬 ${comments.length}</div>\n            </div>`;\n    } else if (app === 'yt') {\n        headerHtml = `\n            <div class=\"yt-thumbnail\" style=\"aspect-ratio:16/9;\"><div>▶ ${formatBilingual(post.title, post.channel)}</div></div>\n            <div class=\"yt-detail-meta-box\">\n                <div class=\"yt-title\" style=\"font-size:16px;margin-bottom:8px;\">${formatBilingual(post.title, post.channel)}</div>\n                <div class=\"yt-sub\" style=\"margin-bottom:12px;\">${escapeHtml(post.views)} 次观看 · ${escapeHtml(post.time)}</div>\n                <div style=\"display:flex;align-items:center;gap:10px;\">\n                    <div class=\"yt-channel-avatar\" style=\"background:${colors[index%colors.length]};display:flex;justify-content:center;align-items:center;color:#fff;font-weight:700;\">${escapeHtml((post.channel||'?').charAt(0).toUpperCase())}</div>\n                    <div style=\"font-weight:700;font-size:14px;\">${escapeHtml(post.channel)} ${isVerifiedAccount(post.channel, post.v) ? vIcon : ''}</div>\n                </div>\n            </div>\n            <div style=\"padding:12px 14px 4px;font-weight:700;font-size:14px;\">评论 ${comments.length}</div>`;\n    }\n\n    detailEl.innerHTML = `\n        <div class=\"detail-back\" onclick=\"window.closeSocialDetail('${app}')\">‹ 返回</div>\n        ${headerHtml}\n        <div class=\"comments-list\" style=\"padding-top:14px;\">\n            ${comments.map((c, i) => {\n                const parsed = parseSocialComment(c);\n                const cUser = parsed.user || 'fan';\n                const cV = isVerifiedAccount(cUser, parsed.verified ? '是' : '否') ? vIcon : '';\n                if (app === 'yt') {\n                    return `<div class=\"yt-comment-item\"><div class=\"yt-comment-avatar\" style=\"background:${colors[(i+3)%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div><div class=\"yt-comment-main\"><div class=\"yt-comment-user\">${escapeHtml(cUser)}${cV}</div><div class=\"yt-comment-text\">${formatBilingual(parsed.text, cUser)}</div></div></div>`;\n                }\n                return `<div class=\"comment-item\" style=\"padding:8px 14px;margin-bottom:0;\">\n                    <div class=\"comment-left\">\n                        <div class=\"comment-avatar\" style=\"background:${colors[(i+3)%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div>\n                        <div class=\"comment-body\"><div class=\"comment-user-text\"><span class=\"username\">${escapeHtml(cUser)}${cV}</span> <span>${formatBilingual(parsed.text, cUser)}</span></div></div>\n                    </div>\n                    <div class=\"comment-right\"><svg class=\"comment-like-icon\" onclick=\"window.toggleLike(this)\" viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg></div>\n                </div>`;\n            }).join('')}\n        </div>`;\n\n    listEl.style.display = 'none';\n    detailEl.classList.add('active');\n};\n\nwindow.closeSocialDetail = function(app) {\n    const detail = document.getElementById(`${app}-detail`);\n    const feed = document.getElementById(`${app}-feed`);\n    if (detail) detail.classList.remove('active');\n    if (feed) feed.style.display = 'block';\n};\n\nwindow.vote = function(el) {\n    if (el.style.pointerEvents === 'none') return;\n    const b = el.querySelector('b');\n    b.innerText = parseInt(b.innerText, 10) + 1;\n    el.style.color = '#ff2a2a';\n    el.style.pointerEvents = 'none';\n};\n\nwindow.toggleLike = function(el) {\n    el.classList.toggle('liked');\n};\n\n// 渲染全部数据\nfunction renderAllPhoneData() {\n    const data = appState.phoneData || {};\n    const updateBadge = (id, count) => {\n        const badge = document.getElementById(id);\n        if (!badge) return;\n        if (count > 0) {\n            badge.style.display = 'block';\n            badge.innerText = count > 99 ? '99+' : count;\n        } else {\n            badge.style.display = 'none';\n        }\n    };\n    updateBadge('badge-tq', (data.tq || []).length);\n    updateBadge('badge-kt', (data.kt_chats || []).length);\n    updateBadge('badge-pn', (data.pn || []).length);\n    updateBadge('badge-ins', (data.ins || []).length);\n    updateBadge('badge-tw', (data.tw || []).length);\n    updateBadge('badge-tk', (data.tk || []).length);\n    updateBadge('badge-yt', (data.yt || []).length);\n\n    // Calendar Widget\n    const cal = data.calendar || {};\n    const renderEvent = (evt) => {\n        if (!evt) return '';\n        const match = String(evt).match(/^(\\d{1,2}:\\d{2})\\s+(.*)$/);\n        if (match) return `<div class=\"cal-event\"><span class=\"cal-event-time\">${escapeHtml(match[1])}</span><span>${escapeHtml(match[2])}</span></div>`;\n        return `<div class=\"cal-event\"><span>${escapeHtml(evt)}</span></div>`;\n    };\n    document.getElementById('desktop-widgets').innerHTML = `\n        <div class=\"widget-calendar\">\n            <div class=\"cal-header-row\">\n                <div class=\"cal-header\"><svg class=\"cal-icon-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z\"/></svg><span>日程与备忘</span></div>\n                <button class=\"cal-regen-btn\" id=\"regen-btn-calendar\" onclick=\"requestRegen('calendar')\"><span class=\"regen-icon\"><svg class=\"cal-regen-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z\"/></svg></span> 刷新</button>\n            </div>\n            <div class=\"cal-date\">${escapeHtml(cal.date || '等待同步故事日期...')}</div>\n            ${renderEvent(cal.event1)}\n            ${renderEvent(cal.event2)}\n            ${renderEvent(cal.event3)}\n        </div>`;\n\n    // Theqoo\n    const tqList = document.getElementById('theqoo-list');\n    tqList.innerHTML = (data.tq || []).length ? data.tq.map((p, i) => {\n        const displayTitle = formatForumTitle(p.t || '', true);\n        return `<div class=\"post-item\" onclick=\"window.openForumDetail('theqoo', ${i})\">\n            <div class=\"post-title\">\n                <span style=\"flex:1;padding-right:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">${displayTitle}</span>\n                <span class=\"post-meta\">👁 ${Math.floor(Math.random()*45+10)}만<br>💬 ${normalizeForumComments(p.r).length}</span>\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">暂无 Theqoo 帖子</div>';\n\n    // KakaoTalk\n    renderKakaoChatList();\n    if (activeKakaoChatIndex >= 0 && data.kt_chats?.[activeKakaoChatIndex]) {\n        openKakaoChat(activeKakaoChatIndex);\n    } else {\n        document.getElementById('kt-detail').classList.remove('active');\n        activeKakaoChatIndex = -1;\n    }\n\n    // Pann\n    const pnList = document.getElementById('pann-list');\n    pnList.innerHTML = (data.pn || []).length ? data.pn.map((p, i) => {\n        const displayTitle = formatForumTitle(p.t || '', false);\n        return `<div class=\"post-item\" onclick=\"window.openForumDetail('pann', ${i})\">\n            <div class=\"post-title\">\n                <span style=\"flex:1;padding-right:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">${displayTitle}</span>\n                <span class=\"post-meta\">💬 ${normalizeForumComments(p.r).length}</span>\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">暂无 Pann 帖子</div>';\n\n    const colors = ['#f09433', '#e6683c', '#dc2743', '#cc2366', '#bc1888', '#0095f6', '#764ba2', '#2A5DA9'];\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n\n    // Instagram\n    document.getElementById('ins-feed').innerHTML = (data.ins || []).length ? data.ins.map(f => {\n        const imgDescs = String(f.imgDesc || '').split(',').map(s => s.trim()).filter(Boolean);\n        const carouselHtml = (imgDescs.length ? imgDescs : ['动态配图']).map((desc, idx) => `\n            <div class=\"photo-mock\">\n                ${imgDescs.length > 1 ? `<div class=\"photo-counter\">${idx + 1} / ${imgDescs.length}</div>` : ''}\n                <div class=\"photo-text\">[图片: ${escapeHtml(desc)}]</div>\n            </div>`).join('');\n        return `<div class=\"ins-feed-card\">\n            <div class=\"post-header\">\n                <div class=\"user-info\">\n                    <div class=\"story-ring\"><img src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffe6ea'/><circle cx='50' cy='40' r='20' fill='%23ffb7c5'/><path d='M20 100 Q 50 60 80 100' fill='%23ffb7c5'/></svg>\"></div>\n                    <div class=\"username-wrap\">\n                        <div class=\"username\">${escapeHtml(f.u)}${isVerifiedAccount(f.u, f.v) ? vIcon : ''}</div>\n                        <div class=\"location\">${escapeHtml(f.loc)}</div>\n                    </div>\n                </div>\n            </div>\n            <div class=\"post-image-container\">${carouselHtml}</div>\n            <div class=\"post-actions\"><svg class=\"heart-active\" viewBox=\"0 0 24 24\"><path d=\"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z\"/></svg></div>\n            <div class=\"likes-count\">좋아요 ${escapeHtml(f.likes)}개</div>\n            <div class=\"caption\"><span class=\"username\">${escapeHtml(f.u)}</span> ${formatBilingual(f.caption, f.u)}</div>\n            <div class=\"comments-list\">\n                ${normalizeSocialComments(f.comments).map((c, i) => {\n                    const parsed = parseSocialComment(c);\n                    const cUser = parsed.user || 'fan';\n                    const cV = isVerifiedAccount(cUser, parsed.verified ? '是' : '否') ? vIcon : '';\n                    return `<div class=\"comment-item\">\n                        <div class=\"comment-left\">\n                            <div class=\"comment-avatar\" style=\"background:${colors[i%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div>\n                            <div class=\"comment-body\"><div class=\"comment-user-text\"><span class=\"username\">${escapeHtml(cUser)}${cV}</span> <span>${formatBilingual(parsed.text, cUser)}</span></div></div>\n                        </div>\n                        <svg class=\"comment-like-icon\" onclick=\"window.toggleLike(this)\" viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg>\n                    </div>`;\n                }).join('')}\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">暂无 Instagram 动态</div>';\n\n    // X / Twitter\n    document.getElementById('tw-feed').innerHTML = (data.tw || []).length ? data.tw.map((p, i) => `\n        <div class=\"tweet-item\" onclick=\"window.openSocialDetail('tw', ${i})\">\n            <div class=\"tw-avatar\" style=\"background:${colors[i%colors.length]};\">${escapeHtml(String(p.u||'').charAt(0).toUpperCase())}</div>\n            <div class=\"tw-content\">\n                <div class=\"tw-user-info\"><span class=\"tw-name\">${escapeHtml(p.u)}</span>${isVerifiedAccount(p.u, p.v) ? vIcon : ''}<span class=\"tw-handle\">@${escapeHtml(String(p.u||'').toLowerCase())}</span></div>\n                <div class=\"tw-text\">${formatBilingual(p.b, p.u)}</div>\n                <div class=\"tw-actions\">\n                    <div>💬 ${normalizeSocialComments(p.comments).length}</div>\n                    <div>🔁 ${escapeHtml(p.rt)}</div>\n                    <div>❤️ ${escapeHtml(p.likes)}</div>\n                </div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\">暂无 X 推文</div>';\n\n    // TikTok\n    document.getElementById('tk-feed').innerHTML = (data.tk || []).length ? data.tk.map((p, i) => `\n        <div class=\"tk-video-item\" onclick=\"window.openSocialDetail('tk', ${i})\">\n            <div class=\"tk-video-mock\"><div class=\"tk-video-desc\">[视频: ${escapeHtml(p.desc)}]</div></div>\n            <div class=\"tk-overlay\">\n                <div class=\"tk-user\">@${escapeHtml(p.u)} ${isVerifiedAccount(p.u, p.v) ? vIcon : ''}</div>\n                <div class=\"tk-caption\">${formatBilingual(p.caption, p.u)}</div>\n            </div>\n            <div class=\"tk-side-actions\">\n                <div><div class=\"tk-action-icon\" style=\"background:#eee;color:#000;font-weight:800;\">${escapeHtml((p.u||'?').charAt(0).toUpperCase())}</div></div>\n                <div><div class=\"tk-action-icon\">❤️</div><div class=\"tk-action-text\">${escapeHtml(p.likes)}</div></div>\n                <div><div class=\"tk-action-icon\">💬</div><div class=\"tk-action-text\">${normalizeSocialComments(p.comments).length}</div></div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\" style=\"color:#aaa;\">暂无 TikTok 视频</div>';\n\n    // YouTube\n    document.getElementById('yt-feed').innerHTML = (data.yt || []).length ? data.yt.map((p, i) => `\n        <div class=\"yt-video-item\" onclick=\"window.openSocialDetail('yt', ${i})\">\n            <div class=\"yt-thumbnail\"><div>[视频封面: ${formatBilingual(p.title, p.channel)}]</div><div class=\"yt-duration\">03:45</div></div>\n            <div class=\"yt-info\">\n                <div class=\"yt-channel-avatar\" style=\"background:${colors[i%colors.length]};display:flex;justify-content:center;align-items:center;color:#fff;font-weight:700;\">${escapeHtml((p.channel||'?').charAt(0).toUpperCase())}</div>\n                <div class=\"yt-meta\">\n                    <div class=\"yt-title\">${formatBilingual(p.title, p.channel)}</div>\n                    <div class=\"yt-sub\">${escapeHtml(p.channel)} ${isVerifiedAccount(p.channel, p.v) ? vIcon : ''} · ${escapeHtml(p.views)} 次观看 · ${escapeHtml(p.time)}</div>\n                </div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\">暂无 YouTube 视频</div>';\n}\n\n// 渲染模块勾选控件（默认收起，点击展开）\nlet isModuleChipsExpanded = false;\n\nfunction toggleModuleChipsCollapse(forceState) {\n    isModuleChipsExpanded = typeof forceState === 'boolean' ? forceState : !isModuleChipsExpanded;\n    const bar = document.getElementById('qc-mod-toggle-bar');\n    const body = document.getElementById('qc-mod-collapse-body');\n    if (bar) bar.classList.toggle('expanded', isModuleChipsExpanded);\n    if (body) body.classList.toggle('expanded', isModuleChipsExpanded);\n    renderModuleToggles();\n}\n\nfunction renderModuleToggles() {\n    const enabled = appState.settings.enabledModules || {};\n    const activeCount = MODULES.filter(m => enabled[m.key]).length;\n    const sumEl = document.getElementById('qc-mod-summary');\n    if (sumEl) {\n        sumEl.innerText = isModuleChipsExpanded\n            ? `本轮生成模块（点击收起 · 已选 ${activeCount}/${MODULES.length}）`\n            : `本轮生成模块（点击展开 · 已选 ${activeCount}/${MODULES.length}）`;\n    }\n    const chipsEl = document.getElementById('qc-module-chips');\n    const gridEl = document.getElementById('set-mod-grid');\n    if (chipsEl) {\n        chipsEl.innerHTML = MODULES.map(m => `\n            <div class=\"qc-chip ${enabled[m.key] ? 'active' : ''}\" onclick=\"toggleModule('${m.key}')\">${enabled[m.key] ? '✓ ' : ''}${m.short}</div>\n        `).join('');\n    }\n    if (gridEl) {\n        gridEl.innerHTML = MODULES.map(m => `\n            <label class=\"set-mod-item\">\n                <input type=\"checkbox\" ${enabled[m.key] ? 'checked' : ''} onchange=\"toggleModule('${m.key}', this.checked)\">\n                <span>${m.label}</span>\n            </label>\n        `).join('');\n    }\n}\n\nfunction toggleModule(key, forceVal) {\n    const cur = !!appState.settings.enabledModules[key];\n    appState.settings.enabledModules[key] = typeof forceVal === 'boolean' ? forceVal : !cur;\n    renderModuleToggles();\n    postToHost({ type: 'S26_UPDATE_MODULES', enabledModules: appState.settings.enabledModules });\n}\n\nfunction setPresetModules(mode) {\n    MODULES.forEach(m => {\n        if (mode === 'all') {\n            appState.settings.enabledModules[m.key] = true;\n        } else if (mode === 'five') {\n            appState.settings.enabledModules[m.key] = ['calendar', 'tq', 'kt', 'pn', 'ins', 'tw'].includes(m.key);\n        }\n    });\n    renderModuleToggles();\n    postToHost({ type: 'S26_UPDATE_MODULES', enabledModules: appState.settings.enabledModules });\n}\n\n// 手机机身配色与自定义美化方案控制（仅改顶栏/横线/边框/壁纸/字体，绝不动 App 原生样式与昼夜模式）\nconst SHELL_PRESETS = [\n    { id: 'default', name: '🌸 樱花极光', fillType: 'gradient', c1: '#ffb7c5', c2: '#a2c2ff', border: '#f2e1e4', opacity: 92, dividerMode: 'default', dividerColor: '#ffffff', fgMode: 'light', isDefault: true },\n    { id: 'full_glass', name: '✨ 全透明露壁纸', fillType: 'solid', c1: '#ffffff', c2: '#ffffff', border: '#e8e4ee', opacity: 0, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'dark' },\n    { id: 'sea_salt', name: '🌊 海盐冰蓝', fillType: 'gradient', c1: '#9ad0ff', c2: '#cfe8ff', border: '#d4e9fa', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'peach_cream', name: '🍑 蜜桃奶油', fillType: 'gradient', c1: '#ffbfa8', c2: '#ffe1d2', border: '#f7d8cc', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'matcha', name: '🌿 抹茶青提', fillType: 'gradient', c1: '#a8d8b5', c2: '#d8eedc', border: '#cfe5d3', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'taro_lilac', name: '💜 香芋星紫', fillType: 'gradient', c1: '#c4aef8', c2: '#e4d5ff', border: '#dcd0f5', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'pearl_white', name: '🤍 珍珠陶瓷', fillType: 'solid', c1: '#f5f6f9', c2: '#f5f6f9', border: '#e3e5ec', opacity: 95, dividerMode: 'default', dividerColor: '#d9dce6', fgMode: 'dark' },\n    { id: 'titanium_dark', name: '🖤 钛金暗夜', fillType: 'gradient', c1: '#232736', c2: '#3a4058', border: '#2f3448', opacity: 95, dividerMode: 'transparent', dividerColor: '#3a4058', fgMode: 'light' }\n];\n\nfunction hexToRgb(hex) {\n    const clean = String(hex || '').replace('#', '').trim();\n    if (!/^[0-9a-f]{6}$/i.test(clean)) return { r: 200, g: 200, b: 200 };\n    return {\n        r: parseInt(clean.slice(0, 2), 16),\n        g: parseInt(clean.slice(2, 4), 16),\n        b: parseInt(clean.slice(4, 6), 16)\n    };\n}\n\nfunction hexToRgbaStr(hex, alpha) {\n    const { r, g, b } = hexToRgb(hex);\n    return `rgba(${r}, ${g}, ${b}, ${alpha})`;\n}\n\nfunction computeStatusFgColor(fillType, c1, c2, fgMode, opacity) {\n    if (fgMode === 'light') return '#ffffff';\n    if (fgMode === 'dark') return '#222634';\n    if (opacity <= 20) {\n        return appState.settings?.darkMode ? '#ffffff' : '#222634';\n    }\n    const rgb1 = hexToRgb(c1);\n    const rgb2 = fillType === 'solid' ? rgb1 : hexToRgb(c2);\n    const lum1 = (0.299 * rgb1.r + 0.587 * rgb1.g + 0.114 * rgb1.b) / 255;\n    const lum2 = (0.299 * rgb2.r + 0.587 * rgb2.g + 0.114 * rgb2.b) / 255;\n    const avgLum = (lum1 + lum2) / 2;\n    return avgLum > 0.72 ? '#222634' : '#ffffff';\n}\n\nfunction applyShellThemeToDOM() {\n    const s = appState.settings || {};\n    const enabled = !!s.shellCustomEnabled;\n    document.body.classList.toggle('custom-shell', enabled);\n\n    const root = document.documentElement;\n    if (enabled) {\n        const fillType = s.shellFillType === 'solid' ? 'solid' : 'gradient';\n        const c1 = s.shellStatusColor1 || '#ffb7c5';\n        const c2 = s.shellStatusColor2 || '#a2c2ff';\n        const border = s.shellBorderColor || '#f2e1e4';\n        const opacity = typeof s.shellStatusOpacity === 'number' ? Math.min(100, Math.max(0, s.shellStatusOpacity)) : 92;\n        const alpha = Number((opacity / 100).toFixed(2));\n        const fg = computeStatusFgColor(fillType, c1, c2, s.shellFgMode || 'auto', opacity);\n        const isDarkFg = fg !== '#ffffff';\n\n        const statusBg = opacity === 0\n            ? 'transparent'\n            : (fillType === 'solid'\n                ? hexToRgbaStr(c1, alpha)\n                : `linear-gradient(135deg, ${hexToRgbaStr(c1, alpha)}, ${hexToRgbaStr(c2, alpha)})`);\n\n        const divMode = s.shellDividerMode || 'default';\n        const divColor = s.shellDividerColor || '#ffffff';\n        let dividerCss = isDarkFg ? '1px solid rgba(0, 0, 0, 0.12)' : '1px solid rgba(255, 255, 255, 0.42)';\n        if (divMode === 'transparent') {\n            dividerCss = '1px solid transparent';\n        } else if (divMode === 'custom') {\n            dividerCss = `1px solid ${divColor}`;\n        }\n\n        root.style.setProperty('--custom-status-bg', statusBg);\n        root.style.setProperty('--custom-status-blur', opacity === 0 ? 'none' : (opacity < 100 ? 'blur(12px)' : 'none'));\n        root.style.setProperty('--custom-status-divider', dividerCss);\n        root.style.setProperty('--custom-status-fg', fg);\n        root.style.setProperty('--custom-status-pill-bg', isDarkFg ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.24)');\n        root.style.setProperty('--custom-status-border', isDarkFg ? 'rgba(0, 0, 0, 0.14)' : 'rgba(255, 255, 255, 0.42)');\n        root.style.setProperty('--custom-status-shadow', isDarkFg ? 'none' : '0 1px 4px rgba(0,0,0,0.28)');\n        postToHost({ type: 'S26_PREVIEW_BORDER', borderColor: border });\n    } else {\n        postToHost({ type: 'S26_PREVIEW_BORDER', borderColor: s.darkMode ? '#2c3042' : '#f2e1e4' });\n    }\n\n    const badge = document.getElementById('shell-theme-badge');\n    if (badge) {\n        if (!enabled) {\n            badge.innerText = '🌸 默认樱花极光';\n        } else {\n            const p = SHELL_PRESETS.find(x => x.id === s.shellPresetId);\n            badge.innerText = p ? p.name : '🎨 自定义机身配色';\n        }\n    }\n}\n\nfunction renderShellThemeUI() {\n    const s = appState.settings || {};\n    const grid = document.getElementById('shell-preset-grid');\n    if (grid) {\n        const activeId = s.shellCustomEnabled ? (s.shellPresetId || 'custom') : 'default';\n        grid.innerHTML = SHELL_PRESETS.map(p => {\n            const bg = p.opacity === 0\n                ? 'repeating-conic-gradient(#d8dce8 0% 25%, #fff 0% 50%) 50% / 8px 8px'\n                : (p.fillType === 'solid' ? p.c1 : `linear-gradient(135deg, ${p.c1}, ${p.c2})`);\n            return `\n                <button type=\"button\" class=\"shell-preset-btn ${activeId === p.id ? 'active' : ''}\" onclick=\"selectShellPreset('${p.id}')\">\n                    <span class=\"shell-swatch\" style=\"background:${bg};border-color:${p.border};\"></span>\n                    <span>${escapeHtml(p.name)}</span>\n                </button>\n            `;\n        }).join('');\n    }\n    const fillEl = document.getElementById('cfg-shell-fill-type');\n    const fgEl = document.getElementById('cfg-shell-fg-mode');\n    const opEl = document.getElementById('cfg-shell-opacity');\n    const opValEl = document.getElementById('val-shell-opacity');\n    const c1El = document.getElementById('cfg-shell-c1');\n    const c2El = document.getElementById('cfg-shell-c2');\n    const bEl = document.getElementById('cfg-shell-border');\n    const divModeEl = document.getElementById('cfg-shell-divider-mode');\n    const divColEl = document.getElementById('cfg-shell-divider-color');\n    const divColWrap = document.getElementById('wrap-shell-divider-color');\n    const c2Wrap = document.getElementById('wrap-shell-c2');\n    const lbl1 = document.getElementById('lbl-shell-c1');\n\n    const opNum = typeof s.shellStatusOpacity === 'number' ? s.shellStatusOpacity : 92;\n    if (fillEl) fillEl.value = s.shellFillType || 'gradient';\n    if (fgEl) fgEl.value = s.shellFgMode || 'auto';\n    if (opEl) opEl.value = opNum;\n    if (opValEl) opValEl.innerText = `${opNum}%`;\n    if (c1El) c1El.value = s.shellStatusColor1 || '#ffb7c5';\n    if (c2El) c2El.value = s.shellStatusColor2 || '#a2c2ff';\n    if (bEl) bEl.value = s.shellBorderColor || '#f2e1e4';\n    if (divModeEl) divModeEl.value = s.shellDividerMode || 'default';\n    if (divColEl) divColEl.value = s.shellDividerColor || '#ffffff';\n\n    const isSolid = (s.shellFillType || 'gradient') === 'solid';\n    if (c2Wrap) c2Wrap.style.opacity = isSolid ? '0.38' : '1';\n    if (c2El) c2El.disabled = isSolid;\n    if (lbl1) lbl1.innerText = isSolid ? '顶栏纯色' : '顶栏渐变起色';\n\n    const isCustomDiv = (s.shellDividerMode || 'default') === 'custom';\n    if (divColWrap) divColWrap.style.opacity = isCustomDiv ? '1' : '0.38';\n    if (divColEl) divColEl.disabled = !isCustomDiv;\n\n    applyShellThemeToDOM();\n}\n\nfunction selectShellPreset(presetId) {\n    const p = SHELL_PRESETS.find(x => x.id === presetId);\n    if (!p) return;\n    if (p.isDefault) {\n        resetShellTheme();\n        return;\n    }\n    appState.settings.shellCustomEnabled = true;\n    appState.settings.shellPresetId = p.id;\n    appState.settings.shellFillType = p.fillType;\n    appState.settings.shellStatusColor1 = p.c1;\n    appState.settings.shellStatusColor2 = p.c2;\n    appState.settings.shellStatusOpacity = typeof p.opacity === 'number' ? p.opacity : 92;\n    appState.settings.shellDividerMode = p.dividerMode || 'default';\n    appState.settings.shellDividerColor = p.dividerColor || '#ffffff';\n    appState.settings.shellBorderColor = p.border;\n    appState.settings.shellFgMode = p.fgMode || 'auto';\n    renderShellThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction onShellColorInputChange() {\n    appState.settings.shellCustomEnabled = true;\n    appState.settings.shellPresetId = 'custom';\n    appState.settings.shellFillType = document.getElementById('cfg-shell-fill-type')?.value || 'gradient';\n    appState.settings.shellFgMode = document.getElementById('cfg-shell-fg-mode')?.value || 'auto';\n    const rawOp = parseInt(document.getElementById('cfg-shell-opacity')?.value ?? '92', 10);\n    appState.settings.shellStatusOpacity = Number.isNaN(rawOp) ? 92 : Math.min(100, Math.max(0, rawOp));\n    appState.settings.shellStatusColor1 = document.getElementById('cfg-shell-c1')?.value || '#ffb7c5';\n    appState.settings.shellStatusColor2 = document.getElementById('cfg-shell-c2')?.value || '#a2c2ff';\n    appState.settings.shellBorderColor = document.getElementById('cfg-shell-border')?.value || '#f2e1e4';\n    appState.settings.shellDividerMode = document.getElementById('cfg-shell-divider-mode')?.value || 'default';\n    appState.settings.shellDividerColor = document.getElementById('cfg-shell-divider-color')?.value || '#ffffff';\n    renderShellThemeUI();\n}\n\nfunction saveShellTheme() {\n    onShellColorInputChange();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction resetShellTheme() {\n    appState.settings.shellCustomEnabled = false;\n    appState.settings.shellPresetId = 'default';\n    appState.settings.shellFillType = 'gradient';\n    appState.settings.shellStatusColor1 = '#ffb7c5';\n    appState.settings.shellStatusColor2 = '#a2c2ff';\n    appState.settings.shellStatusOpacity = 92;\n    appState.settings.shellDividerMode = 'default';\n    appState.settings.shellDividerColor = '#ffffff';\n    appState.settings.shellBorderColor = '#f2e1e4';\n    appState.settings.shellFgMode = 'auto';\n    renderShellThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// --- 桌面「日程与备忘」点缀色控制 ---\nconst CAL_ACCENT_PRESETS = [\n    { id: 'default', name: '默认红', color: '#ff3b30', isDefault: true },\n    { id: 'sakura', name: '樱花粉', color: '#f07195' },\n    { id: 'ice_blue', name: '冰川蓝', color: '#4d93d9' },\n    { id: 'lilac', name: '香芋紫', color: '#8f7ae6' },\n    { id: 'matcha', name: '抹茶绿', color: '#4ca674' },\n    { id: 'caramel', name: '焦糖棕', color: '#b57852' },\n    { id: 'slate', name: '墨岩灰', color: '#4c566a' },\n    { id: 'gold', name: '奶杏金', color: '#d49442' }\n];\n\nfunction applyCalAccentToDOM() {\n    const s = appState.settings || {};\n    const enabled = !!s.calAccentEnabled && /^#[0-9a-f]{6}$/i.test(String(s.calAccentColor || '').trim());\n    document.body.classList.toggle('custom-cal-accent', enabled);\n    const root = document.documentElement;\n    if (enabled) {\n        const col = String(s.calAccentColor).trim();\n        root.style.setProperty('--custom-cal-accent', col);\n        root.style.setProperty('--custom-cal-accent-border', hexToRgbaStr(col, 0.36));\n    }\n    const badge = document.getElementById('cal-accent-badge');\n    if (badge) {\n        if (!enabled) {\n            badge.innerText = '默认红';\n        } else {\n            const matched = CAL_ACCENT_PRESETS.find(p => !p.isDefault && p.color.toLowerCase() === String(s.calAccentColor).toLowerCase());\n            badge.innerText = matched ? matched.name : String(s.calAccentColor).toUpperCase();\n        }\n    }\n}\n\nfunction renderCalAccentUI() {\n    const s = appState.settings || {};\n    const enabled = !!s.calAccentEnabled;\n    const curColor = (s.calAccentColor || '#ff3b30').toLowerCase();\n    const grid = document.getElementById('cal-swatch-grid');\n    if (grid) {\n        grid.innerHTML = CAL_ACCENT_PRESETS.map(p => {\n            const isAct = p.isDefault ? !enabled : (enabled && curColor === p.color.toLowerCase());\n            return `\n                <button type=\"button\" class=\"cal-swatch-btn ${isAct ? 'active' : ''}\" onclick=\"selectCalAccentPreset('${p.id}')\">\n                    <span class=\"cal-swatch-dot\" style=\"background:${p.color};\"></span>\n                    <span>${escapeHtml(p.name)}</span>\n                </button>\n            `;\n        }).join('');\n    }\n    const picker = document.getElementById('cfg-cal-accent-color');\n    if (picker) picker.value = /^#[0-9a-f]{6}$/i.test(curColor) ? curColor : '#ff3b30';\n    applyCalAccentToDOM();\n}\n\nfunction selectCalAccentPreset(presetId) {\n    const p = CAL_ACCENT_PRESETS.find(x => x.id === presetId);\n    if (!p) return;\n    if (p.isDefault) {\n        resetCalAccentColor();\n        return;\n    }\n    appState.settings.calAccentEnabled = true;\n    appState.settings.calAccentColor = p.color;\n    renderCalAccentUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction onCalAccentInput(shouldSave) {\n    const col = document.getElementById('cfg-cal-accent-color')?.value || '#ff3b30';\n    appState.settings.calAccentEnabled = true;\n    appState.settings.calAccentColor = col;\n    renderCalAccentUI();\n    if (shouldSave) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    }\n}\n\nfunction resetCalAccentColor() {\n    appState.settings.calAccentEnabled = false;\n    appState.settings.calAccentColor = '#ff3b30';\n    renderCalAccentUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// --- 自定义美化方案（保存/切换/更新/删除，连同本地壁纸一起存 IndexedDB） ---\nfunction buildCurrentThemeSnapshot(id, name) {\n    const s = appState.settings || {};\n    return {\n        id,\n        name,\n        darkMode: !!s.darkMode,\n        shellCustomEnabled: !!s.shellCustomEnabled,\n        shellPresetId: s.shellPresetId || 'default',\n        shellFillType: s.shellFillType || 'gradient',\n        shellStatusColor1: s.shellStatusColor1 || '#ffb7c5',\n        shellStatusColor2: s.shellStatusColor2 || '#a2c2ff',\n        shellStatusOpacity: typeof s.shellStatusOpacity === 'number' ? s.shellStatusOpacity : 92,\n        shellDividerMode: s.shellDividerMode || 'default',\n        shellDividerColor: s.shellDividerColor || '#ffffff',\n        shellBorderColor: s.shellBorderColor || '#f2e1e4',\n        shellFgMode: s.shellFgMode || 'auto',\n        calAccentEnabled: !!s.calAccentEnabled,\n        calAccentColor: s.calAccentColor || '#ff3b30',\n        wallpaperUrl: s.wallpaperUrl || '',\n        wallpaperDataUrl: appState.assets?.wallpaperDataUrl || '',\n        fontUrl: s.fontUrl || '',\n        fontFamily: s.fontFamily || '',\n        fontWeight: s.fontWeight || 'normal'\n    };\n}\n\nfunction renderThemeProfilesUI() {\n    const profiles = Array.isArray(appState.assets?.themeProfiles) ? appState.assets.themeProfiles : [];\n    const cntEl = document.getElementById('theme-profile-count');\n    if (cntEl) cntEl.innerText = `${profiles.length} 个已存方案`;\n    const sel = document.getElementById('cfg-theme-profile-select');\n    if (!sel) return;\n    const activeId = appState.settings?.activeThemeProfileId || '';\n    sel.innerHTML = `<option value=\"\">-- 当前临时美化 / 选择已存方案 --</option>` +\n        profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === activeId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n}\n\nfunction onSwitchThemeProfile() {\n    const id = document.getElementById('cfg-theme-profile-select')?.value || '';\n    appState.settings.activeThemeProfileId = id;\n    if (!id) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        return;\n    }\n    const found = (appState.assets?.themeProfiles || []).find(p => p.id === id);\n    if (!found) return;\n\n    Object.assign(appState.settings, {\n        darkMode: !!found.darkMode,\n        shellCustomEnabled: !!found.shellCustomEnabled,\n        shellPresetId: found.shellPresetId || 'default',\n        shellFillType: found.shellFillType || 'gradient',\n        shellStatusColor1: found.shellStatusColor1 || '#ffb7c5',\n        shellStatusColor2: found.shellStatusColor2 || '#a2c2ff',\n        shellStatusOpacity: typeof found.shellStatusOpacity === 'number' ? found.shellStatusOpacity : 92,\n        shellDividerMode: found.shellDividerMode || 'default',\n        shellDividerColor: found.shellDividerColor || '#ffffff',\n        shellBorderColor: found.shellBorderColor || '#f2e1e4',\n        shellFgMode: found.shellFgMode || 'auto',\n        calAccentEnabled: !!found.calAccentEnabled,\n        calAccentColor: found.calAccentColor || '#ff3b30',\n        wallpaperUrl: found.wallpaperUrl || '',\n        fontUrl: found.fontUrl || '',\n        fontFamily: found.fontFamily || '',\n        fontWeight: found.fontWeight || 'normal'\n    });\n    appState.assets.wallpaperDataUrl = found.wallpaperDataUrl || '';\n\n    applyDarkModeToDOM();\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction createThemeProfile() {\n    const defaultName = appState.settings?.darkMode ? '我的夜间美化' : '我的日间美化';\n    const name = prompt('请输入美化方案名称（例如：纯白透明雪景 / 暗夜黑金）：', defaultName);\n    if (!name || !name.trim()) return;\n    const id = 'theme_' + Date.now().toString(36);\n    if (!Array.isArray(appState.assets.themeProfiles)) appState.assets.themeProfiles = [];\n    appState.assets.themeProfiles.push(buildCurrentThemeSnapshot(id, name.trim().slice(0, 24)));\n    appState.settings.activeThemeProfileId = id;\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction updateCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) {\n        createThemeProfile();\n        return;\n    }\n    const list = appState.assets?.themeProfiles || [];\n    const idx = list.findIndex(p => p.id === id);\n    if (idx < 0) {\n        createThemeProfile();\n        return;\n    }\n    list[idx] = buildCurrentThemeSnapshot(id, list[idx].name);\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    alert(`已更新美化方案「${list[idx].name}」！`);\n}\n\nfunction deleteCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) {\n        alert('请先在下拉框中选择一个已保存的美化方案。');\n        return;\n    }\n    const found = (appState.assets?.themeProfiles || []).find(p => p.id === id);\n    if (!confirm(`确定删除美化方案「${found?.name || ''}」吗？`)) return;\n    appState.assets.themeProfiles = (appState.assets.themeProfiles || []).filter(p => p.id !== id);\n    appState.settings.activeThemeProfileId = '';\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// 壁纸控制\nfunction applyWallpaperToDOM() {\n    const localData = appState.assets?.wallpaperDataUrl || '';\n    const urlVal = appState.settings?.wallpaperUrl || '';\n    const activeSrc = localData || urlVal;\n    const root = document.documentElement;\n    if (activeSrc) {\n        const safeUrl = activeSrc.replace(/'/g, \"\\\\'\");\n        root.style.setProperty('--desktop-bg', `url('${safeUrl}')`);\n    } else {\n        root.style.setProperty('--desktop-bg', 'var(--default-desktop-bg)');\n    }\n    const badge = document.getElementById('wp-active-badge');\n    if (badge) {\n        badge.innerText = localData ? '✅ 相册本地壁纸' : (urlVal ? '✅ 图床链接壁纸' : '默认樱花壁纸');\n    }\n}\n\nfunction compressImageToDataUrl(file, maxDim, mimeType, quality) {\n    return new Promise((resolve, reject) => {\n        const reader = new FileReader();\n        reader.onload = () => {\n            const img = new Image();\n            img.onload = () => {\n                let w = img.width;\n                let h = img.height;\n                if (w > maxDim || h > maxDim) {\n                    if (w >= h) {\n                        h = Math.round(h * maxDim / w);\n                        w = maxDim;\n                    } else {\n                        w = Math.round(w * maxDim / h);\n                        h = maxDim;\n                    }\n                }\n                const canvas = document.createElement('canvas');\n                canvas.width = w;\n                canvas.height = h;\n                const ctx = canvas.getContext('2d');\n                ctx.drawImage(img, 0, 0, w, h);\n                resolve(canvas.toDataURL(mimeType, quality));\n            };\n            img.onerror = () => reject(new Error('图片解码失败'));\n            img.src = reader.result;\n        };\n        reader.onerror = () => reject(new Error('文件读取失败'));\n        reader.readAsDataURL(file);\n    });\n}\n\nasync function handleWallpaperFileUpload(inputEl) {\n    const file = inputEl.files?.[0];\n    if (!file) return;\n    const statusEl = document.getElementById('wp-status-msg');\n    statusEl.innerText = '正在处理相册壁纸...';\n    try {\n        const dataUrl = await compressImageToDataUrl(file, 1080, 'image/jpeg', 0.86);\n        appState.assets.wallpaperDataUrl = dataUrl;\n        appState.settings.wallpaperUrl = '';\n        document.getElementById('cfg-wp-url').value = '';\n        applyWallpaperToDOM();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        statusEl.innerText = '✅ 已应用相册壁纸并保存到本地！';\n    } catch (e) {\n        statusEl.innerText = '❌ 壁纸上传失败：' + (e?.message || e);\n    } finally {\n        inputEl.value = '';\n    }\n}\n\nfunction applyWallpaperUrl() {\n    const url = document.getElementById('cfg-wp-url').value.trim();\n    const statusEl = document.getElementById('wp-status-msg');\n    if (!url) {\n        statusEl.innerText = '⚠️ 请先输入图床图片链接';\n        return;\n    }\n    appState.settings.wallpaperUrl = url;\n    appState.assets.wallpaperDataUrl = '';\n    applyWallpaperToDOM();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    statusEl.innerText = '✅ 已应用图床壁纸并保存！';\n}\n\nfunction resetWallpaper() {\n    appState.settings.wallpaperUrl = '';\n    appState.assets.wallpaperDataUrl = '';\n    document.getElementById('cfg-wp-url').value = '';\n    applyWallpaperToDOM();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('wp-status-msg').innerText = '✅ 已恢复为默认樱花壁纸。';\n}\n\n// 字体控制\nfunction parseFontInput(rawUrlOrCss, rawFamily) {\n    let url = String(rawUrlOrCss || '').trim();\n    let family = String(rawFamily || '').trim().replace(/^[\"']|[\"']$/g, '');\n    const urlMatch = url.match(/url\\(\\s*[\"']?([^\"')]+)[\"']?\\s*\\)/i);\n    if (urlMatch) {\n        url = urlMatch[1].trim();\n    } else if (/^https?:\\/\\//i.test(url)) {\n        url = url.split(/\\s+/)[0].replace(/[;)'\"]+$/, '');\n    }\n    if (!family) {\n        const famMatch = String(rawUrlOrCss || '').match(/font-family\\s*:\\s*[\"']?([^\"';}]+)/i);\n        if (famMatch) {\n            family = famMatch[1].split(',')[0].trim().replace(/^[\"']|[\"']$/g, '');\n        }\n    }\n    return { url, family };\n}\n\nasync function detectFontFamilyFromCssUrl(cssUrl) {\n    if (!cssUrl) return '';\n    try {\n        const res = await fetch(cssUrl);\n        if (!res.ok) return '';\n        const cssText = await res.text();\n        const m = cssText.match(/font-family\\s*:\\s*[\"']?([^\"';}]+)/i);\n        if (m && m[1]) {\n            return m[1].split(',')[0].trim().replace(/^[\"']|[\"']$/g, '');\n        }\n    } catch {}\n    return '';\n}\n\nfunction applyPhoneFontToDOM(fontUrl, fontFamily, fontWeight) {\n    const existingLink = document.getElementById('s26-custom-font-link');\n    if (fontUrl) {\n        if (existingLink) {\n            if (existingLink.getAttribute('href') !== fontUrl) existingLink.setAttribute('href', fontUrl);\n        } else {\n            const link = document.createElement('link');\n            link.id = 's26-custom-font-link';\n            link.rel = 'stylesheet';\n            link.href = fontUrl;\n            document.head.appendChild(link);\n        }\n    } else if (existingLink) {\n        existingLink.remove();\n    }\n\n    const root = document.documentElement;\n    const fallbackStack = \"'Nunito', 'Noto Sans KR', 'M PLUS Rounded 1c', -apple-system, BlinkMacSystemFont, sans-serif\";\n    if (fontFamily) {\n        const safeFam = fontFamily.replace(/[\"\\\\]/g, '');\n        root.style.setProperty('--phone-font-family', `\"${safeFam}\", ${fallbackStack}`);\n    } else {\n        root.style.setProperty('--phone-font-family', fallbackStack);\n    }\n    root.style.setProperty('--phone-font-weight', fontWeight || 'normal');\n\n    const badge = document.getElementById('font-active-badge');\n    if (badge) {\n        badge.innerText = fontFamily ? `✅ ${fontFamily}` : (fontUrl ? '✅ 已加载网页字体' : '默认字体');\n    }\n}\n\nasync function applyAndSaveFont() {\n    const rawUrl = document.getElementById('cfg-font-url').value;\n    const rawFam = document.getElementById('cfg-font-family').value;\n    const weight = document.getElementById('cfg-font-weight').value || 'normal';\n    const statusEl = document.getElementById('font-status-msg');\n\n    let { url, family } = parseFontInput(rawUrl, rawFam);\n    if (!url && !family) {\n        statusEl.innerText = '⚠️ 请先输入字体 CSS 网址';\n        return;\n    }\n\n    statusEl.innerText = '正在加载字体样式...';\n    if (url && !family) {\n        const detected = await detectFontFamilyFromCssUrl(url);\n        if (detected) {\n            family = detected;\n            document.getElementById('cfg-font-family').value = family;\n        }\n    }\n    if (url) document.getElementById('cfg-font-url').value = url;\n\n    appState.settings.fontUrl = url;\n    appState.settings.fontFamily = family;\n    appState.settings.fontWeight = weight;\n    applyPhoneFontToDOM(url, family, weight);\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    statusEl.innerText = family\n        ? `✅ 已应用字体「${family}」并保存！`\n        : '✅ 已加载字体网址！如果画面未变化，请在上方补充填写字体名称（font-family）。';\n}\n\nfunction resetPhoneFont() {\n    appState.settings.fontUrl = '';\n    appState.settings.fontFamily = '';\n    appState.settings.fontWeight = 'normal';\n    document.getElementById('cfg-font-url').value = '';\n    document.getElementById('cfg-font-family').value = '';\n    document.getElementById('cfg-font-weight').value = 'normal';\n    applyPhoneFontToDOM('', '', 'normal');\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('font-status-msg').innerText = '✅ 已恢复为小手机默认字体。';\n}\n\n// 表情包分组与库管理（默认收起 + 点击分组展开 + 批量选中移动分组 + 独立内置40个）\nlet expandedStickerGroupId = ''; // 空字符串表示默认收起状态\nlet stickerBatchMode = false;\nlet selectedStickerIndices = new Set();\nlet isBuiltinGridExpanded = false;\n\nfunction ensureStickerGroupsInitialized() {\n    if (!Array.isArray(appState.assets.stickerGroups) || appState.assets.stickerGroups.length === 0) {\n        appState.assets.stickerGroups = [{ id: 'default', name: '默认分组', enabled: true }];\n    }\n    if (!appState.assets.stickerGroups.some(g => g.id === 'default')) {\n        appState.assets.stickerGroups.unshift({ id: 'default', name: '默认分组', enabled: true });\n    }\n    const validIds = new Set(appState.assets.stickerGroups.map(g => g.id));\n    (appState.assets.customStickers || []).forEach(s => {\n        if (!s.group || !validIds.has(s.group)) s.group = 'default';\n        if (typeof s.enabled !== 'boolean') s.enabled = true;\n    });\n}\n\nfunction getEffectiveActiveStickerStats() {\n    ensureStickerGroupsInitialized();\n    const disabledBuiltins = new Set(appState.settings.disabledBuiltinIds || []);\n    const builtinEnabled = appState.settings.enableBuiltinStickers !== false;\n    const activeBuiltinCount = builtinEnabled\n        ? (appState.builtinStickers || []).filter(s => !disabledBuiltins.has(s.id)).length\n        : 0;\n\n    const groupEnabledMap = new Map((appState.assets.stickerGroups || []).map(g => [g.id, g.enabled !== false]));\n    const activeCustomCount = (appState.assets.customStickers || []).filter(s => {\n        const gOk = groupEnabledMap.get(s.group || 'default') !== false;\n        return gOk && s.enabled !== false;\n    }).length;\n\n    return {\n        activeBuiltinCount,\n        activeCustomCount,\n        totalActive: activeBuiltinCount + activeCustomCount\n    };\n}\n\nfunction updateStickerSummaryBadges() {\n    const stats = getEffectiveActiveStickerStats();\n    const totalBadge = document.getElementById('sticker-active-total-badge');\n    if (totalBadge) totalBadge.innerText = `本轮生效 ${stats.totalActive} 个`;\n    const customBadge = document.getElementById('sticker-count-badge');\n    if (customBadge) customBadge.innerText = `已自添 ${(appState.assets.customStickers || []).length} 个`;\n    const builtinBadge = document.getElementById('builtin-active-badge');\n    if (builtinBadge) builtinBadge.innerText = `已选 ${stats.activeBuiltinCount}/${(appState.builtinStickers || []).length}`;\n}\n\nfunction selectStickerGroupFilter(groupId) {\n    // 再次点击当前已展开的分组时自动收起；点击新分组时切换展开\n    if (expandedStickerGroupId === groupId) {\n        expandedStickerGroupId = '';\n    } else {\n        expandedStickerGroupId = groupId || '';\n    }\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel && expandedStickerGroupId && expandedStickerGroupId !== '__all__') {\n        targetSel.value = expandedStickerGroupId;\n    }\n    renderCustomStickersUI();\n}\n\nfunction collapseStickerGroup() {\n    expandedStickerGroupId = '';\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n}\n\nfunction toggleBuiltinGridCollapse() {\n    isBuiltinGridExpanded = !isBuiltinGridExpanded;\n    const grid = document.getElementById('builtin-sticker-grid');\n    const btn = document.getElementById('btn-toggle-builtin-collapse');\n    if (grid) grid.style.display = isBuiltinGridExpanded ? 'grid' : 'none';\n    if (btn) btn.innerText = isBuiltinGridExpanded ? '收起 ▲' : '展开预览 ▾';\n}\n\nfunction toggleStickerBatchMode(forceVal) {\n    stickerBatchMode = typeof forceVal === 'boolean' ? forceVal : !stickerBatchMode;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n}\n\nfunction toggleStickerBatchSelect(realIdx) {\n    if (selectedStickerIndices.has(realIdx)) {\n        selectedStickerIndices.delete(realIdx);\n    } else {\n        selectedStickerIndices.add(realIdx);\n    }\n    renderCustomStickersUI();\n}\n\nfunction selectAllInCurrentGroup() {\n    const list = appState.assets?.customStickers || [];\n    list.forEach((stk, realIdx) => {\n        if (expandedStickerGroupId === '__all__' || (stk.group || 'default') === expandedStickerGroupId) {\n            selectedStickerIndices.add(realIdx);\n        }\n    });\n    renderCustomStickersUI();\n}\n\nfunction executeBatchMoveStickers() {\n    if (selectedStickerIndices.size === 0) {\n        alert('请先点击勾选要移动的表情包卡片。');\n        return;\n    }\n    const targetSel = document.getElementById('cfg-batch-move-target');\n    const targetGroupId = targetSel ? targetSel.value : 'default';\n    const targetGrp = (appState.assets.stickerGroups || []).find(g => g.id === targetGroupId);\n    if (!targetGrp) return;\n\n    const movedCount = selectedStickerIndices.size;\n    selectedStickerIndices.forEach(idx => {\n        if (appState.assets.customStickers[idx]) {\n            appState.assets.customStickers[idx].group = targetGroupId;\n        }\n    });\n    selectedStickerIndices.clear();\n    stickerBatchMode = false;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    alert(`已将 ${movedCount} 个表情包移动到「${targetGrp.name}」！`);\n}\n\nfunction promptSingleStickerMove(realIdx) {\n    ensureStickerGroupsInitialized();\n    const stk = appState.assets.customStickers?.[realIdx];\n    if (!stk) return;\n    const groups = appState.assets.stickerGroups;\n    if (groups.length <= 1) {\n        alert('当前只有「默认分组」，请先点击「+ 新建分组」创建一个新分组。');\n        return;\n    }\n    const menuText = groups.map((g, i) => `${i + 1}. ${g.name}${g.id === (stk.group || 'default') ? '（当前）' : ''}`).join('\\n');\n    const ans = prompt(`将「${stk.name}」移动到哪个分组？请输入序号：\\n${menuText}`);\n    if (!ans) return;\n    const pick = parseInt(ans.trim(), 10) - 1;\n    if (isNaN(pick) || pick < 0 || pick >= groups.length) {\n        alert('输入的序号无效。');\n        return;\n    }\n    stk.group = groups[pick].id;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction createStickerGroup() {\n    ensureStickerGroupsInitialized();\n    const name = prompt('请输入新表情包分组名称（例如：撒娇猫猫 / 高冷男团 / 抽象发疯）：');\n    if (!name || !name.trim()) return;\n    const cleanName = name.trim().slice(0, 18);\n    const id = 'grp_' + Date.now().toString(36);\n    appState.assets.stickerGroups.push({ id, name: cleanName, enabled: true });\n    expandedStickerGroupId = id;\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel) targetSel.value = id;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction renameCurrentStickerGroup() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') return;\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    const nextName = prompt('请输入新的分组名称：', grp.name);\n    if (!nextName || !nextName.trim()) return;\n    grp.name = nextName.trim().slice(0, 18);\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCurrentStickerGroup() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__' || expandedStickerGroupId === 'default') {\n        alert('「默认分组」不可删除。');\n        return;\n    }\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    if (!confirm(`确定删除分组「${grp.name}」吗？（该分组内的表情包会自动保留并移入「默认分组」，不会丢失）`)) return;\n    (appState.assets.customStickers || []).forEach(s => {\n        if (s.group === grp.id) s.group = 'default';\n    });\n    appState.assets.stickerGroups = appState.assets.stickerGroups.filter(g => g.id !== grp.id);\n    expandedStickerGroupId = 'default';\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction toggleCurrentGroupEnabled(enabled) {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') return;\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    grp.enabled = !!enabled;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction toggleSingleCustomSticker(realIdx) {\n    const stk = appState.assets.customStickers?.[realIdx];\n    if (!stk) return;\n    stk.enabled = stk.enabled === false ? true : false;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction quickSelectStickerScope(scope) {\n    ensureStickerGroupsInitialized();\n    if (scope === 'all') {\n        appState.settings.enableBuiltinStickers = true;\n        appState.settings.disabledBuiltinIds = [];\n        appState.assets.stickerGroups.forEach(g => g.enabled = true);\n        (appState.assets.customStickers || []).forEach(s => s.enabled = true);\n    } else if (scope === 'custom_only') {\n        appState.settings.enableBuiltinStickers = false;\n        appState.assets.stickerGroups.forEach(g => g.enabled = true);\n        (appState.assets.customStickers || []).forEach(s => s.enabled = true);\n    } else if (scope === 'builtin_only') {\n        appState.settings.enableBuiltinStickers = true;\n        appState.settings.disabledBuiltinIds = [];\n        appState.assets.stickerGroups.forEach(g => g.enabled = false);\n    }\n    renderCustomStickersUI();\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction renderCustomStickersUI() {\n    ensureStickerGroupsInitialized();\n    const list = appState.assets?.customStickers || [];\n    const groups = appState.assets.stickerGroups;\n    if (expandedStickerGroupId && expandedStickerGroupId !== '__all__' && !groups.some(g => g.id === expandedStickerGroupId)) {\n        expandedStickerGroupId = '';\n    }\n\n    // 1. 渲染分组胶囊栏（点击展开，再点收起）\n    const bar = document.getElementById('stk-group-bar');\n    if (bar) {\n        const grpPills = groups.map(g => {\n            const cnt = list.filter(s => (s.group || 'default') === g.id).length;\n            const icon = g.enabled !== false ? '✅' : '⏸️';\n            const isOpen = expandedStickerGroupId === g.id;\n            return `<div class=\"stk-group-pill ${isOpen ? 'active' : ''} ${g.enabled === false ? 'disabled-grp' : ''}\" onclick=\"selectStickerGroupFilter('${escapeHtml(g.id)}')\">${icon} ${escapeHtml(g.name)} (${cnt}) ${isOpen ? '▾' : '▸'}</div>`;\n        }).join('');\n        const allOpen = expandedStickerGroupId === '__all__';\n        const allPill = `<div class=\"stk-group-pill ${allOpen ? 'active' : ''}\" onclick=\"selectStickerGroupFilter('__all__')\">全部 (${list.length}) ${allOpen ? '▾' : '▸'}</div>`;\n        const addPill = `<div class=\"stk-group-pill add-btn\" onclick=\"createStickerGroup()\">+ 新建分组</div>`;\n        bar.innerHTML = grpPills + allPill + addPill;\n    }\n\n    // 2. 更新添加表情时的目标分组下拉框\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel) {\n        const prevVal = targetSel.value;\n        targetSel.innerHTML = groups.map(g => `<option value=\"${escapeHtml(g.id)}\">${escapeHtml(g.name)}</option>`).join('');\n        if (expandedStickerGroupId && expandedStickerGroupId !== '__all__') {\n            targetSel.value = expandedStickerGroupId;\n        } else if (prevVal && groups.some(g => g.id === prevVal)) {\n            targetSel.value = prevVal;\n        }\n    }\n\n    // 3. 控制展开区与收起提示的显隐\n    const expArea = document.getElementById('stk-expanded-area');\n    const colHint = document.getElementById('stk-collapsed-hint');\n    if (!expandedStickerGroupId) {\n        if (expArea) expArea.style.display = 'none';\n        if (colHint) colHint.style.display = 'block';\n        updateStickerSummaryBadges();\n        return;\n    }\n    if (expArea) expArea.style.display = 'flex';\n    if (colHint) colHint.style.display = 'none';\n\n    const ctrlBox = document.getElementById('stk-group-ctrl-box');\n    const gridTitle = document.getElementById('custom-stk-grid-title');\n    if (ctrlBox) {\n        if (expandedStickerGroupId === '__all__') {\n            ctrlBox.style.display = 'flex';\n            const lbl = document.getElementById('stk-cur-group-label');\n            if (lbl) lbl.parentElement.style.display = 'none';\n            const renBtn = ctrlBox.querySelector('button[onclick=\"renameCurrentStickerGroup()\"]');\n            if (renBtn) renBtn.style.display = 'none';\n            const delBtn = document.getElementById('btn-del-stk-group');\n            if (delBtn) delBtn.style.display = 'none';\n            if (gridTitle) gridTitle.innerText = '全部自定义表情包';\n        } else {\n            const curGrp = groups.find(g => g.id === expandedStickerGroupId);\n            ctrlBox.style.display = 'flex';\n            const lbl = document.getElementById('stk-cur-group-label');\n            if (lbl) {\n                lbl.parentElement.style.display = 'flex';\n                lbl.innerText = `本轮生成启用「${curGrp?.name || ''}」分组`;\n            }\n            const renBtn = ctrlBox.querySelector('button[onclick=\"renameCurrentStickerGroup()\"]');\n            if (renBtn) renBtn.style.display = 'inline-block';\n            const chk = document.getElementById('cfg-cur-group-enabled');\n            if (chk && curGrp) chk.checked = curGrp.enabled !== false;\n            const delBtn = document.getElementById('btn-del-stk-group');\n            if (delBtn) delBtn.style.display = curGrp?.id === 'default' ? 'none' : 'inline-block';\n            if (gridTitle) gridTitle.innerText = `「${curGrp?.name || ''}」内的表情包`;\n        }\n    }\n\n    // 4. 多选移动分组操作栏\n    const batchBar = document.getElementById('stk-batch-bar');\n    const batchBtn = document.getElementById('btn-toggle-batch-move');\n    if (batchBtn) {\n        batchBtn.innerText = stickerBatchMode ? '✕ 退出多选' : '☑️ 多选移动分组';\n    }\n    if (batchBar) {\n        batchBar.style.display = stickerBatchMode ? 'flex' : 'none';\n        if (stickerBatchMode) {\n            const cntLbl = document.getElementById('stk-batch-count-label');\n            if (cntLbl) cntLbl.innerText = `已选中 ${selectedStickerIndices.size} 个（点卡片勾选）`;\n            const moveSel = document.getElementById('cfg-batch-move-target');\n            if (moveSel) {\n                const prevMove = moveSel.value;\n                moveSel.innerHTML = groups.map(g => `<option value=\"${escapeHtml(g.id)}\">移动到：${escapeHtml(g.name)}</option>`).join('');\n                if (prevMove && groups.some(g => g.id === prevMove)) moveSel.value = prevMove;\n            }\n        }\n    }\n\n    // 5. 渲染当前展开分组内的表情包网格\n    const grid = document.getElementById('custom-sticker-grid');\n    if (grid) {\n        const groupMap = new Map(groups.map(g => [g.id, g]));\n        const itemsWithIdx = list.map((stk, realIdx) => ({ stk, realIdx })).filter(({ stk }) => {\n            if (expandedStickerGroupId === '__all__') return true;\n            return (stk.group || 'default') === expandedStickerGroupId;\n        });\n\n        if (!itemsWithIdx.length) {\n            grid.innerHTML = '<div style=\"grid-column:1/-1;text-align:center;color:#999;font-size:11.5px;padding:14px 0;\">当前分组暂无表情包，可在下方添加或上传</div>';\n        } else {\n            grid.innerHTML = itemsWithIdx.map(({ stk, realIdx }) => {\n                const grpObj = groupMap.get(stk.group || 'default') || groups[0];\n                const isEffectiveEnabled = (grpObj?.enabled !== false) && (stk.enabled !== false);\n                const isChecked = stk.enabled !== false;\n                const isBatchPicked = selectedStickerIndices.has(realIdx);\n\n                if (stickerBatchMode) {\n                    return `\n                        <div class=\"sticker-card ${isBatchPicked ? 'batch-selected' : ''}\" onclick=\"toggleStickerBatchSelect(${realIdx})\" style=\"cursor:pointer;\">\n                            <button class=\"sticker-check-btn ${isBatchPicked ? 'checked' : ''}\" type=\"button\">${isBatchPicked ? '✓' : ''}</button>\n                            <img src=\"${escapeHtml(stk.src)}\" alt=\"${escapeHtml(stk.name)}\">\n                            <div class=\"sticker-card-name\" title=\"${escapeHtml(stk.name)}\">${escapeHtml(stk.name)}</div>\n                            <div class=\"sticker-group-tag\">${escapeHtml(grpObj?.name || '默认分组')}</div>\n                        </div>\n                    `;\n                }\n\n                return `\n                    <div class=\"sticker-card ${isEffectiveEnabled ? '' : 'stk-disabled'}\">\n                        <button class=\"sticker-check-btn ${isChecked ? 'checked' : ''}\" onclick=\"toggleSingleCustomSticker(${realIdx})\" title=\"${isChecked ? '点击停用此表情' : '点击启用此表情'}\">${isChecked ? '✓' : ''}</button>\n                        <button class=\"sticker-edit-btn\" onclick=\"editCustomStickerName(${realIdx})\" title=\"修改表情包名称\">✎</button>\n                        <button class=\"sticker-del-btn\" onclick=\"deleteCustomSticker(${realIdx})\" title=\"删除\">✕</button>\n                        <img src=\"${escapeHtml(stk.src)}\" alt=\"${escapeHtml(stk.name)}\">\n                        <div class=\"sticker-card-name editable\" onclick=\"editCustomStickerName(${realIdx})\" title=\"${escapeHtml(stk.name)}（点击可修改名字）\">${escapeHtml(stk.name)}</div>\n                        <div class=\"sticker-group-tag\" onclick=\"promptSingleStickerMove(${realIdx})\" title=\"点击选择要移动到的分组\">📁 ${escapeHtml(grpObj?.name || '默认分组')}</div>\n                    </div>\n                `;\n            }).join('');\n        }\n    }\n\n    updateStickerSummaryBadges();\n}\n\nfunction renderBuiltinStickersUI() {\n    const groupEnabled = appState.settings.enableBuiltinStickers !== false;\n    const chk = document.getElementById('cfg-enable-builtin-stickers');\n    if (chk) chk.checked = groupEnabled;\n    const disabledSet = new Set(appState.settings.disabledBuiltinIds || []);\n    const grid = document.getElementById('builtin-sticker-grid');\n    if (grid) {\n        grid.style.display = isBuiltinGridExpanded ? 'grid' : 'none';\n        const list = appState.builtinStickers || [];\n        grid.innerHTML = list.map((stk, idx) => {\n            const src = 'https://i.postimg.cc/' + stk.id;\n            const isChecked = !disabledSet.has(stk.id);\n            const isEffective = groupEnabled && isChecked;\n            return `\n                <div class=\"sticker-card ${isEffective ? '' : 'stk-disabled'}\">\n                    <button class=\"sticker-check-btn ${isChecked ? 'checked' : ''}\" onclick=\"toggleSingleBuiltinSticker(${idx})\" title=\"${isChecked ? '点击停用此内置表情' : '点击启用此内置表情'}\">${isChecked ? '✓' : ''}</button>\n                    <img src=\"${escapeHtml(src)}\" loading=\"lazy\" alt=\"${escapeHtml(stk.name)}\">\n                    <div class=\"sticker-card-name\" title=\"${escapeHtml(stk.name)}\">${escapeHtml(stk.name)}</div>\n                </div>\n            `;\n        }).join('');\n    }\n    updateStickerSummaryBadges();\n}\n\nfunction toggleBuiltinStickers(enabled) {\n    appState.settings.enableBuiltinStickers = !!enabled;\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction toggleSingleBuiltinSticker(idx) {\n    const stk = appState.builtinStickers?.[idx];\n    if (!stk) return;\n    if (!Array.isArray(appState.settings.disabledBuiltinIds)) {\n        appState.settings.disabledBuiltinIds = [];\n    }\n    const existIdx = appState.settings.disabledBuiltinIds.indexOf(stk.id);\n    if (existIdx >= 0) {\n        appState.settings.disabledBuiltinIds.splice(existIdx, 1);\n    } else {\n        appState.settings.disabledBuiltinIds.push(stk.id);\n    }\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction getSelectedTargetGroupId() {\n    ensureStickerGroupsInitialized();\n    const sel = document.getElementById('cfg-stk-target-group');\n    const val = sel ? sel.value : 'default';\n    return appState.assets.stickerGroups.some(g => g.id === val) ? val : 'default';\n}\n\nfunction addCustomStickerByUrl() {\n    const name = document.getElementById('cfg-stk-name').value.trim().replace(/[|:\\[\\]]/g, '');\n    const rawSrc = document.getElementById('cfg-stk-src').value.trim().replace(/\\|/g, '');\n    if (!name || !rawSrc) {\n        alert('请同时填写「表情描述」和「图片ID 或 完整图片网址」');\n        return;\n    }\n    const group = getSelectedTargetGroupId();\n    const id = rawSrc;\n    const src = /^https?:\\/\\//i.test(rawSrc) ? rawSrc : ('https://i.postimg.cc/' + rawSrc);\n    appState.assets.customStickers.push({ id, name, src, isLocal: false, group, enabled: true });\n    expandedStickerGroupId = group;\n    document.getElementById('cfg-stk-name').value = '';\n    document.getElementById('cfg-stk-src').value = '';\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nasync function handleStickerFileUpload(inputEl) {\n    const file = inputEl.files?.[0];\n    if (!file) return;\n    const nameInput = document.getElementById('cfg-stk-name');\n    let name = nameInput.value.trim().replace(/[|:\\[\\]]/g, '');\n    if (!name) {\n        name = file.name.replace(/\\.[^.]+$/, '').replace(/[|:\\[\\]]/g, '').slice(0, 16) || '自制表情';\n    }\n    try {\n        const mime = file.type === 'image/png' ? 'image/png' : 'image/webp';\n        const dataUrl = await compressImageToDataUrl(file, 220, mime, 0.85);\n        const id = 'local_' + Date.now().toString(36);\n        const group = getSelectedTargetGroupId();\n        appState.assets.customStickers.push({ id, name, src: dataUrl, isLocal: true, group, enabled: true });\n        expandedStickerGroupId = group;\n        nameInput.value = '';\n        renderCustomStickersUI();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    } catch (e) {\n        alert('表情包上传失败：' + (e?.message || e));\n    } finally {\n        inputEl.value = '';\n    }\n}\n\nfunction batchImportStickers() {\n    const raw = document.getElementById('cfg-stk-batch').value.trim();\n    if (!raw) return;\n    const group = getSelectedTargetGroupId();\n    const lines = raw.split('\\n').map(l => l.trim()).filter(Boolean);\n    let added = 0;\n    for (const line of lines) {\n        const sepIdx = line.indexOf(':');\n        if (sepIdx <= 0) continue;\n        const name = line.slice(0, sepIdx).trim().replace(/[|:\\[\\]]/g, '');\n        const rawSrc = line.slice(sepIdx + 1).trim().replace(/\\|/g, '');\n        if (!name || !rawSrc) continue;\n        const src = /^https?:\\/\\//i.test(rawSrc) ? rawSrc : ('https://i.postimg.cc/' + rawSrc);\n        appState.assets.customStickers.push({ id: rawSrc, name, src, isLocal: false, group, enabled: true });\n        added += 1;\n    }\n    if (added > 0) {\n        expandedStickerGroupId = group;\n        document.getElementById('cfg-stk-batch').value = '';\n        renderCustomStickersUI();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n        alert(`成功导入 ${added} 个表情包！`);\n    } else {\n        alert('未识别到有效格式，请按「描述:图片ID或网址」每行一条输入。');\n    }\n}\n\nfunction editCustomStickerName(idx) {\n    const stk = appState.assets?.customStickers?.[idx];\n    if (!stk) return;\n    const next = prompt('请输入新的表情包名称/描述（支持中文括号，AI将按此描述选图）：', stk.name || '');\n    if (next === null) return;\n    const clean = next.trim().replace(/[|:\\[\\]]/g, '');\n    if (!clean) {\n        alert('表情包名称不能为空（请勿包含 | : [ ] 符号）。');\n        return;\n    }\n    stk.name = clean;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCustomSticker(idx) {\n    appState.assets.customStickers.splice(idx, 1);\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction clearCustomStickers() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') {\n        if (!confirm('确定清空所有自定义添加的表情包吗？（内置 40 个表情包不受影响）')) return;\n        appState.assets.customStickers = [];\n    } else {\n        const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n        if (!confirm(`确定清空分组「${grp?.name || ''}」内的所有表情包吗？`)) return;\n        appState.assets.customStickers = (appState.assets.customStickers || []).filter(s => (s.group || 'default') !== expandedStickerGroupId);\n    }\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\n// API 方案预设管理\nfunction renderApiProfilesUI() {\n    const s = appState.settings;\n    const profiles = Array.isArray(s.apiProfiles) ? s.apiProfiles : [];\n    const badge = document.getElementById('api-profile-count');\n    if (badge) badge.innerText = `${profiles.length} 个已存方案`;\n    const sel = document.getElementById('cfg-api-profile-select');\n    if (!sel) return;\n    sel.innerHTML = `<option value=\"\">-- 当前临时配置 / 选择已存方案 --</option>` +\n        profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === s.activeApiProfileId ? 'selected' : ''}>${escapeHtml(p.name)}${p.model ? ' (' + escapeHtml(p.model) + ')' : ''}</option>`).join('');\n}\n\nfunction onSwitchApiProfile() {\n    const id = document.getElementById('cfg-api-profile-select').value;\n    appState.settings.activeApiProfileId = id;\n    if (!id) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        return;\n    }\n    const found = (appState.settings.apiProfiles || []).find(p => p.id === id);\n    if (!found) return;\n    appState.settings.apiMode = found.apiMode || 'custom';\n    appState.settings.baseUrl = found.baseUrl || '';\n    appState.settings.apiKey = found.apiKey || '';\n    appState.settings.model = found.model || '';\n    appState.settings.temperature = found.temperature ?? 0.85;\n    appState.settings.maxTokens = Math.min(Math.max(1024, Number(found.maxTokens) || 16384), 65536);\n    appState.settings.recentFloors = found.recentFloors ?? 2;\n    renderSettingsUI();\n    updateGeneratingUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已切换到 API 方案「${found.name}」并自动保存！`;\n}\n\nfunction createApiProfile() {\n    collectSettingsFromInputs();\n    const s = appState.settings;\n    const defaultName = `${s.apiMode === 'st_follow' ? '酒馆' : '独立'} · ${s.model || '新方案'}`;\n    const name = prompt('请输入 API 方案名称（方便日后切换）：', defaultName);\n    if (!name || !name.trim()) return;\n    const id = 'apiprof_' + Date.now();\n    if (!Array.isArray(s.apiProfiles)) s.apiProfiles = [];\n    s.apiProfiles.push({\n        id,\n        name: name.trim(),\n        apiMode: s.apiMode,\n        baseUrl: s.baseUrl,\n        apiKey: s.apiKey,\n        model: s.model,\n        temperature: s.temperature,\n        maxTokens: s.maxTokens,\n        recentFloors: s.recentFloors\n    });\n    s.activeApiProfileId = id;\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已保存为新 API 方案「${name.trim()}」！`;\n}\n\nfunction updateCurrentApiProfile() {\n    collectSettingsFromInputs();\n    const s = appState.settings;\n    const id = s.activeApiProfileId;\n    if (!id) {\n        createApiProfile();\n        return;\n    }\n    const target = (s.apiProfiles || []).find(p => p.id === id);\n    if (!target) {\n        createApiProfile();\n        return;\n    }\n    Object.assign(target, {\n        apiMode: s.apiMode,\n        baseUrl: s.baseUrl,\n        apiKey: s.apiKey,\n        model: s.model,\n        temperature: s.temperature,\n        maxTokens: s.maxTokens,\n        recentFloors: s.recentFloors\n    });\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已更新 API 方案「${target.name}」！`;\n}\n\nfunction deleteCurrentApiProfile() {\n    const s = appState.settings;\n    const id = s.activeApiProfileId;\n    if (!id) {\n        alert('请先在下拉框中选择一个已保存的 API 方案。');\n        return;\n    }\n    if (!confirm('确定删除当前选中的 API 方案吗？')) return;\n    s.apiProfiles = (s.apiProfiles || []).filter(p => p.id !== id);\n    s.activeApiProfileId = '';\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 已删除该 API 方案。';\n}\n\n// API 模式切换与设置渲染\nfunction onChangeApiMode() {\n    const mode = document.getElementById('cfg-api-mode').value;\n    document.getElementById('api-custom-fields').style.display = mode === 'st_follow' ? 'none' : 'flex';\n    document.getElementById('api-st-follow-note').style.display = mode === 'st_follow' ? 'block' : 'none';\n}\n\nfunction applyDarkModeToDOM() {\n    const isDark = !!appState.settings?.darkMode;\n    document.body.classList.toggle('dark-mode', isDark);\n    const themeBtn = document.getElementById('qc-theme-btn');\n    if (themeBtn) {\n        themeBtn.innerText = isDark ? '☀️' : '🌙';\n        themeBtn.title = isDark ? '切换为日间樱花模式' : '切换为夜间护眼模式';\n    }\n    const chk = document.getElementById('cfg-dark-mode');\n    if (chk) chk.checked = isDark;\n    const badge = document.getElementById('theme-mode-badge');\n    if (badge) badge.innerText = isDark ? '🌙 夜间护眼模式' : '🌸 日间樱花模式';\n    if (typeof applyShellThemeToDOM === 'function') applyShellThemeToDOM();\n}\n\nfunction toggleDarkMode(forceVal) {\n    const cur = !!appState.settings.darkMode;\n    appState.settings.darkMode = typeof forceVal === 'boolean' ? forceVal : !cur;\n    applyDarkModeToDOM();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction renderSettingsUI() {\n    const s = appState.settings;\n    applyDarkModeToDOM();\n    renderApiProfilesUI();\n    document.getElementById('cfg-auto-gen').checked = s.autoGenerate !== false;\n    document.getElementById('cfg-api-mode').value = s.apiMode || 'custom';\n    onChangeApiMode();\n    document.getElementById('cfg-base-url').value = s.baseUrl || '';\n    document.getElementById('cfg-api-key').value = s.apiKey || '';\n    document.getElementById('cfg-model').value = s.model || '';\n    document.getElementById('cfg-temp').value = s.temperature ?? 0.85;\n    document.getElementById('cfg-max-tokens').value = Math.min(Math.max(1024, Number(s.maxTokens) || 16384), 65536);\n    document.getElementById('cfg-recent-floors').value = s.recentFloors ?? 2;\n\n    // 美化（方案预设、机身配色、日历点缀色、壁纸与字体）\n    renderThemeProfilesUI();\n    renderShellThemeUI();\n    renderCalAccentUI();\n    document.getElementById('cfg-wp-url').value = s.wallpaperUrl || '';\n    applyWallpaperToDOM();\n    document.getElementById('cfg-font-url').value = s.fontUrl || '';\n    document.getElementById('cfg-font-family').value = s.fontFamily || '';\n    document.getElementById('cfg-font-weight').value = s.fontWeight || 'normal';\n    applyPhoneFontToDOM(s.fontUrl || '', s.fontFamily || '', s.fontWeight || 'normal');\n\n    // 表情包库（自定义 + 内置）\n    renderCustomStickersUI();\n    renderBuiltinStickersUI();\n\n    // 规范预设\n    const presetSel = document.getElementById('cfg-preset-select');\n    const allPresets = [{ id: 'default', name: '出厂默认 · 全七项App规范', content: appState.defaultRule }, ...(s.presets || [])];\n    presetSel.innerHTML = allPresets.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === s.activePresetId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n    const currentPreset = allPresets.find(p => p.id === s.activePresetId) || allPresets[0];\n    document.getElementById('cfg-rule-text').value = currentPreset ? currentPreset.content : appState.defaultRule;\n\n    renderModuleToggles();\n\n    // 上一轮手机内容继承与防重全局设置\n    const contEn = s.continuityEnabled !== false;\n    const contEnChk = document.getElementById('cfg-cont-enabled');\n    const contArChk = document.getElementById('cfg-cont-antirepeat');\n    const contKktSel = document.getElementById('cfg-cont-kkt-mode');\n    const contTrkInp = document.getElementById('cfg-cont-tracked');\n    const contSubBox = document.getElementById('cfg-cont-sub-options');\n    const contBadge = document.getElementById('cont-mode-badge');\n    if (contEnChk) contEnChk.checked = contEn;\n    if (contArChk) contArChk.checked = s.continuitySendAntiRepeat !== false;\n    if (contKktSel) contKktSel.value = s.continuityKktDefaultMode || 'auto';\n    if (contTrkInp && document.activeElement !== contTrkInp) contTrkInp.value = s.continuityTrackedAccounts || '';\n    if (contSubBox) contSubBox.style.display = contEn ? 'flex' : 'none';\n    if (contBadge) {\n        if (!contEn) {\n            contBadge.innerText = '已关闭（不发旧手机内容）';\n        } else {\n            const kMap = { auto: '智能延续', selected_only: '仅续勾选群', none: '群聊全换新' };\n            contBadge.innerText = `已开启 · ${kMap[s.continuityKktDefaultMode || 'auto'] || '智能延续'}`;\n        }\n    }\n\n    // 记忆与人设状态框\n    const injChk = document.getElementById('cfg-inject-persona');\n    if (injChk) injChk.checked = s.injectUserPersona !== false;\n    const mem = appState.memoryInfo || {};\n    const memBox = document.getElementById('memory-status-box');\n    if (memBox) {\n        const personaEnabled = s.injectUserPersona !== false;\n        const personaLine = mem.personaLength > 0\n            ? `✅ ${escapeHtml(mem.personaName || '当前人设')}（${mem.personaLength} 字${personaEnabled ? ' · 每轮自动注入' : ' · 已关闭注入'}）`\n            : `⚠️ ${escapeHtml(mem.personaName || '未检测到人设描述')}`;\n        memBox.innerHTML = `\n            <div><b>当前绑定聊天：</b>${escapeHtml(mem.chatLabel || '未打开聊天')}</div>\n            <div><b>当前用户人设：</b>${personaLine}</div>\n            <div><b>柏宝书记忆接口：</b>${mem.baibaiReady ? `✅ 已连接（API v${escapeHtml(String(mem.baibaiApiVersion || 1))} · ${escapeHtml(mem.coverageText || '摘要完整')} · 正文与摘要无缝去重）` : '⚠️ 未检测到柏宝书（自动降级为近期正文模式）'}</div>\n            <div><b>已继承群聊/私聊数：</b>${(appState.phoneData?.kt_chats || []).length} 个</div>\n        `;\n    }\n}\n\nfunction toggleKeyVis() {\n    const el = document.getElementById('cfg-api-key');\n    el.type = el.type === 'password' ? 'text' : 'password';\n}\n\nfunction onSelectModel() {\n    const val = document.getElementById('cfg-model-select').value;\n    if (val) document.getElementById('cfg-model').value = val;\n}\n\nfunction collectSettingsFromInputs() {\n    appState.settings.autoGenerate = document.getElementById('cfg-auto-gen').checked;\n    appState.settings.apiMode = document.getElementById('cfg-api-mode').value || 'custom';\n    appState.settings.baseUrl = document.getElementById('cfg-base-url').value.trim();\n    appState.settings.apiKey = document.getElementById('cfg-api-key').value.trim();\n    appState.settings.model = document.getElementById('cfg-model').value.trim();\n    appState.settings.temperature = parseFloat(document.getElementById('cfg-temp').value) || 0.85;\n    const rawMaxTok = parseInt(document.getElementById('cfg-max-tokens').value, 10) || 16384;\n    appState.settings.maxTokens = Math.min(Math.max(1024, rawMaxTok), 65536);\n    document.getElementById('cfg-max-tokens').value = appState.settings.maxTokens;\n    appState.settings.recentFloors = parseInt(document.getElementById('cfg-recent-floors').value, 10) || 2;\n}\n\nfunction saveSettingsFromUI() {\n    collectSettingsFromInputs();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ API 与参数设置已保存！';\n}\n\nfunction fetchModels() {\n    collectSettingsFromInputs();\n    const btn = document.getElementById('btn-fetch-models');\n    btn.innerText = '拉取中...';\n    btn.disabled = true;\n    postToHost({\n        type: 'S26_FETCH_MODELS',\n        apiMode: appState.settings.apiMode,\n        baseUrl: appState.settings.baseUrl,\n        apiKey: appState.settings.apiKey\n    });\n}\n\nfunction testApi() {\n    collectSettingsFromInputs();\n    document.getElementById('api-test-badge').innerText = '测试中...';\n    document.getElementById('api-status-msg').innerText = '正在发送连接测试请求...';\n    postToHost({ type: 'S26_TEST_API', settings: appState.settings });\n}\n\nfunction onSwitchPreset() {\n    const id = document.getElementById('cfg-preset-select').value;\n    appState.settings.activePresetId = id;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction createNewPreset() {\n    const name = prompt('请输入新规范预设名称：');\n    if (!name || !name.trim()) return;\n    const id = 'preset_' + Date.now();\n    const content = document.getElementById('cfg-rule-text').value;\n    appState.settings.presets.push({ id, name: name.trim(), content });\n    appState.settings.activePresetId = id;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已新建并切换到规范「${name.trim()}」`;\n}\n\nfunction saveCurrentPreset() {\n    const id = appState.settings.activePresetId;\n    const content = document.getElementById('cfg-rule-text').value;\n    if (id === 'default') {\n        const name = prompt('默认规范受保护，请为修改后的规范输入新名称保存：', '自定义规范 1');\n        if (!name || !name.trim()) return;\n        const newId = 'preset_' + Date.now();\n        appState.settings.presets.push({ id: newId, name: name.trim(), content });\n        appState.settings.activePresetId = newId;\n    } else {\n        const target = appState.settings.presets.find(p => p.id === id);\n        if (target) target.content = content;\n    }\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 规范修改已保存！';\n}\n\nfunction deleteCurrentPreset() {\n    const id = appState.settings.activePresetId;\n    if (id === 'default') {\n        alert('出厂默认规范不可删除。');\n        return;\n    }\n    if (!confirm('确定删除当前自定义规范预设吗？')) return;\n    appState.settings.presets = appState.settings.presets.filter(p => p.id !== id);\n    appState.settings.activePresetId = 'default';\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction resetToDefaultRule() {\n    if (!confirm('确定将当前编辑器恢复为出厂默认规范吗？（已保存的其他自定义预设不会被删除）')) return;\n    appState.settings.activePresetId = 'default';\n    document.getElementById('cfg-rule-text').value = appState.defaultRule;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 已重置为出厂默认规范。';\n}\n\nfunction saveContinuitySettings() {\n    const enEl = document.getElementById('cfg-cont-enabled');\n    const arEl = document.getElementById('cfg-cont-antirepeat');\n    const kktEl = document.getElementById('cfg-cont-kkt-mode');\n    const trkEl = document.getElementById('cfg-cont-tracked');\n    if (enEl) appState.settings.continuityEnabled = !!enEl.checked;\n    if (arEl) appState.settings.continuitySendAntiRepeat = !!arEl.checked;\n    if (kktEl) appState.settings.continuityKktDefaultMode = kktEl.value || 'auto';\n    if (trkEl) appState.settings.continuityTrackedAccounts = trkEl.value.trim();\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction toggleInjectPersona(enabled) {\n    appState.settings.injectUserPersona = !!enabled;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction clearCurrentChatData() {\n    if (!confirm('确定清空当前角色卡/聊天的小手机历史数据吗？')) return;\n    postToHost({ type: 'S26_CLEAR_CHAT_DATA' });\n}\n\nfunction openFactoryResetConfirm() {\n    const box = document.getElementById('factory-reset-confirm-box');\n    const ack = document.getElementById('chk-factory-reset-ack');\n    const inp = document.getElementById('inp-factory-reset-word');\n    const status = document.getElementById('factory-reset-status');\n    if (status) { status.style.display = 'none'; status.innerText = ''; }\n    if (ack) ack.checked = false;\n    if (inp) inp.value = '';\n    if (box) {\n        box.classList.add('open');\n        setTimeout(() => box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60);\n    }\n    updateFactoryResetConfirmState();\n}\n\nfunction cancelFactoryReset() {\n    const box = document.getElementById('factory-reset-confirm-box');\n    const ack = document.getElementById('chk-factory-reset-ack');\n    const inp = document.getElementById('inp-factory-reset-word');\n    if (ack) ack.checked = false;\n    if (inp) inp.value = '';\n    if (box) box.classList.remove('open');\n    updateFactoryResetConfirmState();\n}\n\nfunction updateFactoryResetConfirmState() {\n    const ack = !!document.getElementById('chk-factory-reset-ack')?.checked;\n    const word = String(document.getElementById('inp-factory-reset-word')?.value || '').trim().toUpperCase();\n    const btn = document.getElementById('btn-exec-factory-reset');\n    if (btn) btn.disabled = !(ack && (word === '恢复出厂' || word === 'RESET'));\n}\n\nfunction executeFactoryReset() {\n    const ack = !!document.getElementById('chk-factory-reset-ack')?.checked;\n    const word = String(document.getElementById('inp-factory-reset-word')?.value || '').trim().toUpperCase();\n    if (!(ack && (word === '恢复出厂' || word === 'RESET'))) return;\n    const btn = document.getElementById('btn-exec-factory-reset');\n    if (btn) {\n        btn.disabled = true;\n        btn.innerText = '正在彻底清空...';\n    }\n    postToHost({ type: 'S26_FACTORY_RESET' });\n}\n\nlet pendingGenRequest = { mode: 'all', moduleKey: null };\n\nconst MODULE_DIR_HINTS = {\n    calendar: '例如：加上声乐练习、品牌拍摄或电台日程...',\n    tq: '例如：多一点舞台造型讨论、数据成绩帖和黑帖争议...',\n    kt: '例如：想看 BTS 柾国和 SVT 珉奎的私下群聊，或者某位角色发消息吃醋...',\n    pn: '例如：多一点饭圈吵架、路透猜测或匿名爆料帖...',\n    ins: '例如：想看艺人刚发后台自拍，熟人和粉丝在评论区互动...',\n    tw: '例如：多一点海外粉刷趋势、热转饭拍或 CP 粉发疯...',\n    tk: '例如：想看热门舞蹈 Challenge 或搞笑二创剪辑...',\n    yt: '例如：想看最新打歌舞台直拍和自制团综片段...'\n};\n\nfunction populateDirectionFloorSelector(defaultFloor) {\n    const wrap = document.getElementById('dir-floor-wrap');\n    const sel = document.getElementById('dir-floor-select');\n    const hMeta = appState.historyMeta || {};\n    const aiFloors = Array.isArray(hMeta.aiFloors) ? hMeta.aiFloors : [];\n    if (!wrap || !sel) return;\n    if (!aiFloors.length) {\n        wrap.style.display = 'none';\n        sel.innerHTML = '';\n        return;\n    }\n    wrap.style.display = 'flex';\n    const newest = aiFloors[aiFloors.length - 1]?.floor;\n    // 最新楼层排在最上面，方便一眼核对和选择\n    const descList = [...aiFloors].reverse();\n    sel.innerHTML = descList.map(item => {\n        const isNewest = item.floor === newest;\n        const preview = item.preview ? ` · ${item.preview}` : '';\n        return `<option value=\"${item.floor}\">#${item.floor}楼${isNewest ? '（最新）' : ''}${escapeHtml(preview)}</option>`;\n    }).join('');\n    if (typeof defaultFloor === 'number' && aiFloors.some(x => x.floor === defaultFloor)) {\n        sel.value = String(defaultFloor);\n    } else if (typeof newest === 'number') {\n        sel.value = String(newest);\n    }\n}\n\nfunction getSelectedDirectionFloor() {\n    const wrap = document.getElementById('dir-floor-wrap');\n    const sel = document.getElementById('dir-floor-select');\n    if (!wrap || wrap.style.display === 'none' || !sel || sel.value === '') return null;\n    const n = parseInt(sel.value, 10);\n    return Number.isInteger(n) && n >= 0 ? n : null;\n}\n\nfunction openDirectionModal(mode, moduleKey = null) {\n    pendingGenRequest = { mode, moduleKey };\n    const modal = document.getElementById('s26-dir-modal');\n    const titleEl = document.getElementById('dir-modal-title');\n    const subEl = document.getElementById('dir-modal-sub');\n    const singleWrap = document.getElementById('dir-single-wrap');\n    const allWrap = document.getElementById('dir-all-wrap');\n    const overallLbl = document.getElementById('dir-overall-label');\n    const perAppSum = document.getElementById('dir-perapp-summary');\n    const confirmBtn = document.getElementById('dir-confirm-btn');\n    const hMeta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n\n    const isOld = !!hMeta.isOldRound;\n    const isLatest = !isOld;\n    const displayIdx = (hMeta.cursor < 0 || hMeta.cursor >= hMeta.total - 1) ? hMeta.total : (hMeta.cursor + 1);\n    const targetFloorDefault = isOld\n        ? (typeof hMeta.currentFloor === 'number' ? hMeta.currentFloor : hMeta.latestAiFloor)\n        : hMeta.latestAiFloor;\n\n    if (mode === 'single' && moduleKey) {\n        const meta = MODULES.find(m => m.key === moduleKey);\n        populateDirectionFloorSelector(targetFloorDefault);\n        const floorTag = typeof targetFloorDefault === 'number' ? `#${targetFloorDefault}楼` : '';\n        titleEl.innerText = isOld\n            ? `🔄 重生成旧轮 ${meta ? meta.label : moduleKey}（${floorTag}）`\n            : `🔄 重生成最新 ${meta ? meta.label : moduleKey}（${floorTag || '最新'}）`;\n        if (subEl) {\n            subEl.innerHTML = isOld\n                ? `当前在<b>历史第 ${displayIdx} 轮</b>，将严格读取 <b>${floorTag}及之前</b>的正文与柏宝书记忆（不会混入更新楼层）；可在下方指定楼层或想看的侧重点。`\n                : `当前在<b>最新轮</b>，将基于酒馆<b>最新楼层（${floorTag || '最新'}）</b>刷新此 App；可填写想看的侧重点，留空则默认刷新。`;\n        }\n        singleWrap.style.display = 'flex';\n        allWrap.style.display = 'none';\n        const inp = document.getElementById('dir-single-input');\n        inp.value = '';\n        inp.placeholder = MODULE_DIR_HINTS[moduleKey] || '输入你想看的内容方向（留空则直接生成）...';\n        if (confirmBtn) confirmBtn.innerText = '🔄 立即重生成';\n    } else {\n        if (mode === 'reroll') {\n            populateDirectionFloorSelector(targetFloorDefault);\n            const floorTag = typeof targetFloorDefault === 'number' ? `#${targetFloorDefault}楼` : '最新';\n            titleEl.innerText = isOld\n                ? `🔁 删掉第 ${displayIdx} 轮并重roll（旧楼 ${floorTag}）`\n                : `🔁 删掉最新第 ${displayIdx} 轮并重roll（${floorTag}）`;\n            if (subEl) {\n                subEl.innerHTML = isOld\n                    ? `将<b>原位替换历史第 ${displayIdx} 轮</b>，严格仅注入 <b>${floorTag}及之前</b>的正文与柏宝书记忆（绝不注入后续楼层）。下方可填写重roll侧重点，点取消或失败不会丢原存档。`\n                    : `将<b>替换最新第 ${displayIdx} 轮存档</b>并基于酒馆<b>最新正文（${floorTag}）</b>重新生成。下方可填写本次重roll想看的侧重点，留空则默认重roll。`;\n            }\n            if (overallLbl) overallLbl.innerText = '本次重roll整体想侧重看哪方面（可选）：';\n            if (perAppSum) perAppSum.innerText = '▾ 按单个 App 分别指定重roll侧重（可选）';\n            if (confirmBtn) confirmBtn.innerText = '🔁 确认删旧并重roll';\n        } else {\n            // 桌面「✨ 生成本轮」：在旧轮时默认也是基于该旧轮楼层还是最新？\n            // 规则：若用户在旧轮次界面，允许自由选楼层（默认定位到当前旧轮楼层并可改最新，或者在最新轮直接定位最新楼层）\n            const genDefaultFloor = isOld ? targetFloorDefault : hMeta.latestAiFloor;\n            populateDirectionFloorSelector(genDefaultFloor);\n            const floorTag = typeof genDefaultFloor === 'number' ? `#${genDefaultFloor}楼` : '最新';\n            titleEl.innerText = isOld\n                ? `✨ 保留旧档并新增生成（${floorTag}）`\n                : `✨ 生成新一轮（${floorTag}）`;\n            if (subEl) {\n                subEl.innerHTML = isOld\n                    ? `不删除原第 ${displayIdx} 轮，额外基于 <b>${floorTag}及之前</b>生成一版新存档，并按楼层顺序放在同楼层旁（<b>绝不会顶到后面的最新轮前面</b>）。`\n                    : `将基于所选楼层 <b>${floorTag}</b> 生成新一轮存档（若选了更早的楼层，会自动按楼层归位，不会顶掉最新进度）；留空直接点确认即可。`;\n            }\n            if (overallLbl) overallLbl.innerText = '本轮整体想侧重看哪方面（可选）：';\n            if (perAppSum) perAppSum.innerText = '▾ 按单个 App 分别指定侧重（可选）';\n            if (confirmBtn) confirmBtn.innerText = '🚀 立即生成';\n        }\n        singleWrap.style.display = 'none';\n        allWrap.style.display = 'flex';\n        document.getElementById('dir-overall-input').value = '';\n        const enabled = appState.settings.enabledModules || {};\n        const enabledMods = MODULES.filter(m => enabled[m.key]);\n        const listEl = document.getElementById('dir-perapp-list');\n        listEl.innerHTML = enabledMods.map(m => `\n            <div class=\"s26-dir-perapp-row\">\n                <span class=\"s26-dir-perapp-tag\">${escapeHtml(m.short)}</span>\n                <input type=\"text\" class=\"set-input\" style=\"padding:5px 8px;font-size:11.5px;\" data-mod-dir=\"${m.key}\" placeholder=\"${escapeHtml(MODULE_DIR_HINTS[m.key] || '可选侧重...')}\">\n            </div>\n        `).join('');\n    }\n    populateDirectionContinuityPicker(mode, moduleKey);\n    modal.classList.add('open');\n}\n\nfunction getCurrentRoundIndexInIframe() {\n    const hMeta = appState.historyMeta || { total: 0, cursor: -1 };\n    const total = Array.isArray(appState.continuityRounds) ? appState.continuityRounds.length : (hMeta.total || 0);\n    if (total <= 0) return -1;\n    return (hMeta.cursor < 0 || hMeta.cursor >= total) ? (total - 1) : hMeta.cursor;\n}\n\nfunction resolveDefaultContinuitySourceIdx(rounds, mode, curIdx, targetFloor) {\n    if (!Array.isArray(rounds) || rounds.length === 0) return -1;\n    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;\n\n    if (mode === 'reroll' || mode === 'single') {\n        // 重生成/重roll当前轮时，绝不从正在被替换的 curIdx 本身继承，严格向前找上一轮\n        const upper = curIdx >= 0 ? curIdx - 1 : rounds.length - 2;\n        if (upper < 0) return -1;\n        if (hasFloor) {\n            for (let i = upper; i >= 0; i--) {\n                const sf = rounds[i]?.sourceFloor;\n                if (typeof sf === 'number' && sf < targetFloor) return i;\n            }\n        }\n        return upper;\n    }\n\n    // mode === 'all'（新增一轮）：默认找楼层严格早于 targetFloor 的最近一轮（即真正的上一轮），绝不默认选同楼层已生成的那一轮\n    if (hasFloor) {\n        for (let i = rounds.length - 1; i >= 0; i--) {\n            const sf = rounds[i]?.sourceFloor;\n            if (typeof sf === 'number' && sf < targetFloor) return i;\n        }\n        return -1;\n    }\n    return rounds.length - 1;\n}\n\nfunction getEligibleContinuitySourceRounds(rounds, mode, curIdx, targetFloor) {\n    if (!Array.isArray(rounds) || rounds.length === 0) return [];\n    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;\n    if (mode === 'reroll' || mode === 'single') {\n        const upper = curIdx >= 0 ? curIdx - 1 : rounds.length - 2;\n        return upper >= 0 ? rounds.slice(0, upper + 1) : [];\n    }\n    // mode === 'all'：允许选择所有楼层 <= targetFloor 的历史轮（默认自动锁定严格 < targetFloor 的上一轮）\n    if (hasFloor) {\n        return rounds.filter(r => typeof r?.sourceFloor !== 'number' || r.sourceFloor <= targetFloor);\n    }\n    return rounds;\n}\n\nfunction renderDirContinuityItemsForSource(srcRoundIdx, mode, moduleKey) {\n    const s = appState.settings || {};\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const candPool = (srcRoundIdx >= 0 && rounds[srcRoundIdx]) ? rounds[srcRoundIdx] : { kt: [], social: [] };\n    const enabledMods = s.enabledModules || {};\n\n    const showKkt = (mode === 'single' ? moduleKey === 'kt' : !!enabledMods.kt);\n    const kktSec = document.getElementById('dir-cont-kkt-sec');\n    const kktList = document.getElementById('dir-cont-kkt-list');\n    if (kktSec) kktSec.style.display = showKkt ? 'flex' : 'none';\n    if (kktList) {\n        const ktItems = Array.isArray(candPool.kt) ? candPool.kt : [];\n        if (!ktItems.length) {\n            kktList.innerHTML = `<div class=\"s26-cont-empty\">${srcRoundIdx < 0 ? '当前没有更早的上一轮 KKT 聊天记录' : '所选来源轮次暂无 KKT 聊天记录'}</div>`;\n        } else {\n            kktList.innerHTML = ktItems.map(item => `\n                <label class=\"s26-cont-item\">\n                    <input type=\"checkbox\" class=\"dir-cont-kkt-chk\" value=\"${item.idx}\" onchange=\"onDirKktItemToggle()\">\n                    <div class=\"s26-cont-item-body\">\n                        <div class=\"s26-cont-item-title\">${escapeHtml(item.name || '聊天')}${item.count ? ` (${escapeHtml(item.count)})` : ''}</div>\n                        <div class=\"s26-cont-item-sub\">${escapeHtml(item.preview || item.sub || '无消息预览')}</div>\n                    </div>\n                </label>\n            `).join('');\n        }\n    }\n\n    const socialSec = document.getElementById('dir-cont-social-sec');\n    const socialList = document.getElementById('dir-cont-social-list');\n    const showSocial = (mode === 'single' ? (moduleKey === 'ins' || moduleKey === 'tw') : (!!enabledMods.ins || !!enabledMods.tw));\n    if (socialSec) socialSec.style.display = showSocial ? 'flex' : 'none';\n    if (socialList) {\n        let socItems = Array.isArray(candPool.social)\n            ? candPool.social.filter(item => item.key === 'ins' || item.key === 'tw')\n            : [];\n        if (mode === 'single' && moduleKey) {\n            socItems.sort((a, b) => (b.key === moduleKey ? 1 : 0) - (a.key === moduleKey ? 1 : 0));\n        }\n        if (!socItems.length) {\n            socialList.innerHTML = `<div class=\"s26-cont-empty\">${srcRoundIdx < 0 ? '当前没有更早的上一轮 Ins / X 动态' : '所选来源轮次暂无 Ins / X 动态'}</div>`;\n        } else {\n            socialList.innerHTML = socItems.map(item => `\n                <label class=\"s26-cont-item\">\n                    <input type=\"checkbox\" class=\"dir-cont-soc-chk\" data-key=\"${escapeHtml(item.key)}\" value=\"${item.idx}\" ${item.tracked ? 'checked' : ''} onchange=\"onDirContinuityControlChange()\">\n                    <div class=\"s26-cont-item-body\">\n                        <div class=\"s26-cont-item-title\"><span class=\"s26-cont-plat-tag\">${escapeHtml(item.badge)}</span>${escapeHtml(item.account || item.preview || '动态')}${item.tracked ? '<span class=\"s26-cont-star\">⭐常驻</span>' : ''}</div>\n                        ${item.account ? `<div class=\"s26-cont-item-sub\">${escapeHtml(item.preview || '')}</div>` : ''}\n                    </div>\n                </label>\n            `).join('');\n        }\n    }\n\n    onDirContinuityControlChange();\n}\n\nfunction populateDirectionContinuityPicker(mode, moduleKey, preserveOpen = false) {\n    const s = appState.settings || {};\n    const det = document.getElementById('dir-cont-details');\n    if (det && !preserveOpen) det.open = false;\n\n    if (!preserveOpen) {\n        const enEl = document.getElementById('dir-cont-enabled');\n        const arEl = document.getElementById('dir-cont-antirepeat');\n        const kktModeEl = document.getElementById('dir-cont-kkt-mode');\n        if (enEl) enEl.checked = s.continuityEnabled !== false;\n        if (arEl) arEl.checked = s.continuitySendAntiRepeat !== false;\n        if (kktModeEl) kktModeEl.value = s.continuityKktDefaultMode || 'auto';\n    }\n\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const curIdx = getCurrentRoundIndexInIframe();\n    const targetFloor = getSelectedDirectionFloor();\n    const defaultSrcIdx = resolveDefaultContinuitySourceIdx(rounds, mode, curIdx, targetFloor);\n    const eligible = getEligibleContinuitySourceRounds(rounds, mode, curIdx, targetFloor);\n\n    const srcSel = document.getElementById('dir-cont-source-select');\n    if (srcSel) {\n        const opts = [`<option value=\"-1\">不延续旧轮（无上一轮参考）</option>`];\n        // 最靠近当前轮的排在上面，方便一眼核对\n        [...eligible].reverse().forEach(r => {\n            const fTag = typeof r.sourceFloor === 'number' ? ` · #${r.sourceFloor}楼` : '';\n            const roleTag = r.roundIndex === defaultSrcIdx\n                ? '（上一轮）'\n                : (typeof targetFloor === 'number' && r.sourceFloor === targetFloor ? '（同楼层已有档）' : '');\n            opts.push(`<option value=\"${r.roundIndex}\">第 ${r.roundNumber} 轮${fTag}${roleTag}</option>`);\n        });\n        srcSel.innerHTML = opts.join('');\n        srcSel.value = String(defaultSrcIdx >= 0 && eligible.some(r => r.roundIndex === defaultSrcIdx) ? defaultSrcIdx : -1);\n    }\n\n    const activeSrcIdx = srcSel ? parseInt(srcSel.value, 10) : defaultSrcIdx;\n    renderDirContinuityItemsForSource(Number.isNaN(activeSrcIdx) ? -1 : activeSrcIdx, mode, moduleKey);\n}\n\nfunction onDirFloorSelectChange() {\n    const { mode, moduleKey } = pendingGenRequest || { mode: 'all', moduleKey: null };\n    populateDirectionContinuityPicker(mode, moduleKey, true);\n}\n\nfunction onDirContinuitySourceChange() {\n    const { mode, moduleKey } = pendingGenRequest || { mode: 'all', moduleKey: null };\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const idx = srcSel ? parseInt(srcSel.value, 10) : -1;\n    renderDirContinuityItemsForSource(Number.isNaN(idx) ? -1 : idx, mode, moduleKey);\n}\n\nfunction onDirKktItemToggle() {\n    const checkedKkt = document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').length;\n    const modeSel = document.getElementById('dir-cont-kkt-mode');\n    if (checkedKkt > 0 && modeSel && modeSel.value === 'none') {\n        modeSel.value = 'selected_only';\n    }\n    onDirContinuityControlChange();\n}\n\nfunction batchCheckDirContinuity(kind, checked) {\n    const sel = kind === 'kkt' ? '#dir-cont-kkt-list .dir-cont-kkt-chk' : '#dir-cont-social-list .dir-cont-soc-chk';\n    document.querySelectorAll(sel).forEach(el => { el.checked = !!checked; });\n    if (kind === 'kkt') {\n        const modeSel = document.getElementById('dir-cont-kkt-mode');\n        if (modeSel) {\n            if (checked) {\n                modeSel.value = 'selected_only';\n            } else if (modeSel.value === 'auto') {\n                modeSel.value = 'selected_only';\n            }\n        }\n    }\n    onDirContinuityControlChange();\n}\n\nfunction onDirContinuityControlChange() {\n    const en = !!document.getElementById('dir-cont-enabled')?.checked;\n    const ar = !!document.getElementById('dir-cont-antirepeat')?.checked;\n    const kktMode = document.getElementById('dir-cont-kkt-mode')?.value || 'auto';\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const srcIdx = srcSel ? parseInt(srcSel.value, 10) : -1;\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const srcRound = (srcIdx >= 0 && rounds[srcIdx]) ? rounds[srcIdx] : null;\n\n    const bodyEl = document.getElementById('dir-cont-body');\n    const arWrap = document.getElementById('dir-cont-ar-wrap');\n    const kktList = document.getElementById('dir-cont-kkt-list');\n    if (bodyEl) bodyEl.style.display = en ? 'flex' : 'none';\n    if (arWrap) arWrap.style.opacity = en ? '1' : '0.4';\n    if (kktList) kktList.style.opacity = kktMode === 'none' ? '0.45' : '1';\n\n    const sumEl = document.getElementById('dir-cont-summary');\n    if (sumEl) {\n        if (!en) {\n            sumEl.innerText = '▾ 🔗 上一轮继承与防重（已关闭 · 本轮不发旧手机内容）';\n        } else {\n            const kCnt = document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').length;\n            const sCnt = document.querySelectorAll('#dir-cont-social-list .dir-cont-soc-chk:checked').length;\n            const srcTxt = srcRound ? `源:第${srcRound.roundNumber}轮` : '无上一轮';\n            const kTxt = !srcRound\n                ? ''\n                : (kktMode === 'none'\n                    ? ' · 群全换新'\n                    : (kCnt > 0 ? ` · 续${kCnt}群` : (kktMode === 'selected_only' ? ' · 群全换新' : ' · 群智能')));\n            const sTxt = (srcRound && sCnt > 0) ? ` · 续${sCnt}个Ins/X` : '';\n            const arTxt = ar ? ' · 防重开' : ' · 无防重';\n            sumEl.innerText = `▾ 🔗 上一轮继承与防重（${srcTxt}${kTxt}${sTxt}${arTxt}）`;\n        }\n    }\n}\n\nfunction collectDirectionContinuityChoice() {\n    const enabled = !!document.getElementById('dir-cont-enabled')?.checked;\n    const antiRepeat = !!document.getElementById('dir-cont-antirepeat')?.checked;\n    const kktMode = document.getElementById('dir-cont-kkt-mode')?.value || 'auto';\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const parsedSrc = srcSel ? parseInt(srcSel.value, 10) : -1;\n    const sourceRoundIndex = Number.isInteger(parsedSrc) ? parsedSrc : -1;\n    const selectedKktIndices = [];\n    document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').forEach(el => {\n        const n = parseInt(el.value, 10);\n        if (!Number.isNaN(n)) selectedKktIndices.push(n);\n    });\n    const selectedSocialItems = [];\n    document.querySelectorAll('#dir-cont-social-list .dir-cont-soc-chk:checked').forEach(el => {\n        const key = el.getAttribute('data-key');\n        const idx = parseInt(el.value, 10);\n        if (key && !Number.isNaN(idx)) selectedSocialItems.push({ key, idx });\n    });\n    return { enabled, antiRepeat, kktMode, sourceRoundIndex, selectedKktIndices, selectedSocialItems };\n}\n\nfunction closeDirectionModal() {\n    const modal = document.getElementById('s26-dir-modal');\n    if (modal) modal.classList.remove('open');\n}\n\nfunction confirmDirectionGenerate() {\n    const { mode, moduleKey } = pendingGenRequest;\n    const pickedFloor = getSelectedDirectionFloor();\n    const continuityChoice = collectDirectionContinuityChoice();\n    if (mode === 'single' && moduleKey) {\n        const singleText = document.getElementById('dir-single-input').value.trim();\n        closeDirectionModal();\n        postToHost({\n            type: 'S26_REGEN_SINGLE',\n            moduleKey,\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: singleText ? { singleText } : null\n        });\n    } else if (mode === 'reroll') {\n        const overall = document.getElementById('dir-overall-input').value.trim();\n        const perModule = {};\n        document.querySelectorAll('#dir-perapp-list input[data-mod-dir]').forEach(inp => {\n            const k = inp.getAttribute('data-mod-dir');\n            const v = inp.value.trim();\n            if (k && v) perModule[k] = v;\n        });\n        closeDirectionModal();\n        const hasDir = overall || Object.keys(perModule).length > 0;\n        postToHost({\n            type: 'S26_REROLL_ROUND',\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: hasDir ? { overall, perModule } : null\n        });\n    } else {\n        const overall = document.getElementById('dir-overall-input').value.trim();\n        const perModule = {};\n        document.querySelectorAll('#dir-perapp-list input[data-mod-dir]').forEach(inp => {\n            const k = inp.getAttribute('data-mod-dir');\n            const v = inp.value.trim();\n            if (k && v) perModule[k] = v;\n        });\n        closeDirectionModal();\n        const hasDir = overall || Object.keys(perModule).length > 0;\n        postToHost({\n            type: 'S26_GENERATE_ALL',\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: hasDir ? { overall, perModule } : null\n        });\n    }\n}\n\nfunction requestGenerateAll() {\n    openDirectionModal('all');\n}\n\nfunction requestRegen(moduleKey) {\n    openDirectionModal('single', moduleKey);\n}\n\nfunction isApiConfigured(s) {\n    if (!s.model) return false;\n    if (s.apiMode === 'st_follow') return true;\n    return !!(s.baseUrl && s.apiKey);\n}\n\nfunction updateGeneratingUI() {\n    const genBtn = document.getElementById('qc-gen-btn');\n    const statusText = document.getElementById('qc-status-text');\n    const s = appState.settings;\n    const configured = isApiConfigured(s);\n\n    const pillInfo = document.getElementById('qc-dock-pill-info');\n    if (genBtn) {\n        genBtn.disabled = appState.isGenerating;\n        genBtn.innerText = appState.isGenerating ? '⏳ 生成中...' : '✨ 生成本轮';\n    }\n    if (pillInfo) {\n        if (appState.isGenerating) {\n            pillInfo.innerText = '生成中';\n        } else if (!configured) {\n            pillInfo.innerText = '未配API';\n        } else {\n            const meta = appState.historyMeta || { total: 0, cursor: -1 };\n            if (meta.total > 0) {\n                const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n                const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n                pillInfo.innerText = isLatest ? `第 ${displayIdx}/${meta.total} 轮` : `历史 ${displayIdx}/${meta.total}`;\n            } else {\n                pillInfo.innerText = '已就绪';\n            }\n        }\n    }\n    if (statusText) {\n        if (appState.isGenerating) {\n            statusText.innerText = appState.regenTarget ? `正在单独刷新 ${appState.regenTarget}...` : '正在生成本轮手机动态...';\n        } else if (!configured) {\n            statusText.innerText = '⚠️ 请先点“⚙️ 设置”配置API';\n        } else {\n            const modeTag = s.apiMode === 'st_follow' ? '跟随酒馆' : '独立API';\n            const bb = appState.memoryInfo?.baibaiReady ? '柏宝书' : '正文';\n            statusText.innerText = `✅ ${s.model} (${modeTag}·${bb})`;\n        }\n    }\n    document.querySelectorAll('.nav-regen, .cal-regen-btn').forEach(btn => btn.classList.remove('spinning'));\n    if (appState.isGenerating && appState.regenTarget) {\n        const targetBtn = document.getElementById(`regen-btn-${appState.regenTarget}`);\n        if (targetBtn) targetBtn.classList.add('spinning');\n    }\n}\n\n// 接收宿主消息\nwindow.addEventListener('message', (event) => {\n    const msg = event.data;\n    if (!msg || msg.source !== 's26-host') return;\n\n    if (msg.type === 'RESET_TO_DESKTOP') {\n        openApp('desktop-page');\n        return;\n    }\n    if (msg.type === 'LOCK_SHELL_HEIGHT' && typeof msg.height === 'number' && msg.height > 300) {\n        const px = msg.height + 'px';\n        document.documentElement.style.height = px;\n        document.body.style.height = px;\n        const shell = document.querySelector('.s26-ultra');\n        if (shell) {\n            shell.style.height = px;\n            shell.style.minHeight = px;\n        }\n        return;\n    }\n    if (msg.type === 'SYNC_STATE') {\n        if (msg.settings) appState.settings = { ...appState.settings, ...msg.settings };\n        if (msg.assets) appState.assets = { ...appState.assets, ...msg.assets };\n        if (Array.isArray(msg.builtinStickers)) appState.builtinStickers = msg.builtinStickers;\n        if (msg.defaultRule) appState.defaultRule = msg.defaultRule;\n        if (msg.phoneData) appState.phoneData = msg.phoneData;\n        if (msg.memoryInfo) appState.memoryInfo = msg.memoryInfo;\n        if (msg.historyMeta) appState.historyMeta = msg.historyMeta;\n        if (Array.isArray(msg.continuityRounds)) appState.continuityRounds = msg.continuityRounds;\n        if (typeof msg.isGenerating === 'boolean') appState.isGenerating = msg.isGenerating;\n        appState.regenTarget = msg.regenTarget || null;\n        applyDarkModeToDOM();\n        applyShellThemeToDOM();\n        applyCalAccentToDOM();\n        renderAllPhoneData();\n        renderHistoryBar();\n        renderSettingsUI();\n        updateGeneratingUI();\n    } else if (msg.type === 'GENERATION_STATUS') {\n        appState.isGenerating = !!msg.isGenerating;\n        appState.regenTarget = msg.regenTarget || null;\n        updateGeneratingUI();\n        if (msg.error) {\n            const box = document.getElementById('api-status-msg');\n            if (box) box.innerText = '❌ ' + msg.error;\n            const st = document.getElementById('qc-status-text');\n            if (st) st.innerText = '❌ 生成失败（已保留旧数据）';\n        }\n    } else if (msg.type === 'MODELS_RESULT') {\n        const btn = document.getElementById('btn-fetch-models');\n        btn.innerText = '拉取模型';\n        btn.disabled = false;\n        const sel = document.getElementById('cfg-model-select');\n        if (msg.error) {\n            document.getElementById('api-status-msg').innerText = '❌ 拉取模型失败：' + msg.error;\n        } else {\n            const list = msg.models || [];\n            sel.innerHTML = `<option value=\"\">-- 共拉取 ${list.length} 个模型，点击选择 --</option>` +\n                list.map(m => `<option value=\"${escapeHtml(m)}\">${escapeHtml(m)}</option>`).join('');\n            document.getElementById('api-status-msg').innerText = `✅ 成功拉取 ${list.length} 个可用模型！`;\n        }\n    } else if (msg.type === 'TEST_RESULT') {\n        const badge = document.getElementById('api-test-badge');\n        const box = document.getElementById('api-status-msg');\n        if (msg.ok) {\n            badge.innerText = `✅ ${msg.ms}ms`;\n            box.innerText = `✅ 连接成功！响应：${msg.reply}`;\n        } else {\n            badge.innerText = '❌ 失败';\n            box.innerText = `❌ 连接失败：${msg.error}`;\n        }\n    } else if (msg.type === 'FACTORY_RESET_DONE') {\n        expandedStickerGroupId = '';\n        stickerBatchMode = false;\n        selectedStickerIndices.clear();\n        isBuiltinGridExpanded = false;\n        activeKakaoChatIndex = -1;\n        document.getElementById('kt-detail')?.classList.remove('active');\n        closeDirectionModal();\n        cancelFactoryReset();\n        const btn = document.getElementById('btn-exec-factory-reset');\n        if (btn) btn.innerText = '确认彻底恢复出厂';\n        const modSel = document.getElementById('cfg-model-select');\n        if (modSel) modSel.innerHTML = '<option value=\"\">-- 点击上方拉取模型 --</option>';\n        const badge = document.getElementById('api-test-badge');\n        if (badge) badge.innerText = '未测试';\n        const apiMsg = document.getElementById('api-status-msg');\n        if (apiMsg) apiMsg.innerText = '✅ 已恢复出厂设置，请重新填写 API 连接与模型。';\n        const status = document.getElementById('factory-reset-status');\n        if (status) {\n            status.style.display = 'block';\n            status.innerText = '✅ 已彻底清空所有设置、美化、表情包与全部聊天存档并恢复出厂！请前往「🔌 API连接」重新配置接口。';\n        }\n    }\n});\n\n// 移动端输入框聚焦防遮挡\ndocument.addEventListener('focusin', (e) => {\n    const tag = e.target?.tagName;\n    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {\n        postToHost({ type: 'S26_INPUT_FOCUS', focused: true });\n        const setPage = document.getElementById('settings-page');\n        const setBody = document.querySelector('.set-body');\n        if (setBody) setBody.style.paddingBottom = '460px';\n        setTimeout(() => {\n            try {\n                if (setPage && setPage.classList.contains('active') && setBody && setBody.contains(e.target)) {\n                    const rect = e.target.getBoundingClientRect();\n                    setBody.scrollBy({ top: rect.top - 180, behavior: 'smooth' });\n                } else {\n                    e.target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });\n                }\n            } catch {}\n        }, 240);\n    }\n});\n\ndocument.addEventListener('focusout', (e) => {\n    const tag = e.target?.tagName;\n    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {\n        setTimeout(() => {\n            const activeTag = document.activeElement?.tagName;\n            if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {\n                postToHost({ type: 'S26_INPUT_FOCUS', focused: false });\n                const setBody = document.querySelector('.set-body');\n                if (setBody) setBody.style.paddingBottom = '36px';\n            }\n        }, 150);\n    }\n});\n\nopenApp('desktop-page');\npostToHost({ type: 'S26_IFRAME_READY' });\n</script>\n</body>\n</html>";
}

const EXT_NAME = 'S26-Phone-Sidecar';
const LS_SETTINGS_KEY = 's26_phone_sidecar_settings_v4';
const LS_ORB_POS_KEY = 's26_phone_sidecar_orb_pos_v4';
const IDB_NAME = 'S26PhoneSidecarDB_v4';
const IDB_STORE = 'chatStates';
const IDB_ASSETS_STORE = 'globalAssets';

const DEFAULT_SETTINGS = {
    autoGenerate: true,
    showOrb: true,
    apiMode: 'custom',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: '',
    temperature: 0.85,
    maxTokens: 16384,
    recentFloors: 2,
    injectUserPersona: true,
    continuityEnabled: true,
    continuitySendAntiRepeat: true,
    continuityKktDefaultMode: 'auto',
    continuityTrackedAccounts: '',
    darkMode: false,
    enableBuiltinStickers: true,
    disabledBuiltinIds: [],
    enabledModules: {
        calendar: true,
        tq: true,
        kt: true,
        pn: true,
        ins: true,
        tw: true,
        tk: true,
        yt: true
    },
    activePresetId: 'default',
    presets: [],
    activeApiProfileId: '',
    apiProfiles: [],
    fontUrl: '',
    fontFamily: '',
    fontWeight: 'normal',
    wallpaperUrl: '',
    shellCustomEnabled: false,
    shellPresetId: 'default',
    shellFillType: 'gradient',
    shellStatusColor1: '#ffb7c5',
    shellStatusColor2: '#a2c2ff',
    shellBorderColor: '#f2e1e4',
    shellFgMode: 'auto',
    shellStatusOpacity: 92,
    shellDividerMode: 'default',
    shellDividerColor: '#ffffff',
    calAccentEnabled: false,
    calAccentColor: '#ff3b30',
    activeThemeProfileId: ''
};

function emptyPhoneData() {
    return { calendar: {}, tq: [], kt_chats: [], pn: [], ins: [], tw: [], tk: [], yt: [] };
}

function hasAnyPhoneData(d) {
    if (!d || typeof d !== 'object') return false;
    if (d.calendar && d.calendar.date) return true;
    return ['tq', 'kt_chats', 'pn', 'ins', 'tw', 'tk', 'yt'].some(k => Array.isArray(d[k]) && d[k].length > 0);
}

function emptyAssets() {
    return {
        wallpaperDataUrl: '',
        customStickers: [],
        stickerGroups: [{ id: 'default', name: '默认分组', enabled: true }],
        themeProfiles: []
    };
}

let settings = loadSettings();
let globalAssets = emptyAssets();
let currentChatKey = '';
let currentPhoneData = emptyPhoneData();
let currentHistoryIndex = { recentTopics: [] };
let currentRounds = [];
let roundCursor = -1; // -1 表示最新轮
let isGenerating = false;
let regenTarget = null;
let lastTriggeredSignature = '';
let iframeReady = false;
let unreadCount = 0;

// --- 本地设置存储 ---
function loadSettings() {
    try {
        const raw = localStorage.getItem(LS_SETTINGS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            const merged = {
                ...DEFAULT_SETTINGS,
                ...parsed,
                enabledModules: { ...DEFAULT_SETTINGS.enabledModules, ...(parsed.enabledModules || {}) },
                presets: Array.isArray(parsed.presets) ? parsed.presets : []
            };
            merged.maxTokens = Math.min(Math.max(1024, Number(merged.maxTokens) || 16384), 65536);
            return merged;
        }
    } catch (e) {
        console.warn('[S26-Phone] 读取本地设置失败:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}

function saveSettings() {
    try {
        localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
        console.warn('[S26-Phone] 保存本地设置失败:', e);
    }
}

function isApiReady() {
    if (!settings.model) return false;
    if (settings.apiMode === 'st_follow') return true;
    return !!(settings.baseUrl && settings.apiKey);
}

// --- IndexedDB 分卡/分聊天独立存储 + 全局美化资源存储 ---
function openIDB() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
            reject(new Error('IndexedDB unavailable'));
            return;
        }
        const req = indexedDB.open(IDB_NAME, 2);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE, { keyPath: 'chatKey' });
            }
            if (!db.objectStoreNames.contains(IDB_ASSETS_STORE)) {
                db.createObjectStore(IDB_ASSETS_STORE, { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function readGlobalAssets() {
    try {
        const db = await openIDB();
        return await new Promise((resolve) => {
            const tx = db.transaction(IDB_ASSETS_STORE, 'readonly');
            const req = tx.objectStore(IDB_ASSETS_STORE).get('main');
            req.onsuccess = () => {
                const res = req.result;
                if (res) {
                    resolve({
                        wallpaperDataUrl: res.wallpaperDataUrl || '',
                        customStickers: Array.isArray(res.customStickers) ? res.customStickers : [],
                        stickerGroups: Array.isArray(res.stickerGroups) && res.stickerGroups.length
                            ? res.stickerGroups
                            : [{ id: 'default', name: '默认分组', enabled: true }],
                        themeProfiles: Array.isArray(res.themeProfiles) ? res.themeProfiles : []
                    });
                } else {
                    resolve(emptyAssets());
                }
            };
            req.onerror = () => resolve(emptyAssets());
        });
    } catch {
        return emptyAssets();
    }
}

async function writeGlobalAssets(assets) {
    globalAssets = {
        wallpaperDataUrl: assets?.wallpaperDataUrl || '',
        customStickers: Array.isArray(assets?.customStickers) ? assets.customStickers : [],
        stickerGroups: Array.isArray(assets?.stickerGroups) && assets.stickerGroups.length
            ? assets.stickerGroups
            : [{ id: 'default', name: '默认分组', enabled: true }],
        themeProfiles: Array.isArray(assets?.themeProfiles) ? assets.themeProfiles : []
    };
    try {
        const db = await openIDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_ASSETS_STORE, 'readwrite');
            tx.objectStore(IDB_ASSETS_STORE).put({ id: 'main', ...globalAssets, updatedAt: Date.now() });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch (e) {
        console.warn('[S26-Phone] 保存壁纸/表情包资源失败:', e);
    }
}

async function readChatRecord(chatKey) {
    if (!chatKey) return { phoneData: emptyPhoneData(), historyIndex: { recentTopics: [] }, rounds: [] };
    try {
        const db = await openIDB();
        return await new Promise((resolve) => {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const store = tx.objectStore(IDB_STORE);
            const req = store.get(chatKey);
            req.onsuccess = () => {
                const res = req.result;
                if (res && res.phoneData) {
                    resolve({
                        phoneData: { ...emptyPhoneData(), ...res.phoneData },
                        historyIndex: res.historyIndex || { recentTopics: [] },
                        rounds: Array.isArray(res.rounds) ? res.rounds : []
                    });
                } else {
                    resolve({ phoneData: emptyPhoneData(), historyIndex: { recentTopics: [] }, rounds: [] });
                }
            };
            req.onerror = () => resolve({ phoneData: emptyPhoneData(), historyIndex: { recentTopics: [] }, rounds: [] });
        });
    } catch {
        try {
            const raw = localStorage.getItem('s26_chat_' + chatKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    phoneData: { ...emptyPhoneData(), ...(parsed.phoneData || {}) },
                    historyIndex: parsed.historyIndex || { recentTopics: [] },
                    rounds: Array.isArray(parsed.rounds) ? parsed.rounds : []
                };
            }
        } catch {}
        return { phoneData: emptyPhoneData(), historyIndex: { recentTopics: [] }, rounds: [] };
    }
}

async function writeChatRecord(chatKey, phoneData, historyIndex, rounds = currentRounds) {
    if (!chatKey) return;
    const payload = { chatKey, phoneData, historyIndex, rounds, updatedAt: Date.now() };
    try {
        const db = await openIDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(payload);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {
        try {
            localStorage.setItem('s26_chat_' + chatKey, JSON.stringify(payload));
        } catch {}
    }
}

// --- 获取 SillyTavern 上下文与当前聊天标识 ---
function getSTContext() {
    try {
        if (window.SillyTavern && typeof window.SillyTavern.getContext === 'function') {
            return window.SillyTavern.getContext();
        }
    } catch {}
    return null;
}

// --- 读取当前酒馆用户人设（Persona） ---
function collectUserPersonaContext() {
    const ctx = getSTContext();
    const userName = String(ctx?.name1 || '').trim() || '用户';
    const charName = String(ctx?.name2 || '').trim() || '主角';
    let rawDesc = '';

    try {
        const pus = ctx?.powerUserSettings;
        if (pus && typeof pus.persona_description === 'string' && pus.persona_description.trim()) {
            rawDesc = pus.persona_description.trim();
        }
        if (!rawDesc && pus?.persona_descriptions) {
            const avatarKey = ctx?.chatMetadata?.persona || pus.default_persona || '';
            const entry = avatarKey ? pus.persona_descriptions[avatarKey] : null;
            if (entry && typeof entry.description === 'string' && entry.description.trim()) {
                rawDesc = entry.description.trim();
            }
        }
    } catch {}

    if (!rawDesc) {
        try {
            const domEl = document.getElementById('persona_description');
            if (domEl && typeof domEl.value === 'string' && domEl.value.trim()) {
                rawDesc = domEl.value.trim();
            }
        } catch {}
    }

    if (!rawDesc) {
        return { name: userName, description: '', charCount: 0 };
    }

    let cleanDesc = rawDesc;
    try {
        if (typeof ctx?.substituteParams === 'function') {
            cleanDesc = ctx.substituteParams(cleanDesc);
        }
    } catch {}
    cleanDesc = cleanDesc
        .replace(/\{\{user\}\}/gi, userName)
        .replace(/\{\{char\}\}/gi, charName)
        .trim();

    return { name: userName, description: cleanDesc, charCount: cleanDesc.length };
}

async function clearAllIDBStores() {
    try {
        const db = await openIDB();
        await new Promise((resolve) => {
            try {
                const storeNames = [];
                if (db.objectStoreNames.contains(IDB_STORE)) storeNames.push(IDB_STORE);
                if (db.objectStoreNames.contains(IDB_ASSETS_STORE)) storeNames.push(IDB_ASSETS_STORE);
                if (!storeNames.length) {
                    db.close();
                    resolve();
                    return;
                }
                const tx = db.transaction(storeNames, 'readwrite');
                storeNames.forEach(name => tx.objectStore(name).clear());
                tx.oncomplete = () => { try { db.close(); } catch {} resolve(); };
                tx.onerror = () => { try { db.close(); } catch {} resolve(); };
                tx.onabort = () => { try { db.close(); } catch {} resolve(); };
            } catch {
                try { db.close(); } catch {}
                resolve();
            }
        });
    } catch (e) {
        console.warn('[S26-Phone] 清空 IndexedDB 异常（已继续清理内存与 localStorage）:', e);
    }
}

async function performFactoryReset() {
    try {
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && (k.startsWith('s26_phone_sidecar_') || k.startsWith('s26_chat_'))) {
                keysToRemove.push(k);
            }
        }
        keysToRemove.forEach(k => {
            try { localStorage.removeItem(k); } catch {}
        });
    } catch (e) {
        console.warn('[S26-Phone] 清空 localStorage 异常:', e);
    }

    await clearAllIDBStores();

    settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    globalAssets = emptyAssets();
    currentPhoneData = emptyPhoneData();
    currentHistoryIndex = { recentTopics: [] };
    currentRounds = [];
    roundCursor = -1;
    isGenerating = false;
    regenTarget = null;
    lastTriggeredSignature = '';
    unreadCount = 0;

    const extOrbChk = document.getElementById('s26-ext-show-orb');
    if (extOrbChk) extOrbChk.checked = true;
    resetOrbPosition();
    updateOrbVisualState();
    syncShellFrameBorder();
    syncStateToIframe();
    postToIframe({ type: 'FACTORY_RESET_DONE' });
}

function resolveChatIdentity() {
    const ctx = getSTContext();
    const bb = globalThis.STBaiBaiBook;
    let bbSnap = null;
    try {
        if (bb && typeof bb.getSnapshot === 'function') {
            bbSnap = bb.getSnapshot();
        }
    } catch {}

    const chatId = ctx?.chatId || bbSnap?.chat?.id || '';
    const charName = ctx?.name2 || bbSnap?.chat?.characterName || '';
    const groupId = ctx?.groupId || bbSnap?.chat?.groupId || '';

    if (!chatId && !charName && !groupId) {
        return { chatKey: '', chatLabel: '未打开聊天' };
    }
    const key = `st_${groupId ? 'grp_' + groupId + '_' : ''}${chatId || charName}`;
    const label = `${charName || '群聊'} (${chatId || groupId || '当前会话'})`;
    return { chatKey: key, chatLabel: label };
}

async function ensureChatSynced(forceReload = false) {
    const { chatKey } = resolveChatIdentity();
    if (!forceReload && chatKey === currentChatKey) return;
    currentChatKey = chatKey;
    const rec = await readChatRecord(chatKey);
    currentPhoneData = rec.phoneData;
    currentHistoryIndex = rec.historyIndex;
    currentRounds = rec.rounds || [];
    roundCursor = -1;
    if (ensureRoundFloorsAssigned()) {
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);
    }
    syncStateToIframe();
}

// --- 获取最近 N 个有效 AI 楼层列表（按楼层升序排列，跳过番外，附带摘要预览） ---
function collectRecentAiFloorList(maxCount = 25) {
    const ctx = getSTContext();
    const bb = globalThis.STBaiBaiBook;
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const list = [];
    for (let i = chat.length - 1; i >= 0 && list.length < maxCount; i--) {
        const msg = chat[i];
        if (!msg || msg.is_user || msg.is_system) continue;
        let body = '';
        if (bb && typeof bb.getFloor === 'function') {
            try {
                const f = bb.getFloor(i);
                if (f?.omitted) continue;
                body = f?.body || '';
            } catch {}
        }
        if (!body) body = String(msg.mes || '');
        body = body
            .replace(/<think>[\s\S]*?<\/think>/gi, '')
            .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
            .replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '')
            .replace(/\s+/g, ' ')
            .trim();
        if (body) {
            list.push({ floor: i, preview: body.slice(0, 18) });
        }
    }
    return list.reverse();
}

// --- 获取当前酒馆最新 AI 有效楼层号（零基 mesid，跳过番外） ---
function getLatestAiFloorIndex() {
    const list = collectRecentAiFloorList(1);
    return list.length > 0 ? list[list.length - 1].floor : null;
}

// --- 判断当前是否正在浏览之前的旧轮次 ---
function isViewingOldRound() {
    return currentRounds.length > 1 && roundCursor >= 0 && roundCursor < currentRounds.length - 1;
}

// --- 自动为升级前未记录楼层号的旧存档补全对应楼层（按楼层顺序从后往前匹配） ---
function ensureRoundFloorsAssigned() {
    if (!currentRounds.length) return false;
    const hasMissing = currentRounds.some(r => typeof r?.sourceFloor !== 'number');
    if (!hasMissing) return false;
    const aiFloors = collectRecentAiFloorList(25).map(x => x.floor);
    if (!aiFloors.length) return false;

    let changed = false;
    let upperFloor = Infinity;
    for (let idx = currentRounds.length - 1; idx >= 0; idx--) {
        const r = currentRounds[idx];
        if (typeof r?.sourceFloor === 'number') {
            upperFloor = r.sourceFloor;
            continue;
        }
        let picked = null;
        if (idx === currentRounds.length - 1) {
            picked = aiFloors[aiFloors.length - 1];
        } else {
            // 寻找严格早于后一轮的最近 AI 楼层；若没有则取最早可用 AI 楼层
            for (let k = aiFloors.length - 1; k >= 0; k--) {
                if (aiFloors[k] < upperFloor) {
                    picked = aiFloors[k];
                    break;
                }
            }
            if (picked === null) picked = aiFloors[0];
        }
        if (typeof picked === 'number') {
            r.sourceFloor = picked;
            upperFloor = picked;
            changed = true;
        }
    }
    return changed;
}

// --- 轻量级柏宝书状态检测（专供界面刷新使用，不拉取历史正文，零卡顿） ---
function collectBaiBaiBookStatus() {
    const bb = globalThis.STBaiBaiBook;
    if (!bb || typeof bb.getSnapshot !== 'function') {
        return { ready: false, apiVersion: null, coverageText: '未连接' };
    }
    try {
        const snap = bb.getSnapshot();
        const cov = snap?.coverage || { complete: true, missingAiFloors: [] };
        const coverageText = cov.complete
            ? '完整无缺口'
            : `存在缺口（缺失AI楼层：${(cov.missingAiFloors || []).join(', ')}）`;
        return {
            ready: true,
            apiVersion: bb.apiVersion || snap?.apiVersion || 1,
            coverageText
        };
    } catch {
        return { ready: false, apiVersion: bb.apiVersion || 1, coverageText: '读取异常' };
    }
}

// --- 柏宝书记忆读取（按最早正文楼层动态截断历史、无缝去重、交由柏宝书层级压缩不做硬截断） ---
function collectBaiBaiBookMemory(snapshotFloor = null, historyBeforeFloor = null) {
    const bb = globalThis.STBaiBaiBook;
    if (!bb || typeof bb.getSnapshot !== 'function') {
        return { ready: false, textBlock: '', coverageText: '未连接' };
    }
    try {
        const ctx = getSTContext();
        const chatLen = Array.isArray(ctx?.chat) ? ctx.chat.length : 0;
        const useSnapFloor = typeof snapshotFloor === 'number' && Number.isInteger(snapshotFloor) && snapshotFloor >= 0 && chatLen > 0 && snapshotFloor < chatLen;

        let snap = null;
        if (useSnapFloor) {
            try {
                snap = bb.getSnapshot({ floor: snapshotFloor, at: 'after' });
            } catch {
                snap = bb.getSnapshot();
            }
        } else {
            snap = bb.getSnapshot();
        }

        let injectedText = '';
        let histCoverage = null;
        const hasExactBefore = typeof historyBeforeFloor === 'number' && Number.isInteger(historyBeforeFloor) && historyBeforeFloor >= 0;

        if (hasExactBefore) {
            // 动态防重复：近期正文已覆盖 [historyBeforeFloor .. 最新]，因此柏宝书仅补发严格早于 historyBeforeFloor（mesid < before）的层级压缩摘要
            // 当 historyBeforeFloor === 0 时说明已包含开场白 #0，之前无更早楼层，直接跳过不重复发摘要
            if (historyBeforeFloor > 0 && typeof bb.getHistory === 'function') {
                const maxLen = chatLen > 0 ? chatLen : (snap?.chat?.length || historyBeforeFloor);
                const safeBefore = Math.min(historyBeforeFloor, maxLen);
                if (safeBefore > 0) {
                    try {
                        const hist = bb.getHistory({ before: safeBefore });
                        injectedText = hist?.relativeText || hist?.text || '';
                        histCoverage = hist?.coverage || null;
                    } catch {}
                }
            }
        } else {
            // 仅在未能采集到任何近期正文时的兜底路径（同样交由柏宝书层级压缩，不做机械字数截断）
            try {
                const inj = bb.getInjectedHistory?.();
                injectedText = inj?.relativeText || inj?.text || '';
                histCoverage = inj?.coverage || null;
            } catch {}

            if (!injectedText && chatLen > 0) {
                try {
                    const hist = bb.getHistory?.();
                    injectedText = hist?.relativeText || hist?.text || '';
                    histCoverage = hist?.coverage || null;
                } catch {}
            }
        }

        const cov = (snap?.coverage && !snap.coverage.complete)
            ? snap.coverage
            : (histCoverage || snap?.coverage || { complete: true, missingAiFloors: [] });
        const coverageText = cov.complete
            ? '完整无缺口'
            : `存在缺口（缺失AI楼层：${(cov.missingAiFloors || []).join(', ')}）`;

        const sections = [];
        if (!cov.complete) {
            sections.push(`【重要警告】柏宝书摘要覆盖不完整（缺失楼层：${(cov.missingAiFloors || []).join(', ')}），请勿将未提及事件视为从未发生，严格遵守非全知边界。`);
        }
        if (snap?.state) {
            sections.push(`【当前故事时间与地点】时间：${snap.state.time || '未知'}；地点：${snap.state.location || '未知'}`);
        }
        if (snap?.protagonist) {
            const p = snap.protagonist;
            sections.push(`【主角（{{user}}）公开形象与状态】性别：${p.gender || ''}，身份：${p.identity || ''}，外貌：${p.appearance || ''}，穿搭：${p.outfit || ''}，状态：${p.condition || ''}`);
        }
        if (Array.isArray(snap?.npcs) && snap.npcs.length > 0) {
            const npcLines = snap.npcs.slice(0, 20).map(n => {
                const name = n.name || n.id || '未知角色';
                const inner = n.affinityInner != null ? `内心好感:${n.affinityInner}` : '';
                const outer = n.affinityOuter != null ? `外在态度:${n.affinityOuter}` : '';
                const note = n.affinityNote ? `说明:${n.affinityNote}` : '';
                return `- ${name} ${[inner, outer, note].filter(Boolean).join(' | ')}`;
            });
            sections.push(`【已知人物关系与态度快照（好感/态度刻度：-2强烈反感/敌对 至 +2感情深厚/明显亲近）】\n${npcLines.join('\n')}`);
        }
        if (Array.isArray(snap?.plans) && snap.plans.length > 0) {
            sections.push(`【当前公开计划/日程参考】\n${snap.plans.slice(0, 6).map(x => '- ' + (typeof x === 'string' ? x : JSON.stringify(x))).join('\n')}`);
        }
        if (Array.isArray(snap?.lifeDetails) && snap.lifeDetails.length > 0) {
            sections.push(`【角色生活细节档案】\n${snap.lifeDetails.slice(0, 12).map(d => `- [${d.subject || 'user'}] ${d.text}`).join('\n')}`);
        }
        if (injectedText) {
            const rangeNote = hasExactBefore ? `（仅包含 #${historyBeforeFloor} 楼之前的层级压缩摘要，与下方近期正文无缝衔接、无重复）` : '';
            sections.push(`【柏宝书剧情历史摘要${rangeNote}】\n${injectedText}`);
        }

        return {
            ready: true,
            textBlock: sections.join('\n\n'),
            coverageText
        };
    } catch (e) {
        console.warn('[S26-Phone] 读取柏宝书异常:', e);
        return { ready: false, textBlock: '', coverageText: '读取异常' };
    }
}

// --- 读取近期主API小说正文（支持指定 maxFloor 上限，严格不读取后续楼层） ---
function collectRecentNovelFloors(limit = 2, maxFloor = null) {
    const ctx = getSTContext();
    const bb = globalThis.STBaiBaiBook;
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const results = [];
    const startIdx = (typeof maxFloor === 'number' && Number.isInteger(maxFloor) && maxFloor >= 0)
        ? Math.min(chat.length - 1, maxFloor)
        : chat.length - 1;

    for (let i = startIdx; i >= 0 && results.length < limit; i--) {
        const msg = chat[i];
        if (!msg || msg.is_user || msg.is_system) continue;

        let body = '';
        if (bb && typeof bb.getFloor === 'function') {
            try {
                const f = bb.getFloor(i);
                if (f?.omitted) continue;
                body = f?.body || '';
            } catch {}
        }
        if (!body) {
            body = String(msg.mes || '');
        }
        body = body
            .replace(/<think>[\s\S]*?<\/think>/gi, '')
            .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
            .replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '')
            .trim();
        if (body) {
            results.unshift({ floor: i, text: body });
        }
    }
    return results;
}

// --- 获取当前激活的规范文本（独立拼入内置40个表情包 + 用户自定义表情包，修改规则永不丢失） ---
function getActiveRuleContent() {
    let base = DEFAULT_PROMPT_RULE;
    if (settings.activePresetId && settings.activePresetId !== 'default') {
        const found = (settings.presets || []).find(p => p.id === settings.activePresetId);
        if (found && found.content) base = found.content;
    }

    const stickerLines = [];
    const disabledBuiltinSet = new Set(Array.isArray(settings.disabledBuiltinIds) ? settings.disabledBuiltinIds : []);
    if (settings.enableBuiltinStickers !== false) {
        BUILTIN_STICKERS.forEach(s => {
            if (!disabledBuiltinSet.has(s.id)) {
                stickerLines.push(`- ${s.name} → [bqb:${s.id}:${s.name}]`);
            }
        });
    }
    const groupEnabledMap = new Map(
        (Array.isArray(globalAssets?.stickerGroups) ? globalAssets.stickerGroups : [{ id: 'default', enabled: true }])
            .map(g => [g.id, g.enabled !== false])
    );
    const customStickers = globalAssets?.customStickers || [];
    customStickers.forEach(s => {
        const gOk = groupEnabledMap.get(s.group || 'default') !== false;
        if (gOk && s.enabled !== false) {
            stickerLines.push(`- ${s.name} → [bqb:${s.id}:${s.name}]`);
        }
    });

    if (stickerLines.length > 0) {
        const whitelistBlock = `\n【可用表情包白名单（发表情包时请直接整段原样复制箭头右侧的 [bqb:图片ID:表情描述] 代码，切勿改写ID、切勿颠倒顺序、切勿漏掉右括号）】\n⚠️ 防漏翻拆行铁律：同一人发一句话配表情包时，请务必拆成连续两条同发送人、同时间的 [Msg]（第1条只写带完整（中文翻译）的纯文字，第2条只写纯 [bqb:图片ID:表情描述]，前端会自动合成为一体气泡），严禁把韩语和 [bqb:...] 挤在一行导致漏翻！不说话只发表情包时直接发1条纯表情包。\n${stickerLines.join('\n')}\n`;
        if (base.includes('## 6. 输出前快速自检')) {
            base = base.replace('## 6. 输出前快速自检', whitelistBlock + '\n## 6. 输出前快速自检');
        } else {
            base += whitelistBlock;
        }
    }
    return base;
}

function extractTopicsFromPhoneData(d) {
    const out = [];
    if (!d || typeof d !== 'object') return out;
    (d.tq || []).forEach(p => p.t && out.push('[Theqoo] ' + p.t));
    (d.pn || []).forEach(p => p.t && out.push('[Pann] ' + p.t));
    (d.ins || []).forEach(f => f.caption && out.push('[Ins] ' + f.caption.slice(0, 50)));
    (d.tw || []).forEach(t => t.b && out.push('[X] ' + t.b.slice(0, 50)));
    (d.tk || []).forEach(v => v.caption && out.push('[TikTok] ' + v.caption.slice(0, 50)));
    (d.yt || []).forEach(v => v.title && out.push('[YouTube] ' + v.title));
    return out;
}

function findChronologicalInsertIndex(roundsList, newFloor) {
    if (!Array.isArray(roundsList) || roundsList.length === 0) return 0;
    if (typeof newFloor !== 'number') return roundsList.length;
    // 找到第一个楼层严格大于 newFloor 的位置，插在它之前；保证旧楼层新存档永不顶掉后面的最新轮
    for (let i = 0; i < roundsList.length; i++) {
        const f = roundsList[i]?.sourceFloor;
        if (typeof f === 'number' && f > newFloor) {
            return i;
        }
    }
    return roundsList.length;
}

function resolveHostContinuitySourceIndex(roundsList, { mode = 'all', curIdx = -1, targetFloor = null } = {}) {
    if (!Array.isArray(roundsList) || roundsList.length === 0) return -1;
    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;

    if (mode === 'reroll' || mode === 'single') {
        const upper = curIdx >= 0 ? curIdx - 1 : roundsList.length - 2;
        if (upper < 0) return -1;
        if (hasFloor) {
            for (let i = upper; i >= 0; i--) {
                const sf = roundsList[i]?.sourceFloor;
                if (typeof sf === 'number' && sf < targetFloor) return i;
            }
        }
        return upper;
    }

    if (hasFloor) {
        for (let i = roundsList.length - 1; i >= 0; i--) {
            const sf = roundsList[i]?.sourceFloor;
            if (typeof sf === 'number' && sf < targetFloor) return i;
        }
        return -1;
    }
    return roundsList.length - 1;
}

function rebuildRecentTopicsFromRounds(roundsList) {
    const rebuilt = [];
    (roundsList || []).forEach(r => {
        rebuilt.push(...extractTopicsFromPhoneData(r?.data));
    });
    return rebuilt.slice(-30);
}

// --- 常驻追踪社媒账号/站子解析 ---
function parseTrackedAccountsList(rawStr) {
    return String(rawStr || '')
        .split(/[,，\n;；]+/)
        .map(s => s.trim().replace(/^@+/, '').toLowerCase())
        .filter(Boolean);
}

function isAccountTracked(accountName, trackedList) {
    if (!accountName || !trackedList || trackedList.length === 0) return false;
    const norm = String(accountName).trim().replace(/^@+/, '').toLowerCase();
    if (!norm) return false;
    return trackedList.some(kw => norm.includes(kw) || kw.includes(norm));
}

// --- 为生成前弹窗提取轻量级可勾选的上一轮内容列表 ---
function buildContinuityCandidatesFromData(phoneData) {
    const trackedList = parseTrackedAccountsList(settings.continuityTrackedAccounts);
    const kt = [];
    const social = [];
    if (!phoneData || typeof phoneData !== 'object') return { kt, social };

    (phoneData.kt_chats || []).forEach((c, idx) => {
        const msgs = Array.isArray(c?.messages) ? c.messages : [];
        const lastMsg = msgs.length > 0 ? msgs[msgs.length - 1] : null;
        const preview = lastMsg ? `${lastMsg.n || ''}: ${String(lastMsg.m || '').replace(/\[bqb:[^\]]+\]/g, '[表情包]').slice(0, 34)}` : (c?.sub || '');
        kt.push({
            idx,
            name: c?.name || `聊天 ${idx + 1}`,
            count: c?.count || '',
            sub: c?.sub || '',
            preview
        });
    });

    (phoneData.ins || []).forEach((f, idx) => {
        const acc = f?.u || '';
        const text = f?.caption || (Array.isArray(f?.photos) ? f.photos[0] : '') || '';
        social.push({
            key: 'ins',
            idx,
            badge: 'Ins',
            account: acc ? `@${acc}` : '',
            preview: String(text).slice(0, 36),
            tracked: isAccountTracked(acc, trackedList)
        });
    });
    (phoneData.tw || []).forEach((t, idx) => {
        const acc = t?.u || '';
        social.push({
            key: 'tw',
            idx,
            badge: 'X',
            account: acc ? `@${acc}` : '',
            preview: String(t?.b || '').slice(0, 36),
            tracked: isAccountTracked(acc, trackedList)
        });
    });
    return { kt, social };
}

// --- 分平台防重清单（确保 YouTube/社媒/论坛/KKT 各自保有足够配额，不被其他平台挤掉） ---
function buildStructuredAntiRepeatSection(priorRounds, targetKeys) {
    const rounds = (Array.isArray(priorRounds) ? priorRounds : []).slice(-4);
    if (rounds.length === 0) return '';
    const want = new Set(Array.isArray(targetKeys) ? targetKeys : []);
    const buckets = { yt: [], tk: [], ins: [], tw: [], tq: [], pn: [] };
    const seen = new Set();

    const addUnique = (key, str) => {
        const clean = String(str || '').trim();
        if (!clean) return;
        const sig = `${key}:${clean.slice(0, 50)}`;
        if (seen.has(sig)) return;
        seen.add(sig);
        buckets[key].push(clean);
    };

    rounds.forEach(r => {
        const d = r?.data || {};
        if (want.size === 0 || want.has('yt')) {
            (d.yt || []).forEach(v => {
                if (v?.title) addUnique('yt', `${v.channel ? `[${v.channel}] ` : ''}${v.title}`);
            });
        }
        if (want.size === 0 || want.has('tk')) {
            (d.tk || []).forEach(v => {
                const txt = v?.caption || v?.desc || '';
                if (txt) addUnique('tk', `${v.u ? `@${v.u}: ` : ''}${txt.slice(0, 55)}`);
            });
        }
        if (want.size === 0 || want.has('ins')) {
            (d.ins || []).forEach(f => {
                const txt = f?.caption || (Array.isArray(f?.photos) ? f.photos[0] : '') || '';
                if (txt) addUnique('ins', `${f.u ? `@${f.u}: ` : ''}${txt.slice(0, 55)}`);
            });
        }
        if (want.size === 0 || want.has('tw')) {
            (d.tw || []).forEach(t => {
                if (t?.b) addUnique('tw', `${t.u ? `@${t.u}: ` : ''}${t.b.slice(0, 55)}`);
            });
        }
        if (want.size === 0 || want.has('tq')) {
            (d.tq || []).forEach(p => { if (p?.t) addUnique('tq', p.t); });
        }
        if (want.size === 0 || want.has('pn')) {
            (d.pn || []).forEach(p => { if (p?.t) addUnique('pn', p.t); });
        }
    });

    const out = [];
    if (buckets.yt.length > 0) {
        out.push('• [YouTube 已发视频（严禁重复相同主题、相同剪辑角度或换汤不换药的相似标题！）]:\n' + buckets.yt.slice(-10).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.tk.length > 0) {
        out.push('• [TikTok 已发视频]:\n' + buckets.tk.slice(-8).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.ins.length > 0) {
        out.push('• [Instagram 已发动态]:\n' + buckets.ins.slice(-8).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.tw.length > 0) {
        out.push('• [X/Twitter 已发推文]:\n' + buckets.tw.slice(-8).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.tq.length > 0) {
        out.push('• [Theqoo 已发帖标题]:\n' + buckets.tq.slice(-12).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.pn.length > 0) {
        out.push('• [Pann 已发帖标题]:\n' + buckets.pn.slice(-12).map(x => `  - ${x}`).join('\n'));
    }
    if (out.length === 0) return '';
    return '【近期已发布内容防重清单（严禁原样复述、换标题重发或生成同质化重复内容；仅在有明确新剧情进展或用户指定延续时可写全新后续）】\n' + out.join('\n');
}

// --- 格式化用户勾选或常驻追踪的社媒账号/站子连续性线索 ---
function formatSelectedSocialContinuity(refPhoneData, selectedSocialItems) {
    if (!refPhoneData || !Array.isArray(selectedSocialItems) || selectedSocialItems.length === 0) return '';
    const seen = new Set();
    const lines = [];
    const formatComments = (arr) => {
        const list = (Array.isArray(arr) ? arr : []).slice(0, 2).map(c => {
            if (typeof c === 'string') return c.slice(0, 45);
            if (c && typeof c === 'object') return `${c.u || '网友'}: ${String(c.t || '').slice(0, 45)}`;
            return '';
        }).filter(Boolean);
        return list.length ? ` | 上轮热评：${list.join(' / ')}` : '';
    };

    selectedSocialItems.forEach(({ key, idx }) => {
        const sig = `${key}:${idx}`;
        if (seen.has(sig)) return;
        seen.add(sig);
        if (key === 'ins') {
            const f = refPhoneData.ins?.[idx];
            if (!f) return;
            const photoStr = Array.isArray(f.photos) && f.photos.length ? ` | 上轮配图：${f.photos.join(' / ').slice(0, 90)}` : '';
            lines.push(`- [Instagram] 账号：@${f.u || '匿名'}${f.loc ? `（地点：${f.loc}）` : ''}${photoStr} | 上轮文案：${String(f.caption || '').slice(0, 200)}${formatComments(f.comments)}`);
        } else if (key === 'tw') {
            const t = refPhoneData.tw?.[idx];
            if (!t) return;
            lines.push(`- [Twitter/X] 账号：@${t.u || '匿名'} | 上轮推文：${String(t.b || '').slice(0, 200)}${formatComments(t.comments)}`);
        }
    });

    if (lines.length === 0) return '';
    return [
        '【用户指定必须延续连续性的 Instagram / X 账号与粉丝站子（最高优先级）】',
        '- 请在对应平台保留以下被指定的 Ins / X 账号或粉丝站子，让它们结合最新小说剧情与上一轮小手机已经发过的内容自然推进后续更新（例如站子承接上轮动态发新图/高清饭拍/新repo/呼应上轮评论区热梗），形成真实的跨轮剧情连续性！',
        '- 严禁照搬上一轮的旧文案或旧画面描述，必须体现新进展。',
        ...lines
    ].join('\n');
}

// --- 构建已有手机历史与群聊继承上下文（完全受用户开关、群聊勾选、社媒站子勾选与防重控制） ---
function buildPhoneContinuityContext({ refPhoneData = currentPhoneData, priorRounds = [], continuityChoice = null, targetKeys = [] } = {}) {
    const enabled = continuityChoice ? !!continuityChoice.enabled : (settings.continuityEnabled !== false);
    if (!enabled) return '';

    const antiRepeat = continuityChoice ? !!continuityChoice.antiRepeat : (settings.continuitySendAntiRepeat !== false);
    const kktMode = continuityChoice?.kktMode || settings.continuityKktDefaultMode || 'auto';
    const wantKeys = Array.isArray(targetKeys) ? targetKeys : [];
    const wantKkt = wantKeys.length === 0 || wantKeys.includes('kt');

    const sections = [];
    const chats = refPhoneData?.kt_chats || [];

    // 1. KakaoTalk 群聊继承与防复读控制
    if (wantKkt && chats.length > 0) {
        const pickedIndices = Array.isArray(continuityChoice?.selectedKktIndices)
            ? [...new Set(continuityChoice.selectedKktIndices)].filter(i => Number.isInteger(i) && i >= 0 && i < chats.length)
            : [];
        const pickedSet = new Set(pickedIndices);
        const unpickedChats = chats.filter((_, idx) => !pickedSet.has(idx));

        const formatChatBriefTopic = (c) => {
            const snippet = (c.messages || []).slice(-3)
                .map(m => `${m.n}: ${String(m.m || '').replace(/\[bqb:[^\]]+\]/g, '[表情包]').slice(0, 42)}`)
                .join(' / ');
            return `- ${c.name}（${c.sub || ''}）：已聊过「${snippet}」`;
        };

        if (kktMode === 'none') {
            const block = ['【KakaoTalk 群聊控制：本轮全部换新（禁止继承旧群）】', '用户要求本轮不要沿用上一轮的旧群聊/旧私聊，请全部生成全新的群聊或私聊对象！'];
            if (antiRepeat) {
                block.push('以下为上一轮已经聊过的内容（严禁换个群名再重复聊相似话题或台词）：');
                chats.forEach(c => block.push(formatChatBriefTopic(c)));
            }
            sections.push(block.join('\n'));
        } else if (pickedIndices.length > 0) {
            const block = [
                `【用户指定本轮必须保留并延续的 KakaoTalk 聊天（共 ${pickedIndices.length} 个）】`,
                '请务必保留以下被勾选的群聊/私聊，基于最新剧情推进全新的后续对话（严禁复读下面已经说过的话、相同借口或旧梗）；其余聊天名额请全部生成全新的不同群聊/私聊，不要再保留未勾选的旧群：'
            ];
            pickedIndices.forEach((chatIdx, order) => {
                const c = chats[chatIdx];
                const recentMsgs = (c.messages || []).slice(-4).map(m => `  ${m.n}: ${m.m}`).join('\n');
                block.push(`${order + 1}. 聊天名：${c.name} | 人数/类型：${c.count} | 简介：${c.sub}\n${recentMsgs}`);
            });
            if (antiRepeat && unpickedChats.length > 0) {
                block.push('\n【以下未勾选的旧群聊本轮不继承，且严禁在其他群里重复聊这些已说过的话题】：');
                unpickedChats.forEach(c => block.push(formatChatBriefTopic(c)));
            }
            sections.push(block.join('\n'));
        } else if (kktMode === 'selected_only') {
            const block = ['【KakaoTalk 群聊控制：用户本轮未勾选任何旧群，请全部换新】', '不要强行保留上一轮旧群聊，请全部生成全新的群聊与私聊对象！'];
            if (antiRepeat) {
                block.push('以下为上一轮已经聊过的内容（严禁重复聊相似话题或台词）：');
                chats.forEach(c => block.push(formatChatBriefTopic(c)));
            }
            sections.push(block.join('\n'));
        } else {
            // auto 模式且未手动指定
            const block = ['【上一轮出现过的 KakaoTalk 聊天参考（智能延续）】', '仅挑选 1~2 个与当前最新剧情最相关的旧聊天延续并推进全新进展（严禁把下面已经聊过的话题、借口或台词换种说法复读一遍）；其余请大胆替换为全新的不同群聊/私聊：'];
            chats.forEach((c, idx) => {
                const recentMsgs = (c.messages || []).slice(-3).map(m => `  ${m.n}: ${m.m}`).join('\n');
                block.push(`${idx + 1}. 聊天名：${c.name} | 人数/类型：${c.count} | 简介：${c.sub}\n${recentMsgs}`);
            });
            sections.push(block.join('\n'));
        }
    }

    // 2. 用户勾选的 Ins / X 粉丝站子与账号连续性（仅限 Ins / X，不包含论坛、TikTok 与 YouTube）
    const wantInsOrTw = wantKeys.length === 0 || wantKeys.includes('ins') || wantKeys.includes('tw');
    if (wantInsOrTw) {
        let socialPicks = Array.isArray(continuityChoice?.selectedSocialItems)
            ? continuityChoice.selectedSocialItems.filter(x => x.key === 'ins' || x.key === 'tw')
            : null;
        if (socialPicks === null) {
            const autoCand = buildContinuityCandidatesFromData(refPhoneData);
            socialPicks = autoCand.social.filter(x => x.tracked && (x.key === 'ins' || x.key === 'tw')).map(x => ({ key: x.key, idx: x.idx }));
        }
        const socialSection = formatSelectedSocialContinuity(refPhoneData, socialPicks);
        if (socialSection) {
            sections.push(socialSection);
        }
    }

    // 3. 分平台防重清单（重点强化 YouTube / 社媒 / 论坛防重）
    if (antiRepeat) {
        const roundsForAntiRepeat = priorRounds.length > 0
            ? priorRounds
            : (hasAnyPhoneData(refPhoneData) ? [{ data: refPhoneData }] : []);
        const arSection = buildStructuredAntiRepeatSection(roundsForAntiRepeat, wantKeys);
        if (arSection) {
            sections.push(arSection);
        }
    }

    return sections.join('\n\n');
}

// --- 双模式副 API 调用（模式1：独立 OpenAI 兼容接口；模式2：跟随酒馆主连接但指定其他模型） ---
function resolveChatCompletionsUrl(baseUrl) {
    let clean = String(baseUrl || '').trim().replace(/\/+$/, '');
    if (!clean) return '';
    if (/\/chat\/completions$/i.test(clean)) return clean;
    if (/\/v\d+(?:beta\d*)?(?:\/openai)?$/i.test(clean)) return clean + '/chat/completions';
    return clean + '/v1/chat/completions';
}

function resolveModelsUrls(baseUrl) {
    let clean = String(baseUrl || '').trim().replace(/\/+$/, '').replace(/\/chat\/completions$/i, '');
    if (!clean) return [];
    if (/\/v\d+(?:beta\d*)?(?:\/openai)?$/i.test(clean)) {
        return [clean + '/models'];
    }
    return [clean + '/v1/models', clean + '/models'];
}

function safeMaxTokens(customMaxTokens) {
    const raw = customMaxTokens || Number(settings.maxTokens) || 16384;
    return Math.min(Math.max(32, raw), 65536);
}

function extractTextFromAIResponse(rawBodyText) {
    const trimmed = String(rawBodyText || '').trim();
    if (!trimmed) {
        throw new Error('接口返回了空响应体');
    }

    if (/^data:\s*/m.test(trimmed)) {
        let combined = '';
        let lastFinishReason = '';
        let sseError = '';
        const lines = trimmed.split('\n');
        for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const payloadStr = line.slice(5).trim();
            if (!payloadStr || payloadStr === '[DONE]') continue;
            try {
                const chunk = JSON.parse(payloadStr);
                if (chunk?.error?.message) sseError = chunk.error.message;
                const choice = chunk?.choices?.[0];
                if (choice?.finish_reason) lastFinishReason = choice.finish_reason;
                const deltaText =
                    choice?.delta?.content ??
                    choice?.message?.content ??
                    chunk?.candidates?.[0]?.content?.parts?.[0]?.text ??
                    '';
                if (deltaText) combined += deltaText;
            } catch {}
        }
        if (combined.trim()) return combined;
        if (sseError) throw new Error(`反代返回错误：${sseError}`);
        if (lastFinishReason) throw new Error(`流式返回内容为空（finish_reason: ${lastFinishReason}），请检查模型或适当调小 Max Tokens`);
    }

    let data = null;
    try {
        data = JSON.parse(trimmed);
    } catch {
        if (trimmed.includes('<s26_ultra>')) return trimmed;
        throw new Error(`无法解析接口响应：${trimmed.slice(0, 140)}`);
    }

    if (data?.error) {
        const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || JSON.stringify(data.error));
        throw new Error(`API 报错：${errMsg.slice(0, 180)}`);
    }

    const choice = data?.choices?.[0];
    const content =
        choice?.message?.content ||
        choice?.delta?.content ||
        data?.content?.[0]?.text ||
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        data?.reply ||
        '';

    if (!content) {
        const reason = choice?.finish_reason || data?.candidates?.[0]?.finishReason || '';
        const hint = reason ? `（结束原因: ${reason}）` : '';
        throw new Error(`模型返回内容为空${hint}。请将最大输出设为 16384~65536 或更换非假流式模型后重试`);
    }
    return String(content);
}

async function callSecondaryFollowST(messages, customMaxTokens) {
    const ctx = getSTContext();
    if (!ctx) throw new Error('未获取到 SillyTavern 上下文');
    if (!settings.model) throw new Error('请先选择或填写要使用的副模型名称');

    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };

    const oai = ctx.chatCompletionSettings || {};
    const body = {
        messages,
        model: settings.model,
        temperature: Number(settings.temperature) || 0.85,
        max_tokens: safeMaxTokens(customMaxTokens),
        stream: false,
        chat_completion_source: oai.chat_completion_source || 'openai',
        custom_url: oai.custom_url || '',
        reverse_proxy: oai.reverse_proxy || '',
        proxy_password: oai.proxy_password || '',
        custom_include_body: oai.custom_include_body || '',
        custom_include_headers: oai.custom_include_headers || '',
        custom_exclude_body: oai.custom_exclude_body || ''
    };

    const resp = await fetch('/api/backends/chat-completions/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
    });

    const rawText = await resp.text().catch(() => '');
    if (!resp.ok) {
        throw new Error(`酒馆接口 HTTP ${resp.status}: ${rawText.slice(0, 180) || resp.statusText}`);
    }
    return extractTextFromAIResponse(rawText);
}

async function callSecondaryDirectOpenAI(messages, customMaxTokens) {
    const url = resolveChatCompletionsUrl(settings.baseUrl);
    if (!url) throw new Error('未填写 API Base URL');
    if (!settings.apiKey) throw new Error('未填写 API Key');
    if (!settings.model) throw new Error('未选择或填写模型名称');

    const resp = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${settings.apiKey}`
        },
        body: JSON.stringify({
            model: settings.model,
            messages,
            temperature: Number(settings.temperature) || 0.85,
            max_tokens: safeMaxTokens(customMaxTokens),
            stream: false
        })
    });

    const rawText = await resp.text().catch(() => '');
    if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}: ${rawText.slice(0, 180) || resp.statusText}`);
    }
    return extractTextFromAIResponse(rawText);
}

async function callSecondaryAI(messages, customMaxTokens) {
    if (settings.apiMode === 'st_follow') {
        return await callSecondaryFollowST(messages, customMaxTokens);
    }
    return await callSecondaryDirectOpenAI(messages, customMaxTokens);
}

function sanitizeKakaoStickerHost(rawMsg) {
    let text = String(rawMsg || '').trim();
    if (!text.includes('bqb')) return text;

    const allStickers = [];
    if (settings.enableBuiltinStickers !== false) {
        BUILTIN_STICKERS.forEach(s => allStickers.push({ id: s.id, name: s.name }));
    }
    (globalAssets?.customStickers || []).forEach(s => {
        if (s?.id && s?.name) allStickers.push({ id: s.id, name: s.name });
    });
    const byId = new Map(allStickers.map(s => [s.id, s]));
    const byName = new Map(allStickers.map(s => [s.name, s]));

    text = text.replace(/【\s*bqb\s*:([^】\n]+)】/gi, '[bqb:$1]');
    text = text.replace(/\(\s*bqb\s*:([^)\n]+)\)/gi, '[bqb:$1]');

    // 自动修复旧版被括号提前截断的残缺表情包（如 [bqb:id:你这里]（脑袋）没事吧?]）
    text = text.replace(/\[\s*bqb\s*:([^|\]\n]+)\]([（(][^\[\]\n]+?)\]/gi, (full, inner, tail) => {
        return `[bqb:${inner}${tail}]`;
    });

    // 仅对确实漏写闭合右括号的 [bqb:... 补全 ]；已经正常闭合的 [bqb:...]（即使描述里包含中英文括号）原样保留不被截断
    text = text.replace(/\[\s*bqb\s*:([^\[\]\n]+)\]|\[\s*bqb\s*:([^\[\]\n]+?)(?=\s*(?:\[|\n|$))/gi, (full, closedInner, unclosedInner, offset) => {
        if (closedInner !== undefined) return `[bqb:${closedInner}]`;
        const beforeText = text.slice(0, offset).trim();
        const hasUntranslatedForeignBefore = beforeText.length > 0 && /[\uac00-\ud7af\u3040-\u30ff]/.test(beforeText) && !/[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(beforeText);
        if (hasUntranslatedForeignBefore) {
            const mTail = unclosedInner.match(/^(.*?)([（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*)$/);
            if (mTail && mTail[1].trim()) {
                const cand = mTail[1].trim();
                const fullColon = unclosedInner.indexOf(':');
                const maybeId = fullColon > 0 ? unclosedInner.slice(0, fullColon).trim() : '';
                const regName = byId.get(maybeId)?.name || '';
                if (!regName || !unclosedInner.trim().endsWith(regName)) {
                    return `[bqb:${cand}]${mTail[2]}`;
                }
            }
        }
        return `[bqb:${unclosedInner.trim()}]`;
    });
    const looksLikeId = (s) => /^(https?:\/\/|data:image\/|local_)/i.test(s) || /^[A-Za-z0-9_-]+\/[A-Za-z0-9._()-]+$/.test(s) || /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(s);

    return text.replace(/\[\s*bqb\s*:([^|\]\n]+)\]/gi, (full, innerRaw) => {
        const inner = String(innerRaw || '').trim();
        if (!inner) return '';
        let colonIdx = -1;
        const protoMatch = inner.match(/^(?:https?:\/\/|data:image\/[^;]+;base64,)/i);
        colonIdx = protoMatch ? inner.indexOf(':', protoMatch[0].length) : inner.indexOf(':');
        let id = '', desc = '';
        if (colonIdx < 0) {
            if (byName.has(inner)) { id = byName.get(inner).id; desc = inner; }
            else if (byId.has(inner)) { id = inner; desc = byId.get(inner).name; }
            else if (looksLikeId(inner)) { id = inner; desc = '表情包'; }
            else return `[${inner}]`;
        } else {
            let left = inner.slice(0, colonIdx).trim();
            let right = inner.slice(colonIdx + 1).trim();
            if (!looksLikeId(left) && !byId.has(left) && (looksLikeId(right) || byId.has(right))) {
                const tmp = left; left = right; right = tmp;
            }
            id = left;
            desc = right || byId.get(id)?.name || '表情包';
        }
        if (!byId.has(id) && !looksLikeId(id)) {
            if (byName.has(desc)) id = byName.get(desc).id;
            else return `[${desc}]`;
        }
        return `[bqb:${id}:${desc}]`;
    }).replace(/^([^\n\[\]]+?)\s*((?:\[bqb:[^\]]+\]\s*)+)[（(]([^()（）]*[\u4e00-\u9fff][^()（）]*)[）)]\s*$/g, (full, preText, stickers, cnTrans) => {
        const cleanPre = preText.trim();
        if (!cleanPre || /[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(cleanPre)) {
            return full;
        }
        return `${cleanPre}（${cnTrans.trim()}）${stickers.trim()}`;
    });
}

// --- 自动检测并补全 KakaoTalk 漏译（重点兜底表情包上方韩语漏翻） ---
function needsChineseTranslation(textSegment) {
    const t = String(textSegment || '').trim();
    if (!t) return false;
    // 已经以包含中文的括号结尾（标准双语格式）则无需补翻
    if (/[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(t)) return false;
    // 含完整韩文音节或日文假名
    if (/[\uac00-\ud7af\u3040-\u30ff]/.test(t)) return true;
    // 纯英文长句（至少两个英文单词且不含中文）
    if (/[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(t) && !/[\u4e00-\u9fff]/.test(t)) return true;
    return false;
}

async function repairMissingKakaoTranslations(ktChats) {
    if (!Array.isArray(ktChats) || ktChats.length === 0) return;
    const tasks = [];
    const tokenRegex = /\[bqb:[^\]]+\]/g;

    ktChats.forEach((chat, cIdx) => {
        (chat?.messages || []).forEach((msg, mIdx) => {
            const raw = String(msg?.m || '');
            if (!raw) return;
            const parts = [];
            let last = 0;
            let m;
            tokenRegex.lastIndex = 0;
            while ((m = tokenRegex.exec(raw)) !== null) {
                if (m.index > last) parts.push({ type: 'text', value: raw.slice(last, m.index) });
                parts.push({ type: 'emoji', value: m[0] });
                last = m.index + m[0].length;
            }
            if (last < raw.length) parts.push({ type: 'text', value: raw.slice(last) });

            parts.forEach((part, pIdx) => {
                if (part.type === 'text' && needsChineseTranslation(part.value)) {
                    tasks.push({ cIdx, mIdx, pIdx, parts, orig: part.value.trim() });
                }
            });
        });
    });

    if (tasks.length === 0) return;
    const batch = tasks.slice(0, 20);
    const listText = batch.map((t, idx) => `${idx + 1}. ${t.orig}`).join('\n');

    try {
        const repairPrompt = `以下是几条遗漏了中文翻译的 KakaoTalk 聊天外语原文。请按自然口语化的韩式语感逐条补写中文翻译（保留 ㅋㅋ/ㅎㅎ/ㅠㅠ 等语气词，常用称呼如 오빠:欧巴 / 형:哥 / 언니:欧尼 / 누나:努娜 / 야:呀 / 대박:大发）。
严格只按编号逐行输出中文翻译，格式为 \`编号|中文翻译\`，不要输出外语原文、不要加括号、不要输出任何解释文字：

${listText}`;

        const raw = await callSecondaryAI([
            { role: 'system', content: '你是专业的韩娱聊天双语翻译助手，只按要求输出 `编号|中文翻译`。' },
            { role: 'user', content: repairPrompt }
        ], 4096);

        const cleaned = String(raw || '')
            .replace(/<think>[\s\S]*?<\/think>/gi, '')
            .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
            .trim();

        const transMap = new Map();
        cleaned.split('\n').forEach(line => {
            const m = line.trim().match(/^(\d+)\s*[|｜:：.、]\s*(.+)$/);
            if (m) {
                const idx = parseInt(m[1], 10) - 1;
                const cn = m[2].trim().replace(/^[（(]|[）)]$/g, '').trim();
                if (idx >= 0 && idx < batch.length && cn) {
                    transMap.set(idx, cn);
                }
            }
        });

        const touchedMsgs = new Map();
        batch.forEach((task, idx) => {
            const cn = transMap.get(idx);
            if (!cn) return;
            task.parts[task.pIdx].value = `${task.orig}（${cn}）`;
            touchedMsgs.set(`${task.cIdx}_${task.mIdx}`, task);
        });

        touchedMsgs.forEach(task => {
            const targetMsg = ktChats[task.cIdx]?.messages?.[task.mIdx];
            if (targetMsg) {
                targetMsg.m = task.parts.map(p => p.value).join('');
            }
        });
    } catch (e) {
        console.warn('[S26-Phone] 自动补全 KKT 漏译失败（已忽略，保留原内容）:', e);
    }
}

// --- 解析 <s26_ultra> 数据块 ---
function parseS26RawOutput(rawText) {
    let text = String(rawText || '')
        .replace(/<think>[\s\S]*?<\/think>/gi, '')
        .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
        .trim();

    const blockMatch = text.match(/<s26_ultra>([\s\S]*?)(?:<\/s26_ultra>|$)/i);
    if (blockMatch) {
        text = blockMatch[1].trim();
    }

    const parsed = emptyPhoneData();
    const presentModules = new Set();
    let currentApp = null;
    let currentKtChat = null;

    // 合并被意外换行拆断的方括号条目（例如 [Msg|人名|台词 换行后接 [bqb:id:desc]|时间]）
    const rawLines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const lines = [];
    for (let idx = 0; idx < rawLines.length; idx++) {
        let cur = rawLines[idx];
        if (cur.startsWith('[') && !cur.endsWith(']') && !/^\[(Theqoo|KakaoTalk|Pann|Instagram|Twitter|TikTok|YouTube)\]/i.test(cur)) {
            while (idx + 1 < rawLines.length && !cur.endsWith(']')) {
                const nxt = rawLines[idx + 1];
                if (/^\[(CalendarWidget\||Theqoo\]|KakaoTalk\]|Pann\]|Instagram\]|Twitter\]|TikTok\]|YouTube\]|Post\||Chat\||Msg\||Feed\||Tweet\||Video\|)/i.test(nxt)) {
                    break;
                }
                cur += ' ' + nxt;
                idx += 1;
            }
        }
        lines.push(cur);
    }

    for (const line of lines) {
        if (line.startsWith('[CalendarWidget|')) {
            const parts = line.slice(1, -1).split('|');
            if (parts.length >= 5 && /生理期|安全期|排卵期|月经/.test(parts[2])) {
                parsed.calendar = { date: parts[1] || '', event1: parts[3] || '', event2: parts[4] || '', event3: parts[5] || '' };
            } else {
                parsed.calendar = { date: parts[1] || '', event1: parts[2] || '', event2: parts[3] || '', event3: parts[4] || '' };
            }
            presentModules.add('calendar');
            continue;
        }
        if (/^\[Theqoo\]$/i.test(line)) { currentApp = 'tq'; presentModules.add('tq'); continue; }
        if (/^\[KakaoTalk\]$/i.test(line)) { currentApp = 'kt'; presentModules.add('kt'); continue; }
        if (/^\[Pann\]$/i.test(line)) { currentApp = 'pn'; presentModules.add('pn'); continue; }
        if (/^\[Instagram\]$/i.test(line)) { currentApp = 'ins'; presentModules.add('ins'); continue; }
        if (/^\[Twitter\]$/i.test(line)) { currentApp = 'tw'; presentModules.add('tw'); continue; }
        if (/^\[TikTok\]$/i.test(line)) { currentApp = 'tk'; presentModules.add('tk'); continue; }
        if (/^\[YouTube\]$/i.test(line)) { currentApp = 'yt'; presentModules.add('yt'); continue; }

        if (line.startsWith('[') && line.endsWith(']')) {
            const parts = line.slice(1, -1).split('|');
            if ((currentApp === 'tq' || currentApp === 'pn') && parts[0] === 'Post') {
                const rawReplies = parts.slice(3).map(x => String(x || '').trim()).filter(Boolean);
                const isIdToken = (s) => s.length <= 42 && (/^(user|me|我|ㅇㅇ|무명의\s*더쿠)$/i.test(s) || (/^[A-Za-z0-9_.-]+$/.test(s) && !/^(ㅋㅋ+|ㅎㅎ+|ㅠㅠ+|ㅜㅜ+|ㄹㅇ|ㄷㄷ+|ㄱㅅ|ㅊㅋ)$/i.test(s)));
                const cleanReplies = [];
                for (let k = 0; k < rawReplies.length; k++) {
                    if (isIdToken(rawReplies[k]) && k + 1 < rawReplies.length && !isIdToken(rawReplies[k + 1])) {
                        continue;
                    }
                    if (isIdToken(rawReplies[k])) continue;
                    cleanReplies.push(rawReplies[k]);
                }
                let postTitle = String(parts[1] || '').trim();
                const hotLeadRe = /^(?:[\[\【]\s*HOT\s*[\]\】]|HOT\b(?!\.))\s*[:：\-·]?\s*/i;
                let hasHotLead = false;
                while (hotLeadRe.test(postTitle)) {
                    hasHotLead = true;
                    postTitle = postTitle.replace(hotLeadRe, '').trim();
                }
                if (hasHotLead) {
                    postTitle = postTitle.replace(/([（(])\s*(?:[\[\【]\s*HOT\s*[\]\】]|HOT\b(?!\.))\s*[:：\-·]?\s*/gi, '$1');
                    if (currentApp === 'tq') postTitle = `HOT ${postTitle}`;
                } else {
                    postTitle = postTitle.replace(/([（(])\s*(?:[\[\【]\s*HOT\s*[\]\】]|HOT\s*[:：\-·])\s*/gi, '$1');
                }
                parsed[currentApp].push({ t: postTitle, b: parts[2] || '', r: cleanReplies });
            } else if (currentApp === 'kt') {
                if (parts[0] === 'Chat') {
                    currentKtChat = { name: parts[1] || 'Chat', count: parts[2] || '', sub: parts[3] || '', messages: [] };
                    parsed.kt_chats.push(currentKtChat);
                } else if (parts[0] === 'Msg') {
                    if (!currentKtChat) {
                        currentKtChat = { name: 'Chat', count: '', sub: '', messages: [] };
                        parsed.kt_chats.push(currentKtChat);
                    }
                    currentKtChat.messages.push({ n: parts[1] || '', m: sanitizeKakaoStickerHost(parts[2] || ''), t: parts[3] || '' });
                }
            } else if (currentApp === 'ins' && parts[0] === 'Feed') {
                parsed.ins.push({
                    u: parts[1] || '', v: parts[2] || '', loc: parts[3] || '',
                    imgDesc: parts[4] || '', likes: parts[5] || '', caption: parts[6] || '',
                    comments: parts.slice(7)
                });
            } else if (currentApp === 'tw' && parts[0] === 'Tweet') {
                parsed.tw.push({
                    u: parts[1] || '', v: parts[2] || '', b: parts[3] || '',
                    rt: parts[4] || '', likes: parts[5] || '', comments: parts.slice(6)
                });
            } else if (currentApp === 'tk' && parts[0] === 'Video') {
                parsed.tk.push({
                    u: parts[1] || '', v: parts[2] || '', desc: parts[3] || '',
                    likes: parts[4] || '', caption: parts[5] || '', comments: parts.slice(6)
                });
            } else if (currentApp === 'yt' && parts[0] === 'Video') {
                parsed.yt.push({
                    channel: parts[1] || '', v: parts[2] || '', title: parts[3] || '',
                    views: parts[4] || '', time: parts[5] || '', comments: parts.slice(6)
                });
            }
        }
    }

    return { parsed, presentModules };
}

// --- 核心生成流程 ---
async function runPhoneGeneration({ mode = 'all', singleKey = null, direction = null, targetFloor = null, replaceIndex = -1, continuityChoice = null } = {}) {
    if (isGenerating) return;
    await ensureChatSynced();

    // 若当前已有旧版或未归档的手机画面，且历史轮次数组为空，先将其保留为第 1 轮存档
    if (currentRounds.length === 0 && hasAnyPhoneData(currentPhoneData)) {
        currentRounds.push({
            savedAt: Date.now() - 1000,
            sourceFloor: null,
            data: JSON.parse(JSON.stringify(currentPhoneData))
        });
    }

    const targetKeys = mode === 'single' && singleKey
        ? [singleKey]
        : MODULE_META.filter(m => settings.enabledModules?.[m.key]).map(m => m.key);

    if (targetKeys.length === 0) {
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '请至少勾选 1 个要生成的模块！' });
        return;
    }

    isGenerating = true;
    regenTarget = mode === 'single' ? singleKey : null;
    updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget });

    try {
        const ctx = getSTContext();
        const persona = collectUserPersonaContext();
        const userName = persona.name || ctx?.name1 || '用户';
        const charName = ctx?.name2 || '主角';

        // 确定本次生成的目标楼层与时间线参考点：
        // - 只要指定了 targetFloor 且早于最新楼层（或处于旧轮次重生成/重roll），严格回溯至该楼层，绝不注入后续楼层
        const latestFloorNow = getLatestAiFloorIndex();
        const hasExplicitFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;
        const effectiveFloor = hasExplicitFloor ? targetFloor : latestFloorNow;
        const isRewind = hasExplicitFloor && (latestFloorNow === null || effectiveFloor < latestFloorNow);

        const recentFloors = collectRecentNovelFloors(Number(settings.recentFloors) || 2, isRewind ? effectiveFloor : null);
        const historyBeforeFloor = recentFloors.length > 0
            ? recentFloors[0].floor
            : (isRewind ? effectiveFloor : null);
        const bbMem = collectBaiBaiBookMemory(isRewind ? effectiveFloor : null, historyBeforeFloor);

        // 选择防重/继承的参考上下文：
        // - 继承来源（refPhoneData）：严格锁定「上一轮」（或用户在弹窗里明确选择的来源轮次），绝不把当前正要重生成的这一轮当成上一轮！
        // - 防重清单（priorRoundsForContext）：按时间线纳入目标位置之前（含同楼层已有档）的轮次，防止同楼层重复生成
        const curViewingIdx = currentRounds.length > 0
            ? (roundCursor >= 0 ? Math.min(roundCursor, currentRounds.length - 1) : currentRounds.length - 1)
            : -1;
        const effectiveCurIdx = (mode === 'reroll' && replaceIndex >= 0) ? replaceIndex : curViewingIdx;

        let priorRoundsForContext = [];
        if (mode === 'reroll' && replaceIndex >= 0) {
            priorRoundsForContext = currentRounds.slice(0, replaceIndex);
        } else if (mode === 'all' && currentRounds.length > 0) {
            const insertIdxPreview = findChronologicalInsertIndex(currentRounds, effectiveFloor);
            priorRoundsForContext = currentRounds.slice(0, insertIdxPreview);
        } else if (mode === 'single' && currentRounds.length > 0 && curViewingIdx >= 0) {
            priorRoundsForContext = currentRounds.slice(0, curViewingIdx + 1);
        }

        let resolvedSourceIdx = -1;
        if (continuityChoice && typeof continuityChoice.sourceRoundIndex === 'number') {
            if (continuityChoice.sourceRoundIndex >= 0 && continuityChoice.sourceRoundIndex < currentRounds.length) {
                resolvedSourceIdx = continuityChoice.sourceRoundIndex;
            } else {
                resolvedSourceIdx = -1;
            }
        } else {
            resolvedSourceIdx = resolveHostContinuitySourceIndex(currentRounds, {
                mode,
                curIdx: effectiveCurIdx,
                targetFloor: effectiveFloor
            });
        }
        const refPhoneData = (resolvedSourceIdx >= 0 && currentRounds[resolvedSourceIdx]?.data)
            ? currentRounds[resolvedSourceIdx].data
            : emptyPhoneData();
        const continuity = buildPhoneContinuityContext({
            refPhoneData,
            priorRounds: priorRoundsForContext,
            continuityChoice,
            targetKeys
        });
        const baseRule = getActiveRuleContent()
            .replace(/\{\{user\}\}/gi, userName)
            .replace(/\{\{char\}\}/gi, charName);

        const targetLabels = targetKeys.map(k => MODULE_META.find(m => m.key === k)?.label || k).join('、');

        let directionBlock = '';
        if (mode === 'single' && direction?.singleText) {
            directionBlock = `
【用户本轮内容侧重偏好（仅限内容题材与人物侧重，严禁突破底层规范）】
- 用户指定本模块重点内容：${direction.singleText}
- 强制约束：以上偏好仅用于决定本模块写什么内容/聚焦哪些人物，输出仍必须 100% 严格遵守系统提示词中的标签格式、竖线分隔、双语翻译、条数/字数限制与非全知边界，绝不可破坏格式。`;
        } else if ((mode === 'all' || mode === 'reroll') && direction) {
            const dirLines = [];
            if (direction.overall) {
                dirLines.push(`- 整体内容侧重：${direction.overall}`);
            }
            if (direction.perModule && typeof direction.perModule === 'object') {
                for (const [mKey, mText] of Object.entries(direction.perModule)) {
                    if (!mText || !targetKeys.includes(mKey)) continue;
                    const mLabel = MODULE_META.find(m => m.key === mKey)?.label || mKey;
                    dirLines.push(`- 「${mLabel}」模块侧重：${mText}`);
                }
            }
            if (dirLines.length > 0) {
                directionBlock = `
【用户本轮内容侧重偏好（仅限内容题材与人物侧重，严禁突破底层规范）】
${dirLines.join('\n')}
- 强制约束：以上偏好仅用于决定各模块侧重写什么话题或人物，所有输出仍必须 100% 严格遵守系统提示词中的标签格式、竖线分隔、双语翻译、条数/字数限制与非全知边界，绝不可破坏格式。`;
            }
        }

        let taskInstruction = '';
        if (mode === 'single') {
            const singleMeta = MODULE_META.find(m => m.key === singleKey);
            const allowOldRef = continuityChoice ? (continuityChoice.enabled && continuityChoice.antiRepeat) : (settings.continuityEnabled !== false && settings.continuitySendAntiRepeat !== false);
            const prevSnapshot = allowOldRef ? JSON.stringify(
                singleKey === 'kt' ? currentPhoneData.kt_chats :
                singleKey === 'calendar' ? currentPhoneData.calendar :
                currentPhoneData[singleKey] || []
            ).slice(0, 1800) : '';

            taskInstruction = allowOldRef ? `
【本次任务：仅单独重新生成「${singleMeta?.label || singleKey}」模块】
1. 严格按照规范，只输出 <s26_ultra> ... </s26_ultra>，且内部**只包含 ${singleMeta?.tag} 这一项模块**，绝对不要输出其他未指定的 APP！
2. 必须与刚才被刷新的旧内容有所区别（换新的帖子角度/新视频主题/新对话进展/新动态），严禁原样照搬下方旧数据：
旧模块参考（请刷新换新，不要重复）：${prevSnapshot}
` : `
【本次任务：仅单独全新生成「${singleMeta?.label || singleKey}」模块】
1. 严格按照规范，只输出 <s26_ultra> ... </s26_ultra>，且内部**只包含 ${singleMeta?.tag} 这一项模块**，绝对不要输出其他未指定的 APP！
2. 用户已关闭旧手机内容参考，请结合当前最新剧情与柏宝书记忆全新生成本模块内容。
`;
        } else {
            const disabledKeys = MODULE_META.filter(m => !targetKeys.includes(m.key)).map(m => m.label);
            taskInstruction = `
【本次任务：按用户勾选生成以下模块】
- **必须生成的模块**：${targetLabels}
${disabledKeys.length ? `- **本次已关闭、严禁输出的模块**：${disabledKeys.join('、')}` : ''}
- 请严格以 <s26_ultra> 开头、</s26_ultra> 结尾输出上述必须生成的模块。
`;
        }

        const recentNovelText = recentFloors.length
            ? recentFloors.map(f => `[第 ${f.floor} 楼正文]\n${f.text}`).join('\n\n---\n\n')
            : '（当前暂无小说正文，请根据背景自由生成符合韩国娱乐圈生态的日常动态）';

        const personaBlock = (settings.injectUserPersona !== false && persona.description)
            ? `【当前用户（{{user}}：${userName}）酒馆人设描述（仅供掌握主角基本资料、外貌气质、性格与背景；公开平台仍须严格遵守非全知边界，未在正文中公开的私密身世或内心设定不可直接写成路人皆知的事实）】\n${persona.description}`
            : '';

        const userPrompt = [
            taskInstruction.trim(),
            directionBlock.trim(),
            personaBlock,
            bbMem.textBlock,
            continuity,
            `【近期小说正文（作为本轮手机内容直接依据）】\n${recentNovelText}`
        ].filter(Boolean).join('\n\n====================\n\n');

        const rawReply = await callSecondaryAI([
            { role: 'system', content: baseRule },
            { role: 'user', content: userPrompt }
        ]);

        const { parsed, presentModules } = parseS26RawOutput(rawReply);
        if (presentModules.size === 0) {
            throw new Error('返回格式未包含有效 <s26_ultra> 数据块');
        }
        if (targetKeys.includes('kt') && parsed.kt_chats.length > 0) {
            await repairMissingKakaoTranslations(parsed.kt_chats);
        }

        const resolvedSourceFloor = recentFloors.length > 0
            ? recentFloors[recentFloors.length - 1].floor
            : effectiveFloor;

        // 构造目标轮次的新数据基底：
        // - mode === 'all'：基于最新一轮合并（防止浏览旧轮次时点生成本轮把旧轮次的未勾选模块带到最新轮）
        // - mode === 'reroll'：基于被替换轮次的上一轮（或空数据）重新覆盖已勾选模块
        // - mode === 'single'：只替换当前浏览轮次的单个模块
        let baseDataForMerge;
        const targetInsertIdx = mode === 'all' ? findChronologicalInsertIndex(currentRounds, resolvedSourceFloor) : -1;
        if (mode === 'all' && currentRounds.length > 0) {
            // 未勾选模块的兜底数据取插入点紧邻的前一轮，绝不把后面高楼层的未来内容混进来
            const prevSlot = targetInsertIdx > 0 ? currentRounds[targetInsertIdx - 1]?.data : null;
            baseDataForMerge = prevSlot ? JSON.parse(JSON.stringify(prevSlot)) : emptyPhoneData();
        } else if (mode === 'reroll') {
            baseDataForMerge = emptyPhoneData();
            // 若用户只勾选了部分模块，未勾选模块保留被替换轮次原有内容，避免意外清空
            const oldSlotData = (replaceIndex >= 0 && currentRounds[replaceIndex]?.data) ? currentRounds[replaceIndex].data : currentPhoneData;
            if (oldSlotData) {
                baseDataForMerge = JSON.parse(JSON.stringify(oldSlotData));
            }
        } else {
            baseDataForMerge = JSON.parse(JSON.stringify(currentPhoneData || emptyPhoneData()));
        }

        for (const key of targetKeys) {
            if (key === 'calendar' && parsed.calendar?.date) {
                baseDataForMerge.calendar = parsed.calendar;
            } else if (key === 'kt' && parsed.kt_chats.length > 0) {
                baseDataForMerge.kt_chats = parsed.kt_chats;
            } else if (Array.isArray(parsed[key]) && parsed[key].length > 0) {
                baseDataForMerge[key] = parsed[key];
            }
        }

        currentPhoneData = baseDataForMerge;

        if (mode === 'all') {
            const newEntry = {
                savedAt: Date.now(),
                sourceFloor: typeof resolvedSourceFloor === 'number' ? resolvedSourceFloor : null,
                data: JSON.parse(JSON.stringify(currentPhoneData))
            };
            let insertedAt = findChronologicalInsertIndex(currentRounds, newEntry.sourceFloor);
            currentRounds.splice(insertedAt, 0, newEntry);
            while (currentRounds.length > 8) {
                // 优先淘汰最早的旧档，但绝不立刻淘汰刚刚新生成的那一轮
                if (insertedAt === 0) {
                    currentRounds.splice(1, 1);
                } else {
                    currentRounds.shift();
                    insertedAt -= 1;
                }
            }
            roundCursor = insertedAt === currentRounds.length - 1 ? -1 : insertedAt;
        } else if (mode === 'reroll' && replaceIndex >= 0 && currentRounds[replaceIndex]) {
            currentRounds[replaceIndex] = {
                savedAt: Date.now(),
                sourceFloor: typeof resolvedSourceFloor === 'number' ? resolvedSourceFloor : currentRounds[replaceIndex].sourceFloor ?? null,
                data: JSON.parse(JSON.stringify(currentPhoneData))
            };
            roundCursor = replaceIndex === currentRounds.length - 1 ? -1 : replaceIndex;
        } else if (currentRounds.length > 0) {
            const idx = roundCursor >= 0 ? roundCursor : currentRounds.length - 1;
            if (currentRounds[idx]) {
                currentRounds[idx].data = JSON.parse(JSON.stringify(currentPhoneData));
                if (typeof resolvedSourceFloor === 'number') {
                    currentRounds[idx].sourceFloor = resolvedSourceFloor;
                }
            }
        }

        currentHistoryIndex = { recentTopics: rebuildRecentTopicsFromRounds(currentRounds) };
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);

        const modal = document.getElementById('s26-phone-modal');
        if (!modal || !modal.classList.contains('open')) {
            unreadCount += 1;
        }

        isGenerating = false;
        regenTarget = null;
        updateOrbVisualState();
        syncStateToIframe();
    } catch (err) {
        console.error('[S26-Phone] 生成失败:', err);
        isGenerating = false;
        regenTarget = null;
        updateOrbVisualState();
        postToIframe({
            type: 'GENERATION_STATUS',
            isGenerating: false,
            error: err?.message || String(err)
        });
    }
}

// --- KKT 窗口内直接发消息，走副API回复 ---
async function handleKakaoSendMessage({ chatIndex, text }) {
    await ensureChatSynced();
    const chat = currentPhoneData.kt_chats?.[chatIndex];
    if (!chat) return;
    if (currentRounds.length > 0) {
        const rIdx = roundCursor >= 0 ? roundCursor : currentRounds.length - 1;
        if (currentRounds[rIdx]) currentRounds[rIdx].data = JSON.parse(JSON.stringify(currentPhoneData));
    }
    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);

    if (!isApiReady()) return;

    try {
        const persona = collectUserPersonaContext();
        const userName = persona.name || '用户';
        const baseRule = getActiveRuleContent().replace(/\{\{user\}\}/gi, userName);
        const recentHistory = (chat.messages || []).slice(-12).map(m => `[Msg|${m.n}|${m.m}|${m.t}]`).join('\n');
        const personaHint = (settings.injectUserPersona !== false && persona.description)
            ? `\n当前用户（${userName}）人设参考（注意群内成员仍受非全知边界限制，仅了解与其关系相符的信息）：\n${persona.description.slice(0, 1800)}\n`
            : '';

        const prompt = `你正在扮演 KakaoTalk 聊天「${chat.name}」（简介：${chat.sub}）中的其他成员。${personaHint}
用户刚刚发送了新消息：“${text}”。
请严格遵守系统提示词中的 KakaoTalk 口语化风格、韩式翻译格式 \`外语原文（中文翻译）\` 与表情包白名单，生成 1~3 条自然回复。
若发送表情包，发一句话配表情包请务必拆成连续两条同发送人、同时间的 \`[Msg]\`（第1条只写带完整 \`外语原文（中文翻译）\` 的纯文字，第2条只写白名单里的纯 \`[bqb:图片ID:表情描述]\`，前端会自动合并显示；不说话时单发1条纯表情包），并确保表情包行结尾为双右括号 \`]|时间]\`。
只输出 [Msg|发送人|消息内容|时间] 格式的行，不要输出任何其他解释文字。

最近聊天记录：
${recentHistory}`;

        const raw = await callSecondaryAI([
            { role: 'system', content: baseRule },
            { role: 'user', content: prompt }
        ], 4096);

        const cleaned = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
        const lines = cleaned.split('\n').map(l => l.trim()).filter(l => l.startsWith('[Msg|') && l.endsWith(']'));
        const addedMsgs = [];
        for (const line of lines) {
            const parts = line.slice(1, -1).split('|');
            if (parts.length >= 4) {
                addedMsgs.push({ n: parts[1], m: sanitizeKakaoStickerHost(parts[2]), t: parts[3] });
            }
        }
        if (addedMsgs.length > 0) {
            await repairMissingKakaoTranslations([{ messages: addedMsgs }]);
            addedMsgs.forEach(m => chat.messages.push(m));
        }
        if (currentRounds.length > 0) {
        const rIdx = roundCursor >= 0 ? roundCursor : currentRounds.length - 1;
        if (currentRounds[rIdx]) currentRounds[rIdx].data = JSON.parse(JSON.stringify(currentPhoneData));
    }
    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);
        syncStateToIframe();
    } catch (e) {
        console.warn('[S26-Phone] KKT 回复失败:', e);
    }
}

// --- 拉取模型（支持独立接口 & 跟随酒馆接口） ---
async function handleFetchModelsFollowST() {
    const ctx = getSTContext();
    const modelSet = new Set();

    if (ctx) {
        try {
            const headers = typeof ctx.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
            const oai = ctx.chatCompletionSettings || {};
            const res = await fetch('/api/backends/chat-completions/status', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    chat_completion_source: oai.chat_completion_source || 'openai',
                    custom_url: oai.custom_url || '',
                    reverse_proxy: oai.reverse_proxy || '',
                    proxy_password: oai.proxy_password || ''
                })
            });
            if (res.ok) {
                const data = await res.json();
                const arr = Array.isArray(data?.models) ? data.models : Array.isArray(data?.data) ? data.data : [];
                arr.forEach(item => {
                    const id = typeof item === 'string' ? item : (item?.id || item?.name);
                    if (id) modelSet.add(id);
                });
            }
        } catch (e) {
            console.warn('[S26-Phone] 酒馆后端拉取模型异常:', e);
        }
    }

    const selectors = [
        '#model_openai_select option',
        '#model_custom_select option',
        '#model_openrouter_select option',
        '#model_google_select option',
        '#model_claude_select option',
        '#model_deepseek_select option'
    ];
    document.querySelectorAll(selectors.join(',')).forEach(opt => {
        const v = String(opt.value || '').trim();
        if (v && v !== 'none' && !v.startsWith('--')) {
            modelSet.add(v);
        }
    });

    const models = Array.from(modelSet).sort();
    if (models.length > 0) {
        postToIframe({ type: 'MODELS_RESULT', models });
    } else {
        postToIframe({ type: 'MODELS_RESULT', error: '未能从酒馆主连接拉取到模型列表，请直接在上方手动填写模型名' });
    }
}

async function handleFetchModels({ apiMode, baseUrl, apiKey }) {
    if (apiMode === 'st_follow') {
        await handleFetchModelsFollowST();
        return;
    }

    const urls = resolveModelsUrls(baseUrl);
    if (!urls.length) {
        postToIframe({ type: 'MODELS_RESULT', error: '请先填写 API Base URL' });
        return;
    }
    let lastErr = '';
    for (const url of urls) {
        try {
            const res = await fetch(url, {
                headers: apiKey ? { 'Authorization': `Bearer ${apiKey}` } : {}
            });
            if (!res.ok) {
                lastErr = `HTTP ${res.status}`;
                continue;
            }
            const data = await res.json();
            const arr = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
            const models = arr.map(item => typeof item === 'string' ? item : item?.id).filter(Boolean).sort();
            if (models.length > 0) {
                postToIframe({ type: 'MODELS_RESULT', models });
                return;
            }
            lastErr = '接口返回模型列表为空';
        } catch (e) {
            lastErr = e?.message || String(e);
        }
    }
    postToIframe({ type: 'MODELS_RESULT', error: lastErr || '无法拉取模型，请手动输入模型名' });
}

async function handleTestApi(tempSettings) {
    const backup = { ...settings };
    settings = { ...settings, ...tempSettings };
    const t0 = Date.now();
    try {
        const reply = await callSecondaryAI([
            { role: 'user', content: '请只回复 OK 两个字母。' }
        ], 32);
        const ms = Date.now() - t0;
        postToIframe({ type: 'TEST_RESULT', ok: true, ms, reply: reply.slice(0, 40) });
    } catch (e) {
        postToIframe({ type: 'TEST_RESULT', ok: false, error: e?.message || String(e) });
    } finally {
        settings = backup;
    }
}

// --- 宿主与 Iframe 通信 ---
function postToIframe(payload) {
    const iframe = document.getElementById('s26-phone-iframe');
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ source: 's26-host', ...payload }, '*');
    }
}

function syncStateToIframe() {
    syncModalViewportBounds();
    if (ensureRoundFloorsAssigned() && currentChatKey) {
        writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);
    }
    const { chatLabel } = resolveChatIdentity();
    const bbStatus = collectBaiBaiBookStatus();
    const persona = collectUserPersonaContext();
    const aiFloors = collectRecentAiFloorList(25);
    const latestAiFloor = aiFloors.length > 0 ? aiFloors[aiFloors.length - 1].floor : null;
    const oldRoundFlag = isViewingOldRound();
    let currentFloor = null;
    if (currentRounds.length > 0) {
        const idx = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1);
        const f = currentRounds[idx]?.sourceFloor;
        currentFloor = typeof f === 'number' ? f : (oldRoundFlag ? null : latestAiFloor);
    }
    postToIframe({
        type: 'SYNC_STATE',
        settings,
        assets: globalAssets,
        builtinStickers: BUILTIN_STICKERS,
        defaultRule: DEFAULT_PROMPT_RULE,
        phoneData: currentPhoneData,
        memoryInfo: {
            chatLabel,
            personaName: persona.name,
            personaLength: persona.charCount,
            baibaiReady: bbStatus.ready,
            baibaiApiVersion: bbStatus.apiVersion,
            coverageText: bbStatus.coverageText
        },
        historyMeta: {
            total: currentRounds.length,
            cursor: roundCursor,
            currentFloor,
            latestAiFloor,
            isOldRound: oldRoundFlag,
            aiFloors
        },
        continuityRounds: currentRounds.map((r, idx) => ({
            roundIndex: idx,
            roundNumber: idx + 1,
            sourceFloor: typeof r?.sourceFloor === 'number' ? r.sourceFloor : null,
            ...buildContinuityCandidatesFromData(r?.data)
        })),
        isGenerating,
        regenTarget
    });
}

window.addEventListener('message', async (event) => {
    const msg = event.data;
    if (!msg || msg.source !== 's26-phone-iframe') return;

    switch (msg.type) {
        case 'S26_IFRAME_READY':
            iframeReady = true;
            globalAssets = await readGlobalAssets();
            await ensureChatSynced(true);
            syncStateToIframe();
            break;
        case 'S26_SAVE_SETTINGS':
            settings = { ...settings, ...msg.settings };
            saveSettings();
            syncStateToIframe();
            break;
        case 'S26_SAVE_ASSETS':
            await writeGlobalAssets(msg.assets);
            break;
        case 'S26_UPDATE_MODULES':
            settings.enabledModules = { ...settings.enabledModules, ...(msg.enabledModules || {}) };
            saveSettings();
            break;
        case 'S26_FETCH_MODELS':
            await handleFetchModels(msg);
            break;
        case 'S26_TEST_API':
            await handleTestApi(msg.settings);
            break;
        case 'S26_GENERATE_ALL': {
            const explicitFloor = typeof msg.targetFloor === 'number' ? msg.targetFloor : null;
            let chosenFloor = explicitFloor;
            if (chosenFloor === null && isViewingOldRound() && currentRounds.length > 0) {
                const cur = Math.min(roundCursor, currentRounds.length - 1);
                if (typeof currentRounds[cur]?.sourceFloor === 'number') {
                    chosenFloor = currentRounds[cur].sourceFloor;
                }
            }
            // 不覆盖旧存档，按楼层号从旧到新自动归位（旧楼新存档插在同楼层旁，绝不顶掉最新轮）
            await runPhoneGeneration({
                mode: 'all',
                targetFloor: chosenFloor,
                continuityChoice: msg.continuityChoice || null,
                direction: msg.direction || null
            });
            break;
        }
        case 'S26_REROLL_ROUND': {
            const explicitFloor = typeof msg.targetFloor === 'number' ? msg.targetFloor : null;
            if (!currentRounds.length) {
                await runPhoneGeneration({
                    mode: 'all',
                    targetFloor: explicitFloor,
                    continuityChoice: msg.continuityChoice || null,
                    direction: msg.direction || null
                });
                break;
            }
            const cur = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1);
            const isOld = isViewingOldRound();
            const fallbackFloor = isOld
                ? (typeof currentRounds[cur]?.sourceFloor === 'number' ? currentRounds[cur].sourceFloor : null)
                : getLatestAiFloorIndex();
            await runPhoneGeneration({
                mode: 'reroll',
                replaceIndex: cur,
                targetFloor: explicitFloor !== null ? explicitFloor : fallbackFloor,
                continuityChoice: msg.continuityChoice || null,
                direction: msg.direction || null
            });
            break;
        }
        case 'S26_REGEN_SINGLE': {
            const explicitFloor = typeof msg.targetFloor === 'number' ? msg.targetFloor : null;
            const isOld = isViewingOldRound();
            let fallbackFloor = getLatestAiFloorIndex();
            if (isOld && currentRounds.length > 0) {
                const cur = Math.min(roundCursor, currentRounds.length - 1);
                if (typeof currentRounds[cur]?.sourceFloor === 'number') {
                    fallbackFloor = currentRounds[cur].sourceFloor;
                }
            }
            await runPhoneGeneration({
                mode: 'single',
                singleKey: msg.moduleKey,
                targetFloor: explicitFloor !== null ? explicitFloor : fallbackFloor,
                continuityChoice: msg.continuityChoice || null,
                direction: msg.direction || null
            });
            break;
        }
        case 'S26_KT_SEND':
            await handleKakaoSendMessage(msg);
            break;
        case 'S26_CLEAR_CHAT_DATA':
            currentPhoneData = emptyPhoneData();
            currentHistoryIndex = { recentTopics: [] };
            currentRounds = [];
            roundCursor = -1;
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);
            syncStateToIframe();
            break;
        case 'S26_FACTORY_RESET':
            await performFactoryReset();
            break;
        case 'S26_SWITCH_ROUND': {
            if (!currentRounds.length) break;
            const cur = roundCursor < 0 ? currentRounds.length - 1 : roundCursor;
            const next = Math.min(Math.max(0, cur + (Number(msg.delta) || 0)), currentRounds.length - 1);
            roundCursor = next === currentRounds.length - 1 ? -1 : next;
            currentPhoneData = JSON.parse(JSON.stringify(currentRounds[next].data));
            syncStateToIframe();
            break;
        }
        case 'S26_DELETE_ROUND': {
            if (!currentRounds.length) break;
            const cur = roundCursor < 0 ? currentRounds.length - 1 : roundCursor;
            currentRounds.splice(cur, 1);
            if (currentRounds.length === 0) {
                roundCursor = -1;
                currentPhoneData = emptyPhoneData();
                currentHistoryIndex = { recentTopics: [] };
            } else {
                const next = Math.min(cur, currentRounds.length - 1);
                roundCursor = next === currentRounds.length - 1 ? -1 : next;
                currentPhoneData = JSON.parse(JSON.stringify(currentRounds[next].data));
                // 根据剩余轮次重建防重主题索引，彻底清除被删轮次的残留记录
                currentHistoryIndex = { recentTopics: rebuildRecentTopicsFromRounds(currentRounds) };
            }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);
            syncStateToIframe();
            break;
        }
        case 'S26_PREVIEW_BORDER':
            syncShellFrameBorder(msg.borderColor);
            break;
        case 'S26_INPUT_FOCUS':
            iframeInputFocused = !!msg.focused;
            syncModalViewportBounds();
            break;
    }
});

// --- 悬浮球与弹窗挂载 ---
let iframeInputFocused = false;
let lockedFullHeight = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, 740);

function getViewportMetrics() {
    const vv = window.visualViewport;
    const w = vv?.width || window.innerWidth || document.documentElement.clientWidth || 375;
    const h = vv?.height || window.innerHeight || document.documentElement.clientHeight || 750;
    const top = vv?.offsetTop || 0;
    const left = vv?.offsetLeft || 0;

    const currentWinH = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, h);
    if (!iframeInputFocused && currentWinH > lockedFullHeight * 0.85) {
        lockedFullHeight = currentWinH;
    }
    const baseHeight = Math.max(lockedFullHeight, 680);
    const keyboardOpen = iframeInputFocused || (baseHeight > 0 && h < baseHeight * 0.78);

    return { top, left, width: w, height: h, baseHeight, keyboardOpen };
}

function getDefaultOrbPosition(orb) {
    const vp = getViewportMetrics();
    const w = orb.offsetWidth || 56;
    const h = orb.offsetHeight || 72;
    return {
        x: Math.max(10, Math.round(vp.left + vp.width - w - 12)),
        y: Math.max(56, Math.round(vp.top + vp.baseHeight * 0.58 - h / 2))
    };
}

function clampOrbPosition(orb, left, top) {
    const vp = getViewportMetrics();
    const w = orb.offsetWidth || 56;
    const h = orb.offsetHeight || 72;
    const minX = vp.left + 6;
    const minY = vp.top + 6;
    const maxX = Math.max(minX, vp.left + vp.width - w - 6);
    const maxY = Math.max(minY, vp.top + vp.baseHeight - h - 6);
    return {
        x: Math.min(Math.max(minX, left), maxX),
        y: Math.min(Math.max(minY, top), maxY)
    };
}

function applyOrbPosition(orb, x, y) {
    const clamped = clampOrbPosition(orb, x, y);
    orb.style.left = clamped.x + 'px';
    orb.style.top = clamped.y + 'px';
    orb.style.right = 'auto';
    orb.style.bottom = 'auto';
}

function restoreOrbPosition(orb) {
    try {
        const raw = localStorage.getItem(LS_ORB_POS_KEY);
        if (raw) {
            const pos = JSON.parse(raw);
            if (typeof pos.x === 'number' && typeof pos.y === 'number') {
                applyOrbPosition(orb, pos.x, pos.y);
                return;
            }
        }
    } catch {}
    const def = getDefaultOrbPosition(orb);
    applyOrbPosition(orb, def.x, def.y);
}

function resetOrbPosition() {
    localStorage.removeItem(LS_ORB_POS_KEY);
    const orb = document.getElementById('s26-floating-orb');
    if (orb) {
        orb.classList.remove('hidden-orb');
        const def = getDefaultOrbPosition(orb);
        applyOrbPosition(orb, def.x, def.y);
    }
}

function syncShellFrameBorder(overrideColor) {
    const shell = document.querySelector('#s26-phone-modal .s26-phone-shell-wrap');
    if (!shell) return;
    const color = overrideColor || (settings.shellCustomEnabled
        ? (settings.shellBorderColor || '#f2e1e4')
        : (settings.darkMode ? '#2c3042' : '#f2e1e4'));
    shell.style.borderColor = color;
}

function syncModalViewportBounds() {
    const modal = document.getElementById('s26-phone-modal');
    if (!modal) return;
    const vp = getViewportMetrics();

    modal.style.top = '0px';
    modal.style.left = '0px';
    modal.style.width = vp.width + 'px';
    modal.style.height = vp.baseHeight + 'px';
    modal.classList.toggle('keyboard-open', vp.keyboardOpen);

    const targetShellH = Math.min(820, Math.max(620, Math.round(vp.baseHeight * 0.88)));
    const innerH = Math.max(580, targetShellH - 8);
    const shell = modal.querySelector('.s26-phone-shell-wrap');
    const iframe = document.getElementById('s26-phone-iframe');
    if (shell) {
        shell.style.height = targetShellH + 'px';
        syncShellFrameBorder();
    }
    if (iframe) iframe.style.height = innerH + 'px';
    postToIframe({ type: 'LOCK_SHELL_HEIGHT', height: innerH });
}

function updateOrbVisualState() {
    const orb = document.getElementById('s26-floating-orb');
    if (!orb) return;
    orb.classList.toggle('generating', isGenerating);
    orb.classList.toggle('hidden-orb', settings.showOrb === false);
    const dot = orb.querySelector('.s26-orb-dot');
    if (dot) {
        if (unreadCount > 0) {
            dot.style.display = 'flex';
            dot.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
        } else {
            dot.style.display = 'none';
        }
    }
}

function togglePhoneModal(forceOpen) {
    const modal = document.getElementById('s26-phone-modal');
    if (!modal) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !modal.classList.contains('open');
    if (willOpen) {
        iframeInputFocused = false;
        syncModalViewportBounds();
    }
    if (willOpen) {
        modal.style.pointerEvents = 'none';
        setTimeout(() => { modal.style.pointerEvents = ''; }, 240);
    }
    modal.classList.toggle('open', willOpen);
    if (willOpen) {
        unreadCount = 0;
        updateOrbVisualState();
        ensureChatSynced().then(() => syncStateToIframe());
    }
}

function mountFloatingPhoneUI() {
    const mountRoot = document.documentElement || document.body;
    if (!mountRoot) return;

    if (!document.getElementById('s26-floating-orb')) {
        const orb = document.createElement('div');
        orb.id = 's26-floating-orb';
        orb.title = '打开 S26 Ultra 副API小手机（可拖拽）';
        orb.innerHTML = `
            <img src="https://iili.io/nBQxBeI.png" alt="S26" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
            <span class="s26-orb-fallback" style="display:none;">📱</span>
            <span class="s26-orb-dot"></span>
        `;
        mountRoot.appendChild(orb);
        restoreOrbPosition(orb);
        updateOrbVisualState();

        let isDragging = false;
        let moved = false;
        let lastTouchTs = 0;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        const onPointerDown = (e) => {
            if (e.type === 'mousedown' && Date.now() - lastTouchTs < 500) return;
            if (e.type === 'touchstart') lastTouchTs = Date.now();
            const pt = e.touches ? e.touches[0] : e;
            isDragging = true;
            moved = false;
            startX = pt.clientX;
            startY = pt.clientY;
            const rect = orb.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            orb.classList.add('dragging');
        };

        const onPointerMove = (e) => {
            if (!isDragging) return;
            const pt = e.touches ? e.touches[0] : e;
            const dx = pt.clientX - startX;
            const dy = pt.clientY - startY;
            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
            if (!moved) return;
            if (e.cancelable) e.preventDefault();
            applyOrbPosition(orb, origLeft + dx, origTop + dy);
        };

        const onPointerUp = (e) => {
            if (!isDragging) return;
            isDragging = false;
            orb.classList.remove('dragging');
            if (e && e.type === 'touchend') {
                lastTouchTs = Date.now();
                if (e.cancelable) e.preventDefault();
            }
            if (moved) {
                const rect = orb.getBoundingClientRect();
                try {
                    localStorage.setItem(LS_ORB_POS_KEY, JSON.stringify({ x: rect.left, y: rect.top }));
                } catch {}
            } else {
                togglePhoneModal();
            }
        };

        const onViewportChange = () => {
            const vp = getViewportMetrics();
            if (!vp.keyboardOpen) {
                if (orb.style.left && orb.style.left !== 'auto') {
                    applyOrbPosition(orb, parseFloat(orb.style.left), parseFloat(orb.style.top));
                } else {
                    restoreOrbPosition(orb);
                }
            }
            const modal = document.getElementById('s26-phone-modal');
            if (modal && modal.classList.contains('open')) {
                syncModalViewportBounds();
            }
        };

        orb.addEventListener('mousedown', onPointerDown);
        window.addEventListener('mousemove', onPointerMove);
        window.addEventListener('mouseup', onPointerUp);
        orb.addEventListener('touchstart', onPointerDown, { passive: true });
        window.addEventListener('touchmove', onPointerMove, { passive: false });
        window.addEventListener('touchend', onPointerUp, { passive: false });
        window.addEventListener('resize', onViewportChange);
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', onViewportChange);
            window.visualViewport.addEventListener('scroll', onViewportChange);
        }
    }

    if (!document.getElementById('s26-phone-modal')) {
        const modal = document.createElement('div');
        modal.id = 's26-phone-modal';
        modal.innerHTML = `
            <div class="s26-phone-shell-wrap">
                <button id="s26-modal-close" title="收起小手机">✕</button>
                <iframe id="s26-phone-iframe" sandbox="allow-scripts allow-same-origin allow-modals"></iframe>
            </div>
        `;
        mountRoot.appendChild(modal);
        syncModalViewportBounds();

        const iframe = document.getElementById('s26-phone-iframe');
        iframe.srcdoc = buildPhoneIframeHtml();

        document.getElementById('s26-modal-close').addEventListener('click', () => togglePhoneModal(false));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) togglePhoneModal(false);
        });
    }
}

// --- 在酒馆“扩展程序”列表里占一栏 ---
function mountExtensionPanelEntry() {
    if (document.getElementById('s26-ext-settings-root')) return true;
    const container = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (!container) return false;

    const wrapper = document.createElement('div');
    wrapper.id = 's26-ext-settings-root';
    wrapper.className = 'inline-drawer';
    wrapper.innerHTML = `
        <div class="inline-drawer-toggle inline-drawer-header">
            <b>📱 S26 Ultra 小手机</b>
            <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
        </div>
        <div class="inline-drawer-content">
            <div class="s26-ext-card">
                <div class="s26-ext-row">
                    <span class="s26-ext-badge">🌸 独立副API · 柏宝书记忆联动</span>
                    <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-size:12px;">
                        <input type="checkbox" id="s26-ext-show-orb" ${settings.showOrb !== false ? 'checked' : ''}>
                        <span>显示悬浮球</span>
                    </label>
                </div>
                <div class="s26-ext-row">
                    <button type="button" class="s26-ext-btn" id="s26-ext-open-phone">📱 打开/收起小手机</button>
                    <button type="button" class="s26-ext-btn" id="s26-ext-reset-orb">📍 重置悬浮球位置</button>
                </div>
                <div class="s26-ext-hint">
                    所有 API 连接、壁纸/字体美化、表情包库、每轮生成 App 与规范预设均内置于小手机桌面的「⚙️ 设置」中。
                </div>
            </div>
        </div>
    `;
    container.appendChild(wrapper);

    wrapper.querySelector('#s26-ext-show-orb').addEventListener('change', (e) => {
        settings.showOrb = e.target.checked;
        saveSettings();
        updateOrbVisualState();
    });
    wrapper.querySelector('#s26-ext-open-phone').addEventListener('click', () => togglePhoneModal());
    wrapper.querySelector('#s26-ext-reset-orb').addEventListener('click', () => resetOrbPosition());
    return true;
}

// --- 监听主 API 回复完成 & 切换角色卡事件 ---
function bindSillyTavernEvents() {
    const ctx = getSTContext();
    if (!ctx?.eventSource || !ctx?.event_types) return false;

    const { eventSource, event_types } = ctx;

    const onAiTurnFinished = async () => {
        if (!settings.autoGenerate) return;
        if (!isApiReady()) return;
        const latestCtx = getSTContext();
        const chat = Array.isArray(latestCtx?.chat) ? latestCtx.chat : [];
        let lastAiIdx = -1;
        for (let i = chat.length - 1; i >= 0; i--) {
            if (chat[i] && !chat[i].is_user && !chat[i].is_system && String(chat[i].mes || '').trim()) {
                lastAiIdx = i;
                break;
            }
        }
        if (lastAiIdx < 0) return;

        const sig = `${latestCtx?.chatId || ''}_${lastAiIdx}_${String(chat[lastAiIdx].mes || '').slice(0, 60)}`;
        if (sig === lastTriggeredSignature) return;
        lastTriggeredSignature = sig;

        setTimeout(() => {
            runPhoneGeneration({ mode: 'all', targetFloor: lastAiIdx });
        }, 900);
    };

    if (event_types.GENERATION_ENDED) {
        eventSource.on(event_types.GENERATION_ENDED, onAiTurnFinished);
    }
    if (event_types.MESSAGE_RECEIVED) {
        eventSource.on(event_types.MESSAGE_RECEIVED, onAiTurnFinished);
    }
    if (event_types.CHAT_CHANGED) {
        eventSource.on(event_types.CHAT_CHANGED, async () => {
            lastTriggeredSignature = '';
            unreadCount = 0;
            updateOrbVisualState();
            await ensureChatSynced(true);
        });
    }
    if (event_types.PERSONA_CHANGED) {
        eventSource.on(event_types.PERSONA_CHANGED, () => {
            if (iframeReady) syncStateToIframe();
        });
    }
    return true;
}

// --- 柏宝书就绪与变更监听（防抖 + 仅在手机展开时刷新，绝不拖慢酒馆） ---
function bindBaiBaiBookEvents() {
    let bbSyncTimer = null;
    const onBBChange = () => {
        if (!iframeReady) return;
        const modal = document.getElementById('s26-phone-modal');
        if (!modal || !modal.classList.contains('open')) return;
        clearTimeout(bbSyncTimer);
        bbSyncTimer = setTimeout(() => {
            syncStateToIframe();
        }, 260);
    };
    window.addEventListener('st-baibai-book:ready', onBBChange);
    window.addEventListener('st-baibai-book:changed', onBBChange);
}

// --- 弹性启动引导 ---
(function bootstrap() {
    let stEventsBound = false;
    let extPanelMounted = false;
    let attempts = 0;

    const tick = async () => {
        attempts += 1;
        if (document.body) {
            mountFloatingPhoneUI();
        }
        if (!extPanelMounted) {
            extPanelMounted = mountExtensionPanelEntry();
        }
        if (!stEventsBound) {
            stEventsBound = bindSillyTavernEvents();
        }
        await ensureChatSynced();

        if ((!stEventsBound || !extPanelMounted) && attempts < 40) {
            setTimeout(tick, 400);
        }
    };

    bindBaiBaiBookEvents();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tick);
    } else {
        tick();
    }
})();