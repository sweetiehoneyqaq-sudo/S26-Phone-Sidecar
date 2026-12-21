// index.js - S26 Ultra K-POP 副API悬浮小手机 (单文件自包含主入口 v5.0.6)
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

const DEFAULT_PROMPT_RULE = "<s26_ultra_prompt>\n## 1. 触发与全局格式铁律\n- **输出位置**：直接输出手机数据，以 `<s26_ultra>` 开头、`</s26_ultra>` 结尾；标签外严禁输出解释、Markdown 代码块或其他文字。\n- **解析红线**：\n  1. 严格遵守下方标签与方括号结构，禁止增减未知字段，禁止输出 HTML/CSS/JS。\n  2. 字段统一用半角竖线 `|` 分隔；**标题、正文、评论、聊天内容及表情包代码内绝对禁止出现 `|`**。\n  3. 每条 `[CalendarWidget]`、`[Post]`、`[Feed]`、`[Tweet]`、`[Video]`、`[Chat]`、`[Msg]` 必须**单行完成**，不得因正文换行拆断条目。\n  4. 仅生成本次任务指定的已启用模块，未启用模块不要输出。\n\n## 2. 双语与翻译铁律（最高优先级）\n- **硬性格式**：Theqoo、Pann、Instagram、Twitter、TikTok、YouTube、KakaoTalk 中所有含韩语、英语、日语等外语的标题、正文、评论、消息、语音转译、转账备注、定位区域与地点名、系统提示，必须在**同一字段内**紧跟中文翻译，唯一格式为：`外语原文（中文翻译）`。\n  - 严禁省略原文只写中文，严禁漏译（**尤其严禁在 KakaoTalk 带表情包的消息里漏掉表情包前面的中文翻译**），严禁将翻译拆成下一条，严禁用 `/` `-` `:` 替代全角括号 `（）`；纯中文内容不要画蛇添足写成“中文（中文）”。\n  - `ㅋㅋ`、`ㅎㅎ`、`ㅠㅠ`、`ㅜㅜ`、`ㄹㅇ`、`ㄷㄷㄷ` 等韩网语气词属于原文一部分，须原样保留，不要删除或译成中文。\n- **译文语感**：以「还原韩式语感」优先于字面直译。常见词按此风格音译/意译（举一反三）：\n  `님:nim / 씨:xi / XX야:XX呀 / 오빠:欧巴 / 언니:欧尼 / 누나:努娜 / 아이고:哎一古 / 어머:哦莫 / 대박:大发 / 아씨·아이씨:阿西 / 뭐야:莫呀 / 뭐?:莫？ / 왜?:喂？ / 야!:呀! / 완전:完全 / 인정:认证 / 아니:不是 / 화이팅·파이팅:Fighting`\n\n## 3. 内容混合、连续性继承与非全知边界\n- **内容配比**：Theqoo、Pann、Instagram、Twitter、TikTok、YouTube 须混合两类内容，禁止全员只围着主线转：\n  1. 主线公开信息发散（路透、舞台、粉圈闲聊、磕CP、营销、{{user}}黑帖等）；\n  2. 与主线完全无关的韩娱日常（回归、机场、综艺、时尚、美食、热帖、粉丝趣事等）。\n- **跨轮多样性、账号连续性与严防重复（重要）**：\n  - **KakaoTalk 群聊控制与严禁复读**：严格服从本轮提示中关于“保留指定群聊 / 全部换新 / 智能延续”的指令。被指定保留的群聊必须推进到**当前最新剧情与时间点的全新对话**，**严禁把上一轮已经聊过的同款话题、相同借口或近似台词换种说法复读一遍**！未指定保留的旧群聊请大胆替换为全新的不同群聊或私聊（例如：不同公司练习生小群、同龄爱豆局、打歌后台化妆室群、综艺节目组/工作人员群、前后辈私聊等）。\n  - **指定 Ins / X 账号与站子连续性**：若本轮提示中点名了需要延续的 Instagram 或 X（Twitter）粉丝站子/博主账号，对应平台**必须保留该账号**，结合最新小说剧情与上一轮小手机已经发过的内容自然推进后续更新（如站子跟进新行程发后续预览/高清饭拍/回应上轮评论区热梗等），严禁照抄旧文案。\n  - **YouTube 与全平台强防重复**：防重清单里已经出现过的 YouTube 视频主题/剪辑角度、TikTok 短视频、论坛热帖、Ins 与 X 动态，**严禁换个相似标题重发或生成雷同内容**；若主线有新进展须写全新后续角度，与主线无关的日常内容每轮必须彻底换新题材。\n- **严格非全知（严防视角越界）**：\n  - **公开平台（Theqoo / Pann / Ins / Twitter / TikTok / YouTube）**：大众只知道 {{user}} 的公开行程、公开影像与社媒内容。艺人私人出行多有掩护（极少偶遇/私生除外）。粉丝只能基于碎片信息猜测、脑补甚至猜错，提及内心想法或未公开传闻必须用推测/问句语气（如“她该不会是……”）。**严禁**将私人对话、合同、公司内部谈话、未官宣行程/恋情、无公开影像佐证的互动（如对谁鞠躬搭话）写成事实进行讨论。\n  - **信息限制**：工作人员禁止公开练习生的信息，禁止剧透未公开行程。\n  - **私聊/群聊（KakaoTalk）**：群内发言人同样非全知，不知道 {{user}} 的其他聊天记录及与他人的私下相处。\n\n## 4. 数据结构模板\n<s26_ultra>\n\n[CalendarWidget|{{当前日期，如：2026年10月26日 星期四}}|{{行程/TODO 1}}|{{行程/TODO 2}}|{{行程/TODO 3}}]\n\n[Theqoo]\n[Post|{{标题}}|{{正文}}|{{热评1}}|{{热评2}}|{{热评3}}|{{热评4}}|{{热评5}}|{{热评6}}]\n\n[KakaoTalk]\n[Chat|{{单人姓名 / 两人名 / 群聊名}}|{{单人 或 双人私聊 或 群聊}}|{{状态简介或成员列表}}]\n[Msg|{{发送人}}|{{消息内容}}|{{时间，如：오후 12:30}}]\n\n[Pann]\n[Post|{{标题}}|{{正文}}|{{热评1}}|{{热评2}}|{{热评3}}|{{热评4}}|{{热评5}}|{{热评6}}]\n\n[Instagram]\n[Feed|{{发布者纯英文ID}}|{{是否蓝V：是/否}}|{{地点}}|{{图片描述；多张图用英文逗号分隔}}|{{点赞数}}|{{正文}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}|{{评论6}}]\n\n[Twitter]\n[Tweet|{{发布者纯英文ID}}|{{是否蓝V：是/否}}|{{正文}}|{{转推数}}|{{点赞数}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}]\n\n[TikTok]\n[Video|{{发布者纯英文ID}}|{{是否蓝V：是/否}}|{{视频描述}}|{{点赞数}}|{{正文}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}]\n\n[YouTube]\n[Video|{{频道名}}|{{是否官方认证：是/否}}|{{视频标题}}|{{观看次数}}|{{发布时间，如：2天前}}|{{评论1}}|{{评论2}}|{{评论3}}|{{评论4}}|{{评论5}}|{{评论6}}|{{评论7}}|{{评论8}}|{{评论9}}|{{评论10}}]\n</s26_ultra>\n\n## 5. 各 APP 细则\n\n### CalendarWidget\n- 仅包含当前故事日期与最多 3 条日程/TODO，**不要生成任何生理期状态字段**。\n\n### Theqoo & Pann\n- **匿名论坛格式铁律（极重要）**：Theqoo 与 Pann 是完全匿名论坛（前端会自动显示 `무명의 더쿠` / `ㅇㅇ`），**每条热评字段只能写纯评论内容，严禁在评论前加任何账号名或用 `|` 分隔账号**（❌错误：`[Post|标题|正文|user_01|评论1|user_02|评论2]`；✅正确：`[Post|标题|正文|评论1|评论2|评论3|评论4|评论5|评论6]`）。\n- **数量与热度**：两平台各至少 **6 帖**，每帖至少 5 条热评（优先 6 条热评）。仅 Theqoo 热度最高的 1~2 帖标题在韩语原文最前面加 `HOT `（**中文翻译括号内严禁再重复写 `HOT`**，如 `HOT 오늘 무대 레전드（今天舞台传奇）`），其余帖及 Pann 均不使用 `HOT`。\n- **严禁正文重复标题（极重要）**：正文必须展开写具体细节、个人观感、剧情/舞台画面描述或吐槽理由，**绝对禁止把标题原封不动复制或仅微调一两个词充当正文**！\n- **正文三档长度与节奏**：每平台 6 帖须有明显长短层次（按信息量计，不注水重复，禁止超过字数上限），热评也须长短错落（避免全是一两个词）：\n  - 约 2 帖短正文（20~50字韩语）：直球讨论或一句话安利/吐槽（不可照抄标题）；\n  - 约 2 帖中等正文（50~110字韩语）：带基本来龙去脉或个人判断；\n  - 至少 2 帖长正文（110~170字韩语）：承担事件整理、旧料考古、造型分析、饭圈争议、对比讨论等功能。\n- **饭圈生态**：使用自然韩网论坛语气与缩写（`ㅋㅋ/ㅠㅠ/ㄹㅇ/ㅈㄴ` 等）。每轮**必须包含黑帖**，兼顾彩虹屁/发疯文学与阴阳怪气、质疑、恶评（如男星粉丝辱骂靠近他的女性等），禁止网友观点一边倒或全员极端负面。\n\n### Instagram / Twitter (X) / TikTok / YouTube\n- **各平台数量与专属要求**：\n  - **Instagram**：至少 **3 条 Feed**，每条至少 **4 条评论**。图片描述只写自然语言画面描述（人物、服装、动作、场景、氛围、拍摄角度），多张图用英文逗号 `,` 分隔；**严禁**出现 `http://`、`https://`、`.jpg`/`.png`/`.jpeg`/`.gif` 等 URL、文件名或 Markdown 链接（例：`年末练习室排练现场，成员们穿着黑色训练服站在镜子前,舞台后台的合照，几个人靠在一起对着镜头笑`）。\n  - **Twitter (X)**：至少 **3 条 Tweet**，每条至少 **4 条评论**。默认保持单条独立推文结构，**禁止**人为生成“主题帖/串帖（Thread）”格式，除非正文剧情明确要求。\n  - **TikTok**：至少 **3 条 Video**（以 Challenge、Meme、日常短视频为主），每条至少 **4 条评论**。正文可含韩/英等外语（双语显示），内容自然适配深色界面，无需添加 HTML/CSS。\n  - **YouTube**：至少 **2 条 Video**（包含直拍、网综、MV、采访等内容），每条至少 **4 条完整评论**（推荐 6~10 条）。\n    - **YouTube 防错红线**：播放量与发布时间字段**只写纯内容**（如 `350万`、`2天前`），严禁写成 `user 350万`、`user 2天前`；评论数由前端自动计算，**禁止**手写评论数量字段；严禁生成 `[评论1|user|账号]`、`[评论1|user]` 拆行等错误结构。\n- **通用风格与蓝V显式认证**：\n  - Ins/X/TikTok 正文可自然使用 Emoji 与 Hashtag；已单独显示发布者账号时避免在正文内重复提及。\n  - 仅在主帖 `[Feed]`/`[Tweet]`/`[Video]` 的 `是否蓝V` / `是否官方认证` 字段填 `是`（艺人本人、官方账号、认证公众人物）或 `否`（普通粉丝、路人、搬运号）；不得根据账号名含 `official/idol/fan` 等词自行推断，普通粉丝不可无故标蓝V。\n- **账号辨识与评论铁律（四平台通用）**：\n  - 评论区混合普通粉丝、熟人、其他艺人/官方账号等不同身份，账号须像真实社媒 ID；Instagram 的发言人（发布者或评论区艺人/熟人）ID 后需附中文名以便辨认（如 `xxx（权志龙）`），Twitter/TikTok 发布者为纯英文 ID（艺人发布者后附中文名），评论账号统一使用纯英文 ID。\n  - **每条评论唯一格式为：`账号|评论内容`**（作为对应主帖/视频同行的独立字段）。\n  - **严禁事项**：评论区禁止出现 `v=是`/`v=否`/`v=verified`/`v=认证` 等认证标记；禁止用 `user` 充当普通粉丝或占位符；禁止输出 `user|真实账号|评论内容`、`user 账号名称 评论内容` 或 `user|真实账号`；禁止把评论账号单独拆成一条字段或合并两条评论；禁止在评论正文中重复写账号名。\n  - 正确示例：\n    - Ins 评论：`heeni_fancam_master|이 직캠 진짜 레전드임（这个直拍真的绝了）`\n    - X 整行：`[Tweet|she_ra_official|是|오늘 무대 끝（今天舞台结束了）|1.2万|5.6万|fan_global|오늘 진짜 레전드（今天真的传说）|official_friend|수고했어（辛苦了）]`\n    - YouTube 整行：`[Video|heeni_official|是|HEENI 새 무대 직캠（HEENI新舞台直拍）|350万|2天前|heeni_fancam_master|이 직캠 썸네일 표정부터 레전드임（这个直拍从缩略图表情开始就是传说）|kpop_lover_kr|진짜 너무 예쁘다（真的太漂亮了）]`\n\n### KakaoTalk\n- **消息数量**：必须包含多个群聊与私聊，总消息条数**必须超过 38 条**，其中每个男艺人群聊至少有 **15 条**消息。\n- **消息范围与跨群规则**：私聊和群聊都可以出现日常闲聊、吐槽、暧昧、修罗场、工作沟通等；**同一位艺人可以同时加入多个不同的群聊**，也可以拥有独立私聊；优先延续已有群聊并补充新对话，剧情需要时才新建群聊。\n- **姓名标注规范**（群名、聊天对象、成员列表、发送人均须遵守）：\n  - `{{user}}` 发送的消息，发送人固定写 `我` 或 `Me`（前端自动靠右对齐）。\n  - 真实艺人须附中文辨识名：优先 `韩文名（通用中文译名）`（如 `정국（柾国）`）；英文拼写有通用译名则写 `Jung-kook（柾国）`（不重复加韩文）；本人使用英文艺名则保留英文并按需附韩文（如 `마크（Mark）`），不擅自音译英文艺名。\n  - 团体爱豆须加官方英文团名+空格（如 `BTS 정국（柾国）`）；未出道写 `公司名练习生 姓名（翻译）`；非团体艺人不加团名。\n- **聊天风格与群聊设定**：\n  - 依据关系决定敬语/半语、昵称与亲疏。**极度口语化**：严禁书面语、长难句、文学修饰形容词及修辞，省略不必要的主/宾语。\n  - 群聊成员**必须全部是对应时代现实中的韩国男性艺人**（如李政宰、元彬、NCT在玹、SVT珉奎等），群聊背景符合实际（练习生好友、同龄好友、玩得开圈子等）且群名有趣，群聊成员可以是 {{user}} 不认识的人。\n  - **内容走向**：未认识 {{user}} 前可自由闲聊、说脏话、吐槽甚至骂粉丝，展现镜头之外直白阴暗的真实面；认识 {{user}} 或她出名后，须包含对她的狂热讨论（吃醋、感叹、妄想、渴望等，禁止重复）。无论何种内容，说话方式与核心性格都不可严重偏离本人。\n- **永久累积与双人私聊 / 大群规范**：\n  - 本机 KakaoTalk 采用**永久累积聊天记录机制**，且系统已自动把正文里出现过的气泡同步进对应联系人/群聊！你在 `[KakaoTalk]` 输出的内容会**追加**到对应对话下方，**严禁复读正文已经发过或历史记录里已经聊过的原话**，必须紧接着最新一条往下自然推进。\n  - **我与某人的私聊**：类型写 `单人`，名称写对方规范艺名/姓名（如 `EXO 세훈（世勋）`）。\n  - **两位艺人之间的 1 对 1 窥屏私聊（无 `{{user}}` 参与）**：类型必须写 `双人私聊`，名称写 `角色A ↔ 角色B`（如 `BTS 정국 ↔ SVT 민규（柾国 & 珉奎）`），简介只写这两位成员，严禁混进多人大群！\n  - **小群 / 大型艺人或工作人员群**：类型写 `群聊`（人数较多的群可写 `群聊 20` 标注总人数），简介只需列出主要活跃角色即可。\n- **支持的全套 K-POP 富媒体格式（可自然穿插，每条单行独立，无需头像字段）**：\n  - 普通文字：`[Msg|发送人|韩文原文（中文翻译）|时间]` 或 `[消息|发送人|时间]：韩文原文（中文翻译）`\n  - 照片/多媒体卡片：`[Msg|发送人|╒═════ 对照片/视频的简要画面描述 ╘═════|时间]`\n  - 语音消息：`[语音|发送人|时长如 6''|时间]：转译文字（中文翻译）`\n  - 转账：`[转账|发送人|₩50,000|时间]：备注（中文翻译）`\n  - 定位：`[定位|发送人|时间]：[서울-강남구（首尔-江南区）-구체적 장소명（具体地点中文名）]`（区域和地点名都必须附中文翻译）\n  - 引用回复：`[引用|发送人|时间|被引用者|文字/语音/图片/定位/转账|被引用内容]：回复文字（中文翻译）`\n  - 撤回消息：`[撤回|发送人|时间]：被撤回原话（中文翻译）`\n  - 日期 / 聊天内系统提示：`[日期]: YYYY.MM.DD Week`、`[系统|时间]：系统提示（中文翻译）`\n- **表情包系统（仅限 KakaoTalk 使用，严禁用于 Ins/X/TikTok/YouTube 等其他 APP）**：\n  - **格式与双右括号红线（防漏括号铁律）**：唯一格式为 `[bqb:图片ID:表情描述]`，必须写在 `Msg` 的消息内容字段内，可与文字同行（紧跟中文翻译后）或作为独立消息单独发送。**因为 `[bqb:...]` 嵌套在 `[Msg|...|...|时间]` 内部，结尾必须有两个右括号 `]|时间]`（第一个 `]` 闭合表情包，第二个 `]` 闭合整条消息）**，严禁漏写第一个 `]` 写成 `[bqb:图片ID:表情描述|时间]`！\n  - **原样复制与禁换行铁律**：必须直接从文末【可用表情包白名单】中**整段原样复制 `[bqb:图片ID:表情描述]` 代码**，严禁颠倒描述与 ID 顺序、严禁省略 `:表情描述`、严禁在 `[bqb:` 前换行拆断单行结构、严禁在代码内掺入 `|` 或自造白名单以外的图片 ID，严禁输出 HTML/URL/Markdown。\n  - **防漏翻拆行输出铁律（最高危检查项）**：为 100% 避免表情包打断中文翻译，同一个角色“说完一句话紧接着配表情包”时，**在底层输出中必须拆成连续两条同发送人、同时间的 `[Msg]`**（第 1 条只写带完整 `（中文翻译）` 的纯文字，第 2 条只写纯 `[bqb:图片ID:表情描述]`；前端渲染时会自动把它们美观地合并在同一个人名下，呈现“上方文字+下方表情包”的一体气泡！）。如果角色不说话只发表情包，直接发 1 条纯表情包 `[Msg]` 即可。\n    - ❌ 错误（把文字和 `[bqb:...]` 挤在一行导致漏掉中文翻译）：`[Msg|지드래곤（G-Dragon）|야 11시에 보자.[bqb:xxx:我爱床]|오후 9:23]`\n    - ✅ 正确（同一人“一句话+表情包”标准拆两条写法，绝不漏翻，前端自动合并显示）：\n      `[Msg|세훈（世勋）|오늘 보고 싶었어（今天很想你）|오후 12:30]`\n      `[Msg|세훈（世勋）|[bqb:rpWLvR1r/1-shui-yang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg:小狗哭泣]|오후 12:30]`\n    - ✅ 正确（不说话只发纯表情包）：\n      `[Msg|민수（敏洙）|[bqb:9fTjvwdF/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-5-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg:兔子忍哭]|오후 9:12]`\n  - **发送频率与自然度**：每段 KakaoTalk 对话中请自然穿插 **3~6 个**贴合角色性格与当下情绪的表情包（所有角色含 {{user}} 均可使用，不同角色错开选用），避免整段全无表情包过于干巴，也不要机械刷屏压过正常对话。\n\n## 6. 输出前快速自检\n1. 已启用模块齐全且数量达标（Theqoo≥6帖、Pann≥6帖、Ins≥3帖、Twitter≥3条、TikTok≥3条、YouTube≥2条、KKT总消息>38条且男艺人群≥15条）。\n2. Theqoo 和 Pann 正文字数达标（2短20~50字、2中50~110字、2长110~170字），且**正文绝不原样重复标题**；各平台评论数达标。\n3. 无任何内容内多余的 `|`，单条目无换行；Ins/X/TikTok/YouTube 评论严格为 `账号|评论内容`（无 `v=是/否`、`user` 占位或孤立用户名）；YouTube 无 `user 350万` 等前缀或手写评论数；X 不擅自写串帖。\n4. 所有外语均有 `（）` 中文翻译且保留韩语语气词；KKT 同一人发“一句话+表情包”时严格拆成连续两条 `[Msg]`（先纯文字带翻译、再纯表情包，前端自动合并显示），不说话时单发纯表情包；表情包从白名单原样复制且结尾为双右括号 `]|时间]`，仅限 KKT 使用。\n5. 全程遵守非全知边界与工作人员保密限制、延续既有群聊且不原样重复旧内容，KKT 极度口语化去书面修饰。\n6. 所有中文翻译必须以「还原韩式语感」优先于「字面准确」。\n</s26_ultra_prompt>";

function buildPhoneIframeHtml() {
    return "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>S26 Ultra K-POP 模拟器</title>\n<style>\n@import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@300;400;500;600&family=Nunito:wght@300;400;600;700&family=Noto+Sans+KR:wght@300;400;500;600&family=Grand+Hotel&display=swap');\n\n:root {\n    --tq-blue: #2A5DA9;\n    --pn-red: #E31C1C;\n    --kt-yellow: #FAE100;\n    --kt-bg: #B2C7D9;\n    --bg-gray: #F5F6F8;\n    --ins-bg: #ffffff;\n    --ins-text: #000000;\n    --ins-sub: #737373;\n    --ins-border: #dbdbdb;\n    --ins-blue: #0095f6;\n    --tk-black: #000000;\n    --yt-red: #FF0000;\n    --tw-blue: #1DA1F2;\n    --glass-bg: rgba(255, 255, 255, 0.28);\n    --glass-border: rgba(255, 255, 255, 0.45);\n    --default-desktop-bg: url('https://qianqianqiu.date/file/studio/jhV0t2mNaV1Cdpm6.png');\n    --desktop-bg: var(--default-desktop-bg);\n    --phone-font-family: 'Nunito', 'Noto Sans KR', 'M PLUS Rounded 1c', -apple-system, BlinkMacSystemFont, sans-serif;\n    --phone-font-weight: normal;\n}\n\n* { box-sizing: border-box; margin: 0; padding: 0; font-family: var(--phone-font-family); -webkit-tap-highlight-color: transparent; }\n\nbody, .s26-ultra, .post-title, .post-body, .c-text, .kt-bubble, .caption, .tw-text, .tk-caption, .yt-title, .yt-comment-text, .cal-date, .cal-event, .app-name, .set-input, .set-select, .set-btn {\n    font-family: var(--phone-font-family);\n    font-weight: var(--phone-font-weight);\n}\n\n.ins-logo { font-family: 'Grand Hotel', cursive !important; }\n.set-textarea { font-family: monospace !important; }\n\nhtml, body {\n    width: 100%;\n    height: 100%;\n    background: transparent;\n    overflow: hidden;\n    display: block;\n}\n\n/* 🌸 2026 三星 S26 Ultra 樱花极光钛金属 🌸（单层外框由宿主裁切，彻底消除四角白边；全屏壁纸延伸至顶栏背后） */\n.s26-ultra {\n    width: 100%;\n    height: 100%;\n    background-color: #161822;\n    background-image: var(--desktop-bg);\n    background-size: cover;\n    background-position: center;\n    border: none;\n    border-radius: 0;\n    position: relative;\n    display: block;\n    overflow: hidden;\n    container-type: inline-size;\n}\n.camera-hole { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); width: 6px; height: 6px; background: rgba(0,0,0,0.9); border-radius: 50%; z-index: 100; }\n\n/* 状态栏（悬浮在全屏壁纸最上方，支持自由透明度与分割线） */\n.status-bar {\n    position: absolute;\n    top: 0;\n    left: 0;\n    right: 0;\n    height: 44px;\n    background: linear-gradient(135deg, rgba(255,183,197,0.92), rgba(162,194,255,0.92), rgba(224,195,252,0.92));\n    background-size: 200% 200%; animation: auroraOS 6s ease infinite;\n    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);\n    display: flex; justify-content: space-between; align-items: center; padding: 0 46px 0 16px; z-index: 50; border-bottom: 1px solid var(--glass-border);\n}\n@keyframes auroraOS { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }\n.clock-container { background: var(--glass-bg); padding: 3px 10px; border-radius: 14px; border: 1px solid var(--glass-border); }\n.clock { font-size: 12px; font-weight: 700; color: #fff; text-shadow: 0 0 6px rgba(255,255,255,0.8); font-variant-numeric: tabular-nums; letter-spacing: 0.6px; }\n.status-right { display: flex; align-items: center; gap: 7px; }\n.signal-icon { display: flex; align-items: flex-end; gap: 2px; height: 12px; }\n.signal-icon span { width: 3px; background: #fff; border-radius: 10px; }\n.signal-icon span:nth-child(1) { height: 4px; } .signal-icon span:nth-child(2) { height: 7px; } .signal-icon span:nth-child(3) { height: 10px; } .signal-icon span:nth-child(4) { height: 12px; }\n.network-type { font-size: 11px; font-weight: 700; color: #fff; font-style: italic; }\n.battery-wrap { display: flex; align-items: center; gap: 4px; }\n.battery-text { font-size: 10.5px; color: #fff; font-weight: 700; }\n.battery-icon { width: 22px; height: 11px; border: 1.5px solid #fff; border-radius: 4px; position: relative; padding: 1.5px; background: rgba(255,255,255,0.2); }\n.battery-icon::after { content: ''; position: absolute; right: -4px; top: 2px; width: 2px; height: 4px; background: #fff; border-radius: 0 2px 2px 0; }\n.battery-level { width: 100%; height: 100%; background: #fff; border-radius: 1.5px; }\n\n/* 屏幕容器 */\n.screen-content { position: absolute; inset: 0; background: transparent; overflow: hidden; z-index: 2; }\n.app-page { position: absolute; top: 44px; left: 0; right: 0; bottom: 0; background: #fff; display: flex; flex-direction: column; opacity: 0; visibility: hidden; transition: opacity 0.22s ease, visibility 0.22s ease; z-index: 1; overflow-y: auto; overflow-x: hidden; }\n.app-page.active { opacity: 1; visibility: visible; z-index: 10; }\n.app-page::-webkit-scrollbar { display: none; }\n\n/* 桌面（全屏透出底层连续壁纸，上方留出状态栏高度，中间留白展示壁纸，下方应用图标 + 可收起悬浮控制台） */\n#desktop-page {\n    top: 0;\n    background: transparent !important;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n    padding: 58px 16px 16px;\n    overflow-y: auto;\n}\n.desktop-lower {\n    margin-top: auto;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n    padding-top: 28px;\n}\n\n.widget-calendar {\n    background: rgba(255, 255, 255, 0.34);\n    backdrop-filter: blur(22px) saturate(120%);\n    -webkit-backdrop-filter: blur(22px) saturate(120%);\n    border-radius: 20px;\n    padding: 14px;\n    color: #222;\n    box-shadow: 0 8px 20px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.5);\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    border: 1px solid rgba(255,255,255,0.42);\n}\n.cal-header-row { display: flex; justify-content: space-between; align-items: center; }\n.cal-header { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 800; color: #ff3b30; letter-spacing: 0.5px; }\n.cal-date { font-size: 19px; font-weight: 800; color: #111; text-shadow: 0 1px 2px rgba(255,255,255,0.6); }\n.cal-event { display: flex; align-items: flex-start; gap: 8px; font-size: 12.5px; line-height: 1.4; color: #1f1f1f; background: rgba(255,255,255,0.42); padding: 7px 10px; border-radius: 10px; border-left: 3px solid #ff3b30; }\n.cal-event-time { font-weight: 800; color: #111; white-space: nowrap; }\n\n.desktop-apps {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 16px 10px;\n}\n.app-icon-wrap { display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; transition: transform 0.12s; position: relative; }\n.app-icon-wrap:active { transform: scale(0.9); }\n.app-icon {\n    width: 54px; height: 54px; border-radius: 15px;\n    display: flex; justify-content: center; align-items: center;\n    font-size: 22px; font-weight: 800; color: #fff;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.15); position: relative;\n}\n.app-icon svg { width: 26px; height: 26px; fill: currentColor; }\n.app-badge {\n    position: absolute; top: -5px; right: 2px;\n    background: #ff3b30; color: #fff; font-size: 11px; font-weight: 700;\n    padding: 1px 6px; border-radius: 10px; min-width: 19px; text-align: center;\n    border: 2px solid #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.2); z-index: 5;\n}\n.icon-tq { background: var(--tq-blue); }\n.icon-kt { background: var(--kt-yellow); color: #3b1e1e; }\n.icon-pn { background: #fff; color: var(--pn-red); border: 1px solid #eee; }\n.icon-ins { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%); }\n.icon-tw { background: #0f1419; color: #fff; }\n.icon-tk { background: #000; color: #fff; }\n.icon-yt { background: #fff; color: var(--yt-red); }\n.icon-set { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; }\n.app-name { font-size: 11px; color: #fff; font-weight: 700; text-align: center; text-shadow: 0 1px 3px rgba(0,0,0,0.85); }\n\n/* 桌面快捷控制卡（默认收起为极简半透明胶囊，点击展开完整控制台） */\n.quick-control-card {\n    background: rgba(255, 255, 255, 0.36);\n    backdrop-filter: blur(22px) saturate(120%);\n    -webkit-backdrop-filter: blur(22px) saturate(120%);\n    border-radius: 18px;\n    padding: 10px 12px;\n    border: 1px solid rgba(255,255,255,0.45);\n    box-shadow: 0 6px 18px rgba(0,0,0,0.1);\n    display: flex;\n    flex-direction: column;\n    gap: 9px;\n    transition: border-radius 0.2s ease, padding 0.2s ease;\n}\n.quick-control-card.collapsed {\n    border-radius: 999px;\n    padding: 6px 8px 6px 12px;\n    gap: 0;\n}\n.qc-dock-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n}\n.qc-dock-toggle {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    cursor: pointer;\n    user-select: none;\n    padding: 2px 0;\n}\n.qc-dock-title {\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #222;\n    white-space: nowrap;\n}\n.qc-dock-pill-info {\n    font-size: 10.5px;\n    font-weight: 700;\n    color: #555;\n    background: rgba(255,255,255,0.52);\n    padding: 2px 7px;\n    border-radius: 999px;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.qc-dock-chevron {\n    font-size: 11px;\n    color: #444;\n    transition: transform 0.18s ease;\n    flex-shrink: 0;\n}\n.quick-control-card:not(.collapsed) .qc-dock-chevron {\n    transform: rotate(180deg);\n}\n.qc-dock-actions {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    flex-shrink: 0;\n}\n.qc-dock-body {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    padding-top: 2px;\n}\n.quick-control-card.collapsed .qc-dock-body {\n    display: none;\n}\n.qc-hist-manage-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.qc-del-round-btn {\n    flex: 1;\n    border: 1px solid rgba(214, 48, 49, 0.28);\n    background: rgba(255, 236, 238, 0.72);\n    color: #c82333;\n    border-radius: 10px;\n    padding: 5px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.qc-del-round-btn:active { transform: scale(0.96); }\n.qc-del-round-btn:disabled { opacity: 0.38; cursor: not-allowed; }\n.qc-reroll-round-btn {\n    flex: 1;\n    border: 1px solid rgba(255, 117, 140, 0.35);\n    background: rgba(255, 255, 255, 0.62);\n    color: #d63b5c;\n    border-radius: 10px;\n    padding: 5px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.qc-reroll-round-btn:active { transform: scale(0.96); }\n.qc-reroll-round-btn:disabled { opacity: 0.38; cursor: not-allowed; }\n.qc-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.qc-status { font-size: 11.5px; font-weight: 700; color: #222; background: rgba(255,255,255,0.55); padding: 4px 9px; border-radius: 10px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.qc-gen-btn {\n    border: none; cursor: pointer;\n    padding: 7px 12px; border-radius: 12px;\n    background: linear-gradient(135deg, #ff758c, #ff7eb3);\n    color: #fff; font-size: 12px; font-weight: 700;\n    box-shadow: 0 3px 10px rgba(255, 117, 140, 0.35);\n    white-space: nowrap; transition: transform 0.12s, opacity 0.15s;\n}\n.qc-gen-btn:active { transform: scale(0.95); }\n.qc-gen-btn:disabled { opacity: 0.6; cursor: not-allowed; }\n.qc-mod-toggle-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    background: rgba(255, 255, 255, 0.45);\n    padding: 5px 9px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #333;\n    cursor: pointer;\n    user-select: none;\n    transition: background 0.15s ease;\n}\n.qc-mod-toggle-bar:active { background: rgba(255, 255, 255, 0.7); }\n.qc-mod-arrow { font-size: 11px; color: #555; transition: transform 0.18s ease; }\n.qc-mod-toggle-bar.expanded .qc-mod-arrow { transform: rotate(180deg); }\n.qc-mod-collapse-body { display: none; flex-direction: column; gap: 6px; padding-top: 2px; }\n.qc-mod-collapse-body.expanded { display: flex; }\n.qc-chips { display: flex; flex-wrap: wrap; gap: 5px; }\n.qc-chip {\n    cursor: pointer;\n    font-size: 11px; font-weight: 700;\n    padding: 4px 9px; border-radius: 999px;\n    border: 1px solid rgba(255,255,255,0.65);\n    background: rgba(255,255,255,0.32);\n    color: #555;\n    transition: all 0.15s ease;\n    user-select: none;\n}\n.qc-chip.active {\n    background: linear-gradient(135deg, rgba(255, 117, 140, 0.9), rgba(142, 168, 255, 0.9));\n    color: #fff;\n    border-color: rgba(255,255,255,0.9);\n    box-shadow: 0 2px 6px rgba(255, 117, 140, 0.25);\n}\n\n/* 顶部导航栏与单App重生成按钮 */\n.nav-back { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 24px; cursor: pointer; color: inherit; z-index: 20; line-height: 1; padding: 2px 6px; }\n.nav-regen {\n    position: absolute; right: 12px; top: 50%; transform: translateY(-50%);\n    border: 1px solid rgba(128,128,128,0.25);\n    background: rgba(255,255,255,0.2);\n    color: inherit;\n    border-radius: 999px;\n    padding: 4px 9px;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    z-index: 20;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.nav-regen:active { transform: translateY(-50%) scale(0.94); }\n.nav-regen.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n@keyframes spin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n\n.cal-regen-btn {\n    border: 1px solid rgba(255, 59, 48, 0.28);\n    background: rgba(255, 255, 255, 0.55);\n    color: #ff3b30;\n    border-radius: 999px;\n    padding: 2px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.cal-regen-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n/* 公共UI */\n.app-header { display: flex; align-items: center; justify-content: center; padding: 12px 44px; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 10px rgba(0,0,0,0.06); min-height: 52px; }\n.post-item { border-bottom: 1px solid #f2f2f2; }\n.post-title { padding: 16px; font-size: 13.5px; cursor: pointer; display: flex; justify-content: space-between; align-items: flex-start; line-height: 1.5; color: #1a1a1a; font-weight: 400; }\n.post-meta { font-size: 11px; color: #999; white-space: nowrap; margin-left: 12px; text-align: right; line-height: 1.5; }\n.hot-tag { color: #ff2a2a; font-weight: 600; margin-right: 6px; font-size: 10.5px; border: 1px solid rgba(255,42,42,0.35); padding: 1px 6px; border-radius: 10px; background: rgba(255,42,42,0.05); }\n.post-body { padding: 20px 18px; font-size: 13.5px; line-height: 1.8; color: #222; border-bottom: 1px solid #eee; white-space: pre-wrap; }\n.comment-section { padding: 14px; background: #fcfcfc; }\n.comment-section-title { font-size: 11.5px; font-weight: 600; margin-bottom: 14px; display: inline-block; padding: 5px 12px; border-radius: 16px; background: rgba(0,0,0,0.04); }\n.comment { margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid #f2f2f2; }\n.c-header { font-size: 11.5px; color: #777; margin-bottom: 6px; display: flex; align-items: center; }\n.c-header::before { content: '👤'; margin-right: 5px; font-size: 13px; }\n.c-text { font-size: 12.5px; margin-bottom: 7px; color: #222; line-height: 1.55; padding-left: 20px; }\n.c-actions { display: flex; gap: 14px; font-size: 11px; color: #999; padding-left: 20px; }\n.c-actions span { cursor: pointer; }\n\n/* Theqoo & Pann */\n.theqoo-header { background: var(--tq-blue); color: white; }\n.tq-logo { font-size: 18px; font-weight: 500; display: flex; align-items: center; gap: 6px; }\n.tq-logo::before { content: 'tq'; background: #fff; color: var(--tq-blue); font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 5px; }\n.pann-header { background: #fff; border-bottom: 2px solid var(--pn-red); color: #111; }\n.pn-logo { font-size: 18px; font-weight: 700; color: var(--pn-red); display: flex; align-items: center; gap: 6px; }\n.pn-sub { font-size: 11.5px; color: #666; font-weight: 400; }\n.forum-list { display: block; }\n.forum-detail { display: none; background: #fff; position: absolute; top: 52px; left: 0; width: 100%; height: calc(100% - 52px); overflow-y: auto; z-index: 15; }\n.forum-detail.active { display: block; }\n.detail-back { padding: 12px 15px; font-size: 14px; font-weight: 600; color: #444; cursor: pointer; border-bottom: 1px solid #eee; display: flex; align-items: center; gap: 5px; position: sticky; top: 0; background: #fff; z-index: 20; }\n\n/* KakaoTalk CSS replaced by K-POP v5.0.0 engine below */\n\n/* Instagram */\n.ins-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: var(--ins-bg); z-index: 20; border-bottom: 1px solid #f0f0f0; min-height: 52px; }\n.ins-logo { font-family: 'Grand Hotel', cursive; font-size: 27px; color: var(--ins-text); }\n.post-header { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; }\n.user-info { display: flex; align-items: center; gap: 10px; }\n.story-ring { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); padding: 2px; display: flex; justify-content: center; align-items: center; }\n.story-ring img { width: 100%; height: 100%; border-radius: 50%; border: 2px solid #fff; object-fit: cover; }\n.username-wrap { display: flex; flex-direction: column; }\n.username { font-size: 13px; font-weight: 700; color: var(--ins-text); display: flex; align-items: center; gap: 4px; }\n.verified { width: 13px; height: 13px; fill: var(--ins-blue); flex-shrink: 0; }\n.location { font-size: 11px; color: var(--ins-sub); }\n.post-image-container { width: 100%; aspect-ratio: 4/4; position: relative; background: #f8f9fa; border-top: 1px solid #eee; border-bottom: 1px solid #eee; display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }\n.post-image-container::-webkit-scrollbar { display: none; }\n.photo-mock { flex: 0 0 100%; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; padding: 20px; text-align: center; scroll-snap-align: start; position: relative; }\n.photo-text { color: #555; font-size: 14px; font-weight: 500; line-height: 1.5; }\n.photo-counter { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); color: #fff; font-size: 11px; padding: 3px 8px; border-radius: 12px; }\n.post-actions { display: flex; align-items: center; padding: 10px 14px 6px; }\n.heart-active { width: 24px; height: 24px; fill: #ff3040; }\n.likes-count { padding: 0 14px; font-size: 13px; font-weight: 700; margin-bottom: 5px; }\n.caption { padding: 0 14px; font-size: 13px; line-height: 1.48; margin-bottom: 8px; white-space: pre-wrap; }\n.caption .username { display: inline; margin-right: 4px; }\n.comments-list { padding: 0 14px; display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }\n.comment-item { display: flex; justify-content: space-between; align-items: flex-start; }\n.comment-left { display: flex; gap: 10px; flex: 1; }\n.comment-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: 700; color: #fff; font-size: 13px; }\n.comment-body { flex: 1; }\n.comment-user-text { font-size: 12px; line-height: 1.45; word-break: break-word; }\n.comment-user-text .username { display: inline-flex; align-items: center; font-weight: 700; margin-right: 5px; font-size: 12px; }\n.comment-like-icon { width: 13px; height: 13px; fill: none; stroke: var(--ins-sub); stroke-width: 2; cursor: pointer; }\n.comment-like-icon.liked { fill: #ff3040; stroke: none; }\n\n/* X / Twitter */\n.tw-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: rgba(255,255,255,0.92); backdrop-filter: blur(10px); z-index: 20; border-bottom: 1px solid #eff3f4; min-height: 52px; }\n.tw-logo { font-size: 22px; color: #0f1419; font-weight: 800; }\n.tweet-item { padding: 12px 14px; border-bottom: 1px solid #eff3f4; display: flex; gap: 10px; cursor: pointer; }\n.tweet-item:active { background: #f7f9f9; }\n.tw-avatar { width: 42px; height: 42px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: 700; color: #fff; font-size: 16px; }\n.tw-content { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.tw-user-info { display: flex; align-items: center; gap: 4px; font-size: 13.5px; flex-wrap: wrap; }\n.tw-name { font-weight: 700; color: #0f1419; }\n.tw-handle { color: #536471; font-size: 12px; }\n.tw-text { font-size: 13.5px; color: #0f1419; line-height: 1.5; white-space: pre-wrap; word-break: break-word; }\n.tw-actions { display: flex; justify-content: space-between; margin-top: 6px; color: #536471; font-size: 12px; max-width: 260px; }\n\n/* TikTok */\n.tk-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: var(--tk-black); z-index: 20; min-height: 52px; color: #fff; }\n.tk-logo { font-size: 18px; font-weight: 800; letter-spacing: 0.8px; }\n.tk-feed { background: var(--tk-black); color: #fff; }\n.tk-video-item { position: relative; width: 100%; height: 500px; background: #111; border-bottom: 1px solid #2b2b2b; display: flex; justify-content: center; align-items: center; overflow: hidden; cursor: pointer; }\n.tk-video-mock { width: 100%; height: 100%; background: linear-gradient(160deg, #181818, #2c2c2c); display: flex; justify-content: center; align-items: center; padding: 24px; text-align: center; }\n.tk-video-desc { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.85); line-height: 1.5; }\n.tk-overlay { position: absolute; bottom: 0; left: 0; width: 100%; padding: 18px 58px 18px 14px; background: linear-gradient(transparent, rgba(0,0,0,0.88)); display: flex; flex-direction: column; gap: 6px; }\n.tk-user { font-size: 14.5px; font-weight: 700; display: flex; align-items: center; gap: 5px; }\n.tk-caption { font-size: 13px; line-height: 1.45; }\n.tk-side-actions { position: absolute; right: 10px; bottom: 18px; display: flex; flex-direction: column; gap: 16px; align-items: center; }\n.tk-action-icon { width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,0.14); display: flex; justify-content: center; align-items: center; font-size: 18px; }\n.tk-action-text { font-size: 11px; font-weight: 700; margin-top: 3px; text-align: center; }\n\n/* YouTube */\n.yt-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: #fff; z-index: 20; border-bottom: 1px solid #eee; min-height: 52px; color: #111; }\n.yt-logo { font-size: 18px; font-weight: 800; color: var(--yt-red); display: flex; align-items: center; gap: 5px; }\n.yt-logo::before { content: '▶'; font-size: 13px; background: var(--yt-red); color: #fff; padding: 2px 6px; border-radius: 5px; }\n.yt-video-item { border-bottom: 6px solid #f4f4f4; cursor: pointer; background: #fff; }\n.yt-thumbnail { width: 100%; aspect-ratio: 16/9; background: linear-gradient(135deg, #1f1f1f, #383838); color: #fff; display: flex; justify-content: center; align-items: center; padding: 18px; text-align: center; position: relative; font-size: 14px; font-weight: 600; }\n.yt-duration { position: absolute; right: 8px; bottom: 8px; background: rgba(0,0,0,0.8); color: #fff; font-size: 11px; padding: 2px 6px; border-radius: 4px; }\n.yt-info { display: flex; gap: 10px; padding: 12px 14px; }\n.yt-channel-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; }\n.yt-meta { flex: 1; min-width: 0; }\n.yt-title { font-size: 13.5px; font-weight: 700; color: #111; line-height: 1.4; margin-bottom: 4px; }\n.yt-sub { font-size: 11.5px; color: #606060; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }\n.yt-comment-item { display: flex; gap: 10px; padding: 10px 14px; border-bottom: 1px solid #f4f4f4; }\n.yt-comment-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; color: #fff; font-weight: 700; font-size: 12px; }\n.yt-comment-main { flex: 1; min-width: 0; }\n.yt-comment-user { font-size: 11.5px; font-weight: 700; color: #333; margin-bottom: 3px; display: flex; align-items: center; }\n.yt-comment-text { font-size: 12.5px; color: #111; line-height: 1.45; }\n\n/* 双语显示 */\n.bilingual, .foreign-text, .cn-translation { max-width: 100%; overflow-wrap: anywhere; word-break: break-word; white-space: pre-wrap; }\n.cn-translation { margin-left: 4px; color: #777; font-weight: 400; }\n.tk-feed .cn-translation { color: rgba(255,255,255,0.72); }\n\n/* 社交详情页 */\n.social-detail { display: none; background: #fff; position: absolute; top: 52px; left: 0; width: 100%; height: calc(100% - 52px); overflow-y: auto; z-index: 15; }\n.social-detail.active { display: block; }\n\n/* 设置页 (顶部固定双排分类导航 + 独立滚动内容区) */\n#settings-page { background: #f6f7fb; overflow: hidden !important; }\n.set-header { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; box-shadow: none; flex-shrink: 0; position: relative; }\n.set-tabs {\n    display: flex;\n    flex-wrap: wrap;\n    background: #fff;\n    border-bottom: 1px solid #e6e9f2;\n    padding: 6px 8px;\n    gap: 5px;\n    flex-shrink: 0;\n    z-index: 18;\n}\n.set-tab-btn {\n    flex: 1 1 30%;\n    border: 1px solid #eef0f6;\n    background: #fafbfe;\n    padding: 6px 4px;\n    border-radius: 9px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #555;\n    cursor: pointer;\n    text-align: center;\n    white-space: nowrap;\n    transition: all 0.15s ease;\n}\n.set-tab-btn.active {\n    background: linear-gradient(135deg, rgba(102, 126, 234, 0.16), rgba(118, 75, 162, 0.16));\n    border-color: rgba(118, 75, 162, 0.35);\n    color: #5b3cc4;\n}\n.set-body { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; padding-bottom: 36px; }\n.set-body::-webkit-scrollbar { display: none; }\n.set-tab-panel { display: none; flex-direction: column; gap: 12px; }\n.set-tab-panel.active { display: flex; }\n\n.set-card { background: #fff; border-radius: 16px; padding: 14px; box-shadow: 0 2px 10px rgba(0,0,0,0.04); border: 1px solid #eceef5; display: flex; flex-direction: column; gap: 10px; }\n.set-card-title { font-size: 13.5px; font-weight: 800; color: #222; display: flex; align-items: center; justify-content: space-between; }\n.set-field { display: flex; flex-direction: column; gap: 4px; }\n.set-label { font-size: 11.5px; font-weight: 700; color: #555; }\n.set-input, .set-select, .set-textarea {\n    width: 100%; border: 1px solid #dcdfe8; border-radius: 10px;\n    padding: 8px 10px; font-size: 12.5px; color: #111; background: #fafbfe; outline: none;\n}\n.set-input:focus, .set-select:focus, .set-textarea:focus { border-color: #764ba2; background: #fff; }\n.set-textarea { min-height: 150px; resize: vertical; line-height: 1.5; font-family: monospace; font-size: 11.5px; }\n.set-row { display: flex; gap: 8px; align-items: center; }\n.set-row > * { flex: 1; }\n.set-btn {\n    border: none; border-radius: 10px; padding: 8px 11px;\n    font-size: 12px; font-weight: 700; cursor: pointer;\n    background: #eef0f8; color: #333; transition: opacity 0.15s;\n}\n.set-btn:hover { opacity: 0.88; }\n.set-btn.primary { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; }\n.set-btn.pink { background: linear-gradient(135deg, #ff758c, #ff7eb3); color: #fff; }\n.set-btn.danger { background: #ffecee; color: #d63031; }\n.set-switch-row { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; font-weight: 600; color: #222; padding: 3px 0; }\n.set-mod-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\n.set-mod-item {\n    display: flex; align-items: center; gap: 7px;\n    padding: 7px 9px; border-radius: 10px; background: #f8f9fc; border: 1px solid #e6e9f2;\n    font-size: 12px; font-weight: 600; color: #222; cursor: pointer;\n}\n.set-note { font-size: 11.5px; color: #666; line-height: 1.45; background: #f8f9fc; padding: 8px 10px; border-radius: 10px; }\n.empty-placeholder { padding: 48px 20px; text-align: center; color: #888; font-size: 13px; line-height: 1.6; }\n\n/* 壁纸预览与表情包网格 */\n.wp-preview-box {\n    width: 100%;\n    height: 92px;\n    border-radius: 12px;\n    background-image: var(--desktop-bg);\n    background-size: cover;\n    background-position: center;\n    border: 1px solid #dcdfe8;\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    align-items: flex-end;\n    padding: 6px 10px;\n}\n.wp-preview-tag {\n    font-size: 10.5px;\n    font-weight: 700;\n    color: #fff;\n    background: rgba(0, 0, 0, 0.52);\n    padding: 2px 8px;\n    border-radius: 999px;\n}\n.sticker-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    grid-auto-rows: max-content;\n    align-items: start;\n    align-content: start;\n    gap: 8px;\n    max-height: 300px;\n    overflow-y: auto;\n    overflow-x: hidden;\n    padding-right: 2px;\n}\n.stk-group-bar {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 5px;\n    align-items: center;\n}\n.stk-group-pill {\n    cursor: pointer;\n    font-size: 11px;\n    font-weight: 700;\n    padding: 4px 9px;\n    border-radius: 999px;\n    border: 1px solid #dcdfe8;\n    background: #f6f7fb;\n    color: #555;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    transition: all 0.15s ease;\n    user-select: none;\n}\n.stk-group-pill.active {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: #fff;\n    border-color: transparent;\n}\n.stk-group-pill.disabled-grp {\n    opacity: 0.62;\n}\n.stk-group-pill.add-btn {\n    background: rgba(255, 117, 140, 0.14);\n    border-color: rgba(255, 117, 140, 0.4);\n    color: #d63b5c;\n}\n.stk-group-ctrl-box {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 11px;\n    padding: 8px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n}\n.sticker-card {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 10px;\n    padding: 24px 6px 7px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    position: relative;\n    min-width: 0;\n    min-height: 112px;\n    height: auto;\n    transition: opacity 0.15s ease;\n}\n.sticker-edit-btn {\n    position: absolute;\n    top: 3px;\n    right: 24px;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(102, 126, 234, 0.85);\n    color: #fff;\n    font-size: 9.5px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.sticker-card-name.editable {\n    cursor: pointer;\n    border-bottom: 1px dashed rgba(118, 75, 162, 0.35);\n    padding-bottom: 1px;\n}\n.sticker-card.stk-disabled {\n    opacity: 0.45;\n}\n.sticker-check-btn {\n    position: absolute;\n    top: 3px;\n    left: 3px;\n    width: 18px;\n    height: 18px;\n    border-radius: 5px;\n    border: 1px solid #cfd4e2;\n    background: #fff;\n    color: #764ba2;\n    font-size: 11px;\n    font-weight: 800;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.sticker-check-btn.checked {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    border-color: transparent;\n    color: #fff;\n}\n.sticker-group-tag {\n    font-size: 9.5px;\n    color: #764ba2;\n    background: rgba(118, 75, 162, 0.10);\n    padding: 2px 6px;\n    border-radius: 999px;\n    max-width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    cursor: pointer;\n}\n.sticker-card.batch-selected {\n    border-color: #ff758c !important;\n    box-shadow: 0 0 0 2px rgba(255, 117, 140, 0.35);\n    background: rgba(255, 117, 140, 0.08);\n}\n.stk-batch-bar {\n    background: rgba(255, 117, 140, 0.10);\n    border: 1px solid rgba(255, 117, 140, 0.35);\n    border-radius: 11px;\n    padding: 8px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n}\n.stk-collapsed-hint {\n    padding: 16px 12px;\n    text-align: center;\n    font-size: 11.5px;\n    color: #666;\n    background: #f8f9fc;\n    border: 1px dashed #d6dae8;\n    border-radius: 12px;\n    line-height: 1.5;\n}\n.sticker-card img {\n    width: 60px;\n    height: 60px;\n    flex-shrink: 0;\n    object-fit: contain;\n    border-radius: 7px;\n    display: block;\n}\n.sticker-card-name {\n    font-size: 10.5px;\n    color: #333;\n    font-weight: 600;\n    text-align: center;\n    width: 100%;\n    flex-shrink: 0;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.sticker-del-btn {\n    position: absolute;\n    top: 3px;\n    right: 3px;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(255, 59, 48, 0.85);\n    color: #fff;\n    font-size: 10px;\n    line-height: 1;\n    cursor: pointer;\n}\n\n/* 生成内容侧重弹窗（不改动底层规则） */\n.s26-dir-overlay {\n    position: absolute;\n    inset: 0;\n    background: rgba(15, 18, 28, 0.52);\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px);\n    z-index: 90;\n    display: none;\n    align-items: flex-start;\n    justify-content: center;\n    padding: 48px 12px 12px;\n    overflow-y: auto;\n}\n.s26-dir-overlay.open {\n    display: flex;\n}\n.s26-dir-box {\n    width: 100%;\n    background: rgba(255, 255, 255, 0.96);\n    border: 1px solid rgba(255, 183, 197, 0.75);\n    border-radius: 18px;\n    padding: 14px;\n    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n}\n.s26-dir-title {\n    font-size: 14px;\n    font-weight: 800;\n    color: #222;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n.s26-dir-sub {\n    font-size: 11px;\n    color: #666;\n    line-height: 1.4;\n    background: #f6f7fb;\n    padding: 6px 9px;\n    border-radius: 9px;\n}\n.s26-dir-details {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 10px;\n    padding: 7px 9px;\n}\n.s26-dir-details summary {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #5b3cc4;\n    cursor: pointer;\n    user-select: none;\n}\n.s26-dir-perapp-list {\n    margin-top: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    max-height: 175px;\n    overflow-y: auto;\n}\n.s26-dir-perapp-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.s26-dir-perapp-tag {\n    flex: 0 0 62px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #444;\n    text-align: right;\n}\n.s26-cont-panel {\n    margin-top: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n.s26-cont-top-checks {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 8px 12px;\n    align-items: center;\n}\n.s26-cont-check-lbl {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #333;\n    cursor: pointer;\n    user-select: none;\n}\n.s26-cont-subsec {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    background: #fff;\n    border: 1px solid #e6e9f2;\n    border-radius: 9px;\n    padding: 7px 8px;\n}\n.s26-cont-subhead {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    font-size: 11px;\n    font-weight: 800;\n    color: #444;\n}\n.s26-cont-mini-btn {\n    border: 1px solid #dcdfe8;\n    background: #f5f6fb;\n    color: #555;\n    border-radius: 6px;\n    padding: 2px 6px;\n    font-size: 10px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.s26-cont-list {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    max-height: 120px;\n    overflow-y: auto;\n}\n.s26-cont-item {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    padding: 4px 6px;\n    border-radius: 7px;\n    background: #f8f9fc;\n    border: 1px solid #eef0f6;\n    font-size: 11px;\n    color: #222;\n    cursor: pointer;\n    line-height: 1.35;\n}\n.s26-cont-item input[type=\"checkbox\"] {\n    margin-top: 2px;\n    flex-shrink: 0;\n}\n.s26-cont-item-body {\n    min-width: 0;\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    gap: 1px;\n}\n.s26-cont-item-title {\n    font-weight: 700;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-cont-item-sub {\n    font-size: 10px;\n    color: #666;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-cont-plat-tag {\n    display: inline-block;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 0 5px;\n    border-radius: 4px;\n    background: rgba(102, 126, 234, 0.14);\n    color: #5b3cc4;\n    margin-right: 4px;\n}\n.s26-cont-star {\n    display: inline-block;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 0 4px;\n    border-radius: 4px;\n    background: rgba(255, 117, 140, 0.16);\n    color: #d63b5c;\n    margin-left: 4px;\n}\n.s26-cont-empty {\n    font-size: 10.5px;\n    color: #888;\n    text-align: center;\n    padding: 6px 4px;\n}\n\n.qc-theme-btn {\n    width: 30px;\n    height: 30px;\n    flex-shrink: 0;\n    border-radius: 50%;\n    border: 1px solid rgba(255, 255, 255, 0.65);\n    background: rgba(255, 255, 255, 0.55);\n    font-size: 14px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: transform 0.12s ease, background 0.15s ease;\n}\n.qc-theme-btn:active { transform: scale(0.92); }\n.qc-history-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    background: rgba(255, 255, 255, 0.52);\n    padding: 5px 8px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #333;\n}\n.qc-hist-btn { color: #444; border-color: rgba(0, 0, 0, 0.18); }\n.set-accent-badge { font-size: 11px; color: #764ba2; font-weight: 700; }\n.tw-detail-actions { margin-top: 12px; border-top: 1px solid #eff3f4; border-bottom: 1px solid #eff3f4; padding: 8px 0; max-width: 100%; }\n.yt-detail-meta-box { padding: 14px; border-bottom: 1px solid #eee; }\n.ins-feed-card { border-bottom: 1px solid #eee; padding-bottom: 8px; }\n\n/* =========================================================\n   🌙 夜间护眼模式 (Comfortable Eye-Care Dark Theme)\n   ========================================================= */\nbody.dark-mode .s26-ultra {\n    background-color: #14161e;\n}\nbody.dark-mode .s26-ultra::before {\n    content: '';\n    position: absolute;\n    inset: 0;\n    background: rgba(11, 13, 21, 0.34);\n    pointer-events: none;\n    z-index: 1;\n}\nbody.dark-mode .status-bar {\n    background: linear-gradient(135deg, rgba(44, 35, 58, 0.95), rgba(27, 38, 60, 0.95), rgba(42, 33, 52, 0.95));\n    border-bottom-color: rgba(255, 255, 255, 0.10);\n}\nbody.dark-mode .clock-container {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.16);\n}\nbody.dark-mode .app-page,\nbody.dark-mode .forum-detail,\nbody.dark-mode .social-detail {\n    background: #161822;\n    color: #e6e8f0;\n}\nbody.dark-mode .screen-content {\n    background: transparent;\n}\nbody.dark-mode .widget-calendar,\nbody.dark-mode .quick-control-card {\n    background: rgba(23, 26, 37, 0.76);\n    border-color: rgba(255, 255, 255, 0.12);\n    color: #e6e8f0;\n    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\nbody.dark-mode .cal-header { color: #ff7e8e; }\nbody.dark-mode .cal-date { color: #f2f4fa; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5); }\nbody.dark-mode .cal-event {\n    background: rgba(255, 255, 255, 0.06);\n    color: #dce0ec;\n    border-left-color: #ff7e8e;\n}\nbody.dark-mode .cal-event-time { color: #f4f6fc; }\nbody.dark-mode .cal-regen-btn {\n    background: rgba(255, 255, 255, 0.08);\n    border-color: rgba(255, 126, 142, 0.30);\n    color: #ff8c9b;\n}\nbody.dark-mode .app-badge { border-color: #161822; }\nbody.dark-mode .icon-pn { background: #232738; color: #ff5c5c; border-color: #32374d; }\nbody.dark-mode .icon-yt { background: #232738; color: #ff4d4d; }\nbody.dark-mode .qc-status {\n    background: rgba(255, 255, 255, 0.08);\n    color: #e2e6f0;\n}\nbody.dark-mode .qc-dock-title { color: #eef0f6; }\nbody.dark-mode .qc-dock-pill-info { background: rgba(255, 255, 255, 0.10); color: #cfd5e6; }\nbody.dark-mode .qc-dock-chevron { color: #b8bfd4; }\nbody.dark-mode .qc-del-round-btn {\n    background: rgba(214, 48, 49, 0.20);\n    border-color: rgba(255, 110, 110, 0.32);\n    color: #ff8c8c;\n}\nbody.dark-mode .qc-reroll-round-btn {\n    background: rgba(255, 255, 255, 0.08);\n    border-color: rgba(255, 126, 142, 0.32);\n    color: #ff94a8;\n}\nbody.dark-mode .qc-theme-btn {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.18);\n}\nbody.dark-mode .qc-history-bar {\n    background: rgba(255, 255, 255, 0.07);\n    color: #d5d9e6;\n}\nbody.dark-mode .qc-hist-btn {\n    color: #d5d9e6;\n    border-color: rgba(255, 255, 255, 0.16);\n}\nbody.dark-mode .qc-mod-toggle-bar {\n    background: rgba(255, 255, 255, 0.07);\n    color: #d5d9e6;\n}\nbody.dark-mode .qc-mod-toggle-bar:active { background: rgba(255, 255, 255, 0.13); }\nbody.dark-mode .qc-mod-arrow { color: #9ea6be; }\nbody.dark-mode .qc-chip {\n    background: rgba(255, 255, 255, 0.07);\n    border-color: rgba(255, 255, 255, 0.14);\n    color: #b8bfd4;\n}\nbody.dark-mode .qc-chip.active {\n    background: linear-gradient(135deg, rgba(235, 108, 134, 0.88), rgba(124, 148, 232, 0.88));\n    color: #fff;\n    border-color: rgba(255, 255, 255, 0.35);\n}\n\n/* 论坛通用 & Theqoo & Pann 夜间模式 */\nbody.dark-mode .post-item,\nbody.dark-mode .post-body,\nbody.dark-mode .comment,\nbody.dark-mode .detail-back {\n    border-bottom-color: #252938;\n}\nbody.dark-mode .post-title,\nbody.dark-mode .post-body,\nbody.dark-mode .c-text {\n    color: #e4e7f0;\n}\nbody.dark-mode .post-meta,\nbody.dark-mode .c-header,\nbody.dark-mode .c-actions {\n    color: #8f97b0;\n}\nbody.dark-mode .detail-back {\n    background: #1a1d29;\n    color: #d8dceb;\n}\nbody.dark-mode .comment-section { background: #12141c; }\nbody.dark-mode .comment-section-title { background: rgba(255, 255, 255, 0.06); }\nbody.dark-mode .hot-tag {\n    color: #ff6b7a;\n    border-color: rgba(255, 107, 122, 0.38);\n    background: rgba(255, 107, 122, 0.10);\n}\nbody.dark-mode .theqoo-header { background: #1e3f73; }\nbody.dark-mode .pann-header {\n    background: #1a1d29;\n    border-bottom-color: #d63636;\n    color: #eef0f6;\n}\nbody.dark-mode .pn-logo { color: #ff5c5c; }\nbody.dark-mode .pn-sub { color: #9aa1b8; }\n\n/* Instagram / X / YouTube / 双语 夜间模式 */\nbody.dark-mode .ins-header {\n    background: #161822;\n    border-bottom-color: #252938;\n}\nbody.dark-mode .ins-logo,\nbody.dark-mode .username,\nbody.dark-mode .likes-count,\nbody.dark-mode .caption,\nbody.dark-mode .comment-user-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .location { color: #9098b2; }\nbody.dark-mode .story-ring img { border-color: #161822; }\nbody.dark-mode .post-image-container {\n    background: #1d202e;\n    border-color: #252938;\n}\nbody.dark-mode .photo-text { color: #c4cadb; }\nbody.dark-mode .ins-feed-card { border-bottom-color: #252938; }\nbody.dark-mode .tw-header {\n    background: rgba(22, 24, 34, 0.92);\n    border-bottom-color: #252938;\n}\nbody.dark-mode .tw-logo,\nbody.dark-mode .tw-name,\nbody.dark-mode .tw-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .tw-handle,\nbody.dark-mode .tw-actions {\n    color: #8c94ac;\n}\nbody.dark-mode .tweet-item { border-bottom-color: #252938; }\nbody.dark-mode .tweet-item:active { background: #1c1f2c; }\nbody.dark-mode .tw-detail-actions { border-color: #252938; }\nbody.dark-mode .yt-header {\n    background: #161822;\n    border-bottom-color: #252938;\n    color: #eef0f6;\n}\nbody.dark-mode .yt-video-item {\n    background: #161822;\n    border-bottom-color: #10121a;\n}\nbody.dark-mode .yt-title,\nbody.dark-mode .yt-comment-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .yt-sub { color: #9098b2; }\nbody.dark-mode .yt-comment-user { color: #c2c8da; }\nbody.dark-mode .yt-comment-item,\nbody.dark-mode .yt-detail-meta-box {\n    border-bottom-color: #252938;\n}\nbody.dark-mode .cn-translation { color: #8b93ad; }\nbody.dark-mode .tk-feed .cn-translation { color: rgba(255, 255, 255, 0.72); }\n\n/* 设置中心 & 内容偏好弹窗 夜间模式 */\nbody.dark-mode #settings-page { background: #13151e; }\nbody.dark-mode .set-header { background: linear-gradient(135deg, #384275, #472d66); }\nbody.dark-mode .set-tabs {\n    background: #191c28;\n    border-bottom-color: #272b3d;\n}\nbody.dark-mode .set-tab-btn {\n    background: #202434;\n    border-color: #2c3146;\n    color: #adb5ca;\n}\nbody.dark-mode .set-tab-btn.active {\n    background: linear-gradient(135deg, rgba(118, 138, 240, 0.24), rgba(145, 98, 198, 0.24));\n    border-color: rgba(155, 120, 215, 0.45);\n    color: #d6c5ff;\n}\nbody.dark-mode .set-card {\n    background: #1b1e2b;\n    border-color: #282d40;\n    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.24);\n}\nbody.dark-mode .set-card-title,\nbody.dark-mode .set-switch-row {\n    color: #eef0f6;\n}\nbody.dark-mode .set-accent-badge { color: #c7b0ff; }\nbody.dark-mode .set-label { color: #a4acc2; }\nbody.dark-mode .set-input,\nbody.dark-mode .set-select,\nbody.dark-mode .set-textarea {\n    background: #232738;\n    border-color: #32374e;\n    color: #eef0f6;\n}\nbody.dark-mode .set-input:focus,\nbody.dark-mode .set-select:focus,\nbody.dark-mode .set-textarea:focus {\n    border-color: #9b78d7;\n    background: #282d40;\n}\nbody.dark-mode .set-btn {\n    background: #282d40;\n    color: #dce0ec;\n}\nbody.dark-mode .set-btn.primary { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; }\nbody.dark-mode .set-btn.pink { background: linear-gradient(135deg, #e0637a, #d96b9e); color: #fff; }\nbody.dark-mode .set-btn.danger { background: rgba(214, 48, 49, 0.18); color: #ff8080; }\nbody.dark-mode .set-mod-item {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .set-note,\nbody.dark-mode .sticker-card {\n    background: #222636;\n    border-color: #30354b;\n    color: #adb5ca;\n}\nbody.dark-mode .sticker-card-name { color: #d5d9e8; }\nbody.dark-mode .sticker-card-name.editable { border-bottom-color: rgba(199, 176, 255, 0.4); }\nbody.dark-mode .stk-group-pill { background: #222636; border-color: #32374e; color: #b8bfd4; }\nbody.dark-mode .stk-group-pill.active { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; border-color: transparent; }\nbody.dark-mode .stk-group-pill.add-btn { background: rgba(235, 108, 134, 0.16); border-color: rgba(235, 108, 134, 0.35); color: #ff8ca0; }\nbody.dark-mode .stk-group-ctrl-box { background: #222636; border-color: #30354b; }\nbody.dark-mode .sticker-check-btn { background: #1b1e2b; border-color: #3d435c; color: #c7b0ff; }\nbody.dark-mode .sticker-check-btn.checked { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; }\nbody.dark-mode .sticker-group-tag { color: #c7b0ff; background: rgba(168, 130, 220, 0.16); }\nbody.dark-mode .sticker-card.batch-selected { background: rgba(235, 108, 134, 0.16); }\nbody.dark-mode .stk-batch-bar { background: rgba(235, 108, 134, 0.12); border-color: rgba(235, 108, 134, 0.32); }\nbody.dark-mode .stk-collapsed-hint { background: #222636; border-color: #353b52; color: #9ea6be; }\nbody.dark-mode .wp-preview-box { border-color: #32374e; }\nbody.dark-mode .s26-dir-box {\n    background: rgba(26, 29, 42, 0.97);\n    border-color: rgba(168, 130, 220, 0.36);\n}\nbody.dark-mode .s26-dir-title { color: #eef0f6; }\nbody.dark-mode .s26-dir-sub,\nbody.dark-mode .s26-dir-details {\n    background: #222636;\n    border-color: #30354b;\n    color: #adb5ca;\n}\nbody.dark-mode .s26-dir-details summary { color: #c7b0ff; }\nbody.dark-mode .s26-dir-perapp-tag { color: #c4cadb; }\nbody.dark-mode .s26-cont-check-lbl { color: #dce0ec; }\nbody.dark-mode .s26-cont-subsec { background: #1b1e2b; border-color: #2c3146; }\nbody.dark-mode .s26-cont-subhead { color: #d5d9e8; }\nbody.dark-mode .s26-cont-mini-btn { background: #262b3d; border-color: #383e56; color: #c4cadb; }\nbody.dark-mode .s26-cont-item { background: #232738; border-color: #30354b; color: #e4e7f2; }\nbody.dark-mode .s26-cont-item-sub { color: #969eb8; }\nbody.dark-mode .s26-cont-plat-tag { background: rgba(155, 120, 215, 0.24); color: #d6c5ff; }\nbody.dark-mode .s26-cont-star { background: rgba(235, 108, 134, 0.24); color: #ff9ab0; }\n\n/* 手机机身配色自定义（仅作用于顶部状态栏与手机外边框，绝不改动任何 App 样式及昼夜模式） */\n.shell-preset-grid {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 6px;\n}\n.shell-preset-btn {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    padding: 6px 8px;\n    border-radius: 10px;\n    border: 1px solid #e2e5f0;\n    background: #fafbfe;\n    color: #222;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    text-align: left;\n    transition: border-color 0.15s, transform 0.1s;\n}\n.shell-preset-btn:active { transform: scale(0.97); }\n.shell-preset-btn.active {\n    border-color: #764ba2;\n    box-shadow: 0 0 0 1.5px rgba(118, 75, 162, 0.25);\n}\n.shell-swatch {\n    width: 20px;\n    height: 20px;\n    border-radius: 6px;\n    flex-shrink: 0;\n    border: 2px solid #ccc;\n}\n.shell-color-row {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 8px;\n}\n.shell-color-box {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    align-items: stretch;\n}\n.shell-color-input {\n    width: 100%;\n    height: 34px;\n    border: 1px solid #dcdfe8;\n    border-radius: 9px;\n    padding: 2px 3px;\n    background: #fff;\n    cursor: pointer;\n}\nbody.dark-mode .shell-preset-btn {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .shell-preset-btn.active {\n    border-color: #b794f4;\n    box-shadow: 0 0 0 1.5px rgba(183, 148, 244, 0.28);\n}\nbody.dark-mode .shell-color-input {\n    background: #232738;\n    border-color: #32374e;\n}\n\n/* 自定义机身顶栏生效规则（边框由宿主单层容器渲染，零圆角白边；支持透明度与底部分割线自定义） */\nbody.custom-shell .status-bar,\nbody.custom-shell.dark-mode .status-bar {\n    background: var(--custom-status-bg) !important;\n    background-size: 200% 200% !important;\n    backdrop-filter: var(--custom-status-blur, blur(14px)) !important;\n    -webkit-backdrop-filter: var(--custom-status-blur, blur(14px)) !important;\n    border-bottom: var(--custom-status-divider, 1px solid rgba(255,255,255,0.42)) !important;\n}\n.shell-range-row {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n.shell-range-input {\n    flex: 1;\n    accent-color: #764ba2;\n    cursor: pointer;\n}\n.shell-range-val {\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #764ba2;\n    min-width: 38px;\n    text-align: right;\n}\nbody.dark-mode .shell-range-val { color: #c7b0ff; }\n\n/* 📅 日程与备忘小组件点缀色自定义（标题+图标、左侧竖线、刷新按钮；不影响其他任何 App） */\n.cal-icon-svg {\n    width: 14px;\n    height: 14px;\n    flex-shrink: 0;\n    display: inline-block;\n}\n.cal-regen-svg {\n    width: 12px;\n    height: 12px;\n    flex-shrink: 0;\n    display: inline-block;\n    vertical-align: -1.5px;\n}\nbody.custom-cal-accent .widget-calendar .cal-header,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-header {\n    color: var(--custom-cal-accent) !important;\n}\nbody.custom-cal-accent .widget-calendar .cal-event,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-event {\n    border-left-color: var(--custom-cal-accent) !important;\n}\nbody.custom-cal-accent .widget-calendar .cal-regen-btn,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-regen-btn {\n    color: var(--custom-cal-accent) !important;\n    border-color: var(--custom-cal-accent-border) !important;\n}\n.cal-swatch-grid {\n    display: grid;\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 6px;\n}\n.cal-swatch-btn {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    padding: 5px 6px;\n    border-radius: 9px;\n    border: 1px solid #e2e5f0;\n    background: #fafbfe;\n    color: #333;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: border-color 0.15s, transform 0.1s;\n}\n.cal-swatch-btn:active { transform: scale(0.96); }\n.cal-swatch-btn.active {\n    border-color: #764ba2;\n    box-shadow: 0 0 0 1.5px rgba(118, 75, 162, 0.25);\n}\n.cal-swatch-dot {\n    width: 11px;\n    height: 11px;\n    border-radius: 50%;\n    flex-shrink: 0;\n    border: 1px solid rgba(0, 0, 0, 0.12);\n}\nbody.dark-mode .cal-swatch-btn {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .cal-swatch-btn.active {\n    border-color: #b794f4;\n    box-shadow: 0 0 0 1.5px rgba(183, 148, 244, 0.28);\n}\n\n/* ⚠️ 危险操作区 · 恢复出厂设置 */\n.set-danger-card {\n    background: #fff7f7 !important;\n    border: 1.5px solid rgba(229, 57, 53, 0.34) !important;\n}\n.set-danger-card .set-card-title {\n    color: #c62828;\n}\n.set-danger-badge {\n    font-size: 10.5px;\n    font-weight: 800;\n    color: #fff;\n    background: linear-gradient(135deg, #e53935, #c62828);\n    padding: 2px 8px;\n    border-radius: 999px;\n    letter-spacing: 0.3px;\n}\n.factory-warn-list {\n    margin: 0;\n    padding-left: 16px;\n    font-size: 11px;\n    line-height: 1.55;\n    color: #7f2323;\n}\n.factory-safe-tip {\n    font-size: 10.5px;\n    color: #666;\n    line-height: 1.45;\n}\n.factory-confirm-box {\n    display: none;\n    flex-direction: column;\n    gap: 8px;\n    padding: 10px;\n    border-radius: 10px;\n    background: rgba(229, 57, 53, 0.07);\n    border: 1px dashed rgba(229, 57, 53, 0.45);\n}\n.factory-confirm-box.open {\n    display: flex;\n}\n.factory-confirm-check {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #b71c1c;\n    cursor: pointer;\n    line-height: 1.4;\n}\n.factory-confirm-check input[type=\"checkbox\"] {\n    margin-top: 2px;\n    flex-shrink: 0;\n}\n.set-btn.danger-solid {\n    background: linear-gradient(135deg, #e53935, #c62828);\n    color: #fff;\n    border-color: transparent;\n}\n.set-btn.danger-solid:disabled {\n    opacity: 0.42;\n    cursor: not-allowed;\n}\n.factory-status-msg {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #2e7d32;\n    line-height: 1.45;\n    display: none;\n}\nbody.dark-mode .set-danger-card {\n    background: rgba(66, 22, 26, 0.55) !important;\n    border-color: rgba(255, 107, 107, 0.38) !important;\n}\nbody.dark-mode .set-danger-card .set-card-title { color: #ff8a8a; }\nbody.dark-mode .factory-warn-list { color: #f2b8b8; }\nbody.dark-mode .factory-safe-tip { color: #a7b0c4; }\nbody.dark-mode .factory-confirm-box {\n    background: rgba(229, 57, 53, 0.14);\n    border-color: rgba(255, 107, 107, 0.45);\n}\nbody.dark-mode .factory-confirm-check { color: #ff9c9c; }\nbody.dark-mode .factory-status-msg { color: #81c784; }\nbody.custom-shell .clock-container,\nbody.custom-shell.dark-mode .clock-container {\n    background: var(--custom-status-pill-bg) !important;\n    border-color: var(--custom-status-border) !important;\n}\nbody.custom-shell .clock,\nbody.custom-shell.dark-mode .clock {\n    color: var(--custom-status-fg) !important;\n    text-shadow: var(--custom-status-shadow) !important;\n}\nbody.custom-shell .network-type,\nbody.custom-shell.dark-mode .network-type,\nbody.custom-shell .battery-text,\nbody.custom-shell.dark-mode .battery-text {\n    color: var(--custom-status-fg) !important;\n}\nbody.custom-shell .signal-icon span,\nbody.custom-shell.dark-mode .signal-icon span,\nbody.custom-shell .battery-icon::after,\nbody.custom-shell.dark-mode .battery-icon::after,\nbody.custom-shell .battery-level,\nbody.custom-shell.dark-mode .battery-level {\n    background: var(--custom-status-fg) !important;\n}\nbody.custom-shell .battery-icon,\nbody.custom-shell.dark-mode .battery-icon {\n    border-color: var(--custom-status-fg) !important;\n    background: var(--custom-status-pill-bg) !important;\n}\n\n/* ===================================================================\n   💬 S26 K-POP KakaoTalk 独立美化引擎 (v5.0.0 全新原创 .kp-* 结构)\n   支持：经典尖角尾巴 / 柔和圆润 / 轻透磨砂 · 三路气泡自由取色 · 头像上传\n   =================================================================== */\n#kt-page { background: #f4f5f8; display: none; flex-direction: column; overflow: hidden !important; }\n#kt-page.active { display: flex; }\n.kt-home, .kt-detail { position: absolute; inset: 0; display: flex; flex-direction: column; background: #f4f5f8; }\n.kt-home { z-index: 2; }\n.kt-detail { z-index: 5; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.18s ease, visibility 0.18s ease; }\n.kt-detail.active { opacity: 1; visibility: visible; pointer-events: auto; }\n\n.kt-home-header {\n    flex-shrink: 0;\n    background: linear-gradient(135deg, #FEE500 0%, #FFD93D 100%);\n    color: #201c10;\n    padding: 10px 12px 0 38px;\n    position: relative;\n    box-shadow: 0 3px 12px rgba(45, 36, 10, 0.10);\n    z-index: 4;\n}\n.kt-home-back { position: absolute; left: 10px; top: 10px; font-size: 24px; line-height: 1; cursor: pointer; color: #201c10; padding: 2px 6px; }\n.kt-home-top { display: flex; align-items: center; justify-content: space-between; min-height: 32px; gap: 6px; }\n.kt-home-title { font-size: 17px; font-weight: 800; letter-spacing: 0.2px; display: flex; align-items: center; gap: 5px; }\n.kt-top-btns { display: flex; align-items: center; gap: 5px; }\n.kt-mini-hdr-btn {\n    border: 1px solid rgba(32, 28, 16, 0.18);\n    background: rgba(255, 255, 255, 0.62);\n    backdrop-filter: blur(6px);\n    color: #201c10;\n    border-radius: 999px;\n    padding: 4px 9px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    white-space: nowrap;\n    transition: background 0.15s, transform 0.12s;\n}\n.kt-mini-hdr-btn:active { transform: scale(0.95); background: rgba(255, 255, 255, 0.85); }\n.kt-mini-hdr-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n.kt-tabs { display: flex; gap: 22px; margin-top: 9px; }\n.kt-tab {\n    font-size: 12.5px;\n    color: rgba(32, 28, 16, 0.54);\n    padding-bottom: 9px;\n    position: relative;\n    cursor: pointer;\n    font-weight: 600;\n    user-select: none;\n    transition: color 0.15s;\n}\n.kt-tab.active { color: #19160c; font-weight: 800; }\n.kt-tab.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2.5px; border-radius: 2px; background: #201c10; }\n\n.kt-home-body { flex: 1; overflow-y: auto; background: #f4f5f8; padding-top: 4px; }\n.kt-tab-pane { display: none; padding-bottom: 24px; }\n.kt-tab-pane.active { display: block; }\n\n.kt-section-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 10px 14px 4px;\n    font-size: 11px;\n    font-weight: 800;\n    color: #5c6375;\n    letter-spacing: 0.3px;\n}\n.kt-add-contact-btn {\n    border: 1px solid rgba(32, 28, 16, 0.18);\n    background: #fff;\n    color: #2c2614;\n    border-radius: 999px;\n    padding: 3px 9px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);\n}\n.kt-add-contact-btn:active { transform: scale(0.96); }\n\n/* 联系人与消息卡片行 */\n.kt-chat-row {\n    display: flex;\n    align-items: center;\n    gap: 11px;\n    margin: 7px 10px;\n    padding: 10px 12px;\n    border-radius: 16px;\n    background: #ffffff;\n    border: 1px solid rgba(25, 30, 45, 0.06);\n    box-shadow: 0 2px 8px rgba(20, 24, 38, 0.04);\n    cursor: pointer;\n    position: relative;\n    transition: transform 0.12s ease, background 0.15s ease;\n}\n.kt-chat-row:active { transform: scale(0.988); background: #fafbfe; }\n\n.kt-row-avatar-wrap {\n    position: relative;\n    width: 45px;\n    height: 45px;\n    flex: 0 0 45px;\n    border-radius: 15px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 2px 8px rgba(20, 24, 38, 0.10);\n    background: linear-gradient(145deg, #ffe9a8, #ffd5e5);\n    overflow: hidden;\n    background-size: cover;\n    background-position: center;\n    color: #3a2e16;\n    font-size: 14px;\n    font-weight: 800;\n}\n.kt-row-avatar-wrap.group {\n    background: linear-gradient(145deg, #ff7eb3 0%, #8ea8ff 100%);\n    color: #ffffff;\n    font-size: 13.5px;\n}\n.kt-row-avatar-wrap.duo {\n    background: linear-gradient(145deg, #fff1c2, #e8efff);\n    overflow: visible;\n    border: 1px solid rgba(120, 110, 170, 0.18);\n}\n.kt-duo-av {\n    position: absolute;\n    width: 27px;\n    height: 27px;\n    border-radius: 10px;\n    background-size: cover;\n    background-position: center;\n    background-color: #eceff6;\n    border: 2px solid #fff;\n    box-shadow: 0 2px 5px rgba(20, 24, 40, 0.18);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 10px;\n    font-weight: 800;\n    color: #fff;\n}\n.kt-duo-av.a { top: 2px; left: 2px; z-index: 2; }\n.kt-duo-av.b { bottom: 2px; right: 2px; z-index: 1; }\n.kt-move-target-av.duo {\n    position: relative;\n    border-radius: 11px;\n    background: linear-gradient(145deg, #fff1c2, #e8efff);\n    overflow: visible;\n}\n.kt-move-target-av.duo .kt-duo-av { width: 20px; height: 20px; border-width: 1.5px; border-radius: 7px; font-size: 8.5px; }\n\n.kt-duo-pill {\n    display: inline-flex;\n    align-items: center;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 1px 6px;\n    border-radius: 999px;\n    background: rgba(130, 108, 224, 0.13);\n    color: #5b45a8;\n    border: 1px solid rgba(130, 108, 224, 0.22);\n    margin-left: 5px;\n    vertical-align: 1px;\n    white-space: nowrap;\n}\n.kt-group-pill {\n    display: inline-flex;\n    align-items: center;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 1px 6px;\n    border-radius: 999px;\n    background: rgba(255, 117, 140, 0.13);\n    color: #c73c5d;\n    border: 1px solid rgba(255, 117, 140, 0.22);\n    margin-left: 5px;\n    vertical-align: 1px;\n    white-space: nowrap;\n}\n\n.kt-chat-main { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }\n.kt-chat-row-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }\n.kt-chat-name-block { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px; }\n.kt-chat-name { font-size: 13.5px; font-weight: 800; color: #191d28; line-height: 1.32; white-space: normal; word-break: break-word; overflow-wrap: anywhere; }\n.kt-chat-name-cn { display: inline-block; font-size: 11.5px; font-weight: 600; color: #677087; line-height: 1.3; white-space: normal; word-break: break-word; }\n.kt-chat-time { flex-shrink: 0; font-size: 10px; font-weight: 600; color: #969eb2; padding-top: 2px; white-space: nowrap; }\n.kt-chat-row-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }\n.kt-chat-preview { flex: 1; min-width: 0; display: block; font-size: 11.5px; line-height: 1.35; color: #757d91; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-chat-preview.members-sub { color: #6e768d; font-size: 11px; }\n.kt-row-bottom-actions { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }\n.kt-unread {\n    background: linear-gradient(135deg, #ff5e78, #e63956);\n    color: #fff;\n    font-size: 10px;\n    font-weight: 800;\n    min-width: 18px;\n    height: 18px;\n    padding: 0 5px;\n    border-radius: 999px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 2px 5px rgba(230, 57, 86, 0.28);\n}\n.kt-row-del-btn {\n    width: 22px;\n    height: 22px;\n    border-radius: 7px;\n    border: 1px solid transparent;\n    background: rgba(130, 140, 165, 0.08);\n    color: #9ea6bc;\n    font-size: 11px;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    transition: all 0.15s ease;\n}\n.kt-row-del-btn:hover, .kt-row-del-btn:active { background: rgba(230, 73, 92, 0.12); border-color: rgba(230, 73, 92, 0.24); color: #d63b52; transform: scale(0.95); }\n.kt-list-empty { padding: 36px 20px; text-align: center; font-size: 12.5px; color: #8c93a8; line-height: 1.65; }\n\n/* 聊天详情页顶栏 & 成员/头像抽屉 */\n.kt-detail-header {\n    flex-shrink: 0;\n    background: rgba(255, 255, 255, 0.92);\n    backdrop-filter: blur(14px);\n    -webkit-backdrop-filter: blur(14px);\n    color: #1c2233;\n    padding: 8px 10px 8px 4px;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    border-bottom: 1px solid rgba(20, 30, 50, 0.08);\n    box-shadow: 0 2px 10px rgba(20, 32, 56, 0.05);\n    z-index: 7;\n}\n.kt-detail-back { font-size: 25px; line-height: 1; cursor: pointer; padding: 4px 7px; color: #2a2f42; flex-shrink: 0; }\n.kt-detail-title-wrap { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; cursor: pointer; }\n.kt-group-name { font-size: 13.5px; font-weight: 800; color: #191d2b; line-height: 1.28; white-space: normal; word-break: break-word; overflow-wrap: anywhere; }\n.kt-detail-name-cn { font-size: 11px; font-weight: 600; color: #677087; margin-left: 4px; }\n.kt-group-sub-row { display: flex; align-items: center; gap: 5px; min-width: 0; }\n.kt-group-sub { font-size: 10.5px; color: #788096; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }\n.kt-member-toggle-chip {\n    flex-shrink: 0;\n    font-size: 9.5px;\n    font-weight: 700;\n    color: #5b3cc4;\n    background: rgba(118, 75, 162, 0.10);\n    padding: 1px 6px;\n    border-radius: 999px;\n    display: none;\n}\n.kt-member-toggle-chip.visible { display: inline-flex; align-items: center; gap: 2px; }\n.kt-detail-actions { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }\n.kt-detail-icon-btn {\n    width: 31px;\n    height: 31px;\n    border-radius: 10px;\n    border: 1px solid rgba(36, 46, 72, 0.14);\n    background: rgba(36, 46, 72, 0.05);\n    color: #2b3248;\n    font-size: 13px;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    transition: transform 0.12s, background 0.15s;\n}\n.kt-detail-icon-btn:active { transform: scale(0.92); }\n.kt-detail-icon-btn.primary {\n    background: linear-gradient(135deg, #ff758c, #8ea8ff);\n    color: #fff;\n    border-color: transparent;\n    box-shadow: 0 2px 7px rgba(255, 117, 140, 0.28);\n}\n.kt-detail-icon-btn.active-del { background: #e6495c; color: #fff; border-color: #e6495c; }\n.kt-detail-icon-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n.kt-members-drawer {\n    display: none;\n    flex-direction: column;\n    gap: 6px;\n    padding: 9px 12px 10px;\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(12px);\n    -webkit-backdrop-filter: blur(12px);\n    border-bottom: 1px solid rgba(20, 30, 50, 0.09);\n    z-index: 6;\n}\n.kt-members-drawer.open { display: flex; }\n.kt-members-drawer-title {\n    font-size: 10.5px;\n    font-weight: 800;\n    color: #5c6680;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 5px;\n}\n.kt-members-chips { display: flex; flex-wrap: wrap; gap: 5px; }\n.kt-member-chip {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    padding: 3px 8px 3px 4px;\n    border-radius: 999px;\n    background: #f3f5fb;\n    border: 1px solid rgba(36, 56, 92, 0.10);\n    font-size: 11px;\n    font-weight: 600;\n    color: #24304a;\n}\n.kt-member-chip.me-chip {\n    background: rgba(64, 172, 130, 0.12);\n    border-color: rgba(54, 158, 118, 0.34);\n    color: #1c5c43;\n}\n.kt-member-me-tag { font-size: 9px; font-weight: 800; padding: 0 4px; border-radius: 4px; background: rgba(46, 152, 114, 0.18); color: #196b4b; }\n.kt-member-chip-av {\n    width: 18px;\n    height: 18px;\n    border-radius: 6px;\n    background-size: cover;\n    background-position: center;\n    background-color: #dde3f0;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 9px;\n    font-weight: 800;\n    color: #fff;\n}\n.kt-member-chip.more-chip { background: rgba(118, 75, 162, 0.07); border-style: dashed; color: #5d6882; padding: 3px 9px; font-weight: 700; }\n.kt-drawer-action-btn {\n    border: 1px solid rgba(118, 75, 162, 0.24);\n    background: rgba(118, 75, 162, 0.07);\n    color: #5b3cc4;\n    border-radius: 999px;\n    padding: 1px 8px;\n    font-size: 10px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.kt-drawer-action-btn:active { transform: scale(0.95); }\n.kt-drawer-action-btn.active { background: #5b3cc4; color: #fff; border-color: #5b3cc4; }\n.kt-member-chip-del {\n    margin-left: 2px;\n    width: 16px;\n    height: 16px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(214, 59, 82, 0.12);\n    color: #c9374c;\n    font-size: 11px;\n    font-weight: 800;\n    line-height: 1;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    flex-shrink: 0;\n}\n.kt-member-chip-del:hover, .kt-member-chip-del:active { background: #e6495c; color: #fff; }\n.kt-add-member-panel {\n    display: none;\n    flex-direction: column;\n    gap: 6px;\n    margin-top: 2px;\n    padding: 8px 9px;\n    border-radius: 12px;\n    background: #f6f7fc;\n    border: 1px dashed rgba(118, 75, 162, 0.28);\n}\n.kt-add-member-panel.open { display: flex; }\n.kt-quick-pick-wrap { display: flex; flex-wrap: wrap; gap: 4px; }\n.kt-quick-pick-chip {\n    border: 1px solid rgba(118, 75, 162, 0.22);\n    background: #fff;\n    color: #46328a;\n    border-radius: 999px;\n    padding: 2px 8px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.kt-quick-pick-chip.me-pick {\n    background: rgba(64, 172, 130, 0.13);\n    border-color: rgba(54, 158, 118, 0.36);\n    color: #186446;\n}\n.kt-add-member-row { display: flex; align-items: center; gap: 5px; }\n.kt-add-member-input { flex: 1; min-width: 0; border: 1px solid #d7ddeb; background: #fff; color: #1c2436; border-radius: 9px; padding: 5px 8px; font-size: 11.5px; outline: none; }\n.kt-add-member-submit { border: none; background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; border-radius: 9px; padding: 5px 10px; font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }\n.kt-single-av-bar { display: flex; align-items: center; gap: 10px; }\n.kt-single-av-preview {\n    width: 42px;\n    height: 42px;\n    border-radius: 14px;\n    flex: 0 0 42px;\n    background-size: cover;\n    background-position: center;\n    background-color: #e2e7f2;\n    border: 2px solid #fff;\n    box-shadow: 0 2px 8px rgba(24, 38, 66, 0.14);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-weight: 800;\n    font-size: 14px;\n}\n\n/* 消息管理栏 & 批量移动/删除 */\n.kt-edit-banner {\n    display: none;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 6px;\n    padding: 7px 10px;\n    background: rgba(255, 240, 243, 0.96);\n    border-bottom: 1px solid rgba(230, 73, 92, 0.22);\n    font-size: 11px;\n    color: #b8293d;\n    font-weight: 700;\n    z-index: 5;\n}\n.kt-edit-banner.open { display: flex; }\n.kt-edit-clear-btn { border: 1px solid rgba(230, 73, 92, 0.4); background: #fff; color: #d6364c; border-radius: 8px; padding: 3px 8px; font-size: 10.5px; font-weight: 700; cursor: pointer; }\n\n.kt-chat-stage { position: relative; flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; }\n.kt-chat-bg-layer { position: absolute; inset: 0; z-index: 0; background: linear-gradient(160deg, #B2C7D9 0%, #C6D8E8 100%); background-size: cover; background-position: center; pointer-events: none; }\n.kt-chat-bg-veil { position: absolute; inset: 0; z-index: 1; background: rgba(255, 255, 255, 0.08); pointer-events: none; }\n.kt-chat-area {\n    position: relative;\n    z-index: 2;\n    flex: 1;\n    overflow-y: auto;\n    padding: 10px 8px 16px;\n    display: flex;\n    flex-direction: column;\n    gap: 0;\n    background: transparent !important;\n    font-size: var(--kt-font-size, 13.5px);\n}\n\n.kt-msg-wrapper { position: relative; width: 100%; display: flex; align-items: center; }\n.kt-msg-wrapper > .kt-msg-inner { flex: 1; min-width: 0; }\n.kt-msg-select-chk { display: none; flex: 0 0 auto; width: 17px; height: 17px; margin: 0 3px 0 4px; cursor: pointer; accent-color: #764ba2; z-index: 8; }\n.kt-msg-action-col { display: none; flex: 0 0 auto; flex-direction: column; align-items: center; justify-content: center; gap: 5px; margin: 0 2px 0 4px; z-index: 8; }\n.kt-single-move-btn, .kt-single-del-btn {\n    width: 24px;\n    height: 24px;\n    border-radius: 50%;\n    border: none;\n    color: #fff;\n    font-size: 12px;\n    font-weight: 800;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n}\n.kt-single-move-btn { background: linear-gradient(135deg, #667eea, #764ba2); box-shadow: 0 2px 6px rgba(102, 126, 234, 0.32); }\n.kt-single-del-btn { background: #e6495c; box-shadow: 0 2px 6px rgba(230, 73, 92, 0.35); }\n.kt-chat-area.manage-mode .kt-msg-select-chk { display: inline-block; }\n.kt-chat-area.manage-mode .kt-msg-action-col { display: flex; }\n\n/* ===================================================================\n   全新 K-POP 原创气泡渲染组件 (.kp-*) —— 参考【小爪机kkt】清爽风格\n   =================================================================== */\n.kp-msg-block {\n    width: 100%;\n    margin: 5px 0 8px;\n    box-sizing: border-box;\n    --kp-bub-me-bg: #FEE500;\n    --kp-bub-me-fg: #1f1f1f;\n    --kp-bub-me-cn: rgba(31, 31, 31, 0.62);\n    --kp-bub-me-sub: rgba(31, 31, 31, 0.08);\n    --kp-bub-me-bd: rgba(212, 188, 0, 0.35);\n\n    --kp-bub-char-bg: #ffffff;\n    --kp-bub-char-fg: #1f1f1f;\n    --kp-bub-char-cn: rgba(68, 72, 84, 0.72);\n    --kp-bub-char-sub: #f3f4f7;\n    --kp-bub-char-bd: rgba(0, 0, 0, 0.06);\n\n    --kp-bub-other-bg: #f6f7f9;\n    --kp-bub-other-fg: #1f1f1f;\n    --kp-bub-other-cn: rgba(68, 72, 84, 0.72);\n    --kp-bub-other-sub: #eceef2;\n    --kp-bub-other-bd: rgba(0, 0, 0, 0.06);\n}\n.kp-row {\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    width: 100%;\n}\n.kp-row.kp-me {\n    flex-direction: row-reverse;\n}\n.kp-av {\n    flex: 0 0 35px;\n    width: 35px;\n    height: 35px;\n    margin-top: 16px;\n    border-radius: 13px;\n    background-size: cover;\n    background-position: center;\n    background-color: #dce3f0;\n    box-shadow: 0 1px 4px rgba(15, 20, 35, 0.14);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 13px;\n    font-weight: 800;\n    overflow: hidden;\n}\n.kp-col {\n    display: flex;\n    flex-direction: column;\n    max-width: calc(92% - 43px);\n    min-width: 0;\n}\n.kp-row.kp-char .kp-col,\n.kp-row.kp-other .kp-col { align-items: flex-start; }\n.kp-row.kp-me .kp-col { align-items: flex-end; }\n\n.kp-sender {\n    font-size: 0.78em;\n    font-weight: 600;\n    line-height: 1.2;\n    margin: 0 0 3px;\n    padding: 0 3px;\n    color: rgba(34, 42, 58, 0.78);\n    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.55);\n    max-width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.kt-chat-area.kt-dark-bg .kp-sender {\n    color: rgba(232, 238, 252, 0.85);\n    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);\n}\n.kp-stack { display: flex; flex-direction: column; gap: 5px; max-width: 100%; }\n.kp-row.kp-me .kp-stack { align-items: flex-end; }\n.kp-row.kp-char .kp-stack, .kp-row.kp-other .kp-stack { align-items: flex-start; }\n\n.kp-line-wrap {\n    display: flex;\n    align-items: flex-end;\n    gap: 5px;\n    max-width: 100%;\n}\n.kp-row.kp-me .kp-line-wrap { flex-direction: row-reverse; }\n\n/* 核心文字气泡（支持 classic / pill / glass 三种造型） */\n.kp-bub {\n    position: relative;\n    display: inline-block;\n    max-width: 100%;\n    padding: 0.52em 0.80em;\n    border-radius: 15px;\n    font-size: 0.95em;\n    line-height: 1.44;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n    box-shadow: 0 1px 3px rgba(15, 20, 35, 0.08);\n    border: 1px solid transparent;\n}\n.kp-row.kp-me .kp-bub {\n    background: var(--kp-bub-me-bg);\n    color: var(--kp-bub-me-fg);\n    border-color: var(--kp-bub-me-bd);\n    border-top-right-radius: 5px;\n}\n.kp-row.kp-char .kp-bub {\n    background: var(--kp-bub-char-bg);\n    color: var(--kp-bub-char-fg);\n    border-color: var(--kp-bub-char-bd);\n    border-top-left-radius: 5px;\n}\n.kp-row.kp-other .kp-bub {\n    background: var(--kp-bub-other-bg);\n    color: var(--kp-bub-other-fg);\n    border-color: var(--kp-bub-other-bd);\n    border-top-left-radius: 5px;\n}\n\n/* 经典小尾巴（默认 classic 模式） */\n.kt-chat-area.kp-style-classic .kp-row.kp-char .kp-bub::before,\n.kt-chat-area.kp-style-classic .kp-row.kp-other .kp-bub::before {\n    content: \"\";\n    position: absolute;\n    top: -1px;\n    left: -5px;\n    width: 9px;\n    height: 9px;\n    background: inherit;\n    clip-path: polygon(100% 0, 0 0, 100% 100%);\n}\n.kt-chat-area.kp-style-classic .kp-row.kp-me .kp-bub::before {\n    content: \"\";\n    position: absolute;\n    top: -1px;\n    right: -5px;\n    width: 9px;\n    height: 9px;\n    background: inherit;\n    clip-path: polygon(0 0, 0 100%, 100% 0);\n}\n/* 柔和圆润胶囊模式 (pill) */\n.kt-chat-area.kp-style-pill .kp-bub,\n.kt-chat-area.kp-style-pill .kp-voice-sum,\n.kt-chat-area.kp-style-pill .kp-recall-bub {\n    border-radius: 19px !important;\n}\n/* 轻透磨砂模式 (glass) */\n.kt-chat-area.kp-style-glass .kp-bub,\n.kt-chat-area.kp-style-glass .kp-voice-sum,\n.kt-chat-area.kp-style-glass .kp-recall-bub,\n.kt-chat-area.kp-style-glass .kp-loc-card,\n.kt-chat-area.kp-style-glass .kp-pay-card {\n    backdrop-filter: blur(10px) saturate(115%);\n    -webkit-backdrop-filter: blur(10px) saturate(115%);\n    box-shadow: 0 3px 12px rgba(20, 26, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.55);\n}\n\n.kp-row.kp-me .cn-translation { color: var(--kp-bub-me-cn) !important; }\n.kp-row.kp-char .cn-translation { color: var(--kp-bub-char-cn) !important; }\n.kp-row.kp-other .cn-translation { color: var(--kp-bub-other-cn) !important; }\n\n/* 时间与已读/未读 */\n.kp-meta {\n    flex: 0 0 auto;\n    display: flex;\n    flex-direction: column;\n    align-items: flex-end;\n    gap: 1px;\n    font-size: 0.68em;\n    line-height: 1.08;\n    color: rgba(42, 50, 66, 0.66);\n    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);\n    white-space: nowrap;\n    margin-bottom: 2px;\n}\n.kp-row.kp-char .kp-meta, .kp-row.kp-other .kp-meta { align-items: flex-start; }\n.kt-chat-area.kt-dark-bg .kp-meta { color: rgba(200, 210, 232, 0.72); text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65); }\n.kp-read { font-weight: 700; color: #7a6a12; }\n.kt-chat-area.kt-dark-bg .kp-read { color: #d8c86c; }\n.kp-row.kp-char .kp-read, .kp-row.kp-other .kp-read { display: none; }\n.kp-read.kp-unread-state { color: #e07b1f !important; font-weight: 800 !important; }\n.kt-chat-area.kt-dark-bg .kp-read.kp-unread-state { color: #ffb95c !important; }\n\n/* 表情包 */\n.kt-emoji {\n    width: 108px;\n    max-width: 100%;\n    border-radius: 12px;\n    display: block;\n    box-shadow: 0 2px 8px rgba(20, 24, 40, 0.12);\n}\n\n/* 照片翻卡 (.kp-photo-card) */\n.kp-photo-card {\n    display: inline-block;\n    width: 196px;\n    max-width: 100%;\n    line-height: 0;\n}\n.kp-photo-card details { width: 100%; }\n.kp-photo-card summary {\n    position: relative;\n    display: block;\n    width: 100%;\n    height: 126px;\n    border-radius: 14px;\n    overflow: hidden;\n    cursor: pointer;\n    list-style: none;\n    box-shadow: 0 3px 10px rgba(20, 24, 40, 0.14);\n    border: 1px solid rgba(255, 255, 255, 0.65);\n}\n.kp-photo-card summary::-webkit-details-marker { display: none; }\n.kp-photo-front, .kp-photo-back {\n    position: absolute;\n    inset: 0;\n    transition: opacity 0.22s ease, transform 0.22s ease;\n    box-sizing: border-box;\n}\n.kp-photo-front {\n    background:\n        radial-gradient(circle at 22% 24%, rgba(255, 255, 255, 0.65) 0 18%, transparent 19%),\n        radial-gradient(circle at 80% 72%, rgba(255, 229, 0, 0.34) 0 22%, transparent 23%),\n        linear-gradient(135deg, #ffd1e3 0%, #c8ddff 55%, #e4d4ff 100%);\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    opacity: 1;\n}\n.kp-photo-cam {\n    width: 38px;\n    height: 38px;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.85);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 19px;\n    box-shadow: 0 3px 10px rgba(80, 60, 110, 0.14);\n}\n.kp-photo-pill {\n    padding: 4px 11px;\n    border-radius: 999px;\n    background: rgba(255, 255, 255, 0.86);\n    color: #3a3f54;\n    font-size: 10.5px;\n    font-weight: 700;\n    line-height: 1.2;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n}\n.kp-photo-back {\n    opacity: 0;\n    transform: scale(0.96);\n    padding: 10px 11px 24px;\n    background: linear-gradient(180deg, #fffdf6 0%, #fff7e8 100%);\n    color: #2d2b26;\n    line-height: 1.44;\n    font-size: 11.8px;\n}\n.kp-photo-back-text {\n    display: block;\n    height: 86px;\n    overflow-y: auto;\n    white-space: pre-wrap;\n    word-break: break-word;\n}\n.kp-photo-back-tip {\n    position: absolute;\n    right: 8px;\n    bottom: 6px;\n    padding: 2px 8px;\n    border-radius: 999px;\n    background: rgba(254, 229, 0, 0.42);\n    color: #5e4e00;\n    font-size: 9.5px;\n    font-weight: 700;\n    line-height: 1.2;\n}\n.kp-photo-card details[open] .kp-photo-front { opacity: 0; transform: scale(1.04); pointer-events: none; }\n.kp-photo-card details[open] .kp-photo-back { opacity: 1; transform: scale(1); }\n\n/* 语音消息 (.kp-voice-*) */\n.kp-voice-details { display: flex; flex-direction: column; max-width: 100%; }\n.kp-row.kp-me .kp-voice-details { align-items: flex-end; }\n.kp-voice-sum {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    min-width: 138px;\n    padding: 8px 11px;\n    border-radius: 15px;\n    cursor: pointer;\n    list-style: none;\n    box-shadow: 0 1px 3px rgba(15, 20, 35, 0.08);\n    border: 1px solid transparent;\n}\n.kp-voice-sum::-webkit-details-marker { display: none; }\n.kp-row.kp-me .kp-voice-sum { background: var(--kp-bub-me-bg); color: var(--kp-bub-me-fg); border-color: var(--kp-bub-me-bd); border-top-right-radius: 5px; }\n.kp-row.kp-char .kp-voice-sum { background: var(--kp-bub-char-bg); color: var(--kp-bub-char-fg); border-color: var(--kp-bub-char-bd); border-top-left-radius: 5px; }\n.kp-row.kp-other .kp-voice-sum { background: var(--kp-bub-other-bg); color: var(--kp-bub-other-fg); border-color: var(--kp-bub-other-bd); border-top-left-radius: 5px; }\n.kp-voice-play {\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    background: rgba(128, 128, 128, 0.18);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.kp-voice-play::before {\n    content: \"\";\n    margin-left: 2px;\n    border-top: 4.5px solid transparent;\n    border-bottom: 4.5px solid transparent;\n    border-left: 6.5px solid currentColor;\n    opacity: 0.78;\n}\n.kp-voice-wave { display: flex; align-items: center; gap: 2.5px; height: 17px; flex: 1; min-width: 48px; }\n.kp-voice-wave i { display: block; width: 2.6px; border-radius: 999px; background: currentColor; opacity: 0.42; }\n.kp-voice-wave i:nth-child(1) { height: 6px; }\n.kp-voice-wave i:nth-child(2) { height: 11px; opacity: 0.56; }\n.kp-voice-wave i:nth-child(3) { height: 15px; opacity: 0.74; }\n.kp-voice-wave i:nth-child(4) { height: 9px; opacity: 0.52; }\n.kp-voice-wave i:nth-child(5) { height: 17px; opacity: 0.82; }\n.kp-voice-wave i:nth-child(6) { height: 12px; opacity: 0.62; }\n.kp-voice-wave i:nth-child(7) { height: 7px; }\n.kp-voice-dur { font-size: 0.82em; font-weight: 700; opacity: 0.72; white-space: nowrap; }\n.kp-voice-trans {\n    margin-top: 5px;\n    padding: 7px 10px;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.94);\n    color: #252936;\n    font-size: 0.88em;\n    line-height: 1.44;\n    box-shadow: 0 2px 6px rgba(15, 20, 35, 0.08);\n    max-width: 100%;\n    white-space: pre-wrap;\n    word-break: break-word;\n}\n\n/* 引用回复 (.kp-quote-*) */\n.kp-quote-box {\n    position: relative;\n    margin: 0 0 6px;\n    padding: 5px 8px 5px 10px;\n    border-radius: 10px;\n    font-size: 0.84em;\n    line-height: 1.32;\n}\n.kp-row.kp-me .kp-quote-box { background: var(--kp-bub-me-sub); }\n.kp-row.kp-char .kp-quote-box { background: var(--kp-bub-char-sub); }\n.kp-row.kp-other .kp-quote-box { background: var(--kp-bub-other-sub); }\n.kp-quote-box::before {\n    content: \"\";\n    position: absolute;\n    left: 2px;\n    top: 5px;\n    bottom: 5px;\n    width: 3px;\n    border-radius: 999px;\n    background: currentColor;\n    opacity: 0.35;\n}\n.kp-quote-who { display: block; font-weight: 700; opacity: 0.82; margin-bottom: 2px; }\n.kp-quote-prev { display: block; opacity: 0.66; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 210px; }\n\n/* 地图定位卡片 (.kp-loc-*) */\n.kp-loc-card {\n    width: 224px;\n    max-width: 100%;\n    border-radius: 15px;\n    overflow: hidden;\n    background: #ffffff;\n    color: #1f222d;\n    box-shadow: 0 2px 8px rgba(15, 20, 35, 0.10);\n    border: 1px solid rgba(0, 0, 0, 0.06);\n}\n.kp-loc-map {\n    position: relative;\n    height: 88px;\n    background:\n        radial-gradient(circle at 18% 26%, rgba(176, 214, 182, 0.82) 0 13%, transparent 13.5%),\n        radial-gradient(circle at 80% 72%, rgba(176, 207, 185, 0.65) 0 12%, transparent 12.5%),\n        linear-gradient(135deg, transparent 0 24%, rgba(255, 255, 255, 0.72) 24% 28%, transparent 28% 100%),\n        linear-gradient(32deg, transparent 0 46%, rgba(255, 255, 255, 0.68) 46% 50%, transparent 50% 100%),\n        #e5ede7;\n}\n.kp-loc-map::after {\n    content: \"Kakao Map\";\n    position: absolute;\n    left: 7px;\n    bottom: 5px;\n    padding: 2px 6px;\n    border-radius: 6px;\n    background: rgba(255, 255, 255, 0.76);\n    color: rgba(55, 62, 72, 0.62);\n    font-size: 8.5px;\n    font-weight: 700;\n}\n.kp-loc-pin {\n    position: absolute;\n    left: 50%;\n    top: 46%;\n    width: 22px;\n    height: 22px;\n    transform: translate(-50%, -78%) rotate(45deg);\n    border-radius: 50% 50% 50% 4px;\n    background: #2d7ff9;\n    box-shadow: 0 2px 6px rgba(45, 127, 249, 0.35);\n}\n.kp-loc-pin::after {\n    content: \"\";\n    position: absolute;\n    left: 50%;\n    top: 50%;\n    width: 8px;\n    height: 8px;\n    transform: translate(-50%, -50%);\n    border-radius: 50%;\n    background: #fff;\n}\n.kp-loc-info { padding: 8px 10px 9px; }\n.kp-loc-title {\n    display: block;\n    font-size: 0.92em;\n    font-weight: 700;\n    line-height: 1.38;\n    color: #1f222d;\n    white-space: normal;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n    margin-bottom: 3px;\n}\n.kp-loc-desc {\n    display: block;\n    font-size: 0.78em;\n    line-height: 1.35;\n    color: #6b7285;\n    white-space: normal;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n}\n.kp-loc-foot {\n    display: block;\n    width: 100%;\n    margin-top: 7px;\n    padding: 6px 0 0;\n    border: none;\n    border-top: 1px solid rgba(30, 34, 48, 0.08);\n    background: transparent;\n    font-size: 0.80em;\n    font-weight: 700;\n    color: #6b7285;\n    text-align: center;\n}\n.kp-loc-foot.kp-loc-trans-btn { color: #5b3cc4; cursor: pointer; }\n.kp-loc-foot.kp-loc-trans-btn:active { opacity: 0.65; }\n\n/* KakaoPay 转账卡片 (.kp-pay-*) */\n.kp-pay-card {\n    width: 218px;\n    max-width: 100%;\n    border-radius: 15px;\n    overflow: hidden;\n    background: #ffffff;\n    color: #1f1f1f;\n    box-shadow: 0 2px 8px rgba(15, 20, 35, 0.10);\n    border: 1px solid rgba(0, 0, 0, 0.06);\n}\n.kp-pay-head {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 9px 11px 8px;\n    background: #FEE500;\n    color: #201c10;\n}\n.kp-pay-ico {\n    width: 28px;\n    height: 28px;\n    border-radius: 10px;\n    background: #201c10;\n    color: #FEE500;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 14px;\n    font-weight: 800;\n    flex-shrink: 0;\n}\n.kp-pay-brand-m { display: block; font-size: 12.5px; font-weight: 800; line-height: 1.2; }\n.kp-pay-brand-s { display: block; font-size: 9.5px; opacity: 0.65; line-height: 1.2; }\n.kp-pay-body { padding: 10px 11px 9px; }\n.kp-pay-lbl { display: block; font-size: 10px; color: #7e8494; margin-bottom: 3px; }\n.kp-pay-amt { display: block; font-size: 19px; font-weight: 800; color: #1d202b; letter-spacing: -0.02em; word-break: break-word; }\n.kp-pay-note { display: block; margin-top: 5px; font-size: 11.5px; color: #545b6e; line-height: 1.38; word-break: break-word; }\n.kp-pay-foot { display: block; padding: 6px 10px 7px; border-top: 1px solid #f0f1f5; background: #fafbfc; color: #7a8090; font-size: 10.5px; font-weight: 600; text-align: center; }\n\n/* 撤回消息 (.kp-recall-*) */\n.kp-recall-bub {\n    border-radius: 14px;\n    max-width: 100%;\n    box-shadow: 0 1px 3px rgba(15, 20, 35, 0.06);\n    border: 1px solid rgba(0, 0, 0, 0.06);\n    overflow: hidden;\n}\n.kp-row.kp-me .kp-recall-bub { background: rgba(254, 229, 0, 0.56); color: #363018; }\n.kp-row.kp-char .kp-recall-bub, .kp-row.kp-other .kp-recall-bub { background: rgba(255, 255, 255, 0.78); color: #363a48; }\n.kp-recall-sum {\n    list-style: none;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    padding: 7px 10px;\n    font-size: 0.86em;\n    font-weight: 600;\n    user-select: none;\n}\n.kp-recall-sum::-webkit-details-marker { display: none; }\n.kp-recall-hint { font-size: 0.82em; opacity: 0.58; margin-left: 2px; }\n.kp-recall-hidden {\n    display: block;\n    margin: 0 7px 7px;\n    padding: 6px 8px;\n    border-radius: 9px;\n    background: rgba(255, 255, 255, 0.62);\n    font-size: 0.85em;\n    line-height: 1.4;\n    white-space: pre-wrap;\n    word-break: break-word;\n}\n\n/* 日期分隔 & 系统提示条 (.kp-date / .kp-sys) */\n.kp-date-wrap, .kp-sys-wrap {\n    width: 100%;\n    display: flex;\n    justify-content: center;\n    margin: 9px 0;\n    padding: 0 18px;\n}\n.kp-date-pill, .kp-sys-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    max-width: 90%;\n    padding: 4px 12px;\n    border-radius: 999px;\n    background: rgba(48, 56, 68, 0.42);\n    color: rgba(255, 255, 255, 0.94);\n    font-size: 0.78em;\n    font-weight: 600;\n    line-height: 1.32;\n    text-align: center;\n    backdrop-filter: blur(4px);\n    -webkit-backdrop-filter: blur(4px);\n    flex-wrap: wrap;\n}\n.kp-sys-time { font-size: 0.82em; opacity: 0.76; }\n\n/* 对方正在输入条 + 双发送键输入栏 + 表情/富媒体抽屉 */\n.kt-typing-bar {\n    display: none;\n    flex-shrink: 0;\n    align-items: center;\n    gap: 6px;\n    padding: 5px 12px;\n    background: rgba(248, 249, 254, 0.96);\n    border-top: 1px solid rgba(20, 30, 50, 0.08);\n    font-size: 11px;\n    font-weight: 700;\n    color: #4f4678;\n    z-index: 6;\n}\n.kt-typing-bar.open { display: flex; }\n.kt-typing-dots { display: inline-flex; gap: 3px; align-items: center; }\n.kt-typing-dots i { width: 5px; height: 5px; border-radius: 50%; background: #ff758c; display: inline-block; animation: ktTypingBounce 1.1s ease-in-out infinite; }\n.kt-typing-dots i:nth-child(2) { animation-delay: 0.16s; background: #8ea8ff; }\n.kt-typing-dots i:nth-child(3) { animation-delay: 0.32s; background: #764ba2; }\n@keyframes ktTypingBounce { 0%, 80%, 100% { transform: translateY(0); opacity: 0.38; } 40% { transform: translateY(-3px); opacity: 1; } }\n\n.kt-input-area {\n    flex-shrink: 0;\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(12px);\n    padding: 7px 8px;\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    border-top: 1px solid rgba(20, 30, 50, 0.08);\n    z-index: 7;\n}\n.kt-tool-btn {\n    width: 31px;\n    height: 31px;\n    border-radius: 50%;\n    border: 1px solid #dce2ef;\n    background: #f5f7fc;\n    color: #3a4158;\n    font-size: 16px;\n    font-weight: 700;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.kt-tool-btn.active { background: #201c10; border-color: #201c10; color: #FEE500; }\n.kt-input { flex: 1; min-width: 0; border: 1px solid #dde2ec; background: #f5f7fb; border-radius: 18px; padding: 7px 11px; font-size: 12.5px; outline: none; color: #1d2230; }\n.kt-input:focus { border-color: #764ba2; background: #fff; }\n.kt-stage-btn {\n    width: 32px;\n    height: 32px;\n    border-radius: 11px;\n    border: 1.5px solid rgba(118, 75, 162, 0.34);\n    background: #ffffff;\n    color: #5b3cc4;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    box-shadow: 0 1px 4px rgba(102, 126, 234, 0.10);\n}\n.kt-stage-btn:active { transform: scale(0.92); background: #f2eefc; }\n.kt-stage-btn svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }\n.kt-send-btn {\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    border: none;\n    background: linear-gradient(135deg, #ff758c, #7b9cff);\n    color: #ffffff;\n    font-size: 15px;\n    font-weight: 800;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    box-shadow: 0 3px 10px rgba(123, 156, 255, 0.32);\n}\n.kt-send-btn:active { transform: scale(0.92); }\n.kt-send-btn svg { width: 16px; height: 16px; fill: currentColor; transform: translateX(0.5px); }\n.kt-send-btn.replying { opacity: 0.72; pointer-events: none; }\n.kt-send-btn.replying .kt-send-icon { animation: spin360 0.9s linear infinite; }\n\n.kt-composer-drawer { display: none; flex-shrink: 0; flex-direction: column; background: rgba(250, 251, 255, 0.98); border-top: 1px solid rgba(20, 30, 50, 0.09); z-index: 6; max-height: 230px; overflow: hidden; }\n.kt-composer-drawer.open { display: flex; }\n.kt-rich-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; padding: 13px 10px 14px; }\n.kt-rich-tile { display: flex; flex-direction: column; align-items: center; gap: 5px; border: none; background: transparent; cursor: pointer; padding: 2px 0; color: #2a344c; font-size: 11px; font-weight: 700; }\n.kt-rich-ico { width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 20px; background: #fff; border: 1px solid rgba(118, 75, 162, 0.14); box-shadow: 0 2px 8px rgba(24, 38, 66, 0.07); }\n.kt-rich-hint { padding: 0 12px 9px; font-size: 10.5px; color: #7c849b; text-align: center; }\n.kt-stk-tabs { display: flex; align-items: center; gap: 5px; padding: 7px 10px 5px; overflow-x: auto; border-bottom: 1px solid rgba(20, 30, 50, 0.07); flex-shrink: 0; }\n.kt-stk-tab { border: 1px solid #dde2ef; background: #fff; color: #4b5570; border-radius: 999px; padding: 2px 9px; font-size: 10.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }\n.kt-stk-tab.active { background: linear-gradient(135deg, #ff758c, #7b9cff); border-color: transparent; color: #fff; }\n.kt-stk-grid { flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; padding: 8px 10px 10px; }\n.kt-stk-cell { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 4px; border-radius: 10px; border: 1px solid transparent; background: #fff; cursor: pointer; }\n.kt-stk-cell img { width: 56px; height: 56px; object-fit: cover; border-radius: 9px; display: block; background: #f0f2f8; }\n.kt-stk-cell span { font-size: 9.5px; color: #666f87; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n/* 弹窗通用（移动消息 / 选楼层同步 / 富媒体编辑） */\n.kt-move-overlay { position: absolute; inset: 0; z-index: 30; display: none; align-items: center; justify-content: center; padding: 16px; background: rgba(12, 18, 32, 0.50); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }\n.kt-move-overlay.open { display: flex; }\n.kt-move-box { width: 100%; max-width: 340px; max-height: 82%; background: #fff; border-radius: 18px; border: 1px solid rgba(25, 40, 70, 0.1); box-shadow: 0 14px 36px rgba(10, 18, 36, 0.30); display: flex; flex-direction: column; overflow: hidden; }\n.kt-move-head { padding: 11px 13px; background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 800; }\n.kt-move-close { border: none; background: rgba(255, 255, 255, 0.18); color: #fff; width: 24px; height: 24px; border-radius: 50%; font-size: 12px; font-weight: 800; cursor: pointer; }\n.kt-move-preview { padding: 8px 12px; background: #f4f6fb; border-bottom: 1px solid #e6eaf3; font-size: 11px; color: #4f5973; line-height: 1.45; max-height: 54px; overflow: hidden; text-overflow: ellipsis; }\n.kt-move-list { flex: 1; overflow-y: auto; padding: 6px 8px; display: flex; flex-direction: column; gap: 5px; }\n.kt-move-sec-lbl { font-size: 10.5px; font-weight: 800; color: #7b849b; padding: 4px 6px 1px; }\n.kt-move-target-row { display: flex; align-items: center; gap: 9px; padding: 7px 9px; border-radius: 12px; background: #f8f9fd; border: 1px solid #e6eaf3; cursor: pointer; }\n.kt-move-target-av { width: 34px; height: 34px; flex: 0 0 34px; border-radius: 11px; background-size: cover; background-position: center; background-color: #e4e9f5; display: flex; align-items: center; justify-content: center; font-size: 11.5px; font-weight: 800; color: #fff; }\n.kt-move-target-av.group { background: linear-gradient(145deg, #ff7eb3, #8ea8ff); }\n.kt-move-target-info { min-width: 0; flex: 1; }\n.kt-move-target-name { font-size: 12.5px; font-weight: 700; color: #1b2438; white-space: normal; word-break: break-word; line-height: 1.28; }\n.kt-move-target-sub { font-size: 10.5px; color: #7c859c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; }\n.kt-move-foot { padding: 9px 10px; border-top: 1px solid #e9edf5; display: flex; gap: 6px; background: #fafbfe; }\n.kt-move-foot-btn { flex: 1; border: 1px solid rgba(118, 75, 162, 0.24); background: #fff; color: #5b3cc4; border-radius: 10px; padding: 7px 8px; font-size: 11.5px; font-weight: 700; cursor: pointer; }\n.kt-move-foot-btn.primary { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; border-color: transparent; }\n\n.kt-rich-form-body { padding: 11px 12px; display: flex; flex-direction: column; gap: 9px; overflow-y: auto; }\n.kt-rich-field { display: flex; flex-direction: column; gap: 4px; }\n.kt-rich-field label { font-size: 11px; font-weight: 800; color: #444f6a; }\n.kt-rich-field input, .kt-rich-field select, .kt-rich-field textarea { width: 100%; box-sizing: border-box; border: 1px solid #d6dce9; border-radius: 10px; background: #f8faff; color: #1c2436; padding: 7px 9px; font-size: 12.5px; font-family: inherit; outline: none; }\n.kt-rich-field textarea { min-height: 76px; resize: vertical; line-height: 1.45; }\n\n.kt-sync-toolbar { padding: 7px 10px; background: #f4f6fb; border-bottom: 1px solid #e6eaf3; display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }\n.kt-sync-filter-lbl { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; color: #3a4560; cursor: pointer; user-select: none; }\n.kt-sync-mini-btns { display: flex; align-items: center; gap: 4px; }\n.kt-sync-mini-btn { border: 1px solid rgba(118, 75, 162, 0.24); background: #fff; color: #5b3cc4; border-radius: 7px; padding: 2px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; }\n.kt-sync-floor-row { display: flex; align-items: flex-start; gap: 8px; padding: 8px 9px; border-radius: 12px; background: #f8f9fd; border: 1px solid #e6eaf3; cursor: pointer; }\n.kt-sync-floor-row.selected { background: #f1edfc; border-color: rgba(118, 75, 162, 0.45); }\n.kt-sync-floor-row input[type=\"checkbox\"] { margin-top: 2px; width: 15px; height: 15px; flex-shrink: 0; accent-color: #764ba2; }\n.kt-sync-floor-main { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }\n.kt-sync-floor-top { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }\n.kt-sync-floor-num { font-size: 11.5px; font-weight: 800; color: #18233a; }\n.kt-sync-role-tag { font-size: 9.5px; font-weight: 700; padding: 1px 5px; border-radius: 5px; background: rgba(118, 75, 162, 0.12); color: #5b3cc4; }\n.kt-sync-role-tag.user { background: rgba(46, 152, 114, 0.14); color: #1e7a57; }\n.kt-sync-role-tag.hidden-fl { background: rgba(130, 140, 165, 0.16); color: #636b82; }\nbody.dark-mode .kt-sync-role-tag.hidden-fl { background: rgba(160, 170, 198, 0.18); color: #aeb8d2; }\n.kt-sync-bubble-badge { font-size: 9.5px; font-weight: 800; padding: 1px 6px; border-radius: 999px; background: rgba(255, 117, 140, 0.14); color: #c73c5d; }\n.kt-sync-bubble-badge.empty { background: rgba(140, 148, 170, 0.12); color: #8b93a8; font-weight: 600; }\n.kt-sync-floor-senders { font-size: 10.5px; font-weight: 700; color: #465475; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-sync-floor-prev { font-size: 11px; color: #747d94; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-sync-force-bar { padding: 7px 11px; background: #f9fafd; border-top: 1px solid #e9edf5; display: flex; align-items: center; gap: 6px; font-size: 11px; color: #3a4560; font-weight: 600; cursor: pointer; user-select: none; }\n\n/* KKT 美化页、气泡配色与头像列表 */\n.kt-theme-wrap { padding: 12px; display: flex; flex-direction: column; gap: 10px; }\n.kt-preset-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }\n.kt-preset-chip {\n    border: 1.5px solid #e1e6f0;\n    border-radius: 12px;\n    padding: 8px 9px;\n    background: #fff;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #263046;\n}\n.kt-preset-chip.active { border-color: #764ba2; box-shadow: 0 2px 8px rgba(118, 75, 162, 0.18); }\n.kt-preset-swatch { width: 22px; height: 22px; border-radius: 7px; flex-shrink: 0; border: 1px solid rgba(0, 0, 0, 0.08); }\n.kp-shape-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }\n.kp-shape-btn {\n    border: 1.5px solid #e1e6f0;\n    background: #fafbfe;\n    color: #3a4258;\n    border-radius: 10px;\n    padding: 7px 5px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    text-align: center;\n}\n.kp-shape-btn.active { border-color: #764ba2; background: rgba(118, 75, 162, 0.10); color: #5b3cc4; }\n\n.kt-bubble-preview-box { border-radius: 14px; padding: 10px 11px; display: flex; flex-direction: column; gap: 7px; border: 1px solid rgba(36, 56, 92, 0.1); background: linear-gradient(160deg, #b8cce0, #d1e0ee); }\n.kt-bp-row { display: flex; align-items: center; gap: 6px; }\n.kt-bp-row.me { justify-content: flex-end; }\n.kt-bp-chip { max-width: 78%; padding: 6px 11px; border-radius: 14px; font-size: 11.5px; font-weight: 600; line-height: 1.35; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 2px 5px rgba(20, 26, 40, 0.10); }\n.kt-bubble-color-grid, .kt-text-color-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }\n.kt-bubble-color-cell { display: flex; flex-direction: column; gap: 4px; }\n.kt-bubble-color-cell .set-label { font-size: 10.5px; text-align: center; }\n.kt-bubble-color-cell input[type=\"color\"] { width: 100%; height: 32px; padding: 2px; border-radius: 9px; border: 1px solid #d7ddeb; background: #fff; cursor: pointer; }\n\n.kt-avatar-mgr-list { display: flex; flex-direction: column; gap: 6px; max-height: 290px; overflow-y: auto; padding-right: 2px; }\n.kt-avatar-mgr-row { display: flex; align-items: center; gap: 9px; padding: 6px 8px; border-radius: 12px; background: #f7f8fc; border: 1px solid #e5e9f3; }\n.kt-avatar-mgr-img {\n    width: 36px;\n    height: 36px;\n    border-radius: 12px;\n    flex: 0 0 36px;\n    background-size: cover;\n    background-position: center;\n    background-color: #e2e7f2;\n    border: 1.5px solid #fff;\n    box-shadow: 0 2px 6px rgba(24, 38, 66, 0.12);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 13px;\n    font-weight: 800;\n}\n.kt-avatar-mgr-info { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px; }\n.kt-avatar-mgr-name { font-size: 12px; font-weight: 800; color: #1c2436; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-avatar-mgr-tag { font-size: 10px; color: #7c849c; }\n.kt-avatar-mgr-tag.custom { color: #247858; font-weight: 700; }\n.kt-avatar-mgr-btns { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }\n.kt-avatar-mini-btn { border: 1px solid rgba(118, 75, 162, 0.22); background: #fff; color: #4e359e; border-radius: 8px; padding: 3px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }\n.kt-avatar-mini-btn.danger { color: #d63b52; border-color: rgba(214, 59, 82, 0.28); background: rgba(255, 240, 243, 0.9); }\n\n/* 自定义提示词槽位 & 本地人设编辑器 */\n.prompt-slot-list { display: flex; flex-direction: column; gap: 8px; }\n.prompt-slot-item { border: 1px solid #e1e6f0; border-radius: 12px; background: #f9fafd; padding: 8px 9px; display: flex; flex-direction: column; gap: 6px; }\n.prompt-slot-head { display: flex; align-items: center; gap: 6px; }\n.prompt-slot-head input[type=\"checkbox\"] { width: 15px; height: 15px; flex-shrink: 0; cursor: pointer; accent-color: #764ba2; }\n.prompt-slot-name { flex: 1; min-width: 0; border: 1px solid #dce1ec; border-radius: 8px; padding: 4px 7px; font-size: 11.5px; font-weight: 700; background: #fff; color: #1f2738; outline: none; }\n.prompt-slot-pos { border: 1px solid #dce1ec; border-radius: 8px; padding: 4px 5px; font-size: 10.5px; font-weight: 700; background: #fff; color: #5b3cc4; outline: none; }\n.prompt-slot-tools { display: flex; align-items: center; justify-content: space-between; gap: 5px; }\n.prompt-slot-mini-btn { border: 1px solid #d8deea; background: #fff; color: #414b63; border-radius: 7px; padding: 2px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; }\n.prompt-slot-mini-btn.danger { color: #d63b52; border-color: rgba(214, 59, 82, 0.3); background: rgba(255, 240, 243, 0.85); }\n.prompt-slot-textarea { width: 100%; min-height: 68px; resize: vertical; border: 1px solid #dce1ec; border-radius: 9px; padding: 7px 8px; font-size: 11.5px; line-height: 1.45; background: #fff; color: #222; box-sizing: border-box; outline: none; }\n.persona-editor-box { display: none; flex-direction: column; gap: 7px; padding: 8px 9px; border-radius: 11px; background: rgba(118, 75, 162, 0.05); border: 1px dashed rgba(118, 75, 162, 0.28); }\n.persona-editor-box.open { display: flex; }\n\n/* 夜间模式精细适配 */\nbody.dark-mode #kt-page, body.dark-mode .kt-home, body.dark-mode .kt-home-body { background: #12151f; }\nbody.dark-mode .kt-home-header { background: #1e2232; color: #f4f6fc; border-bottom: 1px solid #2b3045; }\nbody.dark-mode .kt-home-back { color: #f4f6fc; }\nbody.dark-mode .kt-mini-hdr-btn { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.16); color: #eef0f8; }\nbody.dark-mode .kt-tab { color: #8c95b0; }\nbody.dark-mode .kt-tab.active { color: #FEE500; }\nbody.dark-mode .kt-tab.active::after { background: #FEE500; }\nbody.dark-mode .kt-section-head { color: #9aa3be; }\nbody.dark-mode .kt-add-contact-btn { background: #23293d; color: #f4e18e; border-color: rgba(254, 229, 0, 0.28); }\nbody.dark-mode .kt-chat-row { background: #191d2c; border-color: rgba(255, 255, 255, 0.07); }\nbody.dark-mode .kt-chat-name { color: #eef1fa; }\nbody.dark-mode .kt-chat-name-cn { color: #9ea8c4; }\nbody.dark-mode .kt-chat-preview { color: #8c95b0; }\nbody.dark-mode .kt-detail-header { background: rgba(22, 26, 38, 0.94); color: #eef1fa; border-bottom-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-detail-back { color: #eef1fa; }\nbody.dark-mode .kt-group-name { color: #f2f4fc; }\nbody.dark-mode .kt-detail-name-cn { color: #a7b1cc; }\nbody.dark-mode .kt-detail-icon-btn { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.14); color: #e2e7f5; }\nbody.dark-mode .kt-members-drawer { background: rgba(22, 26, 39, 0.96); border-bottom-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-member-chip { background: #23293d; border-color: rgba(255, 255, 255, 0.09); color: #e6ebf8; }\nbody.dark-mode .kt-add-member-panel { background: #171c2b; border-color: rgba(168, 130, 220, 0.3); }\nbody.dark-mode .kt-quick-pick-chip { background: #22293e; border-color: rgba(168, 130, 220, 0.26); color: #e2d8ff; }\nbody.dark-mode .kt-add-member-input { background: #101420; border-color: #2d354f; color: #eef1fa; }\nbody.dark-mode .kt-edit-banner { background: rgba(54, 24, 34, 0.94); color: #ff9caa; border-bottom-color: rgba(255, 110, 130, 0.28); }\nbody.dark-mode .kt-typing-bar { background: rgba(22, 26, 39, 0.96); color: #cfd8ef; border-top-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-input-area { background: rgba(22, 26, 39, 0.96); border-top-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-tool-btn { background: #20263a; border-color: #323a56; color: #dce3f5; }\nbody.dark-mode .kt-tool-btn.active { background: #FEE500; border-color: #FEE500; color: #19170c; }\nbody.dark-mode .kt-input { background: #111520; border-color: #2c334a; color: #eef1fa; }\nbody.dark-mode .kt-stage-btn { background: #20263a; border-color: rgba(183, 148, 244, 0.42); color: #d6c5ff; }\nbody.dark-mode .kt-composer-drawer { background: rgba(20, 24, 37, 0.98); border-top-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-rich-tile { color: #dce3f5; }\nbody.dark-mode .kt-rich-ico { background: #22293e; border-color: rgba(255, 255, 255, 0.1); }\nbody.dark-mode .kt-stk-tab { background: #20263a; border-color: #313954; color: #c4cde6; }\nbody.dark-mode .kt-stk-cell { background: #1c2234; }\nbody.dark-mode .kt-stk-cell span { color: #9fa8c4; }\nbody.dark-mode .kt-move-box { background: #191d2c; border-color: rgba(255, 255, 255, 0.1); }\nbody.dark-mode .kt-move-preview, body.dark-mode .kt-sync-toolbar { background: #131724; border-bottom-color: #252b40; color: #a7b0c9; }\nbody.dark-mode .kt-move-target-row, body.dark-mode .kt-sync-floor-row { background: #20263a; border-color: #2d354f; }\nbody.dark-mode .kt-sync-floor-row.selected { background: #2b2646; border-color: #b794f4; }\nbody.dark-mode .kt-move-target-name, body.dark-mode .kt-sync-floor-num { color: #eef1fa; }\nbody.dark-mode .kt-move-foot, body.dark-mode .kt-sync-force-bar { background: #151926; border-top-color: #252b40; color: #c7cfe3; }\nbody.dark-mode .kt-move-foot-btn, body.dark-mode .kt-sync-mini-btn { background: #22283d; color: #e2e8f6; border-color: #343d59; }\nbody.dark-mode .kt-rich-field label { color: #c6cfe6; }\nbody.dark-mode .kt-rich-field input, body.dark-mode .kt-rich-field select, body.dark-mode .kt-rich-field textarea { background: #131724; border-color: #2e3650; color: #eef1fa; }\nbody.dark-mode .kt-preset-chip, body.dark-mode .kp-shape-btn { background: #1b2030; border-color: #2c334a; color: #e2e7f5; }\nbody.dark-mode .kt-preset-chip.active, body.dark-mode .kp-shape-btn.active { border-color: #b794f4; color: #d6c5ff; }\nbody.dark-mode .kt-avatar-mgr-row { background: #1b2030; border-color: #2c334a; }\nbody.dark-mode .kt-avatar-mgr-name { color: #eef1fa; }\nbody.dark-mode .kt-avatar-mini-btn { background: #242b40; border-color: #36405e; color: #dfe6f7; }\nbody.dark-mode .prompt-slot-item { background: #1b2030; border-color: #2c334a; }\nbody.dark-mode .prompt-slot-name, body.dark-mode .prompt-slot-pos, body.dark-mode .prompt-slot-textarea { background: #121521; border-color: #2f3750; color: #e8ecf7; }\nbody.dark-mode .prompt-slot-mini-btn { background: #23293d; border-color: #343d59; color: #cfd6ea; }\nbody.dark-mode .persona-editor-box { background: rgba(168, 130, 220, 0.08); border-color: rgba(168, 130, 220, 0.28); }\nbody.dark-mode .kp-loc-card, body.dark-mode .kp-pay-card, body.dark-mode .kp-voice-trans { background: #1f2434; color: #eef1fa; border-color: rgba(255,255,255,0.08); }\nbody.dark-mode .kp-loc-title, body.dark-mode .kp-pay-amt { color: #eef1fa; }\nbody.dark-mode .kp-loc-desc, body.dark-mode .kp-pay-note, body.dark-mode .kp-pay-lbl { color: #9ea8c4; }\nbody.dark-mode .kp-pay-foot { background: #181c29; border-top-color: #2b3146; color: #9ea8c4; }\nbody.dark-mode .kp-loc-foot { border-top-color: rgba(255,255,255,0.09); color: #a7b1cc; }\nbody.dark-mode .kp-loc-foot.kp-loc-trans-btn { color: #c7b0ff; }\n\n/* === v5.0.5 KKT 联系人/消息列表批量管理（多选删除 & 合并重复项） === */\n.kt-tabs { align-items: center; }\n.kt-tab-batch-btn {\n    margin-left: auto;\n    margin-bottom: 6px;\n    border: 1px solid rgba(32, 28, 16, 0.22);\n    background: rgba(255, 255, 255, 0.70);\n    color: #201c10;\n    border-radius: 999px;\n    padding: 3px 9px;\n    font-size: 10.5px;\n    font-weight: 800;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: all 0.15s ease;\n}\n.kt-tab-batch-btn:active { transform: scale(0.95); }\n.kt-tab-batch-btn.active {\n    background: #201c10;\n    color: #FEE500;\n    border-color: #201c10;\n}\n.kt-home-batch-bar {\n    display: none;\n    flex-shrink: 0;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 6px;\n    padding: 7px 10px;\n    background: rgba(255, 245, 247, 0.98);\n    border-bottom: 1px solid rgba(230, 73, 92, 0.22);\n    z-index: 4;\n}\n.kt-home-batch-bar.open { display: flex; }\n.kt-home-batch-info {\n    font-size: 11px;\n    font-weight: 800;\n    color: #b8293d;\n    white-space: nowrap;\n}\n.kt-home-batch-btns {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    flex-wrap: wrap;\n}\n.kt-hb-btn {\n    border: 1px solid rgba(36, 46, 72, 0.20);\n    background: #fff;\n    color: #2c354c;\n    border-radius: 8px;\n    padding: 3px 8px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n    white-space: nowrap;\n}\n.kt-hb-btn:active { transform: scale(0.95); }\n.kt-hb-btn:disabled { opacity: 0.42; cursor: not-allowed; }\n.kt-hb-btn.merge {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: #fff;\n    border-color: transparent;\n}\n.kt-hb-btn.danger {\n    background: #e6495c;\n    color: #fff;\n    border-color: #e6495c;\n}\n.kt-home-select-chk {\n    display: none;\n    flex: 0 0 auto;\n    width: 17px;\n    height: 17px;\n    margin-right: 1px;\n    cursor: pointer;\n    accent-color: #e6495c;\n}\n.kt-home.home-batch-mode .kt-home-select-chk { display: inline-block; }\n.kt-home.home-batch-mode .kt-row-del-btn { display: none; }\n.kt-home.home-batch-mode .kt-chat-row.batch-picked {\n    background: #fff3f5;\n    border-color: rgba(230, 73, 92, 0.48);\n    box-shadow: 0 2px 10px rgba(230, 73, 92, 0.12);\n}\nbody.dark-mode .kt-tab-batch-btn {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.18);\n    color: #eef1fa;\n}\nbody.dark-mode .kt-tab-batch-btn.active {\n    background: #FEE500;\n    color: #19170c;\n    border-color: #FEE500;\n}\nbody.dark-mode .kt-home-batch-bar {\n    background: rgba(52, 24, 34, 0.96);\n    border-bottom-color: rgba(255, 110, 130, 0.28);\n}\nbody.dark-mode .kt-home-batch-info { color: #ff9caa; }\nbody.dark-mode .kt-hb-btn {\n    background: #23293d;\n    border-color: #36405e;\n    color: #e2e8f6;\n}\nbody.dark-mode .kt-hb-btn.danger {\n    background: #d93f52;\n    border-color: #d93f52;\n    color: #fff;\n}\nbody.dark-mode .kt-home.home-batch-mode .kt-chat-row.batch-picked {\n    background: rgba(230, 73, 92, 0.16);\n    border-color: rgba(255, 110, 130, 0.55);\n}\n\n</style>\n</head>\n<body>\n<div class=\"s26-ultra\">\n    <div class=\"camera-hole\"></div>\n    <div class=\"status-bar\">\n        <div class=\"clock-container\"><span class=\"clock\">12:00:00</span></div>\n        <div class=\"status-right\">\n            <div class=\"signal-icon\"><span></span><span></span><span></span><span></span></div>\n            <span class=\"network-type\">6G+</span>\n            <div class=\"battery-wrap\"><span class=\"battery-text\">100%</span><div class=\"battery-icon\"><div class=\"battery-level\"></div></div></div>\n        </div>\n    </div>\n\n    <div class=\"screen-content\">\n        <!-- 桌面 -->\n        <div id=\"desktop-page\" class=\"app-page active\">\n            <div id=\"desktop-widgets\"></div>\n\n            <div class=\"desktop-lower\">\n                <div class=\"desktop-apps\">\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tq-page')\">\n                    <div class=\"app-badge\" id=\"badge-tq\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tq\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z\"/></svg></div>\n                    <div class=\"app-name\">Theqoo</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('kt-page')\">\n                    <div class=\"app-badge\" id=\"badge-kt\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-kt\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3c-5.5 0-10 3.58-10 8 0 2.86 1.88 5.37 4.71 6.78-.19.72-.71 2.62-.81 3.03-.13.52.19.51.4.37.17-.11 2.66-1.81 3.74-2.54.63.09 1.29.14 1.96.14 5.5 0 10-3.58 10-8s-4.5-8-10-8z\"/></svg></div>\n                    <div class=\"app-name\">KakaoTalk</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('pn-page')\">\n                    <div class=\"app-badge\" id=\"badge-pn\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-pn\"><span style=\"font-weight:900;font-style:italic;font-size:26px;\">P</span></div>\n                    <div class=\"app-name\">Pann</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('ins-page')\">\n                    <div class=\"app-badge\" id=\"badge-ins\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-ins\"><svg viewBox=\"0 0 24 24\"><path d=\"M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z\"/></svg></div>\n                    <div class=\"app-name\">Instagram</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tw-page')\">\n                    <div class=\"app-badge\" id=\"badge-tw\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tw\"><span style=\"font-size:24px;font-weight:800;\">𝕏</span></div>\n                    <div class=\"app-name\">X</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tk-page')\">\n                    <div class=\"app-badge\" id=\"badge-tk\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tk\"><svg viewBox=\"0 0 24 24\"><path d=\"M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z\"/></svg></div>\n                    <div class=\"app-name\">TikTok</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('yt-page')\">\n                    <div class=\"app-badge\" id=\"badge-yt\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-yt\"><svg viewBox=\"0 0 24 24\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg></div>\n                    <div class=\"app-name\">YouTube</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('settings-page')\">\n                    <div class=\"app-icon icon-set\"><svg viewBox=\"0 0 24 24\"><path d=\"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z\"/></svg></div>\n                    <div class=\"app-name\">设置</div>\n                </div>\n            </div>\n\n                <!-- 桌面快捷控制卡（默认收起为底栏胶囊，点按展开） -->\n                <div class=\"quick-control-card collapsed\" id=\"quick-control-card\">\n                    <div class=\"qc-dock-header\">\n                        <div class=\"qc-dock-toggle\" onclick=\"toggleControlCard()\">\n                            <span class=\"qc-dock-title\">🎛️ 控制台</span>\n                            <span class=\"qc-dock-pill-info\" id=\"qc-dock-pill-info\">暂无存档</span>\n                            <span class=\"qc-dock-chevron\">▴</span>\n                        </div>\n                        <div class=\"qc-dock-actions\">\n                            <button class=\"qc-theme-btn\" id=\"qc-theme-btn\" onclick=\"event.stopPropagation();toggleDarkMode()\" title=\"切换日间/夜间护眼模式\">🌙</button>\n                            <button class=\"qc-gen-btn\" id=\"qc-gen-btn\" onclick=\"event.stopPropagation();requestGenerateAll()\">✨ 生成本轮</button>\n                        </div>\n                    </div>\n\n                    <div class=\"qc-dock-body\">\n                        <div class=\"qc-status\" id=\"qc-status-text\">等待连接API...</div>\n                        <div id=\"qc-history-bar\" class=\"qc-history-bar\">\n                            <button class=\"cal-regen-btn qc-hist-btn\" id=\"btn-hist-prev\" onclick=\"switchHistoryRound(-1)\">‹ 上一轮</button>\n                            <span id=\"qc-history-label\">存档：暂无历史轮次</span>\n                            <button class=\"cal-regen-btn qc-hist-btn\" id=\"btn-hist-next\" onclick=\"switchHistoryRound(1)\">下一轮 ›</button>\n                        </div>\n                        <div class=\"qc-hist-manage-row\" id=\"qc-hist-manage-row\">\n                            <button class=\"qc-del-round-btn\" id=\"btn-hist-del\" onclick=\"deleteCurrentHistoryRound(false)\">🗑️ 删除当前轮</button>\n                            <button class=\"qc-reroll-round-btn\" id=\"btn-hist-reroll\" onclick=\"deleteCurrentHistoryRound(true)\">🔁 删掉本轮并重roll</button>\n                        </div>\n                        <div class=\"qc-mod-toggle-bar\" id=\"qc-mod-toggle-bar\" onclick=\"toggleModuleChipsCollapse()\">\n                            <span id=\"qc-mod-summary\">本轮生成模块（点击展开 · 已选 8/8）</span>\n                            <span class=\"qc-mod-arrow\" id=\"qc-mod-arrow\">▾</span>\n                        </div>\n                        <div class=\"qc-mod-collapse-body\" id=\"qc-mod-collapse-body\">\n                            <div class=\"qc-chips\" id=\"qc-module-chips\"></div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <!-- Theqoo -->\n        <div id=\"tq-page\" class=\"app-page\">\n            <div class=\"app-header theqoo-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tq-logo\">theqoo</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tq\" onclick=\"requestRegen('tq')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"theqoo-list\" class=\"forum-list\"></div>\n            <div id=\"theqoo-detail\" class=\"forum-detail\"></div>\n        </div>\n\n        <!-- KakaoTalk (K-POP 永久累积 · 自由美化 · 正文同步版) -->\n        <div id=\"kt-page\" class=\"app-page\">\n            <div class=\"kt-home\" id=\"kt-home\">\n                <div class=\"kt-home-header\">\n                    <div class=\"kt-home-top\">\n                        <div style=\"display:flex;align-items:center;gap:6px;\">\n                            <div class=\"kt-home-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                            <div class=\"kt-home-title\">KakaoTalk</div>\n                        </div>\n                        <div class=\"kt-top-btns\">\n                            <button class=\"kt-mini-hdr-btn\" id=\"btn-kt-sync-story\" onclick=\"requestSyncStoryToKKT()\" title=\"从正文选择楼层同步消息到 KKT\">📥 同步正文</button>\n                            <button class=\"kt-mini-hdr-btn\" id=\"regen-btn-kt\" onclick=\"requestRegen('kt')\" title=\"生成新一轮 KKT 追加对话\"><span class=\"regen-icon\">✨</span> 续写</button>\n                        </div>\n                    </div>\n                    <div class=\"kt-tabs\">\n                        <div class=\"kt-tab\" data-kt-tab=\"contacts\" onclick=\"switchKakaoTab('contacts')\">联系人</div>\n                        <div class=\"kt-tab active\" data-kt-tab=\"chats\" onclick=\"switchKakaoTab('chats')\">消息</div>\n                        <div class=\"kt-tab\" data-kt-tab=\"theme\" onclick=\"switchKakaoTab('theme')\">🎨 美化</div>\n                        <button type=\"button\" class=\"kt-tab-batch-btn\" id=\"btn-kt-home-batch\" onclick=\"toggleKtHomeBatchMode()\" title=\"多选删除或合并重复的联系人与群聊\">☑️ 多选</button>\n                    </div>\n                </div>\n                <div class=\"kt-home-batch-bar\" id=\"kt-home-batch-bar\">\n                    <span class=\"kt-home-batch-info\" id=\"kt-home-batch-info\">已选 0 项</span>\n                    <div class=\"kt-home-batch-btns\">\n                        <button type=\"button\" class=\"kt-hb-btn\" onclick=\"selectAllVisibleKtContacts(true)\">全选</button>\n                        <button type=\"button\" class=\"kt-hb-btn\" onclick=\"selectAllVisibleKtContacts(false)\">清空</button>\n                        <button type=\"button\" class=\"kt-hb-btn merge\" id=\"btn-kt-home-merge\" disabled onclick=\"mergeSelectedKtContacts()\" title=\"把多个重复联系人/群聊的消息合并到第一个选中项\">🔗 合并(0)</button>\n                        <button type=\"button\" class=\"kt-hb-btn danger\" id=\"btn-kt-home-del\" disabled onclick=\"deleteSelectedKtContacts()\">🗑️ 删除(0)</button>\n                    </div>\n                </div>\n\n                <div class=\"kt-home-body\">\n                    <div class=\"kt-tab-pane\" id=\"kt-pane-contacts\">\n                        <div class=\"kt-section-head\">\n                            <span id=\"kt-single-count-label\">👤 单人联系人 (0)</span>\n                            <button type=\"button\" class=\"kt-add-contact-btn\" onclick=\"promptCreateContact('single')\">+ 添加单人</button>\n                        </div>\n                        <div id=\"kt-contacts-single\"></div>\n                        <div class=\"kt-section-head\" style=\"margin-top:6px;\">\n                            <span id=\"kt-duo-count-label\">💬 双人私聊 (0)</span>\n                            <button type=\"button\" class=\"kt-add-contact-btn\" onclick=\"promptCreateContact('duo')\">+ 新建双人私聊</button>\n                        </div>\n                        <div id=\"kt-contacts-duo\"></div>\n                        <div class=\"kt-section-head\" style=\"margin-top:6px;\">\n                            <span id=\"kt-group-count-label\">👥 群聊列表 (0)</span>\n                            <button type=\"button\" class=\"kt-add-contact-btn\" onclick=\"promptCreateContact('group')\">+ 新建群聊</button>\n                        </div>\n                        <div id=\"kt-contacts-group\"></div>\n                    </div>\n\n                    <div class=\"kt-tab-pane active\" id=\"kt-pane-chats\">\n                        <div id=\"kakao-chat-list\"></div>\n                    </div>\n\n                    <div class=\"kt-tab-pane\" id=\"kt-pane-theme\">\n                        <div class=\"kt-theme-wrap\">\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\">\n                                    <span>💾 KKT 美化方案（仅作用于聊天框）</span>\n                                    <span id=\"kt-theme-profile-count\" class=\"set-accent-badge\">0 个方案</span>\n                                </div>\n                                <div class=\"set-field\">\n                                    <select class=\"set-select\" id=\"kt-theme-profile-select\" onchange=\"onSwitchKtThemeProfile()\">\n                                        <option value=\"\">-- 当前临时方案 / 选择已存方案 --</option>\n                                    </select>\n                                </div>\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"createKtThemeProfile()\">+ 存为新方案</button>\n                                    <button type=\"button\" class=\"set-btn primary\" onclick=\"updateKtThemeProfile()\">更新方案</button>\n                                </div>\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"renameKtThemeProfile()\">✏️ 重命名</button>\n                                    <button type=\"button\" class=\"set-btn danger\" onclick=\"deleteKtThemeProfile()\">删除方案</button>\n                                </div>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\"><span>🎨 预设聊天背景</span></div>\n                                <div class=\"kt-preset-grid\" id=\"kt-bg-presets\"></div>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\"><span>🌈 自定义聊天背景与字体</span></div>\n                                <div class=\"set-row\">\n                                    <div class=\"set-field\">\n                                        <span class=\"set-label\">渐变色 1</span>\n                                        <input type=\"color\" class=\"set-input\" style=\"height:34px;padding:2px;\" id=\"kt-bg-c1\" value=\"#B2C7D9\" onchange=\"onKtThemeInputChange()\">\n                                    </div>\n                                    <div class=\"set-field\">\n                                        <span class=\"set-label\">渐变色 2</span>\n                                        <input type=\"color\" class=\"set-input\" style=\"height:34px;padding:2px;\" id=\"kt-bg-c2\" value=\"#C6D8E8\" onchange=\"onKtThemeInputChange()\">\n                                    </div>\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">自定义聊天背景图链接（URL）</span>\n                                    <input type=\"text\" class=\"set-input\" id=\"kt-bg-url\" placeholder=\"https://...（留空则使用上方渐变）\" onchange=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"document.getElementById('kt-bg-file').click()\">📁 上传本地背景图</button>\n                                    <button type=\"button\" class=\"set-btn danger\" onclick=\"clearKtBgImage()\">清除背景图</button>\n                                    <input type=\"file\" id=\"kt-bg-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleKtBgUpload(this)\">\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">遮罩雾层透明度：<b id=\"kt-veil-val\">8%</b></span>\n                                    <input type=\"range\" min=\"0\" max=\"85\" value=\"8\" id=\"kt-bg-veil\" oninput=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">背景模糊度：<b id=\"kt-blur-val\">0px</b></span>\n                                    <input type=\"range\" min=\"0\" max=\"12\" value=\"0\" id=\"kt-bg-blur\" oninput=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">气泡字体缩放：<b id=\"kt-font-val\">13.5px</b></span>\n                                    <input type=\"range\" min=\"11\" max=\"17\" step=\"0.5\" value=\"13.5\" id=\"kt-font-size\" oninput=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-note\" id=\"kt-theme-status\">✨ 所有美化实时生效，背景、气泡造型与配色会随上方「KKT 美化方案」一起保存切换。</div>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\">\n                                    <span>💬 聊天气泡造型与颜色美化</span>\n                                    <span id=\"kt-bubble-badge\" class=\"set-accent-badge\">💛 经典可可</span>\n                                </div>\n                                <div class=\"kp-shape-grid\" id=\"kp-shape-grid\">\n                                    <button type=\"button\" class=\"kp-shape-btn active\" data-shape=\"classic\" onclick=\"selectKtBubbleShape('classic')\">💬 经典小尾巴</button>\n                                    <button type=\"button\" class=\"kp-shape-btn\" data-shape=\"pill\" onclick=\"selectKtBubbleShape('pill')\">🫧 柔和圆润</button>\n                                    <button type=\"button\" class=\"kp-shape-btn\" data-shape=\"glass\" onclick=\"selectKtBubbleShape('glass')\">✨ 轻透磨砂</button>\n                                </div>\n                                <div class=\"kt-bubble-preview-box\" id=\"kt-bubble-preview-box\">\n                                    <div class=\"kt-bp-row\"><span class=\"kt-bp-chip\" id=\"kt-bp-char\">对方 / 艺人气泡预览 ✨</span></div>\n                                    <div class=\"kt-bp-row\"><span class=\"kt-bp-chip\" id=\"kt-bp-other\">群聊其他成员气泡预览</span></div>\n                                    <div class=\"kt-bp-row me\"><span class=\"kt-bp-chip\" id=\"kt-bp-me\">我方 / 右侧气泡预览 💬</span></div>\n                                </div>\n                                <div class=\"kt-preset-grid\" id=\"kt-bubble-presets\"></div>\n                                <div class=\"kt-bubble-color-grid\">\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">我方/右侧气泡</span>\n                                        <input type=\"color\" id=\"kt-bub-me\" value=\"#FEE500\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">对方/主角气泡</span>\n                                        <input type=\"color\" id=\"kt-bub-char\" value=\"#FFFFFF\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">群聊其他气泡</span>\n                                        <input type=\"color\" id=\"kt-bub-other\" value=\"#F6F7F9\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                </div>\n                                <label class=\"set-switch-row\">\n                                    <span>根据气泡深浅自动适配文字颜色</span>\n                                    <input type=\"checkbox\" id=\"kt-bub-auto-text\" checked onchange=\"onKtBubbleColorInput(true)\">\n                                </label>\n                                <div class=\"kt-text-color-row\" id=\"kt-bub-text-colors-wrap\" style=\"display:none;\">\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">我方文字</span>\n                                        <input type=\"color\" id=\"kt-bub-me-fg\" value=\"#1f1f1f\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">对方文字</span>\n                                        <input type=\"color\" id=\"kt-bub-char-fg\" value=\"#1f1f1f\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">其他文字</span>\n                                        <input type=\"color\" id=\"kt-bub-other-fg\" value=\"#1f1f1f\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">气泡不透明度：<b id=\"kt-bub-op-val\">96%</b></span>\n                                    <input type=\"range\" min=\"60\" max=\"100\" step=\"1\" value=\"96\" id=\"kt-bub-opacity\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                </div>\n                                <button type=\"button\" class=\"set-btn\" onclick=\"resetKtBubbleColors()\">↺ 恢复经典可可黄白气泡</button>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\">\n                                    <span>👤 人物头像自定义（支持本地上传）</span>\n                                    <span id=\"kt-avatar-custom-count\" class=\"set-accent-badge\">已自定义 0 个</span>\n                                </div>\n                                <div class=\"set-note\" style=\"margin:0;\">\n                                    自动收录「我」、所有单人联系人以及群聊/双人私聊里出现过的全部 K-POP 艺人角色！上传后实时生效于消息气泡、列表与群成员栏（单人私聊点顶栏也可快捷换头像）。\n                                </div>\n                                <input type=\"file\" id=\"kt-avatar-file-input\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleKtAvatarFileSelected(this)\">\n                                <div class=\"kt-avatar-mgr-list\" id=\"kt-avatar-mgr-list\"></div>\n                                <button type=\"button\" class=\"set-btn\" onclick=\"promptAddCustomAvatarCharacter()\">+ 自定义其他角色头像</button>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"kt-detail\" id=\"kt-detail\">\n                <div class=\"kt-detail-header\">\n                    <div class=\"kt-detail-back\" onclick=\"closeKakaoChat()\">‹</div>\n                    <div class=\"kt-detail-title-wrap\" onclick=\"toggleKtMembersDrawer()\">\n                        <div class=\"kt-group-name\" id=\"kt-title\">Chat</div>\n                        <div class=\"kt-group-sub-row\">\n                            <span class=\"kt-member-toggle-chip\" id=\"kt-member-toggle-chip\">👥 成员 ▾</span>\n                            <div class=\"kt-group-sub\" id=\"kt-sub\"></div>\n                        </div>\n                    </div>\n                    <div class=\"kt-detail-actions\">\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" id=\"btn-kt-swap-duo\" style=\"display:none;\" onclick=\"swapDuoPerspective()\" title=\"切换左右气泡视角（互换两人左右位置）\">⇄</button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn primary\" id=\"btn-kt-single-gen\" onclick=\"requestSingleChatGenerate()\" title=\"只为当前对话单独生成后续消息\"><span class=\"regen-icon\">✨</span></button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" id=\"btn-kt-manage-msg\" onclick=\"toggleKtManageMode()\" title=\"管理消息：移动至其他对话、批量删除或清空\">✂️</button>\n                    </div>\n                </div>\n                <div class=\"kt-members-drawer\" id=\"kt-members-drawer\">\n                    <div class=\"kt-members-drawer-title\">\n                        <span id=\"kt-members-drawer-label\">群聊成员</span>\n                        <div style=\"display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end;\">\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" id=\"btn-kt-toggle-add-member\" onclick=\"toggleKtAddMemberPanel()\" title=\"添加新成员进群（含自己），下次续写即可发言\">+ 加成员</button>\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" id=\"btn-kt-rename-group\" onclick=\"promptRenameGroup()\" title=\"修改当前群聊名称\">🏷️ 改群名</button>\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" id=\"btn-kt-edit-group-count\" onclick=\"promptEditGroupTotalCount()\" title=\"设置大群总人数（成员栏只列重要角色）\">✏️ 改人数</button>\n                            <button type=\"button\" id=\"btn-kt-convert-duo\" style=\"display:none;border:1px solid rgba(122,98,198,0.35);background:rgba(132,102,214,0.12);color:#6550a8;border-radius:999px;padding:1px 8px;font-size:10px;font-weight:700;cursor:pointer;\" onclick=\"convertCurrentGroupToDuo()\">💬 转为双人私聊</button>\n                            <span style=\"cursor:pointer;opacity:0.7;\" onclick=\"toggleKtMembersDrawer(false)\">收起 ▴</span>\n                        </div>\n                    </div>\n                    <div class=\"kt-members-chips\" id=\"kt-members-chips\"></div>\n                    <div class=\"kt-add-member-panel\" id=\"kt-add-member-panel\">\n                        <div style=\"font-size:10.5px;color:#6c758f;font-weight:700;\">点击下方角色快速拉入本群，或手动输入名字：</div>\n                        <div class=\"kt-quick-pick-wrap\" id=\"kt-quick-pick-wrap\"></div>\n                        <div class=\"kt-add-member-row\">\n                            <input type=\"text\" class=\"kt-add-member-input\" id=\"kt-add-member-input\" placeholder=\"输入名字（多个用顿号/逗号分隔，如：EXO 世勋、BTS 柾国）\" onkeydown=\"if(event.key==='Enter'){event.preventDefault();addGroupMemberFromInput();}\">\n                            <button type=\"button\" class=\"kt-add-member-submit\" onclick=\"addGroupMemberFromInput()\">添加</button>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"kt-members-drawer\" id=\"kt-single-avatar-drawer\">\n                    <div class=\"kt-members-drawer-title\">\n                        <span id=\"kt-single-av-title\">单人资料与头像</span>\n                        <div style=\"display:flex;align-items:center;gap:5px;\">\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" onclick=\"promptRenameSingleContact()\" title=\"修改该人物的名称（同时自动修正聊天内旧气泡错名）\">✏️ 改名字</button>\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" onclick=\"promptEditSingleContactSub()\" title=\"修改人物备注/简介\">📝 改备注</button>\n                            <span style=\"cursor:pointer;opacity:0.7;\" onclick=\"toggleKtMembersDrawer(false)\">收起 ▴</span>\n                        </div>\n                    </div>\n                    <div class=\"kt-single-av-bar\">\n                        <div class=\"kt-single-av-preview\" id=\"kt-single-av-preview\"></div>\n                        <div style=\"display:flex;flex-wrap:wrap;gap:5px;flex:1;\">\n                            <button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"triggerActiveSingleAvatarUpload()\">📷 换TA头像</button>\n                            <button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"promptActiveSingleAvatarUrl()\">🔗 网址</button>\n                            <button type=\"button\" class=\"kt-avatar-mini-btn danger\" id=\"btn-kt-single-av-reset\" style=\"display:none;\" onclick=\"resetActiveSingleAvatar()\">↺ 还原</button>\n                            <button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"triggerKtAvatarUpload('__USER__', '我')\">📷 换我的头像</button>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"kt-edit-banner\" id=\"kt-edit-banner\">\n                    <span id=\"kt-edit-banner-text\">点 ↪ 移动 / ✕ 删除 / 勾选批量操作</span>\n                    <div style=\"display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;\" id=\"kt-edit-banner-btns\">\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" id=\"btn-kt-batch-move\" style=\"display:none;background:#5b3cc4;color:#fff;border-color:#5b3cc4;\" onclick=\"openMoveSelectedMsgsModal()\">↪ 移走(0)</button>\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" id=\"btn-kt-batch-del\" style=\"display:none;background:#e6495c;color:#fff;border-color:#e6495c;\" onclick=\"deleteSelectedKtMsgs()\">🗑️ 删除(0)</button>\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" onclick=\"clearCurrentChatMessages()\">清空</button>\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" style=\"color:#5b3cc4;border-color:#cbd3e3;\" onclick=\"toggleKtManageMode(false)\">完成</button>\n                    </div>\n                </div>\n                <div class=\"kt-chat-stage\">\n                    <div class=\"kt-chat-bg-layer\" id=\"kt-chat-bg-layer\"></div>\n                    <div class=\"kt-chat-bg-veil\" id=\"kt-chat-bg-veil\"></div>\n                    <div class=\"kt-chat-area kp-style-classic\" id=\"kakao-chat\"></div>\n                </div>\n                <div class=\"kt-typing-bar\" id=\"kt-typing-bar\">\n                    <span class=\"kt-typing-dots\"><i></i><i></i><i></i></span>\n                    <span id=\"kt-typing-text\">对方正在输入...</span>\n                </div>\n                <div class=\"kt-composer-drawer\" id=\"kt-rich-drawer\">\n                    <div class=\"kt-rich-grid\">\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('photo')\"><span class=\"kt-rich-ico\">🖼️</span><span>照片</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('voice')\"><span class=\"kt-rich-ico\">🎙️</span><span>语音</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('location')\"><span class=\"kt-rich-ico\">📍</span><span>定位</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('transfer')\"><span class=\"kt-rich-ico\">💸</span><span>转账</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('quote')\"><span class=\"kt-rich-ico\">↩️</span><span>引用</span></button>\n                    </div>\n                    <div class=\"kt-rich-hint\">发送后会先上屏（暂不触发回复），可继续发文字/表情，最后点右下角纸飞机让对方回复</div>\n                </div>\n                <div class=\"kt-composer-drawer\" id=\"kt-sticker-drawer\">\n                    <div class=\"kt-stk-tabs\" id=\"kt-stk-tabs\"></div>\n                    <div class=\"kt-stk-grid\" id=\"kt-stk-grid\"></div>\n                </div>\n                <div class=\"kt-input-area\">\n                    <button type=\"button\" class=\"kt-tool-btn\" id=\"kt-btn-rich-drawer\" onclick=\"toggleKtComposerDrawer('rich')\" title=\"发送照片、语音、定位、转账、引用回复\">＋</button>\n                    <button type=\"button\" class=\"kt-tool-btn\" id=\"kt-btn-sticker-drawer\" onclick=\"toggleKtComposerDrawer('sticker')\" title=\"发送表情包\">☺</button>\n                    <input type=\"text\" id=\"kt-input\" class=\"kt-input\" placeholder=\"点 ↵ 连发上屏 · 点纸飞机让对方回复\">\n                    <button type=\"button\" class=\"kt-stage-btn\" id=\"kt-stage-btn\" onclick=\"stageKTMessage()\" title=\"仅发到屏幕（暂不触发对面回复，方便连发多句）\">\n                        <svg viewBox=\"0 0 24 24\"><polyline points=\"9 10 4 15 9 20\"></polyline><path d=\"M20 4v7a4 4 0 0 1-4 4H4\"></path></svg>\n                    </button>\n                    <button type=\"button\" class=\"kt-send-btn\" id=\"kt-send-btn\" onclick=\"triggerKTReply()\" title=\"确认发送并让对方回复\">\n                        <span class=\"kt-send-icon\" id=\"kt-send-icon\">\n                            <svg viewBox=\"0 0 24 24\"><path d=\"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z\"/></svg>\n                        </span>\n                    </button>\n                </div>\n            </div>\n\n            <!-- 富媒体消息编辑弹窗（照片/语音/定位/转账/引用） -->\n            <div class=\"kt-move-overlay\" id=\"kt-rich-modal\" onclick=\"if(event.target===this)closeKtRichModal()\">\n                <div class=\"kt-move-box\">\n                    <div class=\"kt-move-head\">\n                        <span id=\"kt-rich-modal-title\">🖼️ 发送照片</span>\n                        <button type=\"button\" class=\"kt-move-close\" onclick=\"closeKtRichModal()\">✕</button>\n                    </div>\n                    <div class=\"kt-rich-form-body\" id=\"kt-rich-form-body\"></div>\n                    <div class=\"kt-move-foot\">\n                        <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"submitKtRichMessage(false)\">↵ 仅上屏(可连发)</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn primary\" onclick=\"submitKtRichMessage(true)\">✈ 发送并触发回复</button>\n                    </div>\n                </div>\n            </div>\n\n            <!-- 移动消息到其他联系人/群聊弹窗 -->\n            <div class=\"kt-move-overlay\" id=\"kt-move-modal\" onclick=\"if(event.target===this)closeKtMoveModal()\">\n                <div class=\"kt-move-box\">\n                    <div class=\"kt-move-head\">\n                        <span id=\"kt-move-title\">↪ 移动消息到其他对话</span>\n                        <button type=\"button\" class=\"kt-move-close\" onclick=\"closeKtMoveModal()\">✕</button>\n                    </div>\n                    <div class=\"kt-move-preview\" id=\"kt-move-preview\"></div>\n                    <div class=\"kt-move-list\" id=\"kt-move-list\"></div>\n                    <div class=\"kt-move-foot\">\n                        <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"movePendingMsgsToNewContact('single')\">+ 单人</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn primary\" onclick=\"movePendingMsgsToNewContact('duo')\">+ 双人私聊</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"movePendingMsgsToNewContact('group')\">+ 群聊</button>\n                    </div>\n                </div>\n            </div>\n\n            <!-- 选择正文楼层同步弹窗 -->\n            <div class=\"kt-move-overlay\" id=\"kt-sync-modal\" onclick=\"if(event.target===this)closeKtSyncFloorModal()\">\n                <div class=\"kt-move-box\">\n                    <div class=\"kt-move-head\">\n                        <span id=\"kt-sync-modal-title\">📥 选择要同步的正文楼层</span>\n                        <button type=\"button\" class=\"kt-move-close\" onclick=\"closeKtSyncFloorModal()\">✕</button>\n                    </div>\n                    <div class=\"kt-sync-toolbar\">\n                        <label class=\"kt-sync-filter-lbl\">\n                            <input type=\"checkbox\" id=\"kt-sync-only-bubbles\" checked onchange=\"renderKtSyncFloorList()\">\n                            <span>仅看含气泡楼层</span>\n                        </label>\n                        <div class=\"kt-sync-mini-btns\">\n                            <button type=\"button\" class=\"kt-sync-mini-btn\" onclick=\"selectAllVisibleSyncFloors(true)\">全选</button>\n                            <button type=\"button\" class=\"kt-sync-mini-btn\" onclick=\"selectAllVisibleSyncFloors(false)\">清空</button>\n                            <button type=\"button\" class=\"kt-sync-mini-btn\" onclick=\"quickSyncLatestFloors()\">⚡ 仅最新</button>\n                        </div>\n                    </div>\n                    <div class=\"kt-move-list\" id=\"kt-sync-floor-list\">\n                        <div class=\"kt-list-empty\" style=\"padding:24px 12px;\">正在读取当前对话全部楼层...</div>\n                    </div>\n                    <label class=\"kt-sync-force-bar\">\n                        <input type=\"checkbox\" id=\"kt-sync-force-resync\" checked>\n                        <span>找回误删消息（忽略删除记录，强制重新同步所选楼层）</span>\n                    </label>\n                    <div class=\"kt-move-foot\">\n                        <button type=\"button\" class=\"kt-move-foot-btn primary\" id=\"btn-kt-sync-confirm\" onclick=\"confirmSyncSelectedFloors()\">📥 同步已选楼层 (0)</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn\" style=\"flex:0 0 auto;padding:7px 14px;\" onclick=\"closeKtSyncFloorModal()\">取消</button>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <!-- Pann -->\n        <div id=\"pn-page\" class=\"app-page\">\n            <div class=\"app-header pann-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"pn-logo\">Pann <span class=\"pn-sub\">네이트판</span></div>\n                <button class=\"nav-regen\" id=\"regen-btn-pn\" onclick=\"requestRegen('pn')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"pann-list\" class=\"forum-list\"></div>\n            <div id=\"pann-detail\" class=\"forum-detail\"></div>\n        </div>\n\n        <!-- Instagram -->\n        <div id=\"ins-page\" class=\"app-page\">\n            <div class=\"ins-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"ins-logo\">Instagram</div>\n                <button class=\"nav-regen\" id=\"regen-btn-ins\" onclick=\"requestRegen('ins')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"ins-feed\"></div>\n        </div>\n\n        <!-- X / Twitter -->\n        <div id=\"tw-page\" class=\"app-page\">\n            <div class=\"tw-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tw-logo\">𝕏</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tw\" onclick=\"requestRegen('tw')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"tw-feed\" class=\"forum-list\"></div>\n            <div id=\"tw-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- TikTok -->\n        <div id=\"tk-page\" class=\"app-page\">\n            <div class=\"tk-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tk-logo\">TikTok</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tk\" onclick=\"requestRegen('tk')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"tk-feed\" class=\"forum-list tk-feed\"></div>\n            <div id=\"tk-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- YouTube -->\n        <div id=\"yt-page\" class=\"app-page\">\n            <div class=\"yt-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"yt-logo\">YouTube</div>\n                <button class=\"nav-regen\" id=\"regen-btn-yt\" onclick=\"requestRegen('yt')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"yt-feed\" class=\"forum-list\"></div>\n            <div id=\"yt-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- 设置 App -->\n        <div id=\"settings-page\" class=\"app-page\">\n            <div class=\"app-header set-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div style=\"font-size:15.5px;font-weight:800;\">⚙️ 小手机设置中心</div>\n            </div>\n\n            <div class=\"set-tabs\">\n                <button class=\"set-tab-btn active\" data-tab=\"tab-api\" onclick=\"switchSettingsTab('tab-api')\">🔌 API连接</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-theme\" onclick=\"switchSettingsTab('tab-theme')\">🎨 界面美化</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-emoji\" onclick=\"switchSettingsTab('tab-emoji')\">😊 表情包</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-modules\" onclick=\"switchSettingsTab('tab-modules')\">📱 模块与记忆</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-rule\" onclick=\"switchSettingsTab('tab-rule')\">📜 规范</button>\n            </div>\n\n            <div class=\"set-body\">\n                <!-- 分类 1: API 连接 -->\n                <div id=\"tab-api\" class=\"set-tab-panel active\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>💾 API 方案预设（一键切换）</span>\n                            <span id=\"api-profile-count\" class=\"set-accent-badge\">0 个已存方案</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <select class=\"set-select\" id=\"cfg-api-profile-select\" onchange=\"onSwitchApiProfile()\">\n                                <option value=\"\">-- 选择已保存的 API 方案 --</option>\n                            </select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createApiProfile()\">+ 存为新方案</button>\n                            <button class=\"set-btn primary\" onclick=\"updateCurrentApiProfile()\">更新方案</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"renameCurrentApiProfile()\">✏️ 重命名</button>\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentApiProfile()\">删除方案</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔌 接口模式与连接</span>\n                            <span id=\"api-test-badge\" class=\"set-accent-badge\">未测试</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>主 API 回复后自动生成小手机</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-gen\" checked>\n                        </label>\n                        <label class=\"set-switch-row\">\n                            <span>启用流式传输（stream: true，防 Cloudflare 524 超时）</span>\n                            <input type=\"checkbox\" id=\"cfg-enable-stream\" checked>\n                        </label>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">接口来源模式</span>\n                            <select class=\"set-select\" id=\"cfg-api-mode\" onchange=\"onChangeApiMode()\">\n                                <option value=\"custom\">独立副 API（自己填地址和密钥）</option>\n                                <option value=\"st_follow\">跟随酒馆主连接（复用地址密钥，自选副模型）</option>\n                            </select>\n                        </div>\n\n                        <div id=\"api-custom-fields\" style=\"display:flex;flex-direction:column;gap:10px;\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">API Base URL</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-base-url\" placeholder=\"https://api.openai.com/v1\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">API Key（可选，仅保存在本地）</span>\n                                <div class=\"set-row\">\n                                    <input type=\"password\" class=\"set-input\" id=\"cfg-api-key\" placeholder=\"sk-...（无需密钥可留空）\">\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;\" onclick=\"toggleKeyVis()\">👁</button>\n                                </div>\n                            </div>\n                            <label class=\"set-switch-row\">\n                                <span>通过酒馆后端转发（解决局域网/反代 Failed to fetch）</span>\n                                <input type=\"checkbox\" id=\"cfg-use-st-proxy\" checked>\n                            </label>\n                        </div>\n\n                        <div id=\"api-st-follow-note\" class=\"set-note\" style=\"display:none;\">\n                            🌸 <b>跟随酒馆模式</b>：自动复用你当前酒馆 Chat Completion 配置的接口地址与 API Key，无需重复填写；只需在下方拉取或输入你想用来生成小手机的模型名。\n                        </div>\n\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">副模型名称（可拉取或手动输入）</span>\n                            <div class=\"set-row\">\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-model\" placeholder=\"gpt-4o-mini / gemini-2.5-flash\">\n                                <button class=\"set-btn\" style=\"flex:0 0 auto;\" id=\"btn-fetch-models\" onclick=\"fetchModels()\">拉取模型</button>\n                            </div>\n                            <select class=\"set-select\" id=\"cfg-model-select\" style=\"margin-top:5px;\" onchange=\"onSelectModel()\">\n                                <option value=\"\">-- 点击上方“拉取模型”获取列表 --</option>\n                            </select>\n                        </div>\n\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">Temperature</span>\n                                <input type=\"number\" step=\"0.05\" min=\"0\" max=\"2\" class=\"set-input\" id=\"cfg-temp\" value=\"0.85\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">最大输出(≤65536)</span>\n                                <input type=\"number\" step=\"512\" min=\"1024\" max=\"65536\" class=\"set-input\" id=\"cfg-max-tokens\" value=\"16384\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">读取近期楼数</span>\n                                <input type=\"number\" min=\"1\" max=\"8\" class=\"set-input\" id=\"cfg-recent-floors\" value=\"2\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"testApi()\">测试连接</button>\n                            <button class=\"set-btn primary\" onclick=\"saveSettingsFromUI()\">保存设置</button>\n                        </div>\n                        <div class=\"set-note\" id=\"api-status-msg\">配置完成后，主 API 只需专心写小说正文，小手机由指定模型独立生成。</div>\n                    </div>\n                </div>\n\n                <!-- 分类 2: 界面美化（美化方案 + 夜间模式 + 机身顶栏/边框 + 壁纸 + 字体） -->\n                <div id=\"tab-theme\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>💾 我的美化方案（一键切换）</span>\n                            <span id=\"theme-profile-count\" class=\"set-accent-badge\">0 个已存方案</span>\n                        </div>\n                        <div class=\"set-note\">可将当前<b>顶栏配色/透明度、横线、边框色、日历点缀色、桌面壁纸、网页字体与昼夜模式</b>打包存为自己的专属方案，随时一键切换（不动任何 App 原生样式）。</div>\n                        <div class=\"set-field\">\n                            <select class=\"set-select\" id=\"cfg-theme-profile-select\" onchange=\"onSwitchThemeProfile()\">\n                                <option value=\"\">-- 当前临时美化 / 选择已存方案 --</option>\n                            </select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createThemeProfile()\">+ 存为新方案</button>\n                            <button class=\"set-btn primary\" onclick=\"updateCurrentThemeProfile()\">更新方案</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"renameCurrentThemeProfile()\">✏️ 重命名</button>\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentThemeProfile()\">删除方案</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🌙 显示主题模式</span>\n                            <span id=\"theme-mode-badge\" class=\"set-accent-badge\">🌸 日间樱花模式</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>开启夜间护眼模式（深色界面）</span>\n                            <input type=\"checkbox\" id=\"cfg-dark-mode\" onchange=\"toggleDarkMode(this.checked)\">\n                        </label>\n                        <div class=\"set-note\">采用低眩光暮夜深灰蓝配色，并自动为桌面壁纸叠加柔和夜色滤镜，夜晚使用更护眼；也可直接在桌面快捷栏点 🌙/☀️ 一键切换。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📱 机身顶栏、横线与边框配色</span>\n                            <span id=\"shell-theme-badge\" class=\"set-accent-badge\">🌸 默认樱花极光</span>\n                        </div>\n                        <div class=\"set-note\">仅自定义<b>顶部状态栏背景/透明度</b>、<b>顶栏与壁纸间的横线</b>以及<b>手机外边框</b>，所有 App 样式及昼夜模式保持原样不变。</div>\n                        <div class=\"shell-preset-grid\" id=\"shell-preset-grid\"></div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏填充方式</span>\n                                <select class=\"set-select\" id=\"cfg-shell-fill-type\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"gradient\">双色渐变</option>\n                                    <option value=\"solid\">纯色</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏文字图标色</span>\n                                <select class=\"set-select\" id=\"cfg-shell-fg-mode\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"auto\">自动适配深浅</option>\n                                    <option value=\"light\">纯白文字</option>\n                                    <option value=\"dark\">深色文字</option>\n                                </select>\n                            </div>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">顶栏背景透明度（0% 完全透明全露壁纸 · 100% 不透明）</span>\n                            <div class=\"shell-range-row\">\n                                <input type=\"range\" class=\"shell-range-input\" id=\"cfg-shell-opacity\" min=\"0\" max=\"100\" step=\"5\" value=\"92\" oninput=\"onShellColorInputChange()\">\n                                <span class=\"shell-range-val\" id=\"val-shell-opacity\">92%</span>\n                            </div>\n                        </div>\n                        <div class=\"shell-color-row\">\n                            <div class=\"shell-color-box\">\n                                <span class=\"set-label\" id=\"lbl-shell-c1\">顶栏渐变起色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-c1\" value=\"#ffb7c5\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                            <div class=\"shell-color-box\" id=\"wrap-shell-c2\">\n                                <span class=\"set-label\">顶栏渐变副色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-c2\" value=\"#a2c2ff\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                            <div class=\"shell-color-box\">\n                                <span class=\"set-label\">手机边框色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-border\" value=\"#f2e1e4\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏与壁纸中间横线</span>\n                                <select class=\"set-select\" id=\"cfg-shell-divider-mode\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"default\">默认半透细线</option>\n                                    <option value=\"transparent\">完全透明（无横线）</option>\n                                    <option value=\"custom\">自定义横线颜色</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\" id=\"wrap-shell-divider-color\" style=\"flex:0 0 96px;\">\n                                <span class=\"set-label\">横线颜色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-divider-color\" value=\"#ffffff\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"saveShellTheme()\">保存机身配色</button>\n                            <button class=\"set-btn\" onclick=\"resetShellTheme()\">恢复默认樱花极光</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📅 桌面「日程与备忘」点缀色</span>\n                            <span id=\"cal-accent-badge\" class=\"set-accent-badge\">默认红</span>\n                        </div>\n                        <div class=\"set-note\">自定义桌面日历卡片中的<b>「日程与备忘」标题与图标</b>、<b>三条日程左侧竖线</b>以及<b>右上角「刷新」按钮</b>颜色（可随「我的美化方案」一起保存切换）。</div>\n                        <div class=\"cal-swatch-grid\" id=\"cal-swatch-grid\"></div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\" style=\"flex:0 0 108px;\">\n                                <span class=\"set-label\">自由取色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-cal-accent-color\" value=\"#ff3b30\" oninput=\"onCalAccentInput(false)\" onchange=\"onCalAccentInput(true)\">\n                            </div>\n                            <div class=\"set-field\" style=\"justify-content:flex-end;\">\n                                <span class=\"set-label\">&nbsp;</span>\n                                <button class=\"set-btn\" onclick=\"resetCalAccentColor()\">恢复默认红</button>\n                            </div>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🖼️ 桌面壁纸设置</span>\n                            <span id=\"wp-active-badge\" class=\"set-accent-badge\">默认樱花壁纸</span>\n                        </div>\n                        <div class=\"wp-preview-box\" id=\"wp-preview-box\">\n                            <span class=\"wp-preview-tag\">当前桌面壁纸预览</span>\n                        </div>\n                        <div class=\"set-row\">\n                            <input type=\"file\" id=\"cfg-wp-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleWallpaperFileUpload(this)\">\n                            <button class=\"set-btn pink\" onclick=\"document.getElementById('cfg-wp-file').click()\">📷 上传手机相册图片</button>\n                            <button class=\"set-btn\" onclick=\"resetWallpaper()\">恢复默认壁纸</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">或输入图床图片链接（URL）</span>\n                            <div class=\"set-row\">\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-wp-url\" placeholder=\"https://.../wallpaper.jpg\">\n                                <button class=\"set-btn primary\" style=\"flex:0 0 auto;\" onclick=\"applyWallpaperUrl()\">应用链接</button>\n                            </div>\n                        </div>\n                        <div class=\"set-note\" id=\"wp-status-msg\">本地上传图片会自动高清压缩保存在浏览器本地数据库，不占主 API 上下文。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔤 手机自定义网页字体</span>\n                            <span id=\"font-active-badge\" class=\"set-accent-badge\">默认字体</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">字体 CSS 网址（或直接粘贴整段 @import 代码）</span>\n                            <input type=\"text\" class=\"set-input\" id=\"cfg-font-url\" placeholder=\"https://fontsapi.zeoseven.com/285/main/result.css\">\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">字体名称（可留空自动识别）</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-font-family\" placeholder=\"例如：Noto Serif CJK\">\n                            </div>\n                            <div class=\"set-field\" style=\"flex:0 0 110px;\">\n                                <span class=\"set-label\">字重</span>\n                                <select class=\"set-select\" id=\"cfg-font-weight\">\n                                    <option value=\"normal\">常规 (normal)</option>\n                                    <option value=\"300\">细体 (300)</option>\n                                    <option value=\"500\">中等 (500)</option>\n                                    <option value=\"600\">偏粗 (600)</option>\n                                    <option value=\"bold\">粗体 (bold)</option>\n                                </select>\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"applyAndSaveFont()\">应用并保存字体</button>\n                            <button class=\"set-btn\" onclick=\"resetPhoneFont()\">恢复默认字体</button>\n                        </div>\n                        <div class=\"set-note\" id=\"font-status-msg\">支持 ZeoSeven / Google Fonts 等网页字体链接；直接粘贴网址点击应用即可生效。</div>\n                    </div>\n                </div>\n\n                <!-- 分类 3: 表情包库（默认收起分组，支持点开查看 & 批量选中移动分组） -->\n                <div id=\"tab-emoji\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📁 表情包分组与启用控制</span>\n                            <span id=\"sticker-active-total-badge\" class=\"set-accent-badge\">本轮生效 40 个</span>\n                        </div>\n                        <div class=\"set-note\">\n                            💡 点击下方任意分组胶囊即可<b>展开查看该组表情</b>（再点一次可收起）；只有「已启用分组」且「左上角打勾 ✓」的表情包才会发给 AI。\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('all')\">全部启用</button>\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('custom_only')\">仅用自添</button>\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('builtin_only')\">仅用内置</button>\n                        </div>\n\n                        <div class=\"stk-group-bar\" id=\"stk-group-bar\"></div>\n\n                        <div id=\"stk-expanded-area\" style=\"display:none;flex-direction:column;gap:8px;\">\n                            <div class=\"stk-group-ctrl-box\" id=\"stk-group-ctrl-box\">\n                                <label class=\"set-switch-row\">\n                                    <span id=\"stk-cur-group-label\">本轮生成启用此分组</span>\n                                    <input type=\"checkbox\" id=\"cfg-cur-group-enabled\" checked onchange=\"toggleCurrentGroupEnabled(this.checked)\">\n                                </label>\n                                <div class=\"set-row\">\n                                    <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"renameCurrentStickerGroup()\">✏️ 重命名</button>\n                                    <button class=\"set-btn pink\" id=\"btn-toggle-batch-move\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"toggleStickerBatchMode()\">☑️ 多选移动分组</button>\n                                    <button class=\"set-btn danger\" id=\"btn-del-stk-group\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"deleteCurrentStickerGroup()\">🗑️ 删组</button>\n                                </div>\n                            </div>\n\n                            <div class=\"stk-batch-bar\" id=\"stk-batch-bar\" style=\"display:none;\">\n                                <div class=\"set-row\" style=\"justify-content:space-between;\">\n                                    <span id=\"stk-batch-count-label\" style=\"font-size:11.5px;font-weight:700;\">已选中 0 个表情（点击下方卡片选中）</span>\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;padding:3px 8px;font-size:10.5px;\" onclick=\"selectAllInCurrentGroup()\">全选本组</button>\n                                </div>\n                                <div class=\"set-row\">\n                                    <select class=\"set-select\" id=\"cfg-batch-move-target\" style=\"padding:6px 8px;font-size:11.5px;\"></select>\n                                    <button class=\"set-btn primary\" style=\"flex:0 0 auto;padding:6px 10px;font-size:11.5px;\" onclick=\"executeBatchMoveStickers()\">确认移动</button>\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;padding:6px 8px;font-size:11.5px;\" onclick=\"toggleStickerBatchMode(false)\">完成</button>\n                                </div>\n                            </div>\n\n                            <div class=\"set-card-title\" style=\"margin-top:2px;\">\n                                <span id=\"custom-stk-grid-title\">分组内的表情包</span>\n                                <div style=\"display:flex;gap:5px;\">\n                                    <button class=\"set-btn danger\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"clearCustomStickers()\">清空本组</button>\n                                    <button class=\"set-btn\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"collapseStickerGroup()\">收起 ▲</button>\n                                </div>\n                            </div>\n                            <div class=\"sticker-grid\" id=\"custom-sticker-grid\"></div>\n                        </div>\n\n                        <div class=\"stk-collapsed-hint\" id=\"stk-collapsed-hint\">\n                            📂 表情包列表默认已收起，点击上方任意<b>分组名称</b>即可展开查看、勾选或移动分组\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>➕ 添加新表情包到分组</span>\n                            <span id=\"sticker-count-badge\" class=\"set-accent-badge\">已自添 0 个</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">添加到目标分组</span>\n                            <div class=\"set-row\">\n                                <select class=\"set-select\" id=\"cfg-stk-target-group\"></select>\n                                <button class=\"set-btn\" style=\"flex:0 0 auto;\" onclick=\"createStickerGroup()\">+ 新建分组</button>\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">表情描述（AI靠它选图）</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-stk-name\" placeholder=\"例如：小猫比心\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">图片ID 或 完整图片网址</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-stk-src\" placeholder=\"https://... 或 rpWLvR1r/xxx.jpg\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"addCustomStickerByUrl()\">+ 添加网址/ID</button>\n                            <input type=\"file\" id=\"cfg-stk-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleStickerFileUpload(this)\">\n                            <button class=\"set-btn pink\" onclick=\"document.getElementById('cfg-stk-file').click()\">📷 上传本地表情图</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">批量粘贴导入到上方所选分组（每行一条：描述:图片ID或网址）</span>\n                            <textarea class=\"set-textarea\" style=\"min-height:72px;\" id=\"cfg-stk-batch\" placeholder=\"开心转圈:https://example.com/1.gif&#10;委屈巴巴:rpWLvR1r/2.jpg\"></textarea>\n                            <button class=\"set-btn\" style=\"margin-top:4px;\" onclick=\"batchImportStickers()\">批量导入到所选分组</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📦 内置表情包分组（共 40 个）</span>\n                            <div style=\"display:flex;align-items:center;gap:6px;\">\n                                <span id=\"builtin-active-badge\" class=\"set-accent-badge\">已选 40/40</span>\n                                <button class=\"set-btn\" id=\"btn-toggle-builtin-collapse\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"toggleBuiltinGridCollapse()\">展开预览 ▾</button>\n                            </div>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>本轮生成启用内置表情包分组</span>\n                            <input type=\"checkbox\" id=\"cfg-enable-builtin-stickers\" checked onchange=\"toggleBuiltinStickers(this.checked)\">\n                        </label>\n                        <div class=\"sticker-grid\" id=\"builtin-sticker-grid\" style=\"display:none;\"></div>\n                    </div>\n                </div>\n\n                <!-- 分类 4: 每轮模块与记忆状态 -->\n                <div id=\"tab-modules\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📱 每轮生成模块选择</span>\n                            <div style=\"display:flex;gap:5px;\">\n                                <button class=\"set-btn\" style=\"padding:3px 7px;font-size:10.5px;\" onclick=\"setPresetModules('all')\">全选</button>\n                                <button class=\"set-btn\" style=\"padding:3px 7px;font-size:10.5px;\" onclick=\"setPresetModules('five')\">五项基础</button>\n                            </div>\n                        </div>\n                        <div class=\"set-mod-grid\" id=\"set-mod-grid\"></div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔗 上一轮手机内容继承与防重</span>\n                            <span id=\"cont-mode-badge\" class=\"set-accent-badge\">已开启</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>生成时发送上一轮手机参考（关闭则完全不发）</span>\n                            <input type=\"checkbox\" id=\"cfg-cont-enabled\" checked onchange=\"saveContinuitySettings()\">\n                        </label>\n                        <div id=\"cfg-cont-sub-options\" style=\"display:flex;flex-direction:column;gap:8px;\">\n                            <label class=\"set-switch-row\">\n                                <span>发送已发内容防重清单（重点防 YT/论坛/KKT 重复）</span>\n                                <input type=\"checkbox\" id=\"cfg-cont-antirepeat\" checked onchange=\"saveContinuitySettings()\">\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">KakaoTalk 群聊默认继承方式</span>\n                                <select class=\"set-select\" id=\"cfg-cont-kkt-mode\" onchange=\"saveContinuitySettings()\">\n                                    <option value=\"auto\">智能延续（AI自选1~2个旧群推进，其余换新）</option>\n                                    <option value=\"selected_only\">仅延续我手动勾选的群聊（未勾则全部换新）</option>\n                                    <option value=\"none\">每次全部换新群聊（不强制继承旧群）</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">⭐ 常驻追踪的 Ins / X 粉丝站子或账号（选填，逗号或换行分隔）</span>\n                                <textarea class=\"set-input\" id=\"cfg-cont-tracked\" rows=\"2\" style=\"resize:vertical;line-height:1.45;\" placeholder=\"例如：peach_archive, 站姐小桃&#10;填在这里的 Ins / X 账号每轮会自动带入上轮动态保持连续性（自动生成也生效）\" onchange=\"saveContinuitySettings()\"></textarea>\n                            </div>\n                        </div>\n                        <div class=\"set-note\">💡 手动点击「生成本轮 / 重roll / 单App重生成」时，弹窗内还可以临时逐条勾选这一轮要保留的 KKT 群聊与要延续的 Ins / X 站子动态，或一键关闭本轮发送。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔄 正文气泡同步与删楼保护</span>\n                            <span id=\"story-sync-mode-badge\" class=\"set-accent-badge\">自动同步·删楼清理</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>正文生成后自动同步气泡到 KakaoTalk</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-sync-story\" checked onchange=\"saveStorySyncSettings()\">\n                        </label>\n                        <label class=\"set-switch-row\">\n                            <span>正文删楼 / 换页(Swipe) 时自动撤回废楼层气泡</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-prune-story\" checked onchange=\"saveStorySyncSettings()\">\n                        </label>\n                        <button type=\"button\" class=\"set-btn\" onclick=\"requestManualPruneDeletedStoryBubbles()\">🧹 立即核对并清理已删楼层残留气泡</button>\n                        <div class=\"set-note\" id=\"story-sync-status-note\">\n                            💡 适配 K-POP 正文气泡规范（自动跳过应用推送通知，仅保留聊天消息与加好友/拉黑等系统提示）。删楼或换页时自动撤回废楼层气泡；手动挪动过的消息永久锁定归属；小手机手发与副 API 续写 100% 受保护。\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\"><span>🧠 记忆与人设注入状态</span></div>\n                        <label class=\"set-switch-row\">\n                            <span>每轮注入用户人设（Persona）</span>\n                            <input type=\"checkbox\" id=\"cfg-inject-persona\" checked onchange=\"toggleInjectPersona(this.checked)\">\n                        </label>\n                        <label class=\"set-switch-row\" id=\"cfg-custom-persona-row\">\n                            <span>使用小手机本地编辑版人设（不影响酒馆本体）</span>\n                            <input type=\"checkbox\" id=\"cfg-use-custom-persona\" onchange=\"toggleUseCustomPersona(this.checked)\">\n                        </label>\n                        <div class=\"persona-editor-box\" id=\"persona-editor-box\">\n                            <div class=\"set-row\">\n                                <button type=\"button\" class=\"set-btn\" onclick=\"importSTPersonaToLocal()\">📥 导入当前酒馆人设</button>\n                                <button type=\"button\" class=\"set-btn primary\" onclick=\"saveLocalPersonaText()\">💾 保存本地人设</button>\n                                <button type=\"button\" class=\"set-btn danger\" style=\"flex:0 0 auto;\" onclick=\"clearLocalPersonaText()\">清空</button>\n                            </div>\n                            <textarea class=\"prompt-slot-textarea\" id=\"cfg-custom-persona-text\" rows=\"5\" placeholder=\"点击「📥 导入当前酒馆人设」后，可在这里自由删减或修改内容，仅作用于小手机生成，绝不修改酒馆本体人设。\" onchange=\"saveLocalPersonaText(true)\"></textarea>\n                            <div class=\"set-note\" id=\"custom-persona-status\" style=\"margin:0;\">开启后将优先发送此处编辑的人设文本。</div>\n                        </div>\n                        <div class=\"set-note\" id=\"memory-status-box\">正在同步当前聊天状态...</div>\n                        <div class=\"set-row\">\n                            <button type=\"button\" class=\"set-btn\" onclick=\"requestRecoverKtFromRounds()\" title=\"从历史轮次存档中扫描并补回缺失的自动生成 KKT 消息\">♻️ 从历史轮次补回KKT</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button type=\"button\" class=\"set-btn primary\" onclick=\"requestExportChatBackup()\">📦 导出当前存档(JSON)</button>\n                            <button type=\"button\" class=\"set-btn\" onclick=\"document.getElementById('cfg-import-backup-file').click()\">📂 导入恢复存档</button>\n                            <input type=\"file\" id=\"cfg-import-backup-file\" accept=\".json,application/json\" style=\"display:none;\" onchange=\"handleImportChatBackupFile(this)\">\n                        </div>\n                        <div class=\"set-note\" id=\"backup-status-note\" style=\"display:none;margin:0;\"></div>\n                        <button class=\"set-btn danger\" onclick=\"clearCurrentChatData()\">清空当前聊天的小手机数据</button>\n                    </div>\n\n                    <div class=\"set-card set-danger-card\">\n                        <div class=\"set-card-title\">\n                            <span>⚠️ 恢复出厂设置（清空所有数据）</span>\n                            <span class=\"set-danger-badge\">谨慎使用</span>\n                        </div>\n                        <div class=\"set-note\" style=\"color:inherit;\">\n                            卸载/重装插件不会清理浏览器本地缓存。若设置异常或想彻底重来，可使用此功能<b>永久清空小手机全部本地数据</b>（不可撤销）：\n                        </div>\n                        <ul class=\"factory-warn-list\">\n                            <li>清空所有 <b>API 地址、密钥、模型参数与接口预设</b>；</li>\n                            <li>清空所有 <b>自定义规范预设、连续性设置与悬浮球位置</b>；</li>\n                            <li>清空所有 <b>自定义壁纸、美化方案、网页字体与自添表情包（含分组）</b>；</li>\n                            <li>清空 <b>全部角色卡与所有聊天</b> 的历史小手机存档。</li>\n                        </ul>\n                        <div class=\"factory-safe-tip\">🛡️ 安全说明：仅清理本小手机插件数据，<b>绝不会影响</b>酒馆本体聊天记录、角色卡、人设或柏宝书记忆。</div>\n                        <button type=\"button\" class=\"set-btn danger\" id=\"btn-open-factory-reset\" onclick=\"openFactoryResetConfirm()\">⚠️ 清空所有并恢复出厂（谨慎使用）</button>\n                        <div class=\"factory-confirm-box\" id=\"factory-reset-confirm-box\">\n                            <label class=\"factory-confirm-check\">\n                                <input type=\"checkbox\" id=\"chk-factory-reset-ack\" onchange=\"updateFactoryResetConfirmState()\">\n                                <span>我已知晓以上全部小手机数据将被永久清空且无法恢复</span>\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">请输入 <b>恢复出厂</b> 四个字确认（防误触）：</span>\n                                <input type=\"text\" class=\"set-input\" id=\"inp-factory-reset-word\" placeholder=\"在此输入：恢复出厂\" oninput=\"updateFactoryResetConfirmState()\">\n                            </div>\n                            <div class=\"set-row\">\n                                <button type=\"button\" class=\"set-btn\" onclick=\"cancelFactoryReset()\">取消</button>\n                                <button type=\"button\" class=\"set-btn danger-solid\" id=\"btn-exec-factory-reset\" style=\"flex:1.6;\" disabled onclick=\"executeFactoryReset()\">确认彻底恢复出厂</button>\n                            </div>\n                        </div>\n                        <div class=\"factory-status-msg\" id=\"factory-reset-status\"></div>\n                    </div>\n                </div>\n\n                <!-- 分类 5: 规范预设管理 -->\n                <div id=\"tab-rule\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🧩 自定义提示词注入槽位</span>\n                            <span id=\"prompt-slots-badge\" class=\"set-accent-badge\">已启用 0 项</span>\n                        </div>\n                        <div class=\"set-note\">\n                            ✨ 默认全部为空白槽位，可按需填入文风要求、输出完整度提示并逐条开关。「前置」放在提示词最前面，「后置」放在提示词最后面；支持 <code>{{user}}</code>、<code>{{char}}</code> 与 <code>{{random::A::B}}</code> 宏。\n                        </div>\n                        <div class=\"set-row\">\n                            <button type=\"button\" class=\"set-btn\" onclick=\"addCustomPromptSlot('head')\">+ 新增前置槽位</button>\n                            <button type=\"button\" class=\"set-btn\" onclick=\"addCustomPromptSlot('tail')\">+ 新增后置槽位</button>\n                            <button type=\"button\" class=\"set-btn primary\" style=\"flex:0 0 auto;\" onclick=\"saveCustomPromptSlots(false)\">💾 保存</button>\n                        </div>\n                        <div class=\"prompt-slot-list\" id=\"custom-prompt-slot-list\"></div>\n                        <div class=\"set-note\" id=\"prompt-slots-status\" style=\"margin:0;\">修改内容或勾选开关后会自动生效并保存在本地。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\"><span>📜 小手机生成规范预设</span></div>\n                        <div class=\"set-note\">\n                            ✨ 表情包资源库已单独分离，无论你切换到哪个自定义规范、或怎么修改下方文本，系统都会自动把已启用的内置/自定义表情包发送给 AI，无需在规范里手动维护长串图片 ID。\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">当前启用规范</span>\n                            <select class=\"set-select\" id=\"cfg-preset-select\" onchange=\"onSwitchPreset()\"></select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createNewPreset()\">+ 新建保存</button>\n                            <button class=\"set-btn primary\" onclick=\"saveCurrentPreset()\">保存修改</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentPreset()\">删除预设</button>\n                            <button class=\"set-btn\" onclick=\"resetToDefaultRule()\">重置为默认</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">规范提示词内容</span>\n                            <textarea class=\"set-textarea\" style=\"min-height:220px;\" id=\"cfg-rule-text\"></textarea>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- 生成前内容偏好与楼层确认弹窗 -->\n    <div id=\"s26-dir-modal\" class=\"s26-dir-overlay\" onclick=\"if(event.target===this)closeDirectionModal()\">\n        <div class=\"s26-dir-box\">\n            <div class=\"s26-dir-title\">\n                <span id=\"dir-modal-title\">✨ 本轮生成内容偏好</span>\n                <button class=\"set-btn\" style=\"padding:3px 8px;font-size:11px;\" onclick=\"closeDirectionModal()\">✕</button>\n            </div>\n            <div class=\"s26-dir-sub\" id=\"dir-modal-sub\">\n                仅指定你想看的话题、人物或剧情侧重，<b>不会改动底层格式与字数规范</b>；留空直接点确认即可按默认生成。\n            </div>\n            <div class=\"set-field\" id=\"dir-floor-wrap\" style=\"display:none;\">\n                <span class=\"set-label\" id=\"dir-floor-label\">📍 读取正文与柏宝书记忆楼层（只读此楼及之前，不剧透后续）：</span>\n                <select class=\"set-select\" id=\"dir-floor-select\" style=\"padding:6px 8px;font-size:11.5px;\" onchange=\"onDirFloorSelectChange()\"></select>\n            </div>\n            <div id=\"dir-single-wrap\" style=\"display:none;flex-direction:column;gap:5px;\">\n                <span class=\"set-label\" id=\"dir-single-label\">本模块内容侧重（可选）：</span>\n                <textarea class=\"set-input\" id=\"dir-single-input\" rows=\"4\" style=\"resize:vertical;line-height:1.45;\"></textarea>\n            </div>\n            <div id=\"dir-all-wrap\" style=\"display:none;flex-direction:column;gap:8px;\">\n                <div class=\"set-field\">\n                    <span class=\"set-label\" id=\"dir-overall-label\">本轮整体想侧重看哪方面（可选）：</span>\n                    <textarea class=\"set-input\" id=\"dir-overall-input\" rows=\"3\" style=\"resize:vertical;line-height:1.45;\" placeholder=\"例如：多围绕刚才舞台/热搜发酵，或者多一点轻松日常与暧昧互动...\"></textarea>\n                </div>\n                <details class=\"s26-dir-details\" id=\"dir-perapp-details\">\n                    <summary id=\"dir-perapp-summary\">▾ 按单个 App 分别指定侧重（可选）</summary>\n                    <div class=\"s26-dir-perapp-list\" id=\"dir-perapp-list\"></div>\n                </details>\n            </div>\n            <details class=\"s26-dir-details\" id=\"dir-cont-details\">\n                <summary id=\"dir-cont-summary\">▾ 🔗 本轮继承上一轮内容与防重（点击展开自由勾选）</summary>\n                <div class=\"s26-cont-panel\">\n                    <div class=\"s26-cont-top-checks\">\n                        <label class=\"s26-cont-check-lbl\">\n                            <input type=\"checkbox\" id=\"dir-cont-enabled\" checked onchange=\"onDirContinuityControlChange()\">\n                            <span>发送上一轮手机参考</span>\n                        </label>\n                        <label class=\"s26-cont-check-lbl\" id=\"dir-cont-ar-wrap\">\n                            <input type=\"checkbox\" id=\"dir-cont-antirepeat\" checked onchange=\"onDirContinuityControlChange()\">\n                            <span>带防重清单（防YT/聊天重复）</span>\n                        </label>\n                    </div>\n                    <div id=\"dir-cont-body\" style=\"display:flex;flex-direction:column;gap:7px;\">\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-src-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>📌 延续来源轮次（默认自动锁定上一轮）</span>\n                            </div>\n                            <select class=\"set-select\" id=\"dir-cont-source-select\" style=\"padding:4px 7px;font-size:11px;\" onchange=\"onDirContinuitySourceChange()\"></select>\n                        </div>\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-kkt-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>💬 勾选本轮要保留延续的 KKT 群聊</span>\n                                <div style=\"display:flex;gap:4px;\">\n                                    <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('kkt', true)\">全选</button>\n                                    <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('kkt', false)\">全不选</button>\n                                </div>\n                            </div>\n                            <select class=\"set-select\" id=\"dir-cont-kkt-mode\" style=\"padding:4px 7px;font-size:11px;\" onchange=\"onDirContinuityControlChange()\">\n                                <option value=\"selected_only\">仅延续下方勾选的群聊（未勾则全部换新）</option>\n                                <option value=\"auto\">智能延续（若全未勾则AI自选1~2个旧群）</option>\n                                <option value=\"none\">全部换新群聊（不继承任何旧群）</option>\n                            </select>\n                            <div class=\"s26-cont-list\" id=\"dir-cont-kkt-list\"></div>\n                        </div>\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-social-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>✨ 勾选要延续连续性的 Ins / X 站子或账号</span>\n                                <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('social', false)\">清空勾选</button>\n                            </div>\n                            <div class=\"s26-cont-list\" id=\"dir-cont-social-list\"></div>\n                        </div>\n                    </div>\n                </div>\n            </details>\n            <div class=\"set-row\" style=\"margin-top:2px;\">\n                <button class=\"set-btn\" onclick=\"closeDirectionModal()\">取消</button>\n                <button class=\"set-btn pink\" id=\"dir-confirm-btn\" style=\"flex:2;\" onclick=\"confirmDirectionGenerate()\">🚀 立即生成</button>\n            </div>\n        </div>\n    </div>\n</div>\n\n<script>\nconst MODULES = [\n    { key: 'calendar', label: '日历组件', short: '日历' },\n    { key: 'tq', label: 'Theqoo', short: 'Theqoo' },\n    { key: 'kt', label: 'KakaoTalk', short: 'KKT' },\n    { key: 'pn', label: 'Pann', short: 'Pann' },\n    { key: 'ins', label: 'Instagram', short: 'Ins' },\n    { key: 'tw', label: 'X (Twitter)', short: 'X' },\n    { key: 'tk', label: 'TikTok', short: 'TikTok' },\n    { key: 'yt', label: 'YouTube', short: 'YouTube' }\n];\n\nlet appState = {\n    settings: {\n        autoGenerate: true,\n        apiMode: 'custom',\n        useStProxy: true,\n        enableStream: true,\n        baseUrl: 'https://api.openai.com/v1',\n        apiKey: '',\n        model: '',\n        temperature: 0.85,\n        maxTokens: 16384,\n        recentFloors: 2,\n        autoSyncStoryToKt: true,\n        autoPruneDeletedStoryBubbles: true,\n        injectUserPersona: true,\n        useCustomPersona: false,\n        customPersonaText: '',\n        customPromptSlots: [\n            { id: 'slot_head_1', name: '前置槽位 1', position: 'head', enabled: false, content: '' },\n            { id: 'slot_head_2', name: '前置槽位 2', position: 'head', enabled: false, content: '' },\n            { id: 'slot_head_3', name: '前置槽位 3', position: 'head', enabled: false, content: '' },\n            { id: 'slot_tail_1', name: '后置槽位 1', position: 'tail', enabled: false, content: '' },\n            { id: 'slot_tail_2', name: '后置槽位 2', position: 'tail', enabled: false, content: '' }\n        ],\n        continuityEnabled: true,\n        continuitySendAntiRepeat: true,\n        continuityKktDefaultMode: 'auto',\n        continuityTrackedAccounts: '',\n        darkMode: false,\n        enableBuiltinStickers: true,\n        disabledBuiltinIds: [],\n        enabledModules: { calendar: true, tq: true, kt: true, pn: true, ins: true, tw: true, tk: true, yt: true },\n        activePresetId: 'default',\n        presets: [],\n        activeApiProfileId: '',\n        apiProfiles: [],\n        fontUrl: '',\n        fontFamily: '',\n        fontWeight: 'normal',\n        wallpaperUrl: '',\n        shellCustomEnabled: false,\n        shellPresetId: 'default',\n        shellFillType: 'gradient',\n        shellStatusColor1: '#ffb7c5',\n        shellStatusColor2: '#a2c2ff',\n        shellBorderColor: '#f2e1e4',\n        shellFgMode: 'auto',\n        shellStatusOpacity: 92,\n        shellDividerMode: 'default',\n        shellDividerColor: '#ffffff',\n        calAccentEnabled: false,\n        calAccentColor: '#ff3b30',\n        activeThemeProfileId: '',\n        ktTheme: { presetId: 'kkt_sky', color1: '#B2C7D9', color2: '#C6D8E8', bgUrl: '', veilOpacity: 8, bgBlur: 0, fontSize: 13.5, activeProfileId: '', bubbleShape: 'classic', bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt', meBubbleColor: '#FEE500', meTextColor: '#1f1f1f', charBubbleColor: '#FFFFFF', charTextColor: '#1f1f1f', otherBubbleColor: '#F6F7F9', otherTextColor: '#1f1f1f', bubbleAutoText: true, bubbleOpacity: 96 }\n    },\n    assets: {\n        wallpaperDataUrl: '',\n        ktBgDataUrl: '',\n        ktThemeProfiles: [],\n        customAvatars: {},\n        customStickers: [],\n        stickerGroups: [{ id: 'default', name: '默认分组', enabled: true }],\n        themeProfiles: []\n    },\n    builtinStickers: [],\n    defaultRule: '',\n    phoneData: { calendar: {}, tq: [], kt_chats: [], pn: [], ins: [], tw: [], tk: [], yt: [] },\n    ktStore: { contacts: [], threads: {}, deletedMsgSigs: [], deletedStoryKeys: [], storyRedirects: {} },\n    seenApps: { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false },\n    userName: '我',\n    charName: '',\n    memoryInfo: {},\n    historyMeta: { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] },\n    continuityRounds: [],\n    isGenerating: false,\n    regenTarget: null\n};\n\nlet isControlCardExpanded = false;\n\nfunction toggleControlCard(forceState) {\n    isControlCardExpanded = typeof forceState === 'boolean' ? forceState : !isControlCardExpanded;\n    const card = document.getElementById('quick-control-card');\n    if (card) card.classList.toggle('collapsed', !isControlCardExpanded);\n}\n\nfunction switchHistoryRound(delta) {\n    postToHost({ type: 'S26_SWITCH_ROUND', delta });\n}\n\nfunction formatFloorBadge(floorNum) {\n    return typeof floorNum === 'number' && floorNum >= 0 ? `#${floorNum}楼` : '未标楼层';\n}\n\nfunction deleteCurrentHistoryRound(rerollAfter = false) {\n    const meta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n    if (meta.total <= 0) return;\n    if (rerollAfter) {\n        // 直接打开偏好与楼层确认弹窗，可填写重roll侧重点；点确认后才替换该轮\n        openDirectionModal('reroll');\n        return;\n    }\n    const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n    const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n    const floorTip = typeof meta.currentFloor === 'number' ? `（对应酒馆 #${meta.currentFloor} 楼）` : '';\n    const tip = `确定删除当前第 ${displayIdx}/${meta.total} 轮存档${floorTip}吗？（删除后将自动切回相邻轮次，不影响其他轮）`;\n    if (!confirm(tip)) return;\n    postToHost({ type: 'S26_DELETE_ROUND' });\n}\n\nfunction renderHistoryBar() {\n    const bar = document.getElementById('qc-history-bar');\n    const lbl = document.getElementById('qc-history-label');\n    const prevBtn = document.getElementById('btn-hist-prev');\n    const nextBtn = document.getElementById('btn-hist-next');\n    const delBtn = document.getElementById('btn-hist-del');\n    const rerollBtn = document.getElementById('btn-hist-reroll');\n    const pillInfo = document.getElementById('qc-dock-pill-info');\n    const meta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n    if (!bar) return;\n    bar.style.display = 'flex';\n    if (meta.total <= 0) {\n        lbl.innerText = typeof meta.latestAiFloor === 'number'\n            ? `暂无存档 · 酒馆最新 #${meta.latestAiFloor}楼`\n            : '存档：暂无历史轮次';\n        prevBtn.disabled = true;\n        prevBtn.style.opacity = '0.38';\n        nextBtn.disabled = true;\n        nextBtn.style.opacity = '0.38';\n        if (delBtn) delBtn.disabled = true;\n        if (rerollBtn) rerollBtn.disabled = true;\n        if (pillInfo && !appState.isGenerating) {\n            pillInfo.innerText = '暂无存档';\n        }\n        return;\n    }\n    const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n    const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n    const effectiveDisplayFloor = typeof meta.currentFloor === 'number'\n        ? meta.currentFloor\n        : (isLatest && typeof meta.latestAiFloor === 'number' ? meta.latestAiFloor : null);\n    const floorTag = formatFloorBadge(effectiveDisplayFloor);\n    lbl.innerText = isLatest\n        ? `第 ${displayIdx}/${meta.total} 轮 · ${floorTag} (最新)`\n        : `历史 ${displayIdx}/${meta.total} 轮 · ${floorTag}`;\n    prevBtn.disabled = displayIdx <= 1;\n    prevBtn.style.opacity = displayIdx <= 1 ? '0.38' : '1';\n    nextBtn.disabled = isLatest;\n    nextBtn.style.opacity = isLatest ? '0.38' : '1';\n    if (delBtn) delBtn.disabled = false;\n    if (rerollBtn) rerollBtn.disabled = false;\n    if (pillInfo && !appState.isGenerating) {\n        pillInfo.innerText = isLatest ? `第 ${displayIdx}/${meta.total} 轮` : `历史 ${displayIdx}/${meta.total}`;\n    }\n}\n\n// KKT active contact managed in KKT engine\n\n// 时钟\nsetInterval(() => {\n    const d = new Date();\n    const t = `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`;\n    document.querySelectorAll('.clock').forEach(e => e.textContent = t);\n}, 1000);\n\nfunction postToHost(payload) {\n    window.parent.postMessage({ source: 's26-phone-iframe', ...payload }, '*');\n}\n\nfunction markAppSeenLocalAndHost(appKey) {\n    if (!['tq', 'kt', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(appKey)) return;\n    if (!appState.seenApps || typeof appState.seenApps !== 'object') {\n        appState.seenApps = { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false };\n    }\n    const wasUnseen = !appState.seenApps[appKey];\n    appState.seenApps[appKey] = true;\n    const badge = document.getElementById(`badge-${appKey}`);\n    if (badge) badge.style.display = 'none';\n    if (wasUnseen) postToHost({ type: 'S26_MARK_APP_SEEN', appKey });\n}\n\nfunction openApp(pageId) {\n    document.querySelectorAll('.app-page').forEach(p => p.classList.remove('active'));\n    const el = document.getElementById(pageId);\n    if (el) el.classList.add('active');\n    const prefix = pageId.split('-')[0];\n    const badge = document.getElementById(`badge-${prefix}`);\n    if (badge) badge.style.display = 'none';\n    markAppSeenLocalAndHost(prefix);\n}\n\nfunction switchSettingsTab(tabId) {\n    document.querySelectorAll('.set-tab-btn').forEach(b => {\n        b.classList.toggle('active', b.getAttribute('data-tab') === tabId);\n    });\n    document.querySelectorAll('.set-tab-panel').forEach(p => {\n        p.classList.toggle('active', p.id === tabId);\n    });\n}\n\n// 文本清洗与双语格式化\nfunction cleanSocialText(text, username = '') {\n    if (text == null) return '';\n    let value = String(text).trim();\n    const user = String(username || '').trim();\n    if (!user) return value;\n    const escaped = user.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n    const prefix = new RegExp('^@?' + escaped + '\\\\s*(?:[:：、·-]\\\\s*|\\\\n+)', 'i');\n    return value.replace(prefix, '').trim();\n}\n\nfunction formatBilingual(text, username = '') {\n    const cleaned = cleanSocialText(text, username);\n    if (!cleaned) return '';\n    const match = cleaned.match(/^([\\s\\S]*?)(?:\\n?\\s*)[（(]([^()（）]+)[）)]\\s*$/);\n    if (match) {\n        return `<span class=\"bilingual\"><span class=\"foreign-text\">${escapeHtml(match[1].trim())}</span><span class=\"cn-translation\">（${escapeHtml(match[2].trim())}）</span></span>`;\n    }\n    return `<span class=\"bilingual\"><span class=\"foreign-text\">${escapeHtml(cleaned)}</span></span>`;\n}\n\nfunction escapeHtml(str) {\n    return String(str ?? '')\n        .replace(/&/g, '&amp;')\n        .replace(/</g, '&lt;')\n        .replace(/>/g, '&gt;')\n        .replace(/\"/g, '&quot;');\n}\n\nconst isExplicitVerified = (flag) => {\n    const v = String(flag ?? '').trim().toLowerCase();\n    return ['是','yes','true','1','verified','verify','认证','已认证','蓝v','蓝v认证','官方认证'].includes(v);\n};\n\nconst isVerifiedAccount = (username, explicitFlag = '') => {\n    const lower = String(username || '').trim().replace(/^@/, '').toLowerCase();\n    if (lower === 'user') return true;\n    return isExplicitVerified(explicitFlag);\n};\n\nfunction normalizeSocialComments(rawComments) {\n    const arr = (rawComments || []).map(x => String(x || '').trim()).filter(Boolean);\n    if (!arr.length) return [];\n    const usernameLike = (s) => {\n        const v = String(s || '').trim().replace(/^@/, '');\n        return v.length > 0 && v.length <= 80 && !/\\s/.test(v) && !/[，。！？、；：]/.test(v);\n    };\n    const verifiedFlagLike = (s) => /^v\\s*=\\s*(是|否|yes|no|true|false|verified|认证|已认证|蓝v|蓝V)$/i.test(String(s || '').trim());\n    const isPlaceholderUser = (s) => /^(user|我|me)$/i.test(String(s || '').trim());\n    const result = [];\n    let i = 0;\n    while (i < arr.length) {\n        if (isPlaceholderUser(arr[i]) && i + 2 < arr.length && usernameLike(arr[i + 1]) && !verifiedFlagLike(arr[i + 1])) {\n            const user = arr[i + 1];\n            const next = arr[i + 2];\n            if (verifiedFlagLike(next) && i + 3 < arr.length) {\n                result.push(`${user}|${next}|${arr[i + 3]}`);\n                i += 4;\n            } else {\n                result.push(`${user}|${next}`);\n                i += 3;\n            }\n            continue;\n        }\n        if (i + 2 < arr.length && usernameLike(arr[i]) && verifiedFlagLike(arr[i + 1])) {\n            result.push(`${arr[i]}|${arr[i + 1]}|${arr[i + 2]}`);\n            i += 3;\n            continue;\n        }\n        if (i + 1 < arr.length && usernameLike(arr[i]) && !verifiedFlagLike(arr[i + 1])) {\n            result.push(`${arr[i]}|${arr[i + 1]}`);\n            i += 2;\n            continue;\n        }\n        result.push(arr[i]);\n        i += 1;\n    }\n    return result;\n}\n\nfunction parseSocialComment(rawComment) {\n    const raw = String(rawComment || '').trim();\n    if (!raw) return { user: 'fan', text: '', verified: false };\n    if (raw.includes('|')) {\n        const parts = raw.split('|');\n        const user = (parts.shift() || 'fan').trim() || 'fan';\n        let verified = false;\n        if (parts.length && /^v\\s*=/i.test(parts[0])) {\n            verified = isExplicitVerified(parts.shift().split('=').slice(1).join('=').trim());\n        }\n        return { user, text: cleanSocialText(parts.join('|').trim(), user), verified };\n    }\n    const colonMatch = raw.match(/^([^:：\\n]{1,80})\\s*[:：]\\s*([\\s\\S]+)$/);\n    if (colonMatch) {\n        const user = colonMatch[1].trim() || 'fan';\n        let rest = colonMatch[2].trim();\n        let verified = false;\n        const flagMatch = rest.match(/^v\\s*=\\s*([^:：]+)[:：]\\s*([\\s\\S]+)$/i);\n        if (flagMatch) {\n            verified = isExplicitVerified(flagMatch[1]);\n            rest = flagMatch[2].trim();\n        }\n        return { user, text: cleanSocialText(rest, user), verified };\n    }\n    return { user: 'fan', text: raw, verified: false };\n}\n\n// 表情包自愈清洗器：自动修复 AI 漏写右括号、顺序写反、缺描述或误用全角括号等情况\nfunction getAllAvailableStickers() {\n    const out = [];\n    if (appState.settings?.enableBuiltinStickers !== false) {\n        (appState.builtinStickers || []).forEach(s => {\n            if (s && s.id && s.name) out.push({ id: String(s.id).trim(), name: String(s.name).trim(), src: 'https://i.postimg.cc/' + String(s.id).trim() });\n        });\n    }\n    (appState.assets?.customStickers || []).forEach(s => {\n        if (s && s.id && s.name) out.push({ id: String(s.id).trim(), name: String(s.name).trim(), src: s.src || (/^https?:\\/\\//i.test(s.id) ? s.id : 'https://i.postimg.cc/' + s.id) });\n    });\n    return out;\n}\n\nfunction looksLikeStickerId(val) {\n    const s = String(val || '').trim();\n    if (!s) return false;\n    if (/^(https?:\\/\\/|data:image\\/|local_)/i.test(s)) return true;\n    if (/^[A-Za-z0-9_-]+\\/[A-Za-z0-9._()-]+$/.test(s)) return true;\n    if (/\\.(jpg|jpeg|png|gif|webp)(\\?.*)?$/i.test(s)) return true;\n    return false;\n}\n\nfunction sanitizeKakaoStickerTokens(rawText) {\n    let text = String(rawText ?? '');\n    if (!text.includes('bqb')) return text;\n\n    const allStickers = getAllAvailableStickers();\n    const byId = new Map();\n    const byName = new Map();\n    allStickers.forEach(s => {\n        byId.set(s.id, s);\n        byName.set(s.name, s);\n    });\n\n    // 1) 统一全角方括号/圆括号写法为半角 [bqb:...]\n    text = text.replace(/【\\s*bqb\\s*:([^】\\n]+)】/gi, '[bqb:$1]');\n    text = text.replace(/\\(\\s*bqb\\s*:([^)\\n]+)\\)/gi, '[bqb:$1]');\n\n    // 1.5) 自动修复旧版被括号提前截断并已存档的残缺表情包（如 [bqb:id:你这里]（脑袋）没事吧?]）\n    text = text.replace(/\\[\\s*bqb\\s*:([^|\\]\\n]+)\\]([（(][^\\[\\]\\n]+?)\\]/gi, (full, inner, tail) => {\n        return `[bqb:${inner}${tail}]`;\n    });\n\n    // 2) 仅对确实漏写闭合右括号的 [bqb:... 补全 ]；已经正常闭合的 [bqb:...]（即使描述里包含中英文括号）原样保留不被截断\n    text = text.replace(/\\[\\s*bqb\\s*:([^\\[\\]\\n]+)\\]|\\[\\s*bqb\\s*:([^\\[\\]\\n]+?)(?=\\s*(?:\\[|\\n|$))/gi, (full, closedInner, unclosedInner, offset) => {\n        if (closedInner !== undefined) return `[bqb:${closedInner}]`;\n        const beforeText = text.slice(0, offset).trim();\n        const hasUntranslatedForeignBefore = beforeText.length > 0 && /[\\uac00-\\ud7af\\u3040-\\u30ff]/.test(beforeText) && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(beforeText);\n        if (hasUntranslatedForeignBefore) {\n            const mTail = unclosedInner.match(/^(.*?)([（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*)$/);\n            if (mTail && mTail[1].trim()) {\n                // 若整个 unclosedInner 尾部并不是该表情包自身的已登记名字，才把尾部中文翻译拆出去\n                const cand = mTail[1].trim();\n                const fullColon = unclosedInner.indexOf(':');\n                const maybeId = fullColon > 0 ? unclosedInner.slice(0, fullColon).trim() : '';\n                const regName = byId.get(maybeId)?.name || '';\n                if (!regName || !unclosedInner.trim().endsWith(regName)) {\n                    return `[bqb:${cand}]${mTail[2]}`;\n                }\n            }\n        }\n        return `[bqb:${unclosedInner.trim()}]`;\n    });\n\n    // 3) 规范化每个 [bqb:...] 内部结构（修复顺序颠倒、补全缺失描述/ID、拦截无效编造ID）\n    text = text.replace(/\\[\\s*bqb\\s*:([^|\\]\\n]+)\\]/gi, (full, innerRaw) => {\n        const inner = String(innerRaw || '').trim();\n        if (!inner) return '';\n\n        let colonIdx = -1;\n        const protoMatch = inner.match(/^(?:https?:\\/\\/|data:image\\/[^;]+;base64,)/i);\n        if (protoMatch) {\n            colonIdx = inner.indexOf(':', protoMatch[0].length);\n        } else {\n            colonIdx = inner.indexOf(':');\n        }\n\n        let id = '';\n        let desc = '';\n        if (colonIdx < 0) {\n            // 只写了描述或只写了 ID\n            if (byName.has(inner)) {\n                const hit = byName.get(inner);\n                id = hit.id;\n                desc = hit.name;\n            } else if (byId.has(inner)) {\n                const hit = byId.get(inner);\n                id = hit.id;\n                desc = hit.name;\n            } else if (looksLikeStickerId(inner)) {\n                id = inner;\n                desc = '表情包';\n            } else {\n                return `[${inner}]`;\n            }\n        } else {\n            let left = inner.slice(0, colonIdx).trim();\n            let right = inner.slice(colonIdx + 1).trim();\n            // 若写成了 [bqb:表情描述:图片ID]，自动交换顺序\n            if (!looksLikeStickerId(left) && !byId.has(left) && (looksLikeStickerId(right) || byId.has(right))) {\n                const tmp = left;\n                left = right;\n                right = tmp;\n            }\n            id = left;\n            desc = right || (byId.get(id)?.name) || '表情包';\n        }\n\n        // 若 ID 不在白名单且也不是合法图片链接，尝试按描述从白名单找回真实 ID\n        if (!byId.has(id) && !looksLikeStickerId(id)) {\n            if (byName.has(desc)) {\n                id = byName.get(desc).id;\n            } else {\n                return `[${desc}]`;\n            }\n        }\n        return `[bqb:${id}:${desc}]`;\n    });\n\n    // 4) 若 AI 把中文翻译误写到了表情包后面（如 `韩语原文[bqb:id:desc]（中文翻译）`），自动移回表情包前面\n    text = text.replace(/^([^\\n\\[\\]]+?)\\s*((?:\\[bqb:[^\\]]+\\]\\s*)+)[（(]([^()（）]*[\\u4e00-\\u9fff][^()（）]*)[）)]\\s*$/g, (full, preText, stickers, cnTrans) => {\n        const cleanPre = preText.trim();\n        if (!cleanPre || /[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(cleanPre)) {\n            return full;\n        }\n        return `${cleanPre}（${cnTrans.trim()}）${stickers.trim()}`;\n    });\n\n    return text;\n}\n\n// 解析表情包地址：支持本地上传 ID、任意完整 http(s) 网址、以及 postimg 短 ID\nfunction resolveStickerSrc(rawId) {\n    const id = String(rawId || '').trim();\n    const list = appState.assets?.customStickers || [];\n    const found = list.find(s => s.id === id || s.src === id);\n    if (found && found.src) return found.src;\n    if (/^(https?:\\/\\/|data:image\\/)/i.test(id)) return id;\n    return 'https://i.postimg.cc/' + id;\n}\n\n// =========================================================================\n// 💬 S26 K-POP KakaoTalk 永久累积、原创美化与互动引擎 (v5.0.0)\n// =========================================================================\nconst DEFAULT_KT_THEME = {\n    presetId: 'kkt_sky', color1: '#B2C7D9', color2: '#C6D8E8', bgUrl: '', veilOpacity: 8, bgBlur: 0, fontSize: 13.5, activeProfileId: '',\n    bubbleShape: 'classic', bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt',\n    meBubbleColor: '#FEE500', meTextColor: '#1f1f1f', charBubbleColor: '#FFFFFF', charTextColor: '#1f1f1f',\n    otherBubbleColor: '#F6F7F9', otherTextColor: '#1f1f1f', bubbleAutoText: true, bubbleOpacity: 96\n};\nconst KT_BG_PRESETS = [\n    { id: 'kkt_sky', name: '经典可可蓝', c1: '#B2C7D9', c2: '#C6D8E8', veil: 6, blur: 0 },\n    { id: 'sakura_mist', name: '樱花粉雾', c1: '#FDECF2', c2: '#F1EFFC', veil: 10, blur: 0 },\n    { id: 'idol_lilac', name: '香芋舞台', c1: '#EAE2FA', c2: '#F6F1FF', veil: 10, blur: 0 },\n    { id: 'mint_breeze', name: '薄荷清风', c1: '#E3F5EC', c2: '#F2FAF6', veil: 10, blur: 0 },\n    { id: 'warm_cream', name: '奶杏暖光', c1: '#FDF3E7', c2: '#F8EAE0', veil: 10, blur: 0 },\n    { id: 'cloud_blue', name: '海盐晴空', c1: '#DFEEFC', c2: '#F2F8FF', veil: 10, blur: 0 },\n    { id: 'dark_cocoa', name: '暗夜可可', c1: '#171B26', c2: '#23283A', veil: 6, blur: 0 },\n    { id: 'stage_night', name: '星河极夜', c1: '#1B162C', c2: '#1A243B', veil: 6, blur: 0 }\n];\nconst KT_BUBBLE_PRESETS = [\n    { id: 'classic_kkt', name: '💛 经典可可', me: '#FEE500', char: '#FFFFFF', other: '#F6F7F9', op: 96, isDefault: true },\n    { id: 'sakura_soda', name: '🌸 樱花汽水', me: '#FFD8E6', char: '#FFFFFF', other: '#F4EEFF', op: 94 },\n    { id: 'stage_neon', name: '💜 舞台星紫', me: '#D9CCFF', char: '#FFFFFF', other: '#EEF4FF', op: 94 },\n    { id: 'mint_latte', name: '🌿 薄荷拿铁', me: '#CBEFDA', char: '#FFFFFF', other: '#F3F7F5', op: 94 },\n    { id: 'sky_cloud', name: '☁️ 晴空海盐', me: '#C7E4FF', char: '#FFFFFF', other: '#F2F6FA', op: 94 },\n    { id: 'idol_dark', name: '🖤 暗夜练习室', me: '#3B3154', char: '#242838', other: '#2A2E3D', op: 96 }\n];\nconst KP_AVATAR_GRADIENTS = [\n    'linear-gradient(135deg, #ff85a1, #ffb3c6)', 'linear-gradient(135deg, #7b9cff, #a9c4ff)',\n    'linear-gradient(135deg, #a78bfa, #d4b8ff)', 'linear-gradient(135deg, #52c7a0, #95e3c7)',\n    'linear-gradient(135deg, #f6ad55, #fbd38d)', 'linear-gradient(135deg, #63b3ed, #90cdf4)',\n    'linear-gradient(135deg, #f687b3, #fbb6ce)', 'linear-gradient(135deg, #68d391, #9ae6b4)'\n];\nconst KO_REGION_DICT_IFRAME = {\n    '서울': '首尔', '서울시': '首尔市', '서울특별시': '首尔特别市',\n    '강남구': '江南区', '서초구': '瑞草区', '용산구': '龙山区', '종로구': '钟路区',\n    '중구': '中区', '마포구': '麻浦区', '송파구': '松坡区', '성북구': '城北区',\n    '영등포구': '永登浦区', '성동구': '城东区', '광진구': '广津区', '서대문구': '西大门区',\n    '청담동': '清潭洞', '압구정동': '狎鸥亭洞', '압구정': '狎鸥亭', '신사동': '新沙洞',\n    '논현동': '论岘洞', '삼성동': '三成洞', '역삼동': '驿三洞', '도곡동': '道谷洞',\n    '대치동': '大峙洞', '한남동': '汉南洞', '이태원': '梨泰院', '이태원동': '梨泰院洞',\n    '성수동': '圣水洞', '성수': '圣水', '합정동': '合井洞', '상암동': '上岩洞', '상암': '上岩',\n    '여의도': '汝矣岛', '여의도동': '汝矣岛洞', '명동': '明洞', '홍대': '弘大',\n    '잠실': '蚕室', '잠실동': '蚕室洞', '고척동': '高尺洞', '반포동': '盘浦洞',\n    '부산': '釜山', '인천': '仁川', '제주': '济州', '제주도': '济州岛',\n    '경기도': '京畿道', '분당': '盆唐', '판교': '板桥',\n    '도쿄': '东京', '오사카': '大阪', '미국': '美国', '로스앤젤레스': '洛杉矶', '뉴욕': '纽约'\n};\n\nlet activeKtTab = 'chats';\nlet activeKakaoContactId = '';\nlet ktManageMode = false;\nlet ktHomeBatchMode = false;\nconst selectedKtContactIds = new Set();\nlet ktMembersDrawerOpen = false;\nlet ktAddMemberPanelOpen = false;\nconst selectedKtMsgIds = new Set();\nlet pendingMoveMsgIds = [];\nlet ktSyncFloorCache = [];\nconst selectedSyncFloorSet = new Set();\nlet ktComposerDrawerMode = '';\nlet ktStickerPickerTab = 'all';\nlet ktActiveRichKind = '';\nlet ktForceScrollBottomNext = false;\nlet pendingAvatarUploadKey = '';\nlet pendingAvatarUploadLabel = '';\n\nconst KT_SEND_PLANE_SVG = '<svg viewBox=\"0 0 24 24\"><path d=\"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z\"/></svg>';\nconst KT_SEND_SPARKLE_HTML = '✨';\n\nfunction isSenderMe(sender, explicitAvatar = '') {\n    if (String(explicitAvatar || '').trim() === '__USER__') return true;\n    const s = String(sender || '').trim();\n    if (!s) return false;\n    const low = s.toLowerCase();\n    if (low === 'me' || low === 'user' || low === '__user__' || s === '我' || low === '{{user}}') return true;\n    const uName = String(appState.userName || '').trim();\n    if (uName && (s === uName || s.includes(uName) || (s.length >= 2 && uName.includes(s)))) return true;\n    return false;\n}\nfunction getCanonNameIframe(rawName) {\n    const s = String(rawName || '').trim();\n    if (!s) return '';\n    const m = s.match(/[（(]([^（）()]+)[）)]/);\n    if (m && m[1].trim()) return m[1].trim().replace(/\\s+/g, '');\n    return s.replace(/\\s+/g, '');\n}\nfunction splitBilingualTitle(rawName) {\n    const s = String(rawName || 'Chat').trim();\n    const m = s.match(/^([\\s\\S]*?)\\s*[（(]([^()（）]+)[）)]\\s*$/);\n    if (m && m[1].trim() && m[2].trim()) return { main: m[1].trim(), cn: m[2].trim() };\n    return { main: s, cn: '' };\n}\nfunction shortMemberName(rawName) { const { main, cn } = splitBilingualTitle(rawName); return cn || main; }\nfunction hashStrIdx(str, mod) {\n    let h = 0;\n    const s = String(str || '');\n    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;\n    return Math.abs(h) % mod;\n}\nfunction getAvatarGradientForName(name) { return KP_AVATAR_GRADIENTS[hashStrIdx(name || 'K', KP_AVATAR_GRADIENTS.length)]; }\nfunction getAvatarInitial(name) {\n    const sn = shortMemberName(name || '');\n    const clean = sn.replace(/[^一-龥가-힣A-Za-z0-9]/g, '');\n    if (!clean) return '★';\n    return /^[A-Za-z0-9]/.test(clean) ? clean.slice(0, 2).toUpperCase() : clean.slice(-2);\n}\nfunction getCustomAvatarKeyForSender(sender, explicitAvatar = '') {\n    if (isSenderMe(sender, explicitAvatar)) return '__USER__';\n    return getCanonNameIframe(sender) || String(sender || '').trim();\n}\nfunction resolveCustomAvatarUrl(sender, explicitAvatar = '') {\n    const map = appState.assets?.customAvatars;\n    if (map && typeof map === 'object') {\n        if (isSenderMe(sender, explicitAvatar) && map['__USER__']) return map['__USER__'];\n        const canon = getCanonNameIframe(sender);\n        if (canon && map[canon]) return map[canon];\n        const rawKey = String(sender || '').trim();\n        if (rawKey && map[rawKey]) return map[rawKey];\n    }\n    const exp = String(explicitAvatar || '').trim();\n    if (/^(https?:\\/\\/|data:image\\/)/i.test(exp)) return exp;\n    return '';\n}\nfunction renderAvatarBoxStyleAndText(sender, explicitAvatar = '') {\n    const url = resolveCustomAvatarUrl(sender, explicitAvatar);\n    if (url) return { style: `background-image:url('${escapeHtml(url)}');`, text: '' };\n    const bg = getAvatarGradientForName(getCustomAvatarKeyForSender(sender, explicitAvatar));\n    const txt = isSenderMe(sender, explicitAvatar) ? getAvatarInitial(appState.userName || '我') : getAvatarInitial(sender);\n    return { style: `background:${bg};`, text: escapeHtml(txt) };\n}\nfunction getDuoRightCanon(contact, msgs = []) {\n    if (!contact || !contact.isDuo) return '';\n    if (contact.rightMember) return getCanonNameIframe(contact.rightMember);\n    const mems = Array.isArray(contact.members) ? contact.members : [];\n    if (mems.length >= 2) return getCanonNameIframe(mems[1]);\n    const seen = [];\n    for (const m of (msgs || [])) {\n        if (!m?.sender || m.kind === 'date' || m.kind === 'system') continue;\n        const c = getCanonNameIframe(m.sender);\n        if (c && !seen.includes(c)) seen.push(c);\n        if (seen.length >= 2) return seen[1];\n    }\n    return '';\n}\nfunction isDuoSenderOnRight(sender, contact, msgs = []) {\n    if (!contact || !contact.isDuo) return false;\n    const rightCanon = getDuoRightCanon(contact, msgs);\n    const senderCanon = getCanonNameIframe(sender);\n    return !!rightCanon && !!senderCanon && senderCanon === rightCanon;\n}\nfunction isSenderPrimaryPartner(sender, isGroupChat) {\n    if (!isGroupChat) return true;\n    const s = String(sender || '').trim();\n    const cName = String(appState.charName || '').trim();\n    return !!(cName && (s === cName || s.includes(cName)));\n}\nfunction getKpRoleClass(sender, chatCtx, explicitAvatar = '', allMsgs = []) {\n    const isDuo = !!(chatCtx && typeof chatCtx === 'object' && chatCtx.isDuo);\n    const isGroupChat = typeof chatCtx === 'object' ? !!chatCtx?.isGroup : !!chatCtx;\n    if (isDuo) return (isSenderMe(sender, explicitAvatar) || isDuoSenderOnRight(sender, chatCtx, allMsgs)) ? 'kp-me' : 'kp-char';\n    if (isSenderMe(sender, explicitAvatar)) return 'kp-me';\n    return isSenderPrimaryPartner(sender, isGroupChat) ? 'kp-char' : 'kp-other';\n}\nfunction parseKakaoEmoji(text) {\n    let parsedText = escapeHtml(sanitizeKakaoStickerTokens(String(text ?? '')));\n    parsedText = parsedText.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, (full, imageId, description) => {\n        const src = resolveStickerSrc(imageId);\n        const desc = String(description).trim();\n        return `<img src=\"${src}\" class=\"kt-emoji\" alt=\"${desc}\" title=\"${desc}\">`;\n    });\n    return parsedText;\n}\nfunction renderPhotoOrTextHtml(rawText) {\n    const s = String(rawText ?? '');\n    if (s.includes('╒═════') && s.includes('╘═════')) {\n        return s.replace(/╒═════([\\s\\S]*?)╘═════/g, (_, desc) => `<span class=\"kp-photo-card\"><details><summary><span class=\"kp-photo-front\"><span class=\"kp-photo-cam\">📷</span><span class=\"kp-photo-pill\">点一下看图图</span></span><span class=\"kp-photo-back\"><span class=\"kp-photo-back-text\">${formatBilingual(desc.trim())}</span><span class=\"kp-photo-back-tip\">再点收起</span></span></summary></details></span>`);\n    }\n    return formatBilingual(s);\n}\nfunction iframeNeedsCnTrans(str) {\n    const t = String(str || '').trim();\n    if (!t) return false;\n    if (/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(t)) return false;\n    if (/[\\uac00-\\ud7af\\u3040-\\u30ff]/.test(t)) return true;\n    if (/[A-Za-z]{2,}\\s+[A-Za-z]{2,}/.test(t) && !/[\\u4e00-\\u9fff]/.test(t)) return true;\n    return false;\n}\nfunction autoTranslateKoRegionIframe(rawRegion) {\n    const s = String(rawRegion || '').trim();\n    if (!s || !iframeNeedsCnTrans(s)) return s;\n    const tokens = s.split(/[-·,\\s]+/).map(x => x.trim()).filter(Boolean);\n    if (!tokens.length) return s;\n    const translated = tokens.map(tk => KO_REGION_DICT_IFRAME[tk] || '');\n    return translated.every(Boolean) ? `${s}（${translated.join('-')}）` : s;\n}\nfunction translateKakaoLocationMsg(msgId, btnEl) {\n    if (!activeKakaoContactId || !msgId) return;\n    if (btnEl) { btnEl.disabled = true; btnEl.textContent = '⏳ 正在翻译...'; }\n    postToHost({ type: 'S26_KT_TRANSLATE_LOCATION', contactId: activeKakaoContactId, msgId });\n}\n\nfunction renderSingleKakaoRichMessage(msg, chatCtx, allMsgs = []) {\n    if (!msg) return '';\n    const kind = msg.kind || 'text';\n    const sender = msg.sender || msg.n || '';\n    const time = msg.time || msg.t || '';\n    const dispSender = isSenderMe(sender, msg.avatar) ? (appState.userName || '我') : sender;\n    const isUnreadByOther = msg.read === false;\n    const readLabel = isUnreadByOther ? '未读' : '已读';\n    const readExtraCls = isUnreadByOther ? ' kp-unread-state' : '';\n    const safeMsgId = escapeHtml(msg.id || '');\n    const isChecked = selectedKtMsgIds.has(msg.id || '');\n    const selectChk = `<input type=\"checkbox\" class=\"kt-msg-select-chk\" data-msg-id=\"${safeMsgId}\" ${isChecked ? 'checked' : ''} onchange=\"toggleKtMsgSelection('${safeMsgId}', this.checked)\" title=\"勾选以批量删除或移动\">`;\n    const actionCol = `<div class=\"kt-msg-action-col\"><button type=\"button\" class=\"kt-single-move-btn\" onclick=\"openKtMoveModal(['${safeMsgId}'])\" title=\"移到其他对话\">↪</button><button type=\"button\" class=\"kt-single-del-btn\" onclick=\"deleteSingleKakaoMessage('${safeMsgId}')\" title=\"删除此条\">✕</button></div>`;\n\n    let innerHtml = '';\n    if (kind === 'date') {\n        innerHtml = `<div class=\"kp-date-wrap\"><span class=\"kp-date-pill\">📅 ${escapeHtml(msg.text || '')}</span></div>`;\n    } else if (kind === 'system') {\n        innerHtml = `<div class=\"kp-sys-wrap\"><span class=\"kp-sys-pill\"><span>${formatBilingual(msg.text || '')}</span>${time ? `<span class=\"kp-sys-time\">${escapeHtml(time)}</span>` : ''}</span></div>`;\n    } else {\n        const roleCls = getKpRoleClass(sender, chatCtx, msg.avatar, allMsgs);\n        const avInfo = renderAvatarBoxStyleAndText(sender, msg.avatar);\n        const metaHtml = `<div class=\"kp-meta\"><span class=\"kp-read${readExtraCls}\">${readLabel}</span><span>${escapeHtml(time)}</span></div>`;\n        let bodyStackHtml = '';\n        if (kind === 'voice') {\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><details class=\"kp-voice-details\"><summary class=\"kp-voice-sum\"><span class=\"kp-voice-play\"></span><span class=\"kp-voice-wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"kp-voice-dur\">${escapeHtml(msg.duration || \"5''\")}</span></summary><div class=\"kp-voice-trans\">${formatBilingual(msg.text || '')}</div></details>${metaHtml}</div>`;\n        } else if (kind === 'quote') {\n            const qType = msg.quoteType || '文字';\n            const qClean = String(msg.quoteContent || '').replace(/╒═════|╘═════/g, '').trim();\n            const qPrefix = qType === '语音' ? '🎙️ ' : qType === '图片' ? '🖼️ ' : qType === '定位' ? '📍 ' : qType === '转账' ? '💸 ' : '';\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-bub\"><div class=\"kp-quote-box\"><span class=\"kp-quote-who\">${escapeHtml(msg.quoteSender || '')}</span><span class=\"kp-quote-prev\">${qPrefix}${formatBilingual(qClean)}</span></div><div>${formatBilingual(msg.text || '')}</div></div>${metaHtml}</div>`;\n        } else if (kind === 'location') {\n            const rawTitle = String(msg.locTitle || msg.text || '').trim();\n            const rawRegion = String(msg.locRegion || '').trim();\n            const fullTitle = (msg.locTitleCn && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(rawTitle)) ? `${rawTitle}（${msg.locTitleCn}）` : rawTitle;\n            const fullRegion = (msg.locRegionCn && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(rawRegion)) ? `${rawRegion}（${msg.locRegionCn}）` : autoTranslateKoRegionIframe(rawRegion);\n            const footHtml = (iframeNeedsCnTrans(fullTitle) || iframeNeedsCnTrans(fullRegion))\n                ? `<button type=\"button\" class=\"kp-loc-foot kp-loc-trans-btn\" onclick=\"translateKakaoLocationMsg('${safeMsgId}', this)\">🌐 点击翻译此地点</button>`\n                : `<span class=\"kp-loc-foot\">查看位置</span>`;\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-loc-card\"><div class=\"kp-loc-map\"><span class=\"kp-loc-pin\"></span></div><div class=\"kp-loc-info\"><span class=\"kp-loc-title\">${formatBilingual(fullTitle)}</span>${fullRegion ? `<span class=\"kp-loc-desc\">${formatBilingual(fullRegion)}</span>` : ''}${footHtml}</div></div>${metaHtml}</div>`;\n        } else if (kind === 'transfer') {\n            const statusTxt = roleCls === 'kp-me' ? '已发送一笔转账' : '收到一笔转账';\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-pay-card\"><div class=\"kp-pay-head\"><span class=\"kp-pay-ico\">₩</span><div><span class=\"kp-pay-brand-m\">KakaoPay</span><span class=\"kp-pay-brand-s\">转账消息</span></div></div><div class=\"kp-pay-body\"><span class=\"kp-pay-lbl\">${statusTxt}</span><span class=\"kp-pay-amt\">${escapeHtml(msg.amount || '')}</span>${msg.note ? `<span class=\"kp-pay-note\">${formatBilingual(msg.note)}</span>` : ''}</div><span class=\"kp-pay-foot\">查看转账</span></div>${metaHtml}</div>`;\n        } else if (kind === 'recall') {\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-recall-bub\"><details><summary class=\"kp-recall-sum\"><span>✕ 消息已被撤回</span><span class=\"kp-recall-hint\">偷看一下</span></summary><span class=\"kp-recall-hidden\">${formatBilingual(msg.text || '')}</span></details></div>${metaHtml}</div>`;\n        } else {\n            const raw = sanitizeKakaoStickerTokens(String(msg.text ?? msg.m ?? ''));\n            const tokenRegex = /\\[bqb:([^|\\]]+):([^\\]]+)\\]/g;\n            const parts = [];\n            let lastIdx = 0, match;\n            while ((match = tokenRegex.exec(raw)) !== null) {\n                if (match.index > lastIdx) parts.push({ type: 'text', value: raw.slice(lastIdx, match.index) });\n                parts.push({ type: 'emoji', value: match[0] });\n                lastIdx = match.index + match[0].length;\n            }\n            if (lastIdx < raw.length) parts.push({ type: 'text', value: raw.slice(lastIdx) });\n            const contentParts = parts.filter(p => p.type === 'emoji' || p.value.trim() !== '');\n            if (!contentParts.length) contentParts.push({ type: 'text', value: raw });\n            bodyStackHtml = contentParts.map((part, idx) => {\n                const mHtml = (idx === contentParts.length - 1) ? metaHtml : '';\n                if (part.type === 'emoji') return `<div class=\"kp-line-wrap\"><div style=\"line-height:0;\">${parseKakaoEmoji(part.value)}</div>${mHtml}</div>`;\n                const tv = part.value.trim();\n                if (tv.startsWith('╒═════') && tv.endsWith('╘═════')) return `<div class=\"kp-line-wrap\">${renderPhotoOrTextHtml(tv)}${mHtml}</div>`;\n                return `<div class=\"kp-line-wrap\"><div class=\"kp-bub\">${renderPhotoOrTextHtml(part.value)}</div>${mHtml}</div>`;\n            }).join('');\n        }\n        innerHtml = `<div class=\"kp-msg-block\"><div class=\"kp-row ${roleCls}\"><div class=\"kp-av\" style=\"${avInfo.style}\">${avInfo.text}</div><div class=\"kp-col\"><div class=\"kp-sender\">${escapeHtml(dispSender)}</div><div class=\"kp-stack\">${bodyStackHtml}</div></div></div></div>`;\n    }\n    return `<div class=\"kt-msg-wrapper\" data-msg-id=\"${safeMsgId}\">${selectChk}<div class=\"kt-msg-inner\">${innerHtml}</div>${actionCol}</div>`;\n}\n\nfunction extractConcisePreviewStr(rawText) {\n    const flat = String(rawText ?? '').replace(/\\s+/g, ' ').trim();\n    if (!flat) return '';\n    const m = flat.match(/^([\\s\\S]*?)[（(]([^()（）]{2,})[）)]\\s*$/);\n    if (m && /[一-龥]/.test(m[2]) && /[가-힣A-Za-z]/.test(m[1])) return m[2].trim();\n    return flat;\n}\nfunction kakaoPreviewText(msg, isGroup = false) {\n    if (!msg) return '暂无消息';\n    if (typeof msg === 'string') msg = { kind: 'text', text: msg };\n    const kind = msg.kind || 'text';\n    let body = '';\n    if (kind === 'voice') body = `[语音 ${msg.duration || ''}] ${extractConcisePreviewStr(msg.text || '')}`;\n    else if (kind === 'transfer') { const note = extractConcisePreviewStr(msg.note || ''); body = `[转账 ${msg.amount || ''}]${note ? ' ' + note : ''}`; }\n    else if (kind === 'location') body = `[定位] ${msg.locTitleCn || extractConcisePreviewStr(msg.locTitle || msg.locRegion || '')}`;\n    else if (kind === 'recall') body = '撤回了一条消息';\n    else if (kind === 'quote') body = `[回复] ${extractConcisePreviewStr(msg.text || '')}`;\n    else if (kind === 'system') body = `[系统] ${extractConcisePreviewStr(msg.text || '')}`;\n    else if (kind === 'date') body = `📅 ${msg.text || ''}`;\n    else {\n        const healed = sanitizeKakaoStickerTokens(String(msg.text ?? msg.m ?? ''));\n        if (healed.includes('╒═════')) body = '[图片] ' + extractConcisePreviewStr(healed.replace(/╒═════|╘═════/g, '').trim());\n        else { const val = healed.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, '[$2]').trim(); body = val ? extractConcisePreviewStr(val) : '[表情包]'; }\n    }\n    if (isGroup && msg.sender && kind !== 'date' && kind !== 'system') body = `${isSenderMe(msg.sender, msg.avatar) ? '我' : shortMemberName(msg.sender)}: ${body}`;\n    return escapeHtml(body.replace(/\\s+/g, ' ').trim());\n}\nfunction kakaoChatInitial(name) {\n    const clean = String(name || 'Chat').replace(/\\s*[（(][^）)]*[）)]\\s*$/, '').trim();\n    return clean.replace(/[^가-힣A-Za-z0-9一-龥]/g, '').slice(0, 2) || 'KT';\n}\nfunction switchKakaoTab(tab) {\n    activeKtTab = tab || 'chats';\n    document.querySelectorAll('.kt-tab').forEach(el => el.classList.toggle('active', el.getAttribute('data-kt-tab') === activeKtTab));\n    document.querySelectorAll('.kt-tab-pane').forEach(el => el.classList.toggle('active', el.id === `kt-pane-${activeKtTab}`));\n    const batchBtn = document.getElementById('btn-kt-home-batch');\n    if (batchBtn) batchBtn.style.display = activeKtTab === 'theme' ? 'none' : 'inline-block';\n    if (activeKtTab === 'theme') {\n        if (ktHomeBatchMode) toggleKtHomeBatchMode(false);\n        renderKtThemeUI();\n    } else if (ktHomeBatchMode) {\n        updateKtHomeBatchUI();\n    }\n}\n\nfunction getVisibleHomeContactIds() {\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const contacts = Array.isArray(store.contacts) ? store.contacts : [];\n    if (activeKtTab === 'chats') {\n        return contacts.filter(c => (store.threads?.[c.id]?.messages || []).length > 0).map(c => c.id);\n    }\n    return contacts.map(c => c.id);\n}\n\nfunction updateKtHomeBatchUI() {\n    // 清理已不存在的选中 ID\n    const validIds = new Set((appState.ktStore?.contacts || []).map(c => c.id));\n    Array.from(selectedKtContactIds).forEach(id => { if (!validIds.has(id)) selectedKtContactIds.delete(id); });\n\n    const homeEl = document.getElementById('kt-home');\n    const barEl = document.getElementById('kt-home-batch-bar');\n    const btnToggle = document.getElementById('btn-kt-home-batch');\n    const infoEl = document.getElementById('kt-home-batch-info');\n    const delBtn = document.getElementById('btn-kt-home-del');\n    const mergeBtn = document.getElementById('btn-kt-home-merge');\n    const cnt = selectedKtContactIds.size;\n\n    homeEl?.classList.toggle('home-batch-mode', ktHomeBatchMode);\n    barEl?.classList.toggle('open', ktHomeBatchMode && activeKtTab !== 'theme');\n    if (btnToggle) {\n        btnToggle.classList.toggle('active', ktHomeBatchMode);\n        btnToggle.textContent = ktHomeBatchMode ? '✓ 完成' : '☑️ 多选';\n    }\n    if (infoEl) infoEl.textContent = cnt > 0 ? `已选 ${cnt} 项` : '点击卡片勾选重复项';\n    if (delBtn) {\n        delBtn.disabled = cnt === 0;\n        delBtn.textContent = `🗑️ 删除(${cnt})`;\n    }\n    if (mergeBtn) {\n        mergeBtn.disabled = cnt < 2;\n        mergeBtn.textContent = `🔗 合并(${cnt})`;\n    }\n}\n\nfunction toggleKtHomeBatchMode(forceVal) {\n    ktHomeBatchMode = typeof forceVal === 'boolean' ? forceVal : !ktHomeBatchMode;\n    if (!ktHomeBatchMode) selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    renderKakaoChatList();\n}\n\nfunction toggleKtContactSelection(contactId, forceChecked) {\n    if (!contactId) return;\n    const next = typeof forceChecked === 'boolean' ? forceChecked : !selectedKtContactIds.has(contactId);\n    if (next) selectedKtContactIds.add(contactId);\n    else selectedKtContactIds.delete(contactId);\n    updateKtHomeBatchUI();\n    renderKakaoChatList();\n}\n\nfunction onKtHomeRowClick(contactId) {\n    if (ktHomeBatchMode) {\n        toggleKtContactSelection(contactId);\n    } else {\n        openKakaoChat(contactId);\n    }\n}\n\nfunction selectAllVisibleKtContacts(selectAll) {\n    const visibleIds = getVisibleHomeContactIds();\n    if (selectAll) visibleIds.forEach(id => selectedKtContactIds.add(id));\n    else selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    renderKakaoChatList();\n}\n\nfunction deleteSelectedKtContacts() {\n    const ids = Array.from(selectedKtContactIds);\n    if (!ids.length) return;\n    const store = appState.ktStore || { contacts: [] };\n    const names = ids.map(id => store.contacts.find(c => c.id === id)?.name).filter(Boolean);\n    const preview = names.slice(0, 4).join('、') + (names.length > 4 ? ` 等 ${names.length} 项` : '');\n    if (!confirm(`确定彻底批量删除选中的 ${ids.length} 个联系人/群聊及其全部聊天记录吗？\\n（${preview}）\\n删除后不会自动复活。`)) return;\n    if (ids.includes(activeKakaoContactId)) closeKakaoChat();\n    selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    postToHost({ type: 'S26_KT_DELETE_CONTACTS', contactIds: ids });\n}\n\nfunction mergeSelectedKtContacts() {\n    const ids = Array.from(selectedKtContactIds);\n    if (ids.length < 2) return;\n    const store = appState.ktStore || { contacts: [] };\n    const targetContact = (store.contacts || []).find(c => c.id === ids[0]);\n    const otherNames = ids.slice(1).map(id => store.contacts.find(c => c.id === id)?.name).filter(Boolean);\n    if (!targetContact) return;\n    const tip = `确定将以下 ${ids.length - 1} 个重复对话的聊天记录合并保留到第 1 个选中项中吗？\\n\\n✅ 保留主对话：${targetContact.name}\\n↪ 合并并删除：${otherNames.slice(0, 5).join('、')}${otherNames.length > 5 ? ' 等' : ''}\\n\\n（提示：最先勾选的那个会作为保留项；消息会自动按时间合并且不再弹回重复项）`;\n    if (!confirm(tip)) return;\n    selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    postToHost({ type: 'S26_KT_MERGE_CONTACTS', contactIds: ids });\n}\nfunction renderKtContactAvatarHtml(c, isSmall = false) {\n    const baseCls = isSmall ? 'kt-move-target-av' : 'kt-row-avatar-wrap';\n    if (c?.isDuo) {\n        const mems = Array.isArray(c.members) ? c.members : [];\n        const a = renderAvatarBoxStyleAndText(mems[0] || c.name, '');\n        const b = renderAvatarBoxStyleAndText(mems[1] || '', '');\n        return `<div class=\"${baseCls} duo\"><span class=\"kt-duo-av a\" style=\"${a.style}\">${a.text}</span><span class=\"kt-duo-av b\" style=\"${b.style}\">${b.text}</span></div>`;\n    }\n    if (c?.isGroup) return `<div class=\"${baseCls} group\">${escapeHtml(kakaoChatInitial(c.name))}</div>`;\n    const av = renderAvatarBoxStyleAndText(c?.name || '', c?.avatar || '');\n    return `<div class=\"${baseCls}\" style=\"${av.style}\">${av.text}</div>`;\n}\nfunction getGroupDisplayCount(contact) {\n    if (!contact) return 2;\n    return Math.max(Number(contact.totalCount) || 0, Array.isArray(contact.members) ? contact.members.length : 0) || 2;\n}\nfunction renderKtNameHtml(contact, showPill = true) {\n    const { main, cn } = splitBilingualTitle(contact?.name || 'Chat');\n    let pill = '';\n    if (showPill) {\n        if (contact?.isDuo) pill = `<span class=\"kt-duo-pill\">私聊</span>`;\n        else if (contact?.isGroup) pill = `<span class=\"kt-group-pill\">群 ${getGroupDisplayCount(contact)}</span>`;\n    }\n    if (cn) return `<div class=\"kt-chat-name-block\"><div class=\"kt-chat-name\">${escapeHtml(main)}${pill}</div><div class=\"kt-chat-name-cn\">${escapeHtml(cn)}</div></div>`;\n    return `<div class=\"kt-chat-name-block\"><div class=\"kt-chat-name\">${escapeHtml(main)}${pill}</div></div>`;\n}\nfunction renderKakaoContactsList() {\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const contacts = Array.isArray(store.contacts) ? store.contacts : [];\n    const singles = contacts.filter(c => !c.isGroup && !c.isDuo);\n    const duos = contacts.filter(c => !!c.isDuo);\n    const groups = contacts.filter(c => !!c.isGroup && !c.isDuo);\n    if (document.getElementById('kt-single-count-label')) document.getElementById('kt-single-count-label').textContent = `👤 单人联系人 (${singles.length})`;\n    if (document.getElementById('kt-duo-count-label')) document.getElementById('kt-duo-count-label').textContent = `💬 双人私聊 (${duos.length})`;\n    if (document.getElementById('kt-group-count-label')) document.getElementById('kt-group-count-label').textContent = `👥 群聊列表 (${groups.length})`;\n    const renderRow = (c) => {\n        const msgCount = (store.threads?.[c.id]?.messages || []).length;\n        const subText = c.isDuo\n            ? (Array.isArray(c.members) && c.members.length >= 2 ? `窥屏私聊 · ${shortMemberName(c.members[0])} ↔ ${shortMemberName(c.members[1])}` : (c.sub || '双人私聊'))\n            : (c.isGroup ? (Array.isArray(c.members) && c.members.length ? c.members.map(shortMemberName).join(' · ') + (Number(c.totalCount) > c.members.length ? ` 等共${c.totalCount}人` : '') : (c.sub || 'K-POP 群聊')) : (c.sub || 'KakaoTalk 好友'));\n        const safeId = escapeHtml(c.id).replace(/'/g, \"\\\\'\");\n        const isPicked = selectedKtContactIds.has(c.id);\n        return `<div class=\"kt-chat-row ${isPicked ? 'batch-picked' : ''}\" onclick=\"onKtHomeRowClick('${safeId}')\"><input type=\"checkbox\" class=\"kt-home-select-chk\" ${isPicked ? 'checked' : ''} onclick=\"event.stopPropagation();toggleKtContactSelection('${safeId}', this.checked)\">${renderKtContactAvatarHtml(c, false)}<div class=\"kt-chat-main\"><div class=\"kt-chat-row-top\">${renderKtNameHtml(c, true)}<div class=\"kt-chat-time\">${msgCount} 条</div></div><div class=\"kt-chat-row-bottom\"><div class=\"kt-chat-preview members-sub\">${escapeHtml(subText)}</div><div class=\"kt-row-bottom-actions\"><button type=\"button\" class=\"kt-row-del-btn\" onclick=\"event.stopPropagation();deleteKakaoContact('${safeId}')\" title=\"删除\">🗑️</button></div></div></div></div>`;\n    };\n    const sEl = document.getElementById('kt-contacts-single'), dEl = document.getElementById('kt-contacts-duo'), gEl = document.getElementById('kt-contacts-group');\n    if (sEl) sEl.innerHTML = singles.length ? singles.map(renderRow).join('') : '<div class=\"kt-list-empty\" style=\"padding:14px;\">暂无单人联系人。正文中产生对话或生成 KKT 后会自动添加，也可点右上角「+ 添加单人」。</div>';\n    if (dEl) dEl.innerHTML = duos.length ? duos.map(renderRow).join('') : '<div class=\"kt-list-empty\" style=\"padding:14px;\">暂无双人私聊。点右上角「+ 新建双人私聊」或生成两位角色私聊即可自动收录。</div>';\n    if (gEl) gEl.innerHTML = groups.length ? groups.map(renderRow).join('') : '<div class=\"kt-list-empty\" style=\"padding:14px;\">暂无保存的群聊。生成群聊或点右上角「+ 新建群聊」后会自动保存在这里。</div>';\n}\nfunction renderKakaoChatList() {\n    renderKakaoContactsList();\n    const list = document.getElementById('kakao-chat-list');\n    if (!list) return;\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const activeChats = (Array.isArray(store.contacts) ? store.contacts : [])\n        .map(c => ({ contact: c, thread: store.threads?.[c.id] || { messages: [] } }))\n        .filter(item => (item.thread.messages || []).length > 0)\n        .sort((a, b) => (b.contact.updatedAt || 0) - (a.contact.updatedAt || 0));\n    if (!activeChats.length) {\n        list.innerHTML = '<div class=\"kt-list-empty\">暂无聊天记录<br>可点上方「📥 同步正文」拉取正文气泡，或点「✨ 续写」/ 桌面「✨ 生成本轮」</div>';\n        updateKtHomeBatchUI();\n        return;\n    }\n    list.innerHTML = activeChats.map(({ contact, thread }) => {\n        const msgs = thread.messages || [];\n        const last = msgs[msgs.length - 1] || null;\n        const unread = Number(thread.unread || 0);\n        const safeId = escapeHtml(contact.id).replace(/'/g, \"\\\\'\");\n        const isPicked = selectedKtContactIds.has(contact.id);\n        return `<div class=\"kt-chat-row ${isPicked ? 'batch-picked' : ''}\" onclick=\"onKtHomeRowClick('${safeId}')\"><input type=\"checkbox\" class=\"kt-home-select-chk\" ${isPicked ? 'checked' : ''} onclick=\"event.stopPropagation();toggleKtContactSelection('${safeId}', this.checked)\">${renderKtContactAvatarHtml(contact, false)}<div class=\"kt-chat-main\"><div class=\"kt-chat-row-top\">${renderKtNameHtml(contact, true)}<div class=\"kt-chat-time\">${escapeHtml(last?.time || last?.t || '')}</div></div><div class=\"kt-chat-row-bottom\"><div class=\"kt-chat-preview\">${kakaoPreviewText(last, !!(contact.isGroup || contact.isDuo))}</div><div class=\"kt-row-bottom-actions\">${unread > 0 ? `<div class=\"kt-unread\">${unread > 99 ? '99+' : unread}</div>` : ''}<button type=\"button\" class=\"kt-row-del-btn\" onclick=\"event.stopPropagation();deleteKakaoThread('${safeId}')\" title=\"清空该对话消息\">🗑️</button></div></div></div></div>`;\n    }).join('');\n    updateKtHomeBatchUI();\n}\nfunction toggleKtMembersDrawer(forceVal) {\n    const grpDrawer = document.getElementById('kt-members-drawer'), sglDrawer = document.getElementById('kt-single-avatar-drawer');\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n    if (!contact || contact.isDuo) { ktMembersDrawerOpen = false; grpDrawer?.classList.remove('open'); sglDrawer?.classList.remove('open'); return; }\n    ktMembersDrawerOpen = typeof forceVal === 'boolean' ? forceVal : !ktMembersDrawerOpen;\n    if (contact.isGroup) { grpDrawer?.classList.toggle('open', ktMembersDrawerOpen); sglDrawer?.classList.remove('open'); }\n    else { grpDrawer?.classList.remove('open'); sglDrawer?.classList.toggle('open', ktMembersDrawerOpen); }\n}\nfunction openKakaoChat(contactId, preserveScroll = false) {\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const contact = (store.contacts || []).find(c => c.id === contactId);\n    if (!contact) return;\n    const isSameChat = activeKakaoContactId === contactId;\n    activeKakaoContactId = contactId;\n    if (!isSameChat) { ktMembersDrawerOpen = false; ktAddMemberPanelOpen = false; }\n    const thread = store.threads?.[contactId] || { messages: [], unread: 0 };\n    if (thread.unread > 0) { thread.unread = 0; postToHost({ type: 'S26_KT_MARK_READ', contactId }); }\n    const { main, cn } = splitBilingualTitle(contact.name || 'Chat');\n    const titleEl = document.getElementById('kt-title');\n    if (titleEl) titleEl.innerHTML = cn ? `${escapeHtml(main)}<span class=\"kt-detail-name-cn\">${escapeHtml(cn)}</span>` : escapeHtml(main);\n\n    const members = Array.isArray(contact.members) ? contact.members : [];\n    const chipEl = document.getElementById('kt-member-toggle-chip'), subEl = document.getElementById('kt-sub');\n    const drawerEl = document.getElementById('kt-members-drawer'), drawerLbl = document.getElementById('kt-members-drawer-label'), drawerChips = document.getElementById('kt-members-chips');\n    const msgs = thread.messages || [], swapBtn = document.getElementById('btn-kt-swap-duo'), ktInputEl = document.getElementById('kt-input');\n\n    if (contact.isDuo) {\n        if (swapBtn) swapBtn.style.display = 'inline-flex';\n        if (chipEl) { chipEl.textContent = '💬 双人私聊'; chipEl.classList.add('visible'); }\n        const rightCanon = getDuoRightCanon(contact, msgs);\n        const m0 = members[0] ? shortMemberName(members[0]) : '左侧', m1 = members[1] ? shortMemberName(members[1]) : '右侧';\n        const isM0Right = members[0] && getCanonNameIframe(members[0]) === rightCanon;\n        const leftName = isM0Right ? m1 : m0, rightName = isM0Right ? m0 : m1;\n        if (subEl) subEl.textContent = `左：${leftName} ｜ 右：${rightName}（点 ⇄ 换边）`;\n        drawerEl?.classList.remove('open');\n        document.getElementById('kt-single-avatar-drawer')?.classList.remove('open');\n        if (ktInputEl) ktInputEl.placeholder = `输入私聊方向，点 ✨ 让 ${leftName} 和 ${rightName} 接着聊...`;\n        setKtComposerModeForChat(contact, msgs);\n    } else if (contact.isGroup) {\n        if (swapBtn) swapBtn.style.display = 'none';\n        const memCount = getGroupDisplayCount(contact), hasExtra = memCount > members.length;\n        if (chipEl) { chipEl.textContent = `👥 ${memCount}人 ▾`; chipEl.classList.add('visible'); }\n        if (subEl) {\n            const namesLine = members.length ? members.map(shortMemberName).join('、') : (contact.sub || '点击查看群成员');\n            subEl.textContent = (members.length && hasExtra) ? `${namesLine} 等${memCount}人` : namesLine;\n        }\n        if (drawerLbl) drawerLbl.textContent = hasExtra ? `重要成员 (${members.length}) · 全群共 ${memCount} 人` : `群聊成员 (${memCount})`;\n        const convBtn = document.getElementById('btn-kt-convert-duo');\n        if (convBtn) convBtn.style.display = (members.length === 2 && !(Number(contact.totalCount) >= 3)) ? 'inline-block' : 'none';\n        if (drawerChips) {\n            const list = members.length ? members : String(contact.sub || '').split(/[,，、;；]+/).map(s => s.trim()).filter(Boolean);\n            const extraChip = hasExtra ? `<span class=\"kt-member-chip more-chip\">+ 其他 ${memCount - list.length} 位成员</span>` : '';\n            drawerChips.innerHTML = list.length\n                ? list.map(m => {\n                    const isMe = isSenderMe(m), dispName = isMe ? (appState.userName || m || '我') : m;\n                    const av = renderAvatarBoxStyleAndText(m, isMe ? '__USER__' : '');\n                    return `<span class=\"kt-member-chip${isMe ? ' me-chip' : ''}\"><span class=\"kt-member-chip-av\" style=\"${av.style}\">${av.text}</span><span>${escapeHtml(dispName)}</span>${isMe ? '<span class=\"kt-member-me-tag\">我</span>' : ''}<button type=\"button\" class=\"kt-member-chip-del\" onclick=\"event.stopPropagation();removeGroupMemberByName('${escapeHtml(m).replace(/'/g, \"\\\\'\")}')\" title=\"移出群成员\">×</button></span>`;\n                }).join('') + extraChip\n                : '<span style=\"font-size:11px;color:#889;\">暂无成员，点上方「+ 加成员」添加</span>';\n            renderKtQuickPickCandidates(contact);\n        }\n        drawerEl?.classList.toggle('open', ktMembersDrawerOpen);\n        document.getElementById('kt-single-avatar-drawer')?.classList.remove('open');\n        document.getElementById('kt-add-member-panel')?.classList.toggle('open', ktMembersDrawerOpen && ktAddMemberPanelOpen);\n        document.getElementById('btn-kt-toggle-add-member')?.classList.toggle('active', ktAddMemberPanelOpen);\n        if (ktInputEl) ktInputEl.placeholder = '点 ↵ 连发上屏 · 点纸飞机让群里回复';\n        setKtComposerModeForChat(contact, msgs);\n    } else {\n        if (swapBtn) swapBtn.style.display = 'none';\n        chipEl?.classList.remove('visible');\n        if (subEl) subEl.textContent = (contact.sub && contact.sub !== 'KakaoTalk 好友') ? `${contact.sub} · 点顶栏改名/换头像` : 'KakaoTalk 好友 · 点顶栏可改名/换头像';\n        drawerEl?.classList.remove('open');\n        const sglDrawer = document.getElementById('kt-single-avatar-drawer'), sglTitle = document.getElementById('kt-single-av-title'), sglPrev = document.getElementById('kt-single-av-preview'), sglReset = document.getElementById('btn-kt-single-av-reset');\n        const avKey = getCustomAvatarKeyForSender(contact.name, contact.avatar);\n        const av = renderAvatarBoxStyleAndText(contact.name, contact.avatar);\n        if (sglTitle) sglTitle.textContent = `${shortMemberName(contact.name)} 资料与头像`;\n        if (sglPrev) { sglPrev.setAttribute('style', av.style); sglPrev.innerHTML = av.text; }\n        if (sglReset) sglReset.style.display = (appState.assets?.customAvatars && appState.assets.customAvatars[avKey]) ? 'inline-block' : 'none';\n        sglDrawer?.classList.toggle('open', ktMembersDrawerOpen);\n        if (ktInputEl) ktInputEl.placeholder = '点 ↵ 连发上屏 · 点纸飞机让对方回复';\n        setKtComposerModeForChat(contact, msgs);\n    }\n\n    applyKtThemeToDOM();\n    const chatArea = document.getElementById('kakao-chat');\n    const prevTop = chatArea.scrollTop, prevCount = Number(chatArea.dataset.msgCount || 0);\n    const wasNearBottom = (chatArea.scrollHeight - chatArea.scrollTop - chatArea.clientHeight) < 130;\n    chatArea.dataset.msgCount = String(msgs.length);\n    chatArea.innerHTML = msgs.length\n        ? msgs.map(m => renderSingleKakaoRichMessage(m, contact, msgs)).join('')\n        : (contact.isDuo ? '<div class=\"kt-list-empty\">暂无双人私聊记录，点右上角「✨」或在下方输入话题让他们开始私聊</div>' : '<div class=\"kt-list-empty\">暂无聊天记录，可点左下角 ＋ / ☺ 或输入消息开始聊天</div>');\n    chatArea.classList.toggle('manage-mode', ktManageMode);\n    document.getElementById('kt-edit-banner')?.classList.toggle('open', ktManageMode);\n    document.getElementById('btn-kt-manage-msg')?.classList.toggle('active-del', ktManageMode);\n    document.getElementById('kt-detail').classList.add('active');\n    const shouldJumpBottom = !preserveScroll || !isSameChat || (msgs.length > prevCount && wasNearBottom) || ktForceScrollBottomNext;\n    ktForceScrollBottomNext = false;\n    setTimeout(() => { chatArea.scrollTop = shouldJumpBottom ? chatArea.scrollHeight : prevTop; }, 30);\n}\nfunction closeKakaoChat() {\n    activeKakaoContactId = ''; ktManageMode = false; selectedKtMsgIds.clear();\n    closeKtMoveModal(); closeKtComposerDrawers(); closeKtRichModal();\n    ktMembersDrawerOpen = false; ktAddMemberPanelOpen = false;\n    document.getElementById('kt-add-member-panel')?.classList.remove('open');\n    document.getElementById('kt-detail').classList.remove('active');\n    document.getElementById('kt-members-drawer')?.classList.remove('open');\n    document.getElementById('kt-single-avatar-drawer')?.classList.remove('open');\n    document.getElementById('kt-edit-banner')?.classList.remove('open');\n    document.getElementById('btn-kt-manage-msg')?.classList.remove('active-del');\n    renderKakaoChatList();\n}\nfunction updateKtManageBannerUI() {\n    const cnt = selectedKtMsgIds.size;\n    const moveBtn = document.getElementById('btn-kt-batch-move'), delBtn = document.getElementById('btn-kt-batch-del'), txt = document.getElementById('kt-edit-banner-text');\n    if (moveBtn) { moveBtn.style.display = cnt > 0 ? 'inline-block' : 'none'; moveBtn.textContent = `↪ 移走(${cnt})`; }\n    if (delBtn) { delBtn.style.display = cnt > 0 ? 'inline-block' : 'none'; delBtn.textContent = `🗑️ 删除(${cnt})`; }\n    if (txt) txt.textContent = cnt > 0 ? `已选 ${cnt} 条` : '点 ↪ 移动 / ✕ 删除 / 勾选批量操作';\n}\nfunction deleteSelectedKtMsgs() {\n    if (!activeKakaoContactId) return;\n    const ids = Array.from(selectedKtMsgIds);\n    if (!ids.length || !confirm(`确定批量删除选中的 ${ids.length} 条消息吗？`)) return;\n    selectedKtMsgIds.clear(); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_DELETE_MSGS', contactId: activeKakaoContactId, msgIds: ids });\n}\nfunction toggleKtMsgSelection(msgId, checked) {\n    if (!msgId) return;\n    if (checked) selectedKtMsgIds.add(msgId); else selectedKtMsgIds.delete(msgId);\n    updateKtManageBannerUI();\n}\nfunction toggleKtManageMode(forceVal) {\n    ktManageMode = typeof forceVal === 'boolean' ? forceVal : !ktManageMode;\n    if (!ktManageMode) { selectedKtMsgIds.clear(); closeKtMoveModal(); }\n    document.getElementById('kakao-chat')?.classList.toggle('manage-mode', ktManageMode);\n    document.getElementById('kt-edit-banner')?.classList.toggle('open', ktManageMode);\n    document.getElementById('btn-kt-manage-msg')?.classList.toggle('active-del', ktManageMode);\n    updateKtManageBannerUI();\n}\nfunction openMoveSelectedMsgsModal() { const ids = Array.from(selectedKtMsgIds); if (ids.length) openKtMoveModal(ids); }\nfunction openKtMoveModal(msgIds) {\n    if (!activeKakaoContactId || !Array.isArray(msgIds) || !msgIds.length) return;\n    pendingMoveMsgIds = msgIds.filter(Boolean);\n    if (!pendingMoveMsgIds.length) return;\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const pickedMsgs = (store.threads?.[activeKakaoContactId]?.messages || []).filter(m => pendingMoveMsgIds.includes(m.id));\n    if (document.getElementById('kt-move-title')) document.getElementById('kt-move-title').textContent = pendingMoveMsgIds.length > 1 ? `↪ 将选中的 ${pendingMoveMsgIds.length} 条消息移至...` : '↪ 将此消息移至其他对话';\n    if (document.getElementById('kt-move-preview')) {\n        document.getElementById('kt-move-preview').innerHTML = pickedMsgs.length === 1\n            ? `<b>待移动：</b>${kakaoPreviewText(pickedMsgs[0], false)}`\n            : `<b>已选 ${pickedMsgs.length} 条：</b>${pickedMsgs.slice(0, 2).map(m => kakaoPreviewText(m, false)).join(' / ')}${pickedMsgs.length > 2 ? ' ...' : ''}`;\n    }\n    const others = (store.contacts || []).filter(c => c.id !== activeKakaoContactId);\n    const singles = others.filter(c => !c.isGroup && !c.isDuo), duos = others.filter(c => !!c.isDuo), groups = others.filter(c => !!c.isGroup && !c.isDuo);\n    const renderTarget = (c) => {\n        const sub = c.isDuo ? (Array.isArray(c.members) && c.members.length >= 2 ? `${shortMemberName(c.members[0])} ↔ ${shortMemberName(c.members[1])}` : '双人私聊') : (c.isGroup ? (Array.isArray(c.members) && c.members.length ? c.members.map(shortMemberName).join(' · ') : (c.sub || '群聊')) : (c.sub || '单人聊天'));\n        return `<div class=\"kt-move-target-row\" onclick=\"confirmMoveKtMsgsTo('${escapeHtml(c.id)}')\">${renderKtContactAvatarHtml(c, true)}<div class=\"kt-move-target-info\"><div class=\"kt-move-target-name\">${escapeHtml(c.name)}</div><div class=\"kt-move-target-sub\">${escapeHtml(sub)}</div></div><span style=\"font-size:12px;color:#5b3cc4;font-weight:800;\">移入 ›</span></div>`;\n    };\n    const listEl = document.getElementById('kt-move-list');\n    if (listEl) {\n        if (!others.length) listEl.innerHTML = '<div class=\"kt-list-empty\" style=\"padding:20px 10px;\">目前没有其他对话，可点下方按钮新建单人、双人私聊或群聊并直接移入。</div>';\n        else {\n            let html = '';\n            if (duos.length) html += '<div class=\"kt-move-sec-lbl\">💬 双人私聊</div>' + duos.map(renderTarget).join('');\n            if (singles.length) html += '<div class=\"kt-move-sec-lbl\" style=\"margin-top:4px;\">👤 单人联系人</div>' + singles.map(renderTarget).join('');\n            if (groups.length) html += '<div class=\"kt-move-sec-lbl\" style=\"margin-top:4px;\">👥 群聊</div>' + groups.map(renderTarget).join('');\n            listEl.innerHTML = html;\n        }\n    }\n    document.getElementById('kt-move-modal')?.classList.add('open');\n}\nfunction closeKtMoveModal() { pendingMoveMsgIds = []; document.getElementById('kt-move-modal')?.classList.remove('open'); }\nfunction confirmMoveKtMsgsTo(targetContactId) {\n    if (!activeKakaoContactId || !targetContactId || !pendingMoveMsgIds.length) return;\n    const idsToMove = [...pendingMoveMsgIds];\n    idsToMove.forEach(id => selectedKtMsgIds.delete(id));\n    closeKtMoveModal(); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_MOVE_MSGS', sourceContactId: activeKakaoContactId, targetContactId, msgIds: idsToMove });\n}\nfunction movePendingMsgsToNewContact(mode) {\n    if (!activeKakaoContactId || !pendingMoveMsgIds.length) return;\n    let createNew = null;\n    if (mode === 'duo') {\n        const p1 = prompt('请输入双人私聊的第 1 位角色（左侧气泡，如：BTS 정국（柾国））：'); if (!p1 || !p1.trim()) return;\n        const p2 = prompt('请输入双人私聊的第 2 位角色（右侧气泡，如：SVT 민규（珉奎））：'); if (!p2 || !p2.trim()) return;\n        createNew = { isDuo: true, isGroup: false, name: '', members: [p1.trim(), p2.trim()], sub: '' };\n    } else if (mode === 'group' || mode === true) {\n        const name = prompt('请输入新群聊名称：'); if (!name || !name.trim()) return;\n        let members = [], sub = '';\n        const memStr = prompt('请输入群成员（用顿号或逗号分隔，可选）：', '');\n        if (memStr && memStr.trim()) { members = memStr.split(/[,，、;；]+/).map(x => x.trim()).filter(Boolean); sub = members.join('、'); }\n        createNew = { isGroup: true, isDuo: false, name: name.trim(), members, sub };\n    } else {\n        const name = prompt('请输入目标联系人姓名（如：EXO 세훈（世勋））：'); if (!name || !name.trim()) return;\n        createNew = { isGroup: false, isDuo: false, name: name.trim(), members: [], sub: '' };\n    }\n    const idsToMove = [...pendingMoveMsgIds];\n    idsToMove.forEach(id => selectedKtMsgIds.delete(id));\n    closeKtMoveModal(); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_MOVE_MSGS', sourceContactId: activeKakaoContactId, targetContactId: '', createNew, msgIds: idsToMove });\n}\nfunction swapDuoPerspective() { if (activeKakaoContactId) postToHost({ type: 'S26_KT_SWAP_DUO_SIDE', contactId: activeKakaoContactId }); }\nfunction convertCurrentGroupToDuo() { if (activeKakaoContactId) postToHost({ type: 'S26_KT_CONVERT_TO_DUO', contactId: activeKakaoContactId }); }\nfunction toggleKtAddMemberPanel(forceVal) {\n    ktAddMemberPanelOpen = typeof forceVal === 'boolean' ? forceVal : !ktAddMemberPanelOpen;\n    if (ktAddMemberPanelOpen && !ktMembersDrawerOpen) { ktMembersDrawerOpen = true; document.getElementById('kt-members-drawer')?.classList.add('open'); }\n    document.getElementById('kt-add-member-panel')?.classList.toggle('open', ktAddMemberPanelOpen);\n    document.getElementById('btn-kt-toggle-add-member')?.classList.toggle('active', ktAddMemberPanelOpen);\n    if (ktAddMemberPanelOpen) {\n        const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n        if (contact) renderKtQuickPickCandidates(contact);\n        setTimeout(() => document.getElementById('kt-add-member-input')?.focus(), 50);\n    }\n}\nfunction renderKtQuickPickCandidates(contact) {\n    const wrap = document.getElementById('kt-quick-pick-wrap');\n    if (!wrap || !contact) return;\n    const members = Array.isArray(contact.members) ? contact.members : [];\n    const existingCanons = new Set(members.map(m => getCanonNameIframe(m)).filter(Boolean));\n    const pool = [], seen = new Set();\n    if (!members.some(m => isSenderMe(m))) {\n        const myName = String(appState.userName || '').trim() || '我';\n        pool.push({ label: myName === '我' ? '我 (User)' : `${myName} (我)`, value: '__USER__', isMe: true });\n    }\n    for (const c of (appState.ktStore?.contacts || [])) {\n        if (!c || c.isGroup || c.isDuo) continue;\n        const canon = getCanonNameIframe(c.name);\n        if (canon && !existingCanons.has(canon) && !seen.has(canon) && !isSenderMe(c.name)) {\n            seen.add(canon);\n            pool.push({ label: shortMemberName(c.name), value: c.name, isMe: false });\n        }\n    }\n    wrap.innerHTML = pool.length\n        ? pool.map(item => `<button type=\"button\" class=\"kt-quick-pick-chip${item.isMe ? ' me-pick' : ''}\" onclick=\"quickAddGroupMember('${escapeHtml(item.value).replace(/'/g, \"\\\\'\")}')\">+ ${escapeHtml(item.label)}</button>`).join('')\n        : '<span style=\"font-size:10.5px;color:#889;\">可在下方直接输入艺人/角色名字加入</span>';\n}\nfunction quickAddGroupMember(name) { if (activeKakaoContactId && name) postToHost({ type: 'S26_KT_ADD_GROUP_MEMBER', contactId: activeKakaoContactId, names: [name] }); }\nfunction addGroupMemberFromInput() {\n    if (!activeKakaoContactId) return;\n    const inp = document.getElementById('kt-add-member-input');\n    const names = (inp?.value || '').trim().split(/[,，、;；\\n]+/).map(x => x.trim()).filter(Boolean);\n    if (!names.length) return;\n    if (inp) inp.value = '';\n    postToHost({ type: 'S26_KT_ADD_GROUP_MEMBER', contactId: activeKakaoContactId, names });\n}\nfunction removeGroupMemberByName(memberName) {\n    if (!activeKakaoContactId || !memberName) return;\n    if (!confirm(`确定将「${shortMemberName(memberName)}」移出本群成员列表吗？\\n（移除后下次续写不会再让 TA 在本群发言，随时可再点「+ 加成员」拉回）`)) return;\n    postToHost({ type: 'S26_KT_REMOVE_GROUP_MEMBER', contactId: activeKakaoContactId, memberName });\n}\nfunction promptRenameGroup() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && c.isGroup);\n    if (!contact) return;\n    const nextName = prompt('请输入新的群聊名称（支持双语，如：97라인 모임（97Line 聚会群））：', contact.name || '');\n    if (nextName === null) return;\n    const trimmed = nextName.trim();\n    if (!trimmed || trimmed === contact.name) return;\n    postToHost({ type: 'S26_KT_RENAME_GROUP', contactId: activeKakaoContactId, newName: trimmed });\n}\nfunction promptRenameSingleContact() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && !c.isGroup && !c.isDuo);\n    if (!contact) return;\n    const nextName = prompt('请输入新的人物名称（支持双语，如：이태용（李泰容）或 NCT 태용（李泰容））：\\n（保存后会自动修正本对话内旧气泡的错名，并记住旧名防止以后同步重复建人）', contact.name || '');\n    if (nextName === null) return;\n    const trimmed = nextName.trim();\n    if (!trimmed || trimmed === contact.name) return;\n    postToHost({ type: 'S26_KT_RENAME_CONTACT', contactId: activeKakaoContactId, newName: trimmed });\n}\nfunction promptEditSingleContactSub() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && !c.isGroup && !c.isDuo);\n    if (!contact) return;\n    const nextSub = prompt('请输入新的人物备注/简介（留空恢复默认「KakaoTalk 好友」）：', contact.sub === 'KakaoTalk 好友' ? '' : (contact.sub || ''));\n    if (nextSub === null) return;\n    postToHost({ type: 'S26_KT_EDIT_CONTACT_SUB', contactId: activeKakaoContactId, newSub: nextSub.trim() });\n}\nfunction promptEditGroupTotalCount() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && c.isGroup);\n    if (!contact) return;\n    const val = prompt(`设置「${contact.name}」的群聊总人数（大群可填 20 或 30，成员栏仍只列重要角色；填 0 恢复按已列成员数显示）：`, String(getGroupDisplayCount(contact)));\n    if (val === null) return;\n    const num = parseInt(String(val).trim(), 10);\n    if (Number.isNaN(num) || num < 0 || num > 999) { alert('请输入 0~999 之间的整数。'); return; }\n    postToHost({ type: 'S26_KT_SET_GROUP_COUNT', contactId: activeKakaoContactId, totalCount: num });\n}\nfunction deleteSingleKakaoMessage(msgId) {\n    if (!activeKakaoContactId || !msgId) return;\n    selectedKtMsgIds.delete(msgId); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_DELETE_MSG', contactId: activeKakaoContactId, msgId });\n}\nfunction clearCurrentChatMessages() {\n    if (activeKakaoContactId && confirm('确定清空这个聊天的全部消息记录吗？（联系人会保留）')) postToHost({ type: 'S26_KT_CLEAR_THREAD', contactId: activeKakaoContactId });\n}\nfunction deleteKakaoThread(contactId) {\n    if (!contactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === contactId);\n    if (confirm(`确定清空「${contact?.name || '该会话'}」的聊天记录吗？（联系人仍会保留）`)) postToHost({ type: 'S26_KT_CLEAR_THREAD', contactId });\n}\nfunction deleteKakaoContact(contactId) {\n    if (!contactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === contactId);\n    if (!confirm(`确定删除联系人/群聊「${contact?.name || '该联系人'}」及其全部聊天记录吗？`)) return;\n    if (activeKakaoContactId === contactId) closeKakaoChat();\n    postToHost({ type: 'S26_KT_DELETE_CONTACT', contactId });\n}\nfunction promptCreateContact(mode) {\n    if (mode === 'duo') {\n        const p1 = prompt('请输入双人私聊的第 1 位角色（左侧气泡，如：BTS 정국（柾国））：'); if (!p1 || !p1.trim()) return;\n        const p2 = prompt('请输入双人私聊的第 2 位角色（右侧气泡，如：SVT 민규（珉奎））：'); if (!p2 || !p2.trim()) return;\n        postToHost({ type: 'S26_KT_CREATE_CONTACT', isDuo: true, isGroup: false, name: '', members: [p1.trim(), p2.trim()], sub: '' });\n        return;\n    }\n    const isGroup = mode === 'group' || mode === true;\n    const name = prompt(isGroup ? '请输入新群聊名称（如：97라인 聚会群）：' : '请输入联系人姓名（如：EXO 세훈（世勋））：');\n    if (!name || !name.trim()) return;\n    let members = [], sub = '', totalCount = 0;\n    if (isGroup) {\n        const memStr = prompt('请输入群内重要角色（顿号或逗号分隔，如：BTS 정국（柾国）、SVT 민규（珉奎））：', '');\n        if (memStr && memStr.trim()) { members = memStr.split(/[,，、;；]+/).map(x => x.trim()).filter(Boolean); sub = members.join('、'); }\n        const cntStr = prompt('群总人数（可选：大群填人数，留空按已填成员数计算）：', '');\n        if (cntStr && cntStr.trim()) { const n = parseInt(cntStr.trim(), 10); if (!Number.isNaN(n) && n >= 3 && n <= 999) totalCount = n; }\n    } else sub = prompt('备注/简介（可选，如：前辈 / 同组合）：', '') || '';\n    postToHost({ type: 'S26_KT_CREATE_CONTACT', isGroup: !!isGroup, isDuo: false, name: name.trim(), members, sub: sub.trim(), totalCount });\n}\n\nfunction requestSyncStoryToKKT() {\n    selectedSyncFloorSet.clear();\n    const listEl = document.getElementById('kt-sync-floor-list');\n    if (listEl) listEl.innerHTML = '<div class=\"kt-list-empty\" style=\"padding:24px 12px;\">正在扫描当前对话全部楼层...</div>';\n    updateKtSyncConfirmBtn();\n    document.getElementById('kt-sync-modal')?.classList.add('open');\n    postToHost({ type: 'S26_KT_LIST_STORY_FLOORS' });\n}\nfunction closeKtSyncFloorModal() { document.getElementById('kt-sync-modal')?.classList.remove('open'); }\nfunction updateKtSyncConfirmBtn() {\n    const btn = document.getElementById('btn-kt-sync-confirm');\n    if (!btn) return;\n    const cnt = selectedSyncFloorSet.size;\n    btn.textContent = `📥 同步已选楼层 (${cnt})`; btn.disabled = cnt === 0; btn.style.opacity = cnt === 0 ? '0.52' : '1';\n}\nfunction getVisibleSyncFloors() { return document.getElementById('kt-sync-only-bubbles')?.checked ? ktSyncFloorCache.filter(f => Number(f.bubbleCount || 0) > 0) : ktSyncFloorCache; }\nfunction renderKtSyncFloorList() {\n    const listEl = document.getElementById('kt-sync-floor-list');\n    const titleEl = document.getElementById('kt-sync-modal-title');\n    if (titleEl) {\n        const totalFloors = ktSyncFloorCache.length;\n        const withBub = ktSyncFloorCache.filter(f => Number(f.bubbleCount || 0) > 0).length;\n        titleEl.textContent = totalFloors > 0 ? `📥 选择同步楼层（含气泡 ${withBub}/${totalFloors} 层）` : '📥 选择要同步的正文楼层';\n    }\n    if (!listEl) return;\n    const visible = getVisibleSyncFloors();\n    if (!visible.length) {\n        listEl.innerHTML = ktSyncFloorCache.length > 0 ? '<div class=\"kt-list-empty\" style=\"padding:22px 12px;\">未检测到含气泡楼层，可取消勾选左上角「仅看含气泡楼层」查看全部楼层。</div>' : '<div class=\"kt-list-empty\" style=\"padding:22px 12px;\">当前聊天暂无可同步的正文楼层。</div>';\n        updateKtSyncConfirmBtn(); return;\n    }\n    listEl.innerHTML = visible.map(f => {\n        const checked = selectedSyncFloorSet.has(f.floor);\n        const roleTag = f.isUser ? '<span class=\"kt-sync-role-tag user\">我</span>' : '<span class=\"kt-sync-role-tag\">AI 正文</span>';\n        const hiddenTag = f.isHidden ? '<span class=\"kt-sync-role-tag hidden-fl\">已隐藏</span>' : '';\n        const bubbleBadge = f.bubbleCount > 0 ? `<span class=\"kt-sync-bubble-badge\">💬 ${f.bubbleCount} 条气泡</span>` : '<span class=\"kt-sync-bubble-badge empty\">无气泡</span>';\n        const sendersHtml = f.senders?.length ? `<div class=\"kt-sync-floor-senders\">涉及：${escapeHtml(f.senders.join('、'))}</div>` : '';\n        return `<div class=\"kt-sync-floor-row ${checked ? 'selected' : ''}\" onclick=\"toggleSyncFloorPick(${f.floor})\"><input type=\"checkbox\" ${checked ? 'checked' : ''} onclick=\"event.stopPropagation();toggleSyncFloorPick(${f.floor})\"><div class=\"kt-sync-floor-main\"><div class=\"kt-sync-floor-top\"><span class=\"kt-sync-floor-num\">#${f.floor} 楼</span>${roleTag}${hiddenTag}${bubbleBadge}</div>${sendersHtml}<div class=\"kt-sync-floor-prev\">${escapeHtml(f.preview || '（空白楼层）')}</div></div></div>`;\n    }).join('');\n    updateKtSyncConfirmBtn();\n}\nfunction toggleSyncFloorPick(floorIdx) { if (selectedSyncFloorSet.has(floorIdx)) selectedSyncFloorSet.delete(floorIdx); else selectedSyncFloorSet.add(floorIdx); renderKtSyncFloorList(); }\nfunction selectAllVisibleSyncFloors(selectAll) { getVisibleSyncFloors().forEach(f => { if (selectAll) selectedSyncFloorSet.add(f.floor); else selectedSyncFloorSet.delete(f.floor); }); renderKtSyncFloorList(); }\nfunction quickSyncLatestFloors() { const forceResync = !!document.getElementById('kt-sync-force-resync')?.checked; closeKtSyncFloorModal(); postToHost({ type: 'S26_KT_SYNC_STORY', forceResync }); }\nfunction confirmSyncSelectedFloors() {\n    const picked = Array.from(selectedSyncFloorSet).sort((a, b) => a - b);\n    if (!picked.length) return;\n    const forceResync = !!document.getElementById('kt-sync-force-resync')?.checked;\n    closeKtSyncFloorModal();\n    postToHost({ type: 'S26_KT_SYNC_STORY', selectedFloors: picked, forceResync });\n}\nfunction requestSingleChatGenerate() {\n    if (!activeKakaoContactId || appState.isGenerating) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n    const dir = prompt(`为「${contact?.name || '当前聊天'}」单独生成后续聊天记录（可选填剧情方向，留空直接生成）：`, '');\n    if (dir !== null) postToHost({ type: 'S26_KT_GENERATE_CHAT', contactId: activeKakaoContactId, direction: dir.trim() });\n}\n\nfunction getCurrentKtTimeStr() {\n    const d = new Date(), hour = d.getHours();\n    return `${hour >= 12 ? '오후' : '오전'} ${hour % 12 || 12}:${d.getMinutes().toString().padStart(2, '0')}`;\n}\nfunction countTrailingUserMsgs(msgs) {\n    if (!Array.isArray(msgs) || !msgs.length) return 0;\n    let cnt = 0;\n    for (let i = msgs.length - 1; i >= 0; i--) {\n        const m = msgs[i];\n        if (!m) break;\n        if (m.kind === 'date' || m.kind === 'system') continue;\n        if (m.source === 'user' || isSenderMe(m.sender, m.avatar)) cnt += 1; else break;\n    }\n    return cnt;\n}\nfunction setKtComposerModeForChat(contact, msgs) {\n    const isDuo = !!contact?.isDuo;\n    ['kt-btn-rich-drawer', 'kt-btn-sticker-drawer', 'kt-stage-btn'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = isDuo ? 'none' : 'inline-flex'; });\n    if (isDuo) closeKtComposerDrawers();\n    if (document.getElementById('kt-send-icon')) document.getElementById('kt-send-icon').innerHTML = isDuo ? KT_SEND_SPARKLE_HTML : KT_SEND_PLANE_SVG;\n    if (document.getElementById('kt-send-btn')) document.getElementById('kt-send-btn').title = isDuo ? '生成双人私聊后续对话' : '确认发送并让对方回复';\n    if (document.getElementById('kt-typing-text')) document.getElementById('kt-typing-text').textContent = contact?.isGroup ? '群成员正在输入...' : '对方正在输入...';\n}\nfunction closeKtComposerDrawers() {\n    ktComposerDrawerMode = '';\n    document.getElementById('kt-rich-drawer')?.classList.remove('open');\n    document.getElementById('kt-sticker-drawer')?.classList.remove('open');\n    document.getElementById('kt-btn-rich-drawer')?.classList.remove('active');\n    document.getElementById('kt-btn-sticker-drawer')?.classList.remove('active');\n}\nfunction toggleKtComposerDrawer(mode) {\n    if (ktComposerDrawerMode === mode) { closeKtComposerDrawers(); return; }\n    ktComposerDrawerMode = mode;\n    document.getElementById('kt-rich-drawer')?.classList.toggle('open', mode === 'rich');\n    document.getElementById('kt-sticker-drawer')?.classList.toggle('open', mode === 'sticker');\n    document.getElementById('kt-btn-rich-drawer')?.classList.toggle('active', mode === 'rich');\n    document.getElementById('kt-btn-sticker-drawer')?.classList.toggle('active', mode === 'sticker');\n    if (mode === 'sticker') renderKtStickerPicker();\n}\nfunction renderKtStickerPicker() {\n    const tabsEl = document.getElementById('kt-stk-tabs'), gridEl = document.getElementById('kt-stk-grid');\n    if (!tabsEl || !gridEl) return;\n    const disabledBuiltins = new Set(Array.isArray(appState.settings?.disabledBuiltinIds) ? appState.settings.disabledBuiltinIds : []);\n    const builtins = (appState.builtinStickers || []).filter(s => !disabledBuiltins.has(s.id)).map(s => ({ id: s.id, name: s.name, src: resolveStickerSrc(s.id), tabKey: 'builtin' }));\n    const groups = Array.isArray(appState.assets?.stickerGroups) && appState.assets.stickerGroups.length ? appState.assets.stickerGroups : [{ id: 'default', name: '自定义', enabled: true }];\n    const customList = (appState.assets?.customStickers || []).map(s => ({ id: s.id, name: s.name || '表情', src: s.src || resolveStickerSrc(s.id), tabKey: 'grp:' + (s.group || 'default') }));\n    const tabs = [{ key: 'all', label: `全部 (${builtins.length + customList.length})` }];\n    if (builtins.length) tabs.push({ key: 'builtin', label: `内置 (${builtins.length})` });\n    for (const g of groups) { const cnt = customList.filter(s => s.tabKey === 'grp:' + g.id).length; if (cnt > 0) tabs.push({ key: 'grp:' + g.id, label: `${g.name} (${cnt})` }); }\n    if (!tabs.some(t => t.key === ktStickerPickerTab)) ktStickerPickerTab = 'all';\n    tabsEl.innerHTML = tabs.map(t => `<button type=\"button\" class=\"kt-stk-tab ${t.key === ktStickerPickerTab ? 'active' : ''}\" onclick=\"switchKtStickerTab('${escapeHtml(t.key).replace(/'/g, \"\\\\'\")}')\">${escapeHtml(t.label)}</button>`).join('');\n    const allItems = [...customList, ...builtins];\n    const visible = ktStickerPickerTab === 'all' ? allItems : allItems.filter(s => s.tabKey === ktStickerPickerTab);\n    gridEl.innerHTML = visible.length\n        ? visible.map(s => `<button type=\"button\" class=\"kt-stk-cell\" onclick=\"sendKtStickerToScreen('${escapeHtml(s.id).replace(/'/g, \"\\\\'\")}', '${escapeHtml(s.name).replace(/'/g, \"\\\\'\")}')\" title=\"点击发到屏幕（不触发回复）\"><img src=\"${escapeHtml(s.src)}\" alt=\"${escapeHtml(s.name)}\" loading=\"lazy\"><span>${escapeHtml(s.name)}</span></button>`).join('')\n        : '<div style=\"grid-column:1/-1;text-align:center;padding:24px 10px;font-size:11.5px;color:#889;\">暂无可用表情包，可在「设置 → 表情包」添加</div>';\n}\nfunction switchKtStickerTab(tabKey) { ktStickerPickerTab = tabKey || 'all'; renderKtStickerPicker(); }\nfunction sendKtStickerToScreen(stickerId, stickerName) {\n    if (!activeKakaoContactId || !stickerId) return;\n    const cleanName = String(stickerName || '表情').replace(/[|\\[\\]]/g, '').trim() || '表情';\n    ktForceScrollBottomNext = true;\n    postToHost({ type: 'S26_KT_STAGE_MSG', contactId: activeKakaoContactId, msgPayload: { kind: 'text', text: `[bqb:${stickerId}:${cleanName}]`, time: getCurrentKtTimeStr() } });\n}\nfunction stageKTMessage() {\n    const inputEl = document.getElementById('kt-input'), text = (inputEl?.value || '').trim();\n    if (!activeKakaoContactId) return;\n    if ((appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId)?.isDuo) { triggerKTReply(); return; }\n    if (!text) return;\n    inputEl.value = ''; ktForceScrollBottomNext = true;\n    postToHost({ type: 'S26_KT_STAGE_MSG', contactId: activeKakaoContactId, msgPayload: { kind: 'text', text, time: getCurrentKtTimeStr() } });\n}\nfunction triggerKTReply() {\n    if (!activeKakaoContactId || appState.isGenerating) return;\n    const inputEl = document.getElementById('kt-input'), text = (inputEl?.value || '').trim();\n    const curContact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n    if (curContact?.isDuo) { if (inputEl) inputEl.value = ''; postToHost({ type: 'S26_KT_GENERATE_CHAT', contactId: activeKakaoContactId, direction: text }); return; }\n    const thread = appState.ktStore?.threads?.[activeKakaoContactId] || { messages: [] };\n    if (!text && countTrailingUserMsgs(thread.messages || []) === 0 && (thread.messages || []).length === 0) { alert('请先输入想说的话、发表情包或富媒体消息，再点纸飞机发送给对方。'); return; }\n    if (inputEl && text) inputEl.value = '';\n    closeKtComposerDrawers(); ktForceScrollBottomNext = true;\n    postToHost({ type: 'S26_KT_TRIGGER_REPLY', contactId: activeKakaoContactId, pendingText: text, timeStr: getCurrentKtTimeStr() });\n}\nfunction sendKTMessage() { triggerKTReply(); }\ndocument.getElementById('kt-input').addEventListener('keydown', (e) => {\n    if (e.key === 'Enter' && !e.shiftKey) {\n        e.preventDefault();\n        if ((appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId)?.isDuo) triggerKTReply();\n        else stageKTMessage();\n    }\n});\nfunction openKtRichModal(kind) {\n    if (!activeKakaoContactId) return;\n    ktActiveRichKind = kind; closeKtComposerDrawers();\n    const titleEl = document.getElementById('kt-rich-modal-title'), bodyEl = document.getElementById('kt-rich-form-body');\n    if (!bodyEl) return;\n    if (kind === 'photo') {\n        if (titleEl) titleEl.textContent = '🖼️ 发送照片卡片';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>照片画面内容描述（对方能读到你拍了什么）</label><textarea id=\"kt-rich-photo-desc\" placeholder=\"例如：练习室镜子前的自拍，手边放着一杯冰美式和刚拆封的歌词本\"></textarea></div>`;\n    } else if (kind === 'voice') {\n        if (titleEl) titleEl.textContent = '🎙️ 发送语音消息';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>语音内容（对方听到的文字，点气泡可展开查看）</label><textarea id=\"kt-rich-voice-text\" placeholder=\"例如：喂？彩排结束了吗，我在保姆车这边等你哦\"></textarea></div><div class=\"kt-rich-field\"><label>语音时长（留空自动估算，如 6''）</label><input type=\"text\" id=\"kt-rich-voice-dur\" placeholder=\"留空自动估算，或手动填 8''\"></div>`;\n    } else if (kind === 'location') {\n        if (titleEl) titleEl.textContent = '📍 发送定位卡片';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>具体地点名称（必填）</label><input type=\"text\" id=\"kt-rich-loc-title\" placeholder=\"例如：성수동 카페거리（圣水洞咖啡街）\"></div><div class=\"kt-rich-field\"><label>所在区域 / 街道（选填）</label><input type=\"text\" id=\"kt-rich-loc-region\" placeholder=\"例如：서울-성동구（首尔-城东区）\" value=\"서울-강남구\"></div>`;\n    } else if (kind === 'transfer') {\n        if (titleEl) titleEl.textContent = '💸 发送转账卡片';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>转账金额（必填）</label><input type=\"text\" id=\"kt-rich-pay-amount\" placeholder=\"例如：₩50,000\" value=\"₩30,000\"></div><div class=\"kt-rich-field\"><label>转账备注（选填，对方能看到）</label><input type=\"text\" id=\"kt-rich-pay-note\" placeholder=\"例如：刚刚的咖啡钱！\"></div>`;\n    } else if (kind === 'quote') {\n        if (titleEl) titleEl.textContent = '↩️ 发送引用回复';\n        const recent = (appState.ktStore?.threads?.[activeKakaoContactId]?.messages || []).filter(m => m && m.kind !== 'date' && m.kind !== 'system').slice(-12).reverse();\n        const optsHtml = recent.length\n            ? recent.map((m, idx) => `<option value=\"${idx}\">${escapeHtml(isSenderMe(m.sender, m.avatar) ? (appState.userName || '我') : shortMemberName(m.sender || ''))}: ${kakaoPreviewText(m, false).replace(/<[^>]+>/g, '').slice(0, 36)}</option>`).join('')\n            : '<option value=\"\">（当前无历史消息可引用）</option>';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>选择要引用的消息</label><select id=\"kt-rich-quote-idx\">${optsHtml}</select></div><div class=\"kt-rich-field\"><label>你的回复内容</label><textarea id=\"kt-rich-quote-reply\" placeholder=\"输入回复这句话的内容...\"></textarea></div>`;\n    }\n    document.getElementById('kt-rich-modal')?.classList.add('open');\n    setTimeout(() => bodyEl.querySelector('textarea, input')?.focus(), 50);\n}\nfunction closeKtRichModal() { ktActiveRichKind = ''; document.getElementById('kt-rich-modal')?.classList.remove('open'); }\nfunction submitKtRichMessage(alsoTriggerReply = false) {\n    if (!activeKakaoContactId || !ktActiveRichKind) return;\n    const time = getCurrentKtTimeStr();\n    let msgPayload = null;\n    if (ktActiveRichKind === 'photo') {\n        const desc = (document.getElementById('kt-rich-photo-desc')?.value || '').trim(); if (!desc) { alert('请填写照片画面描述'); return; }\n        msgPayload = { kind: 'text', text: `╒═════ ${desc} ╘═════`, time };\n    } else if (ktActiveRichKind === 'voice') {\n        const text = (document.getElementById('kt-rich-voice-text')?.value || '').trim(); if (!text) { alert('请填写语音内容'); return; }\n        let dur = (document.getElementById('kt-rich-voice-dur')?.value || '').trim();\n        if (!dur) dur = `${Math.max(2, Math.min(59, Math.round(text.length / 3.5)))}''`;\n        else if (/^\\d+$/.test(dur)) dur = `${dur}''`;\n        msgPayload = { kind: 'voice', duration: dur, text, time };\n    } else if (ktActiveRichKind === 'location') {\n        const locTitle = (document.getElementById('kt-rich-loc-title')?.value || '').trim(), locRegion = (document.getElementById('kt-rich-loc-region')?.value || '').trim();\n        if (!locTitle) { alert('请填写具体地点名称'); return; }\n        msgPayload = { kind: 'location', locRegion, locTitle, text: locTitle, time };\n    } else if (ktActiveRichKind === 'transfer') {\n        const amount = (document.getElementById('kt-rich-pay-amount')?.value || '').trim(), note = (document.getElementById('kt-rich-pay-note')?.value || '').trim();\n        if (!amount) { alert('请填写转账金额'); return; }\n        msgPayload = { kind: 'transfer', amount, note, text: note, time };\n    } else if (ktActiveRichKind === 'quote') {\n        const reply = (document.getElementById('kt-rich-quote-reply')?.value || '').trim(), idxStr = document.getElementById('kt-rich-quote-idx')?.value;\n        if (!reply) { alert('请填写回复内容'); return; }\n        const recent = (appState.ktStore?.threads?.[activeKakaoContactId]?.messages || []).filter(m => m && m.kind !== 'date' && m.kind !== 'system').slice(-12).reverse();\n        const picked = idxStr !== '' ? recent[Number(idxStr)] : null;\n        if (!picked) { alert('当前没有可引用的消息'); return; }\n        const qSender = isSenderMe(picked.sender, picked.avatar) ? (appState.userName || '我') : (picked.sender || '');\n        let qType = '文字', qContent = String(picked.text || '');\n        if (picked.kind === 'voice') { qType = '语音'; qContent = picked.duration || \"5''\"; }\n        else if (picked.kind === 'location') { qType = '定位'; qContent = picked.locTitle || picked.locRegion || '定位'; }\n        else if (picked.kind === 'transfer') { qType = '转账'; qContent = picked.amount || '转账'; }\n        else if (qContent.includes('╒═════')) { qType = '图片'; qContent = qContent.replace(/╒═════|╘═════/g, '').trim().slice(0, 32); }\n        else qContent = qContent.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, '[$2]').trim().slice(0, 40);\n        msgPayload = { kind: 'quote', quoteSender: qSender, quoteType: qType, quoteContent: qContent, text: reply, time };\n    }\n    if (!msgPayload) return;\n    closeKtRichModal(); ktForceScrollBottomNext = true;\n    if (alsoTriggerReply) postToHost({ type: 'S26_KT_TRIGGER_REPLY', contactId: activeKakaoContactId, pendingPayload: msgPayload, timeStr: time });\n    else postToHost({ type: 'S26_KT_STAGE_MSG', contactId: activeKakaoContactId, msgPayload });\n}\n\nfunction getKtTheme() { return { ...DEFAULT_KT_THEME, ...(appState.settings?.ktTheme || {}) }; }\nfunction computeKpBubbleColors(hex, alpha, autoText, manualFg) {\n    const { r, g, b } = hexToRgb(hex || '#ffffff');\n    const isDark = (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.52;\n    const fg = autoText ? (isDark ? '#f2f5fc' : '#1f222d') : (manualFg || (isDark ? '#f2f5fc' : '#1f222d'));\n    const cn = isDark ? 'rgba(232, 238, 255, 0.72)' : 'rgba(62, 66, 78, 0.68)';\n    const a = Number(Math.min(1, Math.max(0.55, alpha)).toFixed(2));\n    return { bg: `rgba(${r},${g},${b},${a})`, fg, cn, sub: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(20,24,36,0.07)', bd: isDark ? 'rgba(255,255,255,0.14)' : `rgba(${Math.max(0, r - 28)},${Math.max(0, g - 28)},${Math.max(0, b - 28)},0.30)` };\n}\nfunction applyKtThemeToDOM() {\n    const t = getKtTheme();\n    const bgLayer = document.getElementById('kt-chat-bg-layer'), veilLayer = document.getElementById('kt-chat-bg-veil'), chatArea = document.getElementById('kakao-chat');\n    const customImg = appState.assets?.ktBgDataUrl || t.bgUrl || '';\n    const isDarkMode = document.body.classList.contains('dark-mode');\n    const isDarkPreset = t.presetId === 'dark_cocoa' || t.presetId === 'stage_night';\n    const useAutoDarkBg = isDarkMode && !customImg && (!t.presetId || t.presetId === 'kkt_sky');\n    if (bgLayer) {\n        if (customImg) { bgLayer.style.backgroundImage = `url(\"${customImg.replace(/\"/g, '\\\\\"')}\")`; bgLayer.style.backgroundSize = 'cover'; bgLayer.style.backgroundPosition = 'center'; }\n        else if (useAutoDarkBg) bgLayer.style.backgroundImage = 'linear-gradient(160deg, #131724 0%, #1c2235 100%)';\n        else bgLayer.style.backgroundImage = `linear-gradient(160deg, ${t.color1 || '#B2C7D9'} 0%, ${t.color2 || '#C6D8E8'} 100%)`;\n        bgLayer.style.filter = Number(t.bgBlur) > 0 ? `blur(${Number(t.bgBlur)}px)` : 'none';\n        bgLayer.style.transform = Number(t.bgBlur) > 0 ? 'scale(1.06)' : 'none';\n    }\n    if (veilLayer) {\n        const op = Math.min(Math.max(0, Number(t.veilOpacity ?? 8)), 85) / 100;\n        veilLayer.style.background = (useAutoDarkBg || isDarkPreset) ? `rgba(12, 16, 28, ${Math.min(op, 0.35).toFixed(2)})` : `rgba(255, 255, 255, ${op.toFixed(2)})`;\n    }\n    if (chatArea) {\n        chatArea.style.setProperty('--kt-font-size', (Number(t.fontSize) || 13.5) + 'px');\n        chatArea.classList.toggle('kt-dark-bg', useAutoDarkBg || isDarkPreset);\n        const shape = ['classic', 'pill', 'glass'].includes(t.bubbleShape) ? t.bubbleShape : 'classic';\n        chatArea.classList.remove('kp-style-classic', 'kp-style-pill', 'kp-style-glass');\n        chatArea.classList.add(`kp-style-${shape}`);\n        const alpha = Math.min(100, Math.max(60, Number(t.bubbleOpacity ?? 96))) / 100, autoTxt = t.bubbleAutoText !== false, useDarkAutoBub = isDarkMode && !t.bubbleCustomEnabled;\n        const meP = computeKpBubbleColors(useDarkAutoBub ? '#d9c01a' : (t.meBubbleColor || '#FEE500'), alpha, autoTxt, t.meTextColor);\n        const chP = computeKpBubbleColors(useDarkAutoBub ? '#252a3b' : (t.charBubbleColor || '#FFFFFF'), alpha, autoTxt, t.charTextColor);\n        const otP = computeKpBubbleColors(useDarkAutoBub ? '#212636' : (t.otherBubbleColor || '#F6F7F9'), alpha, autoTxt, t.otherTextColor);\n        [['me', meP], ['char', chP], ['other', otP]].forEach(([k, p]) => {\n            chatArea.style.setProperty(`--kp-bub-${k}-bg`, p.bg);\n            chatArea.style.setProperty(`--kp-bub-${k}-fg`, p.fg);\n            chatArea.style.setProperty(`--kp-bub-${k}-cn`, p.cn);\n            chatArea.style.setProperty(`--kp-bub-${k}-sub`, p.sub);\n            chatArea.style.setProperty(`--kp-bub-${k}-bd`, p.bd);\n        });\n    }\n}\nfunction updateKtBubblePreviewStrip(t) {\n    const alpha = Math.min(100, Math.max(60, Number(t.bubbleOpacity ?? 96))) / 100, autoTxt = t.bubbleAutoText !== false;\n    const radius = t.bubbleShape === 'pill' ? '18px' : '13px';\n    [['kt-bp-me', computeKpBubbleColors(t.meBubbleColor || '#FEE500', alpha, autoTxt, t.meTextColor)],\n     ['kt-bp-char', computeKpBubbleColors(t.charBubbleColor || '#FFFFFF', alpha, autoTxt, t.charTextColor)],\n     ['kt-bp-other', computeKpBubbleColors(t.otherBubbleColor || '#F6F7F9', alpha, autoTxt, t.otherTextColor)]].forEach(([id, p]) => {\n        const el = document.getElementById(id);\n        if (el) { el.style.background = p.bg; el.style.color = p.fg; el.style.borderColor = p.bd; el.style.borderRadius = radius; }\n    });\n}\nfunction renderKtThemeUI() {\n    const t = getKtTheme();\n    const grid = document.getElementById('kt-bg-presets');\n    if (grid) grid.innerHTML = KT_BG_PRESETS.map(p => `<button type=\"button\" class=\"kt-preset-chip ${t.presetId === p.id ? 'active' : ''}\" onclick=\"selectKtBgPreset('${p.id}')\"><span class=\"kt-preset-swatch\" style=\"background:linear-gradient(135deg,${p.c1},${p.c2});\"></span><span>${escapeHtml(p.name)}</span></button>`).join('');\n    if (document.getElementById('kt-bg-c1')) document.getElementById('kt-bg-c1').value = t.color1 || '#B2C7D9';\n    if (document.getElementById('kt-bg-c2')) document.getElementById('kt-bg-c2').value = t.color2 || '#C6D8E8';\n    const url = document.getElementById('kt-bg-url'); if (url && document.activeElement !== url) url.value = t.bgUrl || '';\n    if (document.getElementById('kt-bg-veil')) document.getElementById('kt-bg-veil').value = t.veilOpacity ?? 8;\n    if (document.getElementById('kt-bg-blur')) document.getElementById('kt-bg-blur').value = t.bgBlur ?? 0;\n    if (document.getElementById('kt-font-size')) document.getElementById('kt-font-size').value = t.fontSize ?? 13.5;\n    if (document.getElementById('kt-veil-val')) document.getElementById('kt-veil-val').textContent = `${t.veilOpacity ?? 8}%`;\n    if (document.getElementById('kt-blur-val')) document.getElementById('kt-blur-val').textContent = `${t.bgBlur ?? 0}px`;\n    if (document.getElementById('kt-font-val')) document.getElementById('kt-font-val').textContent = `${t.fontSize ?? 13.5}px`;\n    document.querySelectorAll('#kp-shape-grid .kp-shape-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-shape') === (t.bubbleShape || 'classic')));\n    const bubGrid = document.getElementById('kt-bubble-presets'), activeBubId = t.bubbleCustomEnabled ? (t.bubblePresetId || 'custom') : 'classic_kkt';\n    if (bubGrid) bubGrid.innerHTML = KT_BUBBLE_PRESETS.map(p => `<button type=\"button\" class=\"kt-preset-chip ${activeBubId === p.id ? 'active' : ''}\" onclick=\"selectKtBubblePreset('${p.id}')\"><span class=\"kt-preset-swatch\" style=\"background:linear-gradient(135deg,${p.char} 50%,${p.me} 50%);\"></span><span>${escapeHtml(p.name)}</span></button>`).join('');\n    const bubBadge = document.getElementById('kt-bubble-badge');\n    if (bubBadge) bubBadge.textContent = !t.bubbleCustomEnabled ? '💛 经典可可' : (KT_BUBBLE_PRESETS.find(x => x.id === t.bubblePresetId)?.name || '🎨 自定义气泡');\n    const autoTxt = t.bubbleAutoText !== false;\n    if (document.getElementById('kt-bub-me')) document.getElementById('kt-bub-me').value = t.meBubbleColor || '#FEE500';\n    if (document.getElementById('kt-bub-char')) document.getElementById('kt-bub-char').value = t.charBubbleColor || '#FFFFFF';\n    if (document.getElementById('kt-bub-other')) document.getElementById('kt-bub-other').value = t.otherBubbleColor || '#F6F7F9';\n    if (document.getElementById('kt-bub-auto-text')) document.getElementById('kt-bub-auto-text').checked = autoTxt;\n    if (document.getElementById('kt-bub-text-colors-wrap')) document.getElementById('kt-bub-text-colors-wrap').style.display = autoTxt ? 'none' : 'grid';\n    if (document.getElementById('kt-bub-me-fg')) document.getElementById('kt-bub-me-fg').value = t.meTextColor || '#1f1f1f';\n    if (document.getElementById('kt-bub-char-fg')) document.getElementById('kt-bub-char-fg').value = t.charTextColor || '#1f1f1f';\n    if (document.getElementById('kt-bub-other-fg')) document.getElementById('kt-bub-other-fg').value = t.otherTextColor || '#1f1f1f';\n    const bubOp = Number(t.bubbleOpacity ?? 96);\n    if (document.getElementById('kt-bub-opacity')) document.getElementById('kt-bub-opacity').value = bubOp;\n    if (document.getElementById('kt-bub-op-val')) document.getElementById('kt-bub-op-val').textContent = `${bubOp}%`;\n    updateKtBubblePreviewStrip(t);\n    const profiles = Array.isArray(appState.assets?.ktThemeProfiles) ? appState.assets.ktThemeProfiles : [];\n    if (document.getElementById('kt-theme-profile-count')) document.getElementById('kt-theme-profile-count').textContent = `${profiles.length} 个方案`;\n    const sel = document.getElementById('kt-theme-profile-select');\n    if (sel) sel.innerHTML = `<option value=\"\">-- 当前临时方案 / 选择已存方案 --</option>` + profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === t.activeProfileId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n    renderKtAvatarManagerUI();\n}\nfunction saveKtThemeNow(msgText = '') {\n    applyKtThemeToDOM(); renderKtThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    if (msgText && document.getElementById('kt-theme-status')) document.getElementById('kt-theme-status').textContent = msgText;\n}\nfunction selectKtBgPreset(presetId) {\n    const p = KT_BG_PRESETS.find(x => x.id === presetId); if (!p) return;\n    appState.settings.ktTheme = { ...getKtTheme(), presetId: p.id, color1: p.c1, color2: p.c2, bgUrl: '', veilOpacity: p.veil, bgBlur: p.blur };\n    if (appState.assets.ktBgDataUrl) { appState.assets.ktBgDataUrl = ''; postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets }); }\n    saveKtThemeNow(`✅ 已应用聊天背景「${p.name}」`);\n}\nfunction onKtThemeInputChange() {\n    appState.settings.ktTheme = { ...getKtTheme(), presetId: 'custom', color1: document.getElementById('kt-bg-c1')?.value || '#B2C7D9', color2: document.getElementById('kt-bg-c2')?.value || '#C6D8E8', bgUrl: (document.getElementById('kt-bg-url')?.value || '').trim(), veilOpacity: Number(document.getElementById('kt-bg-veil')?.value ?? 8), bgBlur: Number(document.getElementById('kt-bg-blur')?.value ?? 0), fontSize: Number(document.getElementById('kt-font-size')?.value ?? 13.5) };\n    saveKtThemeNow('✅ KKT 聊天背景已保存并生效');\n}\nfunction handleKtBgUpload(input) {\n    const file = input?.files?.[0]; if (!file) return;\n    const reader = new FileReader();\n    reader.onload = () => { appState.assets.ktBgDataUrl = String(reader.result || ''); appState.settings.ktTheme = { ...getKtTheme(), presetId: 'custom_img' }; postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets }); saveKtThemeNow('✅ 已上传本地聊天背景图'); };\n    reader.readAsDataURL(file); input.value = '';\n}\nfunction clearKtBgImage() { appState.assets.ktBgDataUrl = ''; appState.settings.ktTheme = { ...getKtTheme(), bgUrl: '' }; postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets }); saveKtThemeNow('✅ 已清除聊天背景图'); }\nfunction selectKtBubbleShape(shape) { appState.settings.ktTheme = { ...getKtTheme(), bubbleShape: shape }; saveKtThemeNow('✅ 已切换聊天气泡造型'); }\nfunction selectKtBubblePreset(presetId) {\n    const p = KT_BUBBLE_PRESETS.find(x => x.id === presetId); if (!p) return;\n    if (p.isDefault) { resetKtBubbleColors(); return; }\n    appState.settings.ktTheme = { ...getKtTheme(), bubbleCustomEnabled: true, bubblePresetId: p.id, meBubbleColor: p.me, charBubbleColor: p.char, otherBubbleColor: p.other, bubbleAutoText: true, bubbleOpacity: p.op ?? 94 };\n    saveKtThemeNow(`✅ 已应用气泡配色「${p.name}」`);\n}\nfunction onKtBubbleColorInput(shouldSave = true) {\n    appState.settings.ktTheme = { ...getKtTheme(), bubbleCustomEnabled: true, bubblePresetId: 'custom', meBubbleColor: document.getElementById('kt-bub-me')?.value || '#FEE500', charBubbleColor: document.getElementById('kt-bub-char')?.value || '#FFFFFF', otherBubbleColor: document.getElementById('kt-bub-other')?.value || '#F6F7F9', bubbleAutoText: !!document.getElementById('kt-bub-auto-text')?.checked, meTextColor: document.getElementById('kt-bub-me-fg')?.value || '#1f1f1f', charTextColor: document.getElementById('kt-bub-char-fg')?.value || '#1f1f1f', otherTextColor: document.getElementById('kt-bub-other-fg')?.value || '#1f1f1f', bubbleOpacity: Number(document.getElementById('kt-bub-opacity')?.value ?? 96) };\n    if (shouldSave) saveKtThemeNow('✅ 聊天气泡配色已保存并实时生效');\n    else { applyKtThemeToDOM(); if (document.getElementById('kt-bub-op-val')) document.getElementById('kt-bub-op-val').textContent = `${appState.settings.ktTheme.bubbleOpacity}%`; updateKtBubblePreviewStrip(appState.settings.ktTheme); }\n}\nfunction resetKtBubbleColors() {\n    appState.settings.ktTheme = { ...getKtTheme(), bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt', meBubbleColor: '#FEE500', meTextColor: '#1f1f1f', charBubbleColor: '#FFFFFF', charTextColor: '#1f1f1f', otherBubbleColor: '#F6F7F9', otherTextColor: '#1f1f1f', bubbleAutoText: true, bubbleOpacity: 96 };\n    saveKtThemeNow('✅ 已恢复为经典可可黄白气泡配色');\n}\nfunction onSwitchKtThemeProfile() {\n    const id = document.getElementById('kt-theme-profile-select')?.value || '', t = getKtTheme();\n    t.activeProfileId = id;\n    if (!id) { appState.settings.ktTheme = t; saveKtThemeNow(); return; }\n    const found = (appState.assets?.ktThemeProfiles || []).find(p => p.id === id); if (!found) return;\n    appState.settings.ktTheme = { ...DEFAULT_KT_THEME, ...(found.ktTheme || {}), activeProfileId: id };\n    appState.assets.ktBgDataUrl = found.ktBgDataUrl || '';\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ 已切换到 KKT 美化方案「${found.name}」`);\n}\nfunction createKtThemeProfile() {\n    const name = prompt('请输入 KKT 美化方案名称：', '樱花可可方案'); if (!name || !name.trim()) return;\n    const id = 'kttheme_' + Date.now();\n    if (!Array.isArray(appState.assets.ktThemeProfiles)) appState.assets.ktThemeProfiles = [];\n    const cur = getKtTheme(); cur.activeProfileId = id;\n    appState.assets.ktThemeProfiles.push({ id, name: name.trim(), ktTheme: { ...cur }, ktBgDataUrl: appState.assets.ktBgDataUrl || '' });\n    appState.settings.ktTheme = cur;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ 已保存 KKT 美化方案「${name.trim()}」`);\n}\nfunction updateKtThemeProfile() {\n    const t = getKtTheme(); if (!t.activeProfileId) { createKtThemeProfile(); return; }\n    const target = (appState.assets?.ktThemeProfiles || []).find(p => p.id === t.activeProfileId); if (!target) { createKtThemeProfile(); return; }\n    target.ktTheme = { ...t }; target.ktBgDataUrl = appState.assets.ktBgDataUrl || '';\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ 已更新 KKT 美化方案「${target.name}」`);\n}\nfunction renameKtThemeProfile() {\n    const t = getKtTheme(); if (!t.activeProfileId) { alert('请先在下拉框中选择一个已保存的 KKT 美化方案。'); return; }\n    const target = (appState.assets?.ktThemeProfiles || []).find(p => p.id === t.activeProfileId); if (!target) return;\n    const nextName = prompt('请输入新的 KKT 美化方案名称：', target.name || ''); if (nextName === null) return;\n    const clean = nextName.trim().slice(0, 28); if (!clean || clean === target.name) return;\n    target.name = clean;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ KKT 美化方案已重命名为「${clean}」`);\n}\nfunction deleteKtThemeProfile() {\n    const t = getKtTheme(); if (!t.activeProfileId) { alert('请先选择一个已保存的 KKT 美化方案。'); return; }\n    if (!confirm('确定删除该 KKT 美化方案吗？')) return;\n    appState.assets.ktThemeProfiles = (appState.assets.ktThemeProfiles || []).filter(p => p.id !== t.activeProfileId);\n    t.activeProfileId = ''; appState.settings.ktTheme = t;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow('✅ 已删除该 KKT 美化方案');\n}\n\nfunction compressAvatarSquareDataUrl(file, size = 220) {\n    return new Promise((resolve, reject) => {\n        const reader = new FileReader();\n        reader.onload = () => {\n            const img = new Image();\n            img.onload = () => {\n                const side = Math.min(img.width, img.height), sx = Math.max(0, Math.floor((img.width - side) / 2)), sy = Math.max(0, Math.floor((img.height - side) / 2));\n                const canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size;\n                canvas.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, size, size);\n                let dataUrl = ''; try { dataUrl = canvas.toDataURL('image/webp', 0.88); } catch {}\n                if (!dataUrl || !dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', 0.88);\n                resolve(dataUrl);\n            };\n            img.onerror = () => reject(new Error('图片解码失败'));\n            img.src = reader.result;\n        };\n        reader.onerror = () => reject(new Error('文件读取失败'));\n        reader.readAsDataURL(file);\n    });\n}\nfunction renderKtAvatarManagerUI() {\n    const listEl = document.getElementById('kt-avatar-mgr-list'), badgeEl = document.getElementById('kt-avatar-custom-count');\n    const map = (appState.assets && typeof appState.assets.customAvatars === 'object' && appState.assets.customAvatars) ? appState.assets.customAvatars : {};\n    const customKeys = Object.keys(map).filter(k => !!map[k]);\n    if (badgeEl) badgeEl.textContent = `已自定义 ${customKeys.length} 个`;\n    if (!listEl) return;\n    const entries = [], seen = new Set();\n    const pushEntry = (key, label, previewSender, explicitAvatar = '') => {\n        if (!key || seen.has(key)) return;\n        seen.add(key);\n        entries.push({ key, label, av: renderAvatarBoxStyleAndText(previewSender, explicitAvatar), isCustom: !!map[key] });\n    };\n    const myName = String(appState.userName || '').trim() || '我';\n    pushEntry('__USER__', myName === '我' ? '我 (User)' : `${myName}（我）`, myName, '__USER__');\n    for (const c of (appState.ktStore?.contacts || [])) {\n        if (!c || c.isGroup || c.isDuo) continue;\n        pushEntry(getCustomAvatarKeyForSender(c.name, c.avatar), c.name, c.name, c.avatar);\n    }\n    for (const c of (appState.ktStore?.contacts || [])) {\n        if (!c || (!c.isGroup && !c.isDuo)) continue;\n        for (const m of (c.members || [])) {\n            if (!m || isSenderMe(m)) continue;\n            pushEntry(getCustomAvatarKeyForSender(m, ''), m, m, '');\n        }\n    }\n    customKeys.forEach(k => pushEntry(k, k === '__USER__' ? '我' : k, k, ''));\n    listEl.innerHTML = entries.map(item => {\n        const safeKey = escapeHtml(item.key).replace(/'/g, \"\\\\'\"), safeLbl = escapeHtml(item.label).replace(/'/g, \"\\\\'\");\n        return `<div class=\"kt-avatar-mgr-row\"><div class=\"kt-avatar-mgr-img\" style=\"${item.av.style}\">${item.av.text}</div><div class=\"kt-avatar-mgr-info\"><div class=\"kt-avatar-mgr-name\">${escapeHtml(item.label)}</div><div class=\"kt-avatar-mgr-tag ${item.isCustom ? 'custom' : ''}\">${item.isCustom ? '✅ 已使用自定义头像' : '默认头像'}</div></div><div class=\"kt-avatar-mgr-btns\"><button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"triggerKtAvatarUpload('${safeKey}', '${safeLbl}')\">📷 上传</button><button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"promptKtAvatarUrl('${safeKey}', '${safeLbl}')\" title=\"填写头像图片链接\">🔗</button>${item.isCustom ? `<button type=\"button\" class=\"kt-avatar-mini-btn danger\" onclick=\"resetKtCustomAvatar('${safeKey}', '${safeLbl}')\" title=\"恢复默认头像\">↺</button>` : ''}</div></div>`;\n    }).join('');\n}\nfunction saveCustomAvatarForKey(key, dataOrUrl, label = '') {\n    if (!key) return;\n    if (!appState.assets.customAvatars || typeof appState.assets.customAvatars !== 'object') appState.assets.customAvatars = {};\n    if (dataOrUrl) appState.assets.customAvatars[key] = dataOrUrl; else delete appState.assets.customAvatars[key];\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    renderKtAvatarManagerUI(); renderKakaoChatList();\n    if (activeKakaoContactId && document.getElementById('kt-detail')?.classList.contains('active')) openKakaoChat(activeKakaoContactId, true);\n    if (document.getElementById('kt-theme-status')) document.getElementById('kt-theme-status').textContent = dataOrUrl ? `✅ 已更新「${label || key}」的头像并全局生效！` : `✅ 已恢复「${label || key}」为默认头像。`;\n}\nfunction triggerKtAvatarUpload(key, label = '') {\n    if (!key) return;\n    pendingAvatarUploadKey = key; pendingAvatarUploadLabel = label || key;\n    const inp = document.getElementById('kt-avatar-file-input'); if (inp) { inp.value = ''; inp.click(); }\n}\nasync function handleKtAvatarFileSelected(inputEl) {\n    const file = inputEl?.files?.[0], key = pendingAvatarUploadKey, label = pendingAvatarUploadLabel;\n    pendingAvatarUploadKey = ''; pendingAvatarUploadLabel = '';\n    if (!file || !key) return;\n    try { saveCustomAvatarForKey(key, await compressAvatarSquareDataUrl(file, 220), label); }\n    catch (e) { alert('头像上传失败：' + (e?.message || e)); }\n    finally { inputEl.value = ''; }\n}\nfunction promptKtAvatarUrl(key, label = '') {\n    if (!key) return;\n    const cur = appState.assets?.customAvatars?.[key] || '';\n    const url = prompt(`请输入「${label || key}」的头像图片网址（https://...）：`, /^https?:\\/\\//i.test(cur) ? cur : '');\n    if (url === null) return;\n    const clean = url.trim();\n    if (!clean) { resetKtCustomAvatar(key, label); return; }\n    if (!/^(https?:\\/\\/|data:image\\/)/i.test(clean)) { alert('请输入以 http:// 或 https:// 开头的有效图片链接。'); return; }\n    saveCustomAvatarForKey(key, clean, label);\n}\nfunction resetKtCustomAvatar(key, label = '') { if (key) saveCustomAvatarForKey(key, '', label); }\nfunction promptAddCustomAvatarCharacter() {\n    const raw = prompt('请输入要自定义头像的艺人/角色名称（如：BTS 정국（柾国）或 敏秀）：');\n    if (!raw || !raw.trim()) return;\n    const key = getCustomAvatarKeyForSender(raw.trim(), '');\n    if (key) triggerKtAvatarUpload(key, raw.trim());\n}\nfunction triggerActiveSingleAvatarUpload() { const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo); if (c) triggerKtAvatarUpload(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name)); }\nfunction promptActiveSingleAvatarUrl() { const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo); if (c) promptKtAvatarUrl(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name)); }\nfunction resetActiveSingleAvatar() { const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo); if (c) resetKtCustomAvatar(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name)); }\n\n// 清洗匿名论坛评论（防止AI误把 Ins/X 的 账号|评论 格式混进 Theqoo/Pann 导致出现孤立英文ID）\nfunction normalizeForumComments(rawReplies) {\n    const arr = (rawReplies || []).map(x => String(x || '').trim()).filter(Boolean);\n    if (!arr.length) return [];\n    const isStandaloneId = (s) => {\n        if (!s || s.length > 42) return false;\n        if (/^(user|me|我|ㅇㅇ|무명의\\s*더쿠)$/i.test(s)) return true;\n        // 纯英文/数字/下划线/点号组成的ID，不含空格和中文/韩文句子\n        return /^[A-Za-z0-9_.-]+$/.test(s) && !/^(ㅋㅋ+|ㅎㅎ+|ㅠㅠ+|ㅜㅜ+|ㄹㅇ|ㄷㄷ+|ㄱㅅ|ㅊㅋ|헐|대박)$/i.test(s);\n    };\n    const cleaned = [];\n    for (let i = 0; i < arr.length; i++) {\n        const cur = arr[i];\n        // 若单条内含 \"account|comment\"\n        if (cur.includes('|')) {\n            const parts = cur.split('|').map(p => p.trim()).filter(Boolean);\n            if (parts.length >= 2 && isStandaloneId(parts[0])) {\n                cleaned.push(parts.slice(1).join(' '));\n                continue;\n            }\n        }\n        // 若当前条是纯英文账号ID，且后面紧跟着一条真正的评论正文，则跳过账号ID\n        if (isStandaloneId(cur) && i + 1 < arr.length && !isStandaloneId(arr[i + 1])) {\n            continue;\n        }\n        // 丢弃孤立的纯英文ID\n        if (isStandaloneId(cur)) continue;\n        cleaned.push(cur);\n    }\n    return cleaned;\n}\n\n// 论坛详情 (Theqoo & Pann)\nfunction formatForumTitle(rawTitle, allowHotTag = true) {\n    let t = String(rawTitle || '').trim();\n    const hotLeadRe = /^(?:[\\[\\【]\\s*HOT\\s*[\\]\\】]|HOT\\b(?!\\.))\\s*[:：\\-·]?\\s*/i;\n    let hasHot = false;\n    while (hotLeadRe.test(t)) {\n        hasHot = true;\n        t = t.replace(hotLeadRe, '').trim();\n    }\n    if (hasHot) {\n        // 清理中文翻译括号开头多带出来的重复 HOT（如 （HOT 刚刚...） -> （刚刚...）），同时保留 H.O.T. 等正常词\n        t = t.replace(/([（(])\\s*(?:[\\[\\【]\\s*HOT\\s*[\\]\\】]|HOT\\b(?!\\.))\\s*[:：\\-·]?\\s*/gi, '$1');\n    } else {\n        t = t.replace(/([（(])\\s*(?:[\\[\\【]\\s*HOT\\s*[\\]\\】]|HOT\\s*[:：\\-·])\\s*/gi, '$1');\n    }\n    let displayTitle = formatBilingual(t);\n    if (hasHot && allowHotTag) {\n        displayTitle = `<span class=\"hot-tag\">HOT</span> ` + displayTitle;\n    }\n    return displayTitle;\n}\n\nwindow.openForumDetail = function(app, index) {\n    const detailEl = document.getElementById(`${app}-detail`);\n    const listEl = document.getElementById(`${app}-list`);\n    const dataKey = app === 'theqoo' ? 'tq' : 'pn';\n    const post = appState.phoneData[dataKey][index];\n    if (!post) return;\n    const color = app === 'theqoo' ? 'var(--tq-blue)' : 'var(--pn-red)';\n    const displayTitle = formatForumTitle(post.t || '', app === 'theqoo');\n    const validReplies = normalizeForumComments(post.r);\n\n    detailEl.innerHTML = `\n        <div class=\"detail-back\" onclick=\"window.closeForumDetail('${app}')\">‹ 返回列表</div>\n        <div class=\"post-title\" style=\"cursor:default;\"><span>${displayTitle}</span></div>\n        <div class=\"post-body\">${formatBilingual(post.b)}</div>\n        <div class=\"comment-section\">\n            <span class=\"comment-section-title\" style=\"color:${color};\">베스트 댓글 (热门评论)</span>\n            ${validReplies.map(r => `\n                <div class=\"comment\">\n                    <div class=\"c-header\">${app === 'theqoo' ? '무명의 더쿠' : 'ㅇㅇ'}</div>\n                    <div class=\"c-text\">${formatBilingual(r)}</div>\n                    <div class=\"c-actions\"><span onclick=\"window.vote(this)\">👍 <b>${Math.floor(Math.random()*1200)+150}</b></span></div>\n                </div>\n            `).join('')}\n        </div>`;\n    listEl.style.display = 'none';\n    detailEl.classList.add('active');\n};\n\nwindow.closeForumDetail = function(app) {\n    document.getElementById(`${app}-detail`).classList.remove('active');\n    document.getElementById(`${app}-list`).style.display = 'block';\n};\n\n// 统一社交详情页 (支持 X / TikTok / YouTube)\nwindow.openSocialDetail = function(app, index) {\n    const detailEl = document.getElementById(`${app}-detail`);\n    const listEl = document.getElementById(`${app}-feed`);\n    const post = appState.phoneData[app]?.[index];\n    if (!post || !detailEl || !listEl) return;\n\n    const colors = ['#f09433', '#e6683c', '#dc2743', '#cc2366', '#bc1888', '#0095f6', '#764ba2', '#2A5DA9'];\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\" style=\"width:13px;height:13px;margin-left:3px;display:inline-block;vertical-align:middle;\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n    const comments = normalizeSocialComments(post.comments);\n\n    let headerHtml = '';\n    if (app === 'tw') {\n        headerHtml = `\n            <div class=\"tweet-item\" style=\"border-bottom:none;cursor:default;\">\n                <div class=\"tw-avatar\" style=\"background:${colors[index%colors.length]};\">${escapeHtml(String(post.u||'').charAt(0).toUpperCase())}</div>\n                <div class=\"tw-content\">\n                    <div class=\"tw-user-info\"><span class=\"tw-name\">${escapeHtml(post.u)}</span>${isVerifiedAccount(post.u, post.v) ? vIcon : ''}<span class=\"tw-handle\">@${escapeHtml(String(post.u||'').toLowerCase())}</span></div>\n                    <div class=\"tw-text\" style=\"margin-top:8px;\">${formatBilingual(post.b, post.u)}</div>\n                    <div class=\"tw-actions\" class=\"tw-actions tw-detail-actions\">\n                        <div>💬 ${comments.length}</div>\n                        <div>🔁 ${escapeHtml(post.rt)}</div>\n                        <div>❤️ ${escapeHtml(post.likes)}</div>\n                    </div>\n                </div>\n            </div>`;\n    } else if (app === 'tk') {\n        headerHtml = `\n            <div style=\"padding:16px;border-bottom:1px solid #333;background:#000;color:#fff;\">\n                <div class=\"tk-user\" style=\"margin-bottom:8px;\">@${escapeHtml(post.u)} ${isVerifiedAccount(post.u, post.v) ? vIcon : ''}</div>\n                <div style=\"font-size:12.5px;color:#bbb;margin-bottom:8px;\">[视频: ${escapeHtml(post.desc)}]</div>\n                <div class=\"tk-caption\" style=\"color:#fff;\">${formatBilingual(post.caption, post.u)}</div>\n                <div style=\"margin-top:10px;color:#aaa;font-size:12.5px;\">❤️ ${escapeHtml(post.likes)}　💬 ${comments.length}</div>\n            </div>`;\n    } else if (app === 'yt') {\n        headerHtml = `\n            <div class=\"yt-thumbnail\" style=\"aspect-ratio:16/9;\"><div>▶ ${formatBilingual(post.title, post.channel)}</div></div>\n            <div class=\"yt-detail-meta-box\">\n                <div class=\"yt-title\" style=\"font-size:16px;margin-bottom:8px;\">${formatBilingual(post.title, post.channel)}</div>\n                <div class=\"yt-sub\" style=\"margin-bottom:12px;\">${escapeHtml(post.views)} 次观看 · ${escapeHtml(post.time)}</div>\n                <div style=\"display:flex;align-items:center;gap:10px;\">\n                    <div class=\"yt-channel-avatar\" style=\"background:${colors[index%colors.length]};display:flex;justify-content:center;align-items:center;color:#fff;font-weight:700;\">${escapeHtml((post.channel||'?').charAt(0).toUpperCase())}</div>\n                    <div style=\"font-weight:700;font-size:14px;\">${escapeHtml(post.channel)} ${isVerifiedAccount(post.channel, post.v) ? vIcon : ''}</div>\n                </div>\n            </div>\n            <div style=\"padding:12px 14px 4px;font-weight:700;font-size:14px;\">评论 ${comments.length}</div>`;\n    }\n\n    detailEl.innerHTML = `\n        <div class=\"detail-back\" onclick=\"window.closeSocialDetail('${app}')\">‹ 返回</div>\n        ${headerHtml}\n        <div class=\"comments-list\" style=\"padding-top:14px;\">\n            ${comments.map((c, i) => {\n                const parsed = parseSocialComment(c);\n                const cUser = parsed.user || 'fan';\n                const cV = isVerifiedAccount(cUser, parsed.verified ? '是' : '否') ? vIcon : '';\n                if (app === 'yt') {\n                    return `<div class=\"yt-comment-item\"><div class=\"yt-comment-avatar\" style=\"background:${colors[(i+3)%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div><div class=\"yt-comment-main\"><div class=\"yt-comment-user\">${escapeHtml(cUser)}${cV}</div><div class=\"yt-comment-text\">${formatBilingual(parsed.text, cUser)}</div></div></div>`;\n                }\n                return `<div class=\"comment-item\" style=\"padding:8px 14px;margin-bottom:0;\">\n                    <div class=\"comment-left\">\n                        <div class=\"comment-avatar\" style=\"background:${colors[(i+3)%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div>\n                        <div class=\"comment-body\"><div class=\"comment-user-text\"><span class=\"username\">${escapeHtml(cUser)}${cV}</span> <span>${formatBilingual(parsed.text, cUser)}</span></div></div>\n                    </div>\n                    <div class=\"comment-right\"><svg class=\"comment-like-icon\" onclick=\"window.toggleLike(this)\" viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg></div>\n                </div>`;\n            }).join('')}\n        </div>`;\n\n    listEl.style.display = 'none';\n    detailEl.classList.add('active');\n};\n\nwindow.closeSocialDetail = function(app) {\n    const detail = document.getElementById(`${app}-detail`);\n    const feed = document.getElementById(`${app}-feed`);\n    if (detail) detail.classList.remove('active');\n    if (feed) feed.style.display = 'block';\n};\n\nwindow.vote = function(el) {\n    if (el.style.pointerEvents === 'none') return;\n    const b = el.querySelector('b');\n    b.innerText = parseInt(b.innerText, 10) + 1;\n    el.style.color = '#ff2a2a';\n    el.style.pointerEvents = 'none';\n};\n\nwindow.toggleLike = function(el) {\n    el.classList.toggle('liked');\n};\n\n// 渲染全部数据\nfunction renderAllPhoneData() {\n    const data = appState.phoneData || {};\n    const updateBadge = (id, count) => {\n        const badge = document.getElementById(id);\n        if (!badge) return;\n        if (count > 0) {\n            badge.style.display = 'block';\n            badge.innerText = count > 99 ? '99+' : count;\n        } else {\n            badge.style.display = 'none';\n        }\n    };\n    const seen = appState.seenApps || {};\n    updateBadge('badge-tq', seen.tq ? 0 : (data.tq || []).length);\n    const ktUnreadTotal = Object.values(appState.ktStore?.threads || {}).reduce((acc, th) => acc + Number(th?.unread || 0), 0);\n    updateBadge('badge-kt', seen.kt ? 0 : ktUnreadTotal);\n    updateBadge('badge-pn', seen.pn ? 0 : (data.pn || []).length);\n    updateBadge('badge-ins', seen.ins ? 0 : (data.ins || []).length);\n    updateBadge('badge-tw', seen.tw ? 0 : (data.tw || []).length);\n    updateBadge('badge-tk', seen.tk ? 0 : (data.tk || []).length);\n    updateBadge('badge-yt', seen.yt ? 0 : (data.yt || []).length);\n\n    // Calendar Widget\n    const cal = data.calendar || {};\n    const renderEvent = (evt) => {\n        if (!evt) return '';\n        const match = String(evt).match(/^(\\d{1,2}:\\d{2})\\s+(.*)$/);\n        if (match) return `<div class=\"cal-event\"><span class=\"cal-event-time\">${escapeHtml(match[1])}</span><span>${escapeHtml(match[2])}</span></div>`;\n        return `<div class=\"cal-event\"><span>${escapeHtml(evt)}</span></div>`;\n    };\n    document.getElementById('desktop-widgets').innerHTML = `\n        <div class=\"widget-calendar\">\n            <div class=\"cal-header-row\">\n                <div class=\"cal-header\"><svg class=\"cal-icon-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z\"/></svg><span>日程与备忘</span></div>\n                <button class=\"cal-regen-btn\" id=\"regen-btn-calendar\" onclick=\"requestRegen('calendar')\"><span class=\"regen-icon\"><svg class=\"cal-regen-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z\"/></svg></span> 刷新</button>\n            </div>\n            <div class=\"cal-date\">${escapeHtml(cal.date || '等待同步故事日期...')}</div>\n            ${renderEvent(cal.event1)}\n            ${renderEvent(cal.event2)}\n            ${renderEvent(cal.event3)}\n        </div>`;\n\n    // Theqoo\n    const tqList = document.getElementById('theqoo-list');\n    tqList.innerHTML = (data.tq || []).length ? data.tq.map((p, i) => {\n        const displayTitle = formatForumTitle(p.t || '', true);\n        return `<div class=\"post-item\" onclick=\"window.openForumDetail('theqoo', ${i})\">\n            <div class=\"post-title\">\n                <span style=\"flex:1;padding-right:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">${displayTitle}</span>\n                <span class=\"post-meta\">👁 ${Math.floor(Math.random()*45+10)}만<br>💬 ${normalizeForumComments(p.r).length}</span>\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">暂无 Theqoo 帖子</div>';\n\n    // KakaoTalk（永久累积库）\n    applyKtThemeToDOM();\n    renderKakaoChatList();\n    if (activeKakaoContactId && (appState.ktStore?.contacts || []).some(c => c.id === activeKakaoContactId)) {\n        openKakaoChat(activeKakaoContactId, true);\n    } else if (activeKakaoContactId) {\n        closeKakaoChat();\n    }\n\n    // Pann\n    const pnList = document.getElementById('pann-list');\n    pnList.innerHTML = (data.pn || []).length ? data.pn.map((p, i) => {\n        const displayTitle = formatForumTitle(p.t || '', false);\n        return `<div class=\"post-item\" onclick=\"window.openForumDetail('pann', ${i})\">\n            <div class=\"post-title\">\n                <span style=\"flex:1;padding-right:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">${displayTitle}</span>\n                <span class=\"post-meta\">💬 ${normalizeForumComments(p.r).length}</span>\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">暂无 Pann 帖子</div>';\n\n    const colors = ['#f09433', '#e6683c', '#dc2743', '#cc2366', '#bc1888', '#0095f6', '#764ba2', '#2A5DA9'];\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n\n    // Instagram\n    document.getElementById('ins-feed').innerHTML = (data.ins || []).length ? data.ins.map(f => {\n        const imgDescs = String(f.imgDesc || '').split(',').map(s => s.trim()).filter(Boolean);\n        const carouselHtml = (imgDescs.length ? imgDescs : ['动态配图']).map((desc, idx) => `\n            <div class=\"photo-mock\">\n                ${imgDescs.length > 1 ? `<div class=\"photo-counter\">${idx + 1} / ${imgDescs.length}</div>` : ''}\n                <div class=\"photo-text\">[图片: ${escapeHtml(desc)}]</div>\n            </div>`).join('');\n        return `<div class=\"ins-feed-card\">\n            <div class=\"post-header\">\n                <div class=\"user-info\">\n                    <div class=\"story-ring\"><img src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffe6ea'/><circle cx='50' cy='40' r='20' fill='%23ffb7c5'/><path d='M20 100 Q 50 60 80 100' fill='%23ffb7c5'/></svg>\"></div>\n                    <div class=\"username-wrap\">\n                        <div class=\"username\">${escapeHtml(f.u)}${isVerifiedAccount(f.u, f.v) ? vIcon : ''}</div>\n                        <div class=\"location\">${escapeHtml(f.loc)}</div>\n                    </div>\n                </div>\n            </div>\n            <div class=\"post-image-container\">${carouselHtml}</div>\n            <div class=\"post-actions\"><svg class=\"heart-active\" viewBox=\"0 0 24 24\"><path d=\"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z\"/></svg></div>\n            <div class=\"likes-count\">좋아요 ${escapeHtml(f.likes)}개</div>\n            <div class=\"caption\"><span class=\"username\">${escapeHtml(f.u)}</span> ${formatBilingual(f.caption, f.u)}</div>\n            <div class=\"comments-list\">\n                ${normalizeSocialComments(f.comments).map((c, i) => {\n                    const parsed = parseSocialComment(c);\n                    const cUser = parsed.user || 'fan';\n                    const cV = isVerifiedAccount(cUser, parsed.verified ? '是' : '否') ? vIcon : '';\n                    return `<div class=\"comment-item\">\n                        <div class=\"comment-left\">\n                            <div class=\"comment-avatar\" style=\"background:${colors[i%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div>\n                            <div class=\"comment-body\"><div class=\"comment-user-text\"><span class=\"username\">${escapeHtml(cUser)}${cV}</span> <span>${formatBilingual(parsed.text, cUser)}</span></div></div>\n                        </div>\n                        <svg class=\"comment-like-icon\" onclick=\"window.toggleLike(this)\" viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg>\n                    </div>`;\n                }).join('')}\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">暂无 Instagram 动态</div>';\n\n    // X / Twitter\n    document.getElementById('tw-feed').innerHTML = (data.tw || []).length ? data.tw.map((p, i) => `\n        <div class=\"tweet-item\" onclick=\"window.openSocialDetail('tw', ${i})\">\n            <div class=\"tw-avatar\" style=\"background:${colors[i%colors.length]};\">${escapeHtml(String(p.u||'').charAt(0).toUpperCase())}</div>\n            <div class=\"tw-content\">\n                <div class=\"tw-user-info\"><span class=\"tw-name\">${escapeHtml(p.u)}</span>${isVerifiedAccount(p.u, p.v) ? vIcon : ''}<span class=\"tw-handle\">@${escapeHtml(String(p.u||'').toLowerCase())}</span></div>\n                <div class=\"tw-text\">${formatBilingual(p.b, p.u)}</div>\n                <div class=\"tw-actions\">\n                    <div>💬 ${normalizeSocialComments(p.comments).length}</div>\n                    <div>🔁 ${escapeHtml(p.rt)}</div>\n                    <div>❤️ ${escapeHtml(p.likes)}</div>\n                </div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\">暂无 X 推文</div>';\n\n    // TikTok\n    document.getElementById('tk-feed').innerHTML = (data.tk || []).length ? data.tk.map((p, i) => `\n        <div class=\"tk-video-item\" onclick=\"window.openSocialDetail('tk', ${i})\">\n            <div class=\"tk-video-mock\"><div class=\"tk-video-desc\">[视频: ${escapeHtml(p.desc)}]</div></div>\n            <div class=\"tk-overlay\">\n                <div class=\"tk-user\">@${escapeHtml(p.u)} ${isVerifiedAccount(p.u, p.v) ? vIcon : ''}</div>\n                <div class=\"tk-caption\">${formatBilingual(p.caption, p.u)}</div>\n            </div>\n            <div class=\"tk-side-actions\">\n                <div><div class=\"tk-action-icon\" style=\"background:#eee;color:#000;font-weight:800;\">${escapeHtml((p.u||'?').charAt(0).toUpperCase())}</div></div>\n                <div><div class=\"tk-action-icon\">❤️</div><div class=\"tk-action-text\">${escapeHtml(p.likes)}</div></div>\n                <div><div class=\"tk-action-icon\">💬</div><div class=\"tk-action-text\">${normalizeSocialComments(p.comments).length}</div></div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\" style=\"color:#aaa;\">暂无 TikTok 视频</div>';\n\n    // YouTube\n    document.getElementById('yt-feed').innerHTML = (data.yt || []).length ? data.yt.map((p, i) => `\n        <div class=\"yt-video-item\" onclick=\"window.openSocialDetail('yt', ${i})\">\n            <div class=\"yt-thumbnail\"><div>[视频封面: ${formatBilingual(p.title, p.channel)}]</div><div class=\"yt-duration\">03:45</div></div>\n            <div class=\"yt-info\">\n                <div class=\"yt-channel-avatar\" style=\"background:${colors[i%colors.length]};display:flex;justify-content:center;align-items:center;color:#fff;font-weight:700;\">${escapeHtml((p.channel||'?').charAt(0).toUpperCase())}</div>\n                <div class=\"yt-meta\">\n                    <div class=\"yt-title\">${formatBilingual(p.title, p.channel)}</div>\n                    <div class=\"yt-sub\">${escapeHtml(p.channel)} ${isVerifiedAccount(p.channel, p.v) ? vIcon : ''} · ${escapeHtml(p.views)} 次观看 · ${escapeHtml(p.time)}</div>\n                </div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\">暂无 YouTube 视频</div>';\n}\n\n// 渲染模块勾选控件（默认收起，点击展开）\nlet isModuleChipsExpanded = false;\n\nfunction toggleModuleChipsCollapse(forceState) {\n    isModuleChipsExpanded = typeof forceState === 'boolean' ? forceState : !isModuleChipsExpanded;\n    const bar = document.getElementById('qc-mod-toggle-bar');\n    const body = document.getElementById('qc-mod-collapse-body');\n    if (bar) bar.classList.toggle('expanded', isModuleChipsExpanded);\n    if (body) body.classList.toggle('expanded', isModuleChipsExpanded);\n    renderModuleToggles();\n}\n\nfunction renderModuleToggles() {\n    const enabled = appState.settings.enabledModules || {};\n    const activeCount = MODULES.filter(m => enabled[m.key]).length;\n    const sumEl = document.getElementById('qc-mod-summary');\n    if (sumEl) {\n        sumEl.innerText = isModuleChipsExpanded\n            ? `本轮生成模块（点击收起 · 已选 ${activeCount}/${MODULES.length}）`\n            : `本轮生成模块（点击展开 · 已选 ${activeCount}/${MODULES.length}）`;\n    }\n    const chipsEl = document.getElementById('qc-module-chips');\n    const gridEl = document.getElementById('set-mod-grid');\n    if (chipsEl) {\n        chipsEl.innerHTML = MODULES.map(m => `\n            <div class=\"qc-chip ${enabled[m.key] ? 'active' : ''}\" onclick=\"toggleModule('${m.key}')\">${enabled[m.key] ? '✓ ' : ''}${m.short}</div>\n        `).join('');\n    }\n    if (gridEl) {\n        gridEl.innerHTML = MODULES.map(m => `\n            <label class=\"set-mod-item\">\n                <input type=\"checkbox\" ${enabled[m.key] ? 'checked' : ''} onchange=\"toggleModule('${m.key}', this.checked)\">\n                <span>${m.label}</span>\n            </label>\n        `).join('');\n    }\n}\n\nfunction toggleModule(key, forceVal) {\n    const cur = !!appState.settings.enabledModules[key];\n    appState.settings.enabledModules[key] = typeof forceVal === 'boolean' ? forceVal : !cur;\n    renderModuleToggles();\n    postToHost({ type: 'S26_UPDATE_MODULES', enabledModules: appState.settings.enabledModules });\n}\n\nfunction setPresetModules(mode) {\n    MODULES.forEach(m => {\n        if (mode === 'all') {\n            appState.settings.enabledModules[m.key] = true;\n        } else if (mode === 'five') {\n            appState.settings.enabledModules[m.key] = ['calendar', 'tq', 'kt', 'pn', 'ins', 'tw'].includes(m.key);\n        }\n    });\n    renderModuleToggles();\n    postToHost({ type: 'S26_UPDATE_MODULES', enabledModules: appState.settings.enabledModules });\n}\n\n// 手机机身配色与自定义美化方案控制（仅改顶栏/横线/边框/壁纸/字体，绝不动 App 原生样式与昼夜模式）\nconst SHELL_PRESETS = [\n    { id: 'default', name: '🌸 樱花极光', fillType: 'gradient', c1: '#ffb7c5', c2: '#a2c2ff', border: '#f2e1e4', opacity: 92, dividerMode: 'default', dividerColor: '#ffffff', fgMode: 'light', isDefault: true },\n    { id: 'full_glass', name: '✨ 全透明露壁纸', fillType: 'solid', c1: '#ffffff', c2: '#ffffff', border: '#e8e4ee', opacity: 0, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'dark' },\n    { id: 'sea_salt', name: '🌊 海盐冰蓝', fillType: 'gradient', c1: '#9ad0ff', c2: '#cfe8ff', border: '#d4e9fa', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'peach_cream', name: '🍑 蜜桃奶油', fillType: 'gradient', c1: '#ffbfa8', c2: '#ffe1d2', border: '#f7d8cc', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'matcha', name: '🌿 抹茶青提', fillType: 'gradient', c1: '#a8d8b5', c2: '#d8eedc', border: '#cfe5d3', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'taro_lilac', name: '💜 香芋星紫', fillType: 'gradient', c1: '#c4aef8', c2: '#e4d5ff', border: '#dcd0f5', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'pearl_white', name: '🤍 珍珠陶瓷', fillType: 'solid', c1: '#f5f6f9', c2: '#f5f6f9', border: '#e3e5ec', opacity: 95, dividerMode: 'default', dividerColor: '#d9dce6', fgMode: 'dark' },\n    { id: 'titanium_dark', name: '🖤 钛金暗夜', fillType: 'gradient', c1: '#232736', c2: '#3a4058', border: '#2f3448', opacity: 95, dividerMode: 'transparent', dividerColor: '#3a4058', fgMode: 'light' }\n];\n\nfunction hexToRgb(hex) {\n    const clean = String(hex || '').replace('#', '').trim();\n    if (!/^[0-9a-f]{6}$/i.test(clean)) return { r: 200, g: 200, b: 200 };\n    return {\n        r: parseInt(clean.slice(0, 2), 16),\n        g: parseInt(clean.slice(2, 4), 16),\n        b: parseInt(clean.slice(4, 6), 16)\n    };\n}\n\nfunction hexToRgbaStr(hex, alpha) {\n    const { r, g, b } = hexToRgb(hex);\n    return `rgba(${r}, ${g}, ${b}, ${alpha})`;\n}\n\nfunction computeStatusFgColor(fillType, c1, c2, fgMode, opacity) {\n    if (fgMode === 'light') return '#ffffff';\n    if (fgMode === 'dark') return '#222634';\n    if (opacity <= 20) {\n        return appState.settings?.darkMode ? '#ffffff' : '#222634';\n    }\n    const rgb1 = hexToRgb(c1);\n    const rgb2 = fillType === 'solid' ? rgb1 : hexToRgb(c2);\n    const lum1 = (0.299 * rgb1.r + 0.587 * rgb1.g + 0.114 * rgb1.b) / 255;\n    const lum2 = (0.299 * rgb2.r + 0.587 * rgb2.g + 0.114 * rgb2.b) / 255;\n    const avgLum = (lum1 + lum2) / 2;\n    return avgLum > 0.72 ? '#222634' : '#ffffff';\n}\n\nfunction applyShellThemeToDOM() {\n    const s = appState.settings || {};\n    const enabled = !!s.shellCustomEnabled;\n    document.body.classList.toggle('custom-shell', enabled);\n\n    const root = document.documentElement;\n    if (enabled) {\n        const fillType = s.shellFillType === 'solid' ? 'solid' : 'gradient';\n        const c1 = s.shellStatusColor1 || '#ffb7c5';\n        const c2 = s.shellStatusColor2 || '#a2c2ff';\n        const border = s.shellBorderColor || '#f2e1e4';\n        const opacity = typeof s.shellStatusOpacity === 'number' ? Math.min(100, Math.max(0, s.shellStatusOpacity)) : 92;\n        const alpha = Number((opacity / 100).toFixed(2));\n        const fg = computeStatusFgColor(fillType, c1, c2, s.shellFgMode || 'auto', opacity);\n        const isDarkFg = fg !== '#ffffff';\n\n        const statusBg = opacity === 0\n            ? 'transparent'\n            : (fillType === 'solid'\n                ? hexToRgbaStr(c1, alpha)\n                : `linear-gradient(135deg, ${hexToRgbaStr(c1, alpha)}, ${hexToRgbaStr(c2, alpha)})`);\n\n        const divMode = s.shellDividerMode || 'default';\n        const divColor = s.shellDividerColor || '#ffffff';\n        let dividerCss = isDarkFg ? '1px solid rgba(0, 0, 0, 0.12)' : '1px solid rgba(255, 255, 255, 0.42)';\n        if (divMode === 'transparent') {\n            dividerCss = '1px solid transparent';\n        } else if (divMode === 'custom') {\n            dividerCss = `1px solid ${divColor}`;\n        }\n\n        root.style.setProperty('--custom-status-bg', statusBg);\n        root.style.setProperty('--custom-status-blur', opacity === 0 ? 'none' : (opacity < 100 ? 'blur(12px)' : 'none'));\n        root.style.setProperty('--custom-status-divider', dividerCss);\n        root.style.setProperty('--custom-status-fg', fg);\n        root.style.setProperty('--custom-status-pill-bg', isDarkFg ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.24)');\n        root.style.setProperty('--custom-status-border', isDarkFg ? 'rgba(0, 0, 0, 0.14)' : 'rgba(255, 255, 255, 0.42)');\n        root.style.setProperty('--custom-status-shadow', isDarkFg ? 'none' : '0 1px 4px rgba(0,0,0,0.28)');\n        postToHost({ type: 'S26_PREVIEW_BORDER', borderColor: border });\n    } else {\n        postToHost({ type: 'S26_PREVIEW_BORDER', borderColor: s.darkMode ? '#2c3042' : '#f2e1e4' });\n    }\n\n    const badge = document.getElementById('shell-theme-badge');\n    if (badge) {\n        if (!enabled) {\n            badge.innerText = '🌸 默认樱花极光';\n        } else {\n            const p = SHELL_PRESETS.find(x => x.id === s.shellPresetId);\n            badge.innerText = p ? p.name : '🎨 自定义机身配色';\n        }\n    }\n}\n\nfunction renderShellThemeUI() {\n    const s = appState.settings || {};\n    const grid = document.getElementById('shell-preset-grid');\n    if (grid) {\n        const activeId = s.shellCustomEnabled ? (s.shellPresetId || 'custom') : 'default';\n        grid.innerHTML = SHELL_PRESETS.map(p => {\n            const bg = p.opacity === 0\n                ? 'repeating-conic-gradient(#d8dce8 0% 25%, #fff 0% 50%) 50% / 8px 8px'\n                : (p.fillType === 'solid' ? p.c1 : `linear-gradient(135deg, ${p.c1}, ${p.c2})`);\n            return `\n                <button type=\"button\" class=\"shell-preset-btn ${activeId === p.id ? 'active' : ''}\" onclick=\"selectShellPreset('${p.id}')\">\n                    <span class=\"shell-swatch\" style=\"background:${bg};border-color:${p.border};\"></span>\n                    <span>${escapeHtml(p.name)}</span>\n                </button>\n            `;\n        }).join('');\n    }\n    const fillEl = document.getElementById('cfg-shell-fill-type');\n    const fgEl = document.getElementById('cfg-shell-fg-mode');\n    const opEl = document.getElementById('cfg-shell-opacity');\n    const opValEl = document.getElementById('val-shell-opacity');\n    const c1El = document.getElementById('cfg-shell-c1');\n    const c2El = document.getElementById('cfg-shell-c2');\n    const bEl = document.getElementById('cfg-shell-border');\n    const divModeEl = document.getElementById('cfg-shell-divider-mode');\n    const divColEl = document.getElementById('cfg-shell-divider-color');\n    const divColWrap = document.getElementById('wrap-shell-divider-color');\n    const c2Wrap = document.getElementById('wrap-shell-c2');\n    const lbl1 = document.getElementById('lbl-shell-c1');\n\n    const opNum = typeof s.shellStatusOpacity === 'number' ? s.shellStatusOpacity : 92;\n    if (fillEl) fillEl.value = s.shellFillType || 'gradient';\n    if (fgEl) fgEl.value = s.shellFgMode || 'auto';\n    if (opEl) opEl.value = opNum;\n    if (opValEl) opValEl.innerText = `${opNum}%`;\n    if (c1El) c1El.value = s.shellStatusColor1 || '#ffb7c5';\n    if (c2El) c2El.value = s.shellStatusColor2 || '#a2c2ff';\n    if (bEl) bEl.value = s.shellBorderColor || '#f2e1e4';\n    if (divModeEl) divModeEl.value = s.shellDividerMode || 'default';\n    if (divColEl) divColEl.value = s.shellDividerColor || '#ffffff';\n\n    const isSolid = (s.shellFillType || 'gradient') === 'solid';\n    if (c2Wrap) c2Wrap.style.opacity = isSolid ? '0.38' : '1';\n    if (c2El) c2El.disabled = isSolid;\n    if (lbl1) lbl1.innerText = isSolid ? '顶栏纯色' : '顶栏渐变起色';\n\n    const isCustomDiv = (s.shellDividerMode || 'default') === 'custom';\n    if (divColWrap) divColWrap.style.opacity = isCustomDiv ? '1' : '0.38';\n    if (divColEl) divColEl.disabled = !isCustomDiv;\n\n    applyShellThemeToDOM();\n}\n\nfunction selectShellPreset(presetId) {\n    const p = SHELL_PRESETS.find(x => x.id === presetId);\n    if (!p) return;\n    if (p.isDefault) {\n        resetShellTheme();\n        return;\n    }\n    appState.settings.shellCustomEnabled = true;\n    appState.settings.shellPresetId = p.id;\n    appState.settings.shellFillType = p.fillType;\n    appState.settings.shellStatusColor1 = p.c1;\n    appState.settings.shellStatusColor2 = p.c2;\n    appState.settings.shellStatusOpacity = typeof p.opacity === 'number' ? p.opacity : 92;\n    appState.settings.shellDividerMode = p.dividerMode || 'default';\n    appState.settings.shellDividerColor = p.dividerColor || '#ffffff';\n    appState.settings.shellBorderColor = p.border;\n    appState.settings.shellFgMode = p.fgMode || 'auto';\n    renderShellThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction onShellColorInputChange() {\n    appState.settings.shellCustomEnabled = true;\n    appState.settings.shellPresetId = 'custom';\n    appState.settings.shellFillType = document.getElementById('cfg-shell-fill-type')?.value || 'gradient';\n    appState.settings.shellFgMode = document.getElementById('cfg-shell-fg-mode')?.value || 'auto';\n    const rawOp = parseInt(document.getElementById('cfg-shell-opacity')?.value ?? '92', 10);\n    appState.settings.shellStatusOpacity = Number.isNaN(rawOp) ? 92 : Math.min(100, Math.max(0, rawOp));\n    appState.settings.shellStatusColor1 = document.getElementById('cfg-shell-c1')?.value || '#ffb7c5';\n    appState.settings.shellStatusColor2 = document.getElementById('cfg-shell-c2')?.value || '#a2c2ff';\n    appState.settings.shellBorderColor = document.getElementById('cfg-shell-border')?.value || '#f2e1e4';\n    appState.settings.shellDividerMode = document.getElementById('cfg-shell-divider-mode')?.value || 'default';\n    appState.settings.shellDividerColor = document.getElementById('cfg-shell-divider-color')?.value || '#ffffff';\n    renderShellThemeUI();\n}\n\nfunction saveShellTheme() {\n    onShellColorInputChange();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction resetShellTheme() {\n    appState.settings.shellCustomEnabled = false;\n    appState.settings.shellPresetId = 'default';\n    appState.settings.shellFillType = 'gradient';\n    appState.settings.shellStatusColor1 = '#ffb7c5';\n    appState.settings.shellStatusColor2 = '#a2c2ff';\n    appState.settings.shellStatusOpacity = 92;\n    appState.settings.shellDividerMode = 'default';\n    appState.settings.shellDividerColor = '#ffffff';\n    appState.settings.shellBorderColor = '#f2e1e4';\n    appState.settings.shellFgMode = 'auto';\n    renderShellThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// --- 桌面「日程与备忘」点缀色控制 ---\nconst CAL_ACCENT_PRESETS = [\n    { id: 'default', name: '默认红', color: '#ff3b30', isDefault: true },\n    { id: 'sakura', name: '樱花粉', color: '#f07195' },\n    { id: 'ice_blue', name: '冰川蓝', color: '#4d93d9' },\n    { id: 'lilac', name: '香芋紫', color: '#8f7ae6' },\n    { id: 'matcha', name: '抹茶绿', color: '#4ca674' },\n    { id: 'caramel', name: '焦糖棕', color: '#b57852' },\n    { id: 'slate', name: '墨岩灰', color: '#4c566a' },\n    { id: 'gold', name: '奶杏金', color: '#d49442' }\n];\n\nfunction applyCalAccentToDOM() {\n    const s = appState.settings || {};\n    const enabled = !!s.calAccentEnabled && /^#[0-9a-f]{6}$/i.test(String(s.calAccentColor || '').trim());\n    document.body.classList.toggle('custom-cal-accent', enabled);\n    const root = document.documentElement;\n    if (enabled) {\n        const col = String(s.calAccentColor).trim();\n        root.style.setProperty('--custom-cal-accent', col);\n        root.style.setProperty('--custom-cal-accent-border', hexToRgbaStr(col, 0.36));\n    }\n    const badge = document.getElementById('cal-accent-badge');\n    if (badge) {\n        if (!enabled) {\n            badge.innerText = '默认红';\n        } else {\n            const matched = CAL_ACCENT_PRESETS.find(p => !p.isDefault && p.color.toLowerCase() === String(s.calAccentColor).toLowerCase());\n            badge.innerText = matched ? matched.name : String(s.calAccentColor).toUpperCase();\n        }\n    }\n}\n\nfunction renderCalAccentUI() {\n    const s = appState.settings || {};\n    const enabled = !!s.calAccentEnabled;\n    const curColor = (s.calAccentColor || '#ff3b30').toLowerCase();\n    const grid = document.getElementById('cal-swatch-grid');\n    if (grid) {\n        grid.innerHTML = CAL_ACCENT_PRESETS.map(p => {\n            const isAct = p.isDefault ? !enabled : (enabled && curColor === p.color.toLowerCase());\n            return `\n                <button type=\"button\" class=\"cal-swatch-btn ${isAct ? 'active' : ''}\" onclick=\"selectCalAccentPreset('${p.id}')\">\n                    <span class=\"cal-swatch-dot\" style=\"background:${p.color};\"></span>\n                    <span>${escapeHtml(p.name)}</span>\n                </button>\n            `;\n        }).join('');\n    }\n    const picker = document.getElementById('cfg-cal-accent-color');\n    if (picker) picker.value = /^#[0-9a-f]{6}$/i.test(curColor) ? curColor : '#ff3b30';\n    applyCalAccentToDOM();\n}\n\nfunction selectCalAccentPreset(presetId) {\n    const p = CAL_ACCENT_PRESETS.find(x => x.id === presetId);\n    if (!p) return;\n    if (p.isDefault) {\n        resetCalAccentColor();\n        return;\n    }\n    appState.settings.calAccentEnabled = true;\n    appState.settings.calAccentColor = p.color;\n    renderCalAccentUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction onCalAccentInput(shouldSave) {\n    const col = document.getElementById('cfg-cal-accent-color')?.value || '#ff3b30';\n    appState.settings.calAccentEnabled = true;\n    appState.settings.calAccentColor = col;\n    renderCalAccentUI();\n    if (shouldSave) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    }\n}\n\nfunction resetCalAccentColor() {\n    appState.settings.calAccentEnabled = false;\n    appState.settings.calAccentColor = '#ff3b30';\n    renderCalAccentUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// --- 自定义美化方案（保存/切换/更新/删除，连同本地壁纸一起存 IndexedDB） ---\nfunction buildCurrentThemeSnapshot(id, name) {\n    const s = appState.settings || {};\n    return {\n        id,\n        name,\n        darkMode: !!s.darkMode,\n        shellCustomEnabled: !!s.shellCustomEnabled,\n        shellPresetId: s.shellPresetId || 'default',\n        shellFillType: s.shellFillType || 'gradient',\n        shellStatusColor1: s.shellStatusColor1 || '#ffb7c5',\n        shellStatusColor2: s.shellStatusColor2 || '#a2c2ff',\n        shellStatusOpacity: typeof s.shellStatusOpacity === 'number' ? s.shellStatusOpacity : 92,\n        shellDividerMode: s.shellDividerMode || 'default',\n        shellDividerColor: s.shellDividerColor || '#ffffff',\n        shellBorderColor: s.shellBorderColor || '#f2e1e4',\n        shellFgMode: s.shellFgMode || 'auto',\n        calAccentEnabled: !!s.calAccentEnabled,\n        calAccentColor: s.calAccentColor || '#ff3b30',\n        wallpaperUrl: s.wallpaperUrl || '',\n        wallpaperDataUrl: appState.assets?.wallpaperDataUrl || '',\n        fontUrl: s.fontUrl || '',\n        fontFamily: s.fontFamily || '',\n        fontWeight: s.fontWeight || 'normal'\n    };\n}\n\nfunction renderThemeProfilesUI() {\n    const profiles = Array.isArray(appState.assets?.themeProfiles) ? appState.assets.themeProfiles : [];\n    const cntEl = document.getElementById('theme-profile-count');\n    if (cntEl) cntEl.innerText = `${profiles.length} 个已存方案`;\n    const sel = document.getElementById('cfg-theme-profile-select');\n    if (!sel) return;\n    const activeId = appState.settings?.activeThemeProfileId || '';\n    sel.innerHTML = `<option value=\"\">-- 当前临时美化 / 选择已存方案 --</option>` +\n        profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === activeId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n}\n\nfunction onSwitchThemeProfile() {\n    const id = document.getElementById('cfg-theme-profile-select')?.value || '';\n    appState.settings.activeThemeProfileId = id;\n    if (!id) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        return;\n    }\n    const found = (appState.assets?.themeProfiles || []).find(p => p.id === id);\n    if (!found) return;\n\n    Object.assign(appState.settings, {\n        darkMode: !!found.darkMode,\n        shellCustomEnabled: !!found.shellCustomEnabled,\n        shellPresetId: found.shellPresetId || 'default',\n        shellFillType: found.shellFillType || 'gradient',\n        shellStatusColor1: found.shellStatusColor1 || '#ffb7c5',\n        shellStatusColor2: found.shellStatusColor2 || '#a2c2ff',\n        shellStatusOpacity: typeof found.shellStatusOpacity === 'number' ? found.shellStatusOpacity : 92,\n        shellDividerMode: found.shellDividerMode || 'default',\n        shellDividerColor: found.shellDividerColor || '#ffffff',\n        shellBorderColor: found.shellBorderColor || '#f2e1e4',\n        shellFgMode: found.shellFgMode || 'auto',\n        calAccentEnabled: !!found.calAccentEnabled,\n        calAccentColor: found.calAccentColor || '#ff3b30',\n        wallpaperUrl: found.wallpaperUrl || '',\n        fontUrl: found.fontUrl || '',\n        fontFamily: found.fontFamily || '',\n        fontWeight: found.fontWeight || 'normal'\n    });\n    appState.assets.wallpaperDataUrl = found.wallpaperDataUrl || '';\n\n    applyDarkModeToDOM();\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction createThemeProfile() {\n    const defaultName = appState.settings?.darkMode ? '我的夜间美化' : '我的日间美化';\n    const name = prompt('请输入美化方案名称（例如：纯白透明雪景 / 暗夜黑金）：', defaultName);\n    if (!name || !name.trim()) return;\n    const id = 'theme_' + Date.now().toString(36);\n    if (!Array.isArray(appState.assets.themeProfiles)) appState.assets.themeProfiles = [];\n    appState.assets.themeProfiles.push(buildCurrentThemeSnapshot(id, name.trim().slice(0, 24)));\n    appState.settings.activeThemeProfileId = id;\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction updateCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) {\n        createThemeProfile();\n        return;\n    }\n    const list = appState.assets?.themeProfiles || [];\n    const idx = list.findIndex(p => p.id === id);\n    if (idx < 0) {\n        createThemeProfile();\n        return;\n    }\n    list[idx] = buildCurrentThemeSnapshot(id, list[idx].name);\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    alert(`已更新美化方案「${list[idx].name}」！`);\n}\n\nfunction renameCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) { alert('请先在下拉框中选择一个已保存的美化方案。'); return; }\n    const target = (appState.assets?.themeProfiles || []).find(p => p.id === id); if (!target) return;\n    const nextName = prompt('请输入新的美化方案名称：', target.name || ''); if (nextName === null) return;\n    const clean = nextName.trim().slice(0, 24); if (!clean || clean === target.name) return;\n    target.name = clean; renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) {\n        alert('请先在下拉框中选择一个已保存的美化方案。');\n        return;\n    }\n    const found = (appState.assets?.themeProfiles || []).find(p => p.id === id);\n    if (!confirm(`确定删除美化方案「${found?.name || ''}」吗？`)) return;\n    appState.assets.themeProfiles = (appState.assets.themeProfiles || []).filter(p => p.id !== id);\n    appState.settings.activeThemeProfileId = '';\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// 壁纸控制\nfunction applyWallpaperToDOM() {\n    const localData = appState.assets?.wallpaperDataUrl || '';\n    const urlVal = appState.settings?.wallpaperUrl || '';\n    const activeSrc = localData || urlVal;\n    const root = document.documentElement;\n    if (activeSrc) {\n        const safeUrl = activeSrc.replace(/'/g, \"\\\\'\");\n        root.style.setProperty('--desktop-bg', `url('${safeUrl}')`);\n    } else {\n        root.style.setProperty('--desktop-bg', 'var(--default-desktop-bg)');\n    }\n    const badge = document.getElementById('wp-active-badge');\n    if (badge) {\n        badge.innerText = localData ? '✅ 相册本地壁纸' : (urlVal ? '✅ 图床链接壁纸' : '默认樱花壁纸');\n    }\n}\n\nfunction compressImageToDataUrl(file, maxDim, mimeType, quality) {\n    return new Promise((resolve, reject) => {\n        const reader = new FileReader();\n        reader.onload = () => {\n            const img = new Image();\n            img.onload = () => {\n                let w = img.width;\n                let h = img.height;\n                if (w > maxDim || h > maxDim) {\n                    if (w >= h) {\n                        h = Math.round(h * maxDim / w);\n                        w = maxDim;\n                    } else {\n                        w = Math.round(w * maxDim / h);\n                        h = maxDim;\n                    }\n                }\n                const canvas = document.createElement('canvas');\n                canvas.width = w;\n                canvas.height = h;\n                const ctx = canvas.getContext('2d');\n                ctx.drawImage(img, 0, 0, w, h);\n                resolve(canvas.toDataURL(mimeType, quality));\n            };\n            img.onerror = () => reject(new Error('图片解码失败'));\n            img.src = reader.result;\n        };\n        reader.onerror = () => reject(new Error('文件读取失败'));\n        reader.readAsDataURL(file);\n    });\n}\n\nasync function handleWallpaperFileUpload(inputEl) {\n    const file = inputEl.files?.[0];\n    if (!file) return;\n    const statusEl = document.getElementById('wp-status-msg');\n    statusEl.innerText = '正在处理相册壁纸...';\n    try {\n        const dataUrl = await compressImageToDataUrl(file, 1080, 'image/jpeg', 0.86);\n        appState.assets.wallpaperDataUrl = dataUrl;\n        appState.settings.wallpaperUrl = '';\n        document.getElementById('cfg-wp-url').value = '';\n        applyWallpaperToDOM();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        statusEl.innerText = '✅ 已应用相册壁纸并保存到本地！';\n    } catch (e) {\n        statusEl.innerText = '❌ 壁纸上传失败：' + (e?.message || e);\n    } finally {\n        inputEl.value = '';\n    }\n}\n\nfunction applyWallpaperUrl() {\n    const url = document.getElementById('cfg-wp-url').value.trim();\n    const statusEl = document.getElementById('wp-status-msg');\n    if (!url) {\n        statusEl.innerText = '⚠️ 请先输入图床图片链接';\n        return;\n    }\n    appState.settings.wallpaperUrl = url;\n    appState.assets.wallpaperDataUrl = '';\n    applyWallpaperToDOM();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    statusEl.innerText = '✅ 已应用图床壁纸并保存！';\n}\n\nfunction resetWallpaper() {\n    appState.settings.wallpaperUrl = '';\n    appState.assets.wallpaperDataUrl = '';\n    document.getElementById('cfg-wp-url').value = '';\n    applyWallpaperToDOM();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('wp-status-msg').innerText = '✅ 已恢复为默认樱花壁纸。';\n}\n\n// 字体控制\nfunction parseFontInput(rawUrlOrCss, rawFamily) {\n    let url = String(rawUrlOrCss || '').trim();\n    let family = String(rawFamily || '').trim().replace(/^[\"']|[\"']$/g, '');\n    const urlMatch = url.match(/url\\(\\s*[\"']?([^\"')]+)[\"']?\\s*\\)/i);\n    if (urlMatch) {\n        url = urlMatch[1].trim();\n    } else if (/^https?:\\/\\//i.test(url)) {\n        url = url.split(/\\s+/)[0].replace(/[;)'\"]+$/, '');\n    }\n    if (!family) {\n        const famMatch = String(rawUrlOrCss || '').match(/font-family\\s*:\\s*[\"']?([^\"';}]+)/i);\n        if (famMatch) {\n            family = famMatch[1].split(',')[0].trim().replace(/^[\"']|[\"']$/g, '');\n        }\n    }\n    return { url, family };\n}\n\nasync function detectFontFamilyFromCssUrl(cssUrl) {\n    if (!cssUrl) return '';\n    try {\n        const res = await fetch(cssUrl);\n        if (!res.ok) return '';\n        const cssText = await res.text();\n        const m = cssText.match(/font-family\\s*:\\s*[\"']?([^\"';}]+)/i);\n        if (m && m[1]) {\n            return m[1].split(',')[0].trim().replace(/^[\"']|[\"']$/g, '');\n        }\n    } catch {}\n    return '';\n}\n\nfunction applyPhoneFontToDOM(fontUrl, fontFamily, fontWeight) {\n    const existingLink = document.getElementById('s26-custom-font-link');\n    if (fontUrl) {\n        if (existingLink) {\n            if (existingLink.getAttribute('href') !== fontUrl) existingLink.setAttribute('href', fontUrl);\n        } else {\n            const link = document.createElement('link');\n            link.id = 's26-custom-font-link';\n            link.rel = 'stylesheet';\n            link.href = fontUrl;\n            document.head.appendChild(link);\n        }\n    } else if (existingLink) {\n        existingLink.remove();\n    }\n\n    const root = document.documentElement;\n    const fallbackStack = \"'Nunito', 'Noto Sans KR', 'M PLUS Rounded 1c', -apple-system, BlinkMacSystemFont, sans-serif\";\n    if (fontFamily) {\n        const safeFam = fontFamily.replace(/[\"\\\\]/g, '');\n        root.style.setProperty('--phone-font-family', `\"${safeFam}\", ${fallbackStack}`);\n    } else {\n        root.style.setProperty('--phone-font-family', fallbackStack);\n    }\n    root.style.setProperty('--phone-font-weight', fontWeight || 'normal');\n\n    const badge = document.getElementById('font-active-badge');\n    if (badge) {\n        badge.innerText = fontFamily ? `✅ ${fontFamily}` : (fontUrl ? '✅ 已加载网页字体' : '默认字体');\n    }\n}\n\nasync function applyAndSaveFont() {\n    const rawUrl = document.getElementById('cfg-font-url').value;\n    const rawFam = document.getElementById('cfg-font-family').value;\n    const weight = document.getElementById('cfg-font-weight').value || 'normal';\n    const statusEl = document.getElementById('font-status-msg');\n\n    let { url, family } = parseFontInput(rawUrl, rawFam);\n    if (!url && !family) {\n        statusEl.innerText = '⚠️ 请先输入字体 CSS 网址';\n        return;\n    }\n\n    statusEl.innerText = '正在加载字体样式...';\n    if (url && !family) {\n        const detected = await detectFontFamilyFromCssUrl(url);\n        if (detected) {\n            family = detected;\n            document.getElementById('cfg-font-family').value = family;\n        }\n    }\n    if (url) document.getElementById('cfg-font-url').value = url;\n\n    appState.settings.fontUrl = url;\n    appState.settings.fontFamily = family;\n    appState.settings.fontWeight = weight;\n    applyPhoneFontToDOM(url, family, weight);\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    statusEl.innerText = family\n        ? `✅ 已应用字体「${family}」并保存！`\n        : '✅ 已加载字体网址！如果画面未变化，请在上方补充填写字体名称（font-family）。';\n}\n\nfunction resetPhoneFont() {\n    appState.settings.fontUrl = '';\n    appState.settings.fontFamily = '';\n    appState.settings.fontWeight = 'normal';\n    document.getElementById('cfg-font-url').value = '';\n    document.getElementById('cfg-font-family').value = '';\n    document.getElementById('cfg-font-weight').value = 'normal';\n    applyPhoneFontToDOM('', '', 'normal');\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('font-status-msg').innerText = '✅ 已恢复为小手机默认字体。';\n}\n\n// 表情包分组与库管理（默认收起 + 点击分组展开 + 批量选中移动分组 + 独立内置40个）\nlet expandedStickerGroupId = ''; // 空字符串表示默认收起状态\nlet stickerBatchMode = false;\nlet selectedStickerIndices = new Set();\nlet isBuiltinGridExpanded = false;\n\nfunction ensureStickerGroupsInitialized() {\n    if (!Array.isArray(appState.assets.stickerGroups) || appState.assets.stickerGroups.length === 0) {\n        appState.assets.stickerGroups = [{ id: 'default', name: '默认分组', enabled: true }];\n    }\n    if (!appState.assets.stickerGroups.some(g => g.id === 'default')) {\n        appState.assets.stickerGroups.unshift({ id: 'default', name: '默认分组', enabled: true });\n    }\n    const validIds = new Set(appState.assets.stickerGroups.map(g => g.id));\n    (appState.assets.customStickers || []).forEach(s => {\n        if (!s.group || !validIds.has(s.group)) s.group = 'default';\n        if (typeof s.enabled !== 'boolean') s.enabled = true;\n    });\n}\n\nfunction getEffectiveActiveStickerStats() {\n    ensureStickerGroupsInitialized();\n    const disabledBuiltins = new Set(appState.settings.disabledBuiltinIds || []);\n    const builtinEnabled = appState.settings.enableBuiltinStickers !== false;\n    const activeBuiltinCount = builtinEnabled\n        ? (appState.builtinStickers || []).filter(s => !disabledBuiltins.has(s.id)).length\n        : 0;\n\n    const groupEnabledMap = new Map((appState.assets.stickerGroups || []).map(g => [g.id, g.enabled !== false]));\n    const activeCustomCount = (appState.assets.customStickers || []).filter(s => {\n        const gOk = groupEnabledMap.get(s.group || 'default') !== false;\n        return gOk && s.enabled !== false;\n    }).length;\n\n    return {\n        activeBuiltinCount,\n        activeCustomCount,\n        totalActive: activeBuiltinCount + activeCustomCount\n    };\n}\n\nfunction updateStickerSummaryBadges() {\n    const stats = getEffectiveActiveStickerStats();\n    const totalBadge = document.getElementById('sticker-active-total-badge');\n    if (totalBadge) totalBadge.innerText = `本轮生效 ${stats.totalActive} 个`;\n    const customBadge = document.getElementById('sticker-count-badge');\n    if (customBadge) customBadge.innerText = `已自添 ${(appState.assets.customStickers || []).length} 个`;\n    const builtinBadge = document.getElementById('builtin-active-badge');\n    if (builtinBadge) builtinBadge.innerText = `已选 ${stats.activeBuiltinCount}/${(appState.builtinStickers || []).length}`;\n}\n\nfunction selectStickerGroupFilter(groupId) {\n    // 再次点击当前已展开的分组时自动收起；点击新分组时切换展开\n    if (expandedStickerGroupId === groupId) {\n        expandedStickerGroupId = '';\n    } else {\n        expandedStickerGroupId = groupId || '';\n    }\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel && expandedStickerGroupId && expandedStickerGroupId !== '__all__') {\n        targetSel.value = expandedStickerGroupId;\n    }\n    renderCustomStickersUI();\n}\n\nfunction collapseStickerGroup() {\n    expandedStickerGroupId = '';\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n}\n\nfunction toggleBuiltinGridCollapse() {\n    isBuiltinGridExpanded = !isBuiltinGridExpanded;\n    const grid = document.getElementById('builtin-sticker-grid');\n    const btn = document.getElementById('btn-toggle-builtin-collapse');\n    if (grid) grid.style.display = isBuiltinGridExpanded ? 'grid' : 'none';\n    if (btn) btn.innerText = isBuiltinGridExpanded ? '收起 ▲' : '展开预览 ▾';\n}\n\nfunction toggleStickerBatchMode(forceVal) {\n    stickerBatchMode = typeof forceVal === 'boolean' ? forceVal : !stickerBatchMode;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n}\n\nfunction toggleStickerBatchSelect(realIdx) {\n    if (selectedStickerIndices.has(realIdx)) {\n        selectedStickerIndices.delete(realIdx);\n    } else {\n        selectedStickerIndices.add(realIdx);\n    }\n    renderCustomStickersUI();\n}\n\nfunction selectAllInCurrentGroup() {\n    const list = appState.assets?.customStickers || [];\n    list.forEach((stk, realIdx) => {\n        if (expandedStickerGroupId === '__all__' || (stk.group || 'default') === expandedStickerGroupId) {\n            selectedStickerIndices.add(realIdx);\n        }\n    });\n    renderCustomStickersUI();\n}\n\nfunction executeBatchMoveStickers() {\n    if (selectedStickerIndices.size === 0) {\n        alert('请先点击勾选要移动的表情包卡片。');\n        return;\n    }\n    const targetSel = document.getElementById('cfg-batch-move-target');\n    const targetGroupId = targetSel ? targetSel.value : 'default';\n    const targetGrp = (appState.assets.stickerGroups || []).find(g => g.id === targetGroupId);\n    if (!targetGrp) return;\n\n    const movedCount = selectedStickerIndices.size;\n    selectedStickerIndices.forEach(idx => {\n        if (appState.assets.customStickers[idx]) {\n            appState.assets.customStickers[idx].group = targetGroupId;\n        }\n    });\n    selectedStickerIndices.clear();\n    stickerBatchMode = false;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    alert(`已将 ${movedCount} 个表情包移动到「${targetGrp.name}」！`);\n}\n\nfunction promptSingleStickerMove(realIdx) {\n    ensureStickerGroupsInitialized();\n    const stk = appState.assets.customStickers?.[realIdx];\n    if (!stk) return;\n    const groups = appState.assets.stickerGroups;\n    if (groups.length <= 1) {\n        alert('当前只有「默认分组」，请先点击「+ 新建分组」创建一个新分组。');\n        return;\n    }\n    const menuText = groups.map((g, i) => `${i + 1}. ${g.name}${g.id === (stk.group || 'default') ? '（当前）' : ''}`).join('\\n');\n    const ans = prompt(`将「${stk.name}」移动到哪个分组？请输入序号：\\n${menuText}`);\n    if (!ans) return;\n    const pick = parseInt(ans.trim(), 10) - 1;\n    if (isNaN(pick) || pick < 0 || pick >= groups.length) {\n        alert('输入的序号无效。');\n        return;\n    }\n    stk.group = groups[pick].id;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction createStickerGroup() {\n    ensureStickerGroupsInitialized();\n    const name = prompt('请输入新表情包分组名称（例如：撒娇猫猫 / 高冷男团 / 抽象发疯）：');\n    if (!name || !name.trim()) return;\n    const cleanName = name.trim().slice(0, 18);\n    const id = 'grp_' + Date.now().toString(36);\n    appState.assets.stickerGroups.push({ id, name: cleanName, enabled: true });\n    expandedStickerGroupId = id;\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel) targetSel.value = id;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction renameCurrentStickerGroup() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') return;\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    const nextName = prompt('请输入新的分组名称：', grp.name);\n    if (!nextName || !nextName.trim()) return;\n    grp.name = nextName.trim().slice(0, 18);\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCurrentStickerGroup() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__' || expandedStickerGroupId === 'default') {\n        alert('「默认分组」不可删除。');\n        return;\n    }\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    if (!confirm(`确定删除分组「${grp.name}」吗？（该分组内的表情包会自动保留并移入「默认分组」，不会丢失）`)) return;\n    (appState.assets.customStickers || []).forEach(s => {\n        if (s.group === grp.id) s.group = 'default';\n    });\n    appState.assets.stickerGroups = appState.assets.stickerGroups.filter(g => g.id !== grp.id);\n    expandedStickerGroupId = 'default';\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction toggleCurrentGroupEnabled(enabled) {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') return;\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    grp.enabled = !!enabled;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction toggleSingleCustomSticker(realIdx) {\n    const stk = appState.assets.customStickers?.[realIdx];\n    if (!stk) return;\n    stk.enabled = stk.enabled === false ? true : false;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction quickSelectStickerScope(scope) {\n    ensureStickerGroupsInitialized();\n    if (scope === 'all') {\n        appState.settings.enableBuiltinStickers = true;\n        appState.settings.disabledBuiltinIds = [];\n        appState.assets.stickerGroups.forEach(g => g.enabled = true);\n        (appState.assets.customStickers || []).forEach(s => s.enabled = true);\n    } else if (scope === 'custom_only') {\n        appState.settings.enableBuiltinStickers = false;\n        appState.assets.stickerGroups.forEach(g => g.enabled = true);\n        (appState.assets.customStickers || []).forEach(s => s.enabled = true);\n    } else if (scope === 'builtin_only') {\n        appState.settings.enableBuiltinStickers = true;\n        appState.settings.disabledBuiltinIds = [];\n        appState.assets.stickerGroups.forEach(g => g.enabled = false);\n    }\n    renderCustomStickersUI();\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction renderCustomStickersUI() {\n    ensureStickerGroupsInitialized();\n    const list = appState.assets?.customStickers || [];\n    const groups = appState.assets.stickerGroups;\n    if (expandedStickerGroupId && expandedStickerGroupId !== '__all__' && !groups.some(g => g.id === expandedStickerGroupId)) {\n        expandedStickerGroupId = '';\n    }\n\n    // 1. 渲染分组胶囊栏（点击展开，再点收起）\n    const bar = document.getElementById('stk-group-bar');\n    if (bar) {\n        const grpPills = groups.map(g => {\n            const cnt = list.filter(s => (s.group || 'default') === g.id).length;\n            const icon = g.enabled !== false ? '✅' : '⏸️';\n            const isOpen = expandedStickerGroupId === g.id;\n            return `<div class=\"stk-group-pill ${isOpen ? 'active' : ''} ${g.enabled === false ? 'disabled-grp' : ''}\" onclick=\"selectStickerGroupFilter('${escapeHtml(g.id)}')\">${icon} ${escapeHtml(g.name)} (${cnt}) ${isOpen ? '▾' : '▸'}</div>`;\n        }).join('');\n        const allOpen = expandedStickerGroupId === '__all__';\n        const allPill = `<div class=\"stk-group-pill ${allOpen ? 'active' : ''}\" onclick=\"selectStickerGroupFilter('__all__')\">全部 (${list.length}) ${allOpen ? '▾' : '▸'}</div>`;\n        const addPill = `<div class=\"stk-group-pill add-btn\" onclick=\"createStickerGroup()\">+ 新建分组</div>`;\n        bar.innerHTML = grpPills + allPill + addPill;\n    }\n\n    // 2. 更新添加表情时的目标分组下拉框\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel) {\n        const prevVal = targetSel.value;\n        targetSel.innerHTML = groups.map(g => `<option value=\"${escapeHtml(g.id)}\">${escapeHtml(g.name)}</option>`).join('');\n        if (expandedStickerGroupId && expandedStickerGroupId !== '__all__') {\n            targetSel.value = expandedStickerGroupId;\n        } else if (prevVal && groups.some(g => g.id === prevVal)) {\n            targetSel.value = prevVal;\n        }\n    }\n\n    // 3. 控制展开区与收起提示的显隐\n    const expArea = document.getElementById('stk-expanded-area');\n    const colHint = document.getElementById('stk-collapsed-hint');\n    if (!expandedStickerGroupId) {\n        if (expArea) expArea.style.display = 'none';\n        if (colHint) colHint.style.display = 'block';\n        updateStickerSummaryBadges();\n        return;\n    }\n    if (expArea) expArea.style.display = 'flex';\n    if (colHint) colHint.style.display = 'none';\n\n    const ctrlBox = document.getElementById('stk-group-ctrl-box');\n    const gridTitle = document.getElementById('custom-stk-grid-title');\n    if (ctrlBox) {\n        if (expandedStickerGroupId === '__all__') {\n            ctrlBox.style.display = 'flex';\n            const lbl = document.getElementById('stk-cur-group-label');\n            if (lbl) lbl.parentElement.style.display = 'none';\n            const renBtn = ctrlBox.querySelector('button[onclick=\"renameCurrentStickerGroup()\"]');\n            if (renBtn) renBtn.style.display = 'none';\n            const delBtn = document.getElementById('btn-del-stk-group');\n            if (delBtn) delBtn.style.display = 'none';\n            if (gridTitle) gridTitle.innerText = '全部自定义表情包';\n        } else {\n            const curGrp = groups.find(g => g.id === expandedStickerGroupId);\n            ctrlBox.style.display = 'flex';\n            const lbl = document.getElementById('stk-cur-group-label');\n            if (lbl) {\n                lbl.parentElement.style.display = 'flex';\n                lbl.innerText = `本轮生成启用「${curGrp?.name || ''}」分组`;\n            }\n            const renBtn = ctrlBox.querySelector('button[onclick=\"renameCurrentStickerGroup()\"]');\n            if (renBtn) renBtn.style.display = 'inline-block';\n            const chk = document.getElementById('cfg-cur-group-enabled');\n            if (chk && curGrp) chk.checked = curGrp.enabled !== false;\n            const delBtn = document.getElementById('btn-del-stk-group');\n            if (delBtn) delBtn.style.display = curGrp?.id === 'default' ? 'none' : 'inline-block';\n            if (gridTitle) gridTitle.innerText = `「${curGrp?.name || ''}」内的表情包`;\n        }\n    }\n\n    // 4. 多选移动分组操作栏\n    const batchBar = document.getElementById('stk-batch-bar');\n    const batchBtn = document.getElementById('btn-toggle-batch-move');\n    if (batchBtn) {\n        batchBtn.innerText = stickerBatchMode ? '✕ 退出多选' : '☑️ 多选移动分组';\n    }\n    if (batchBar) {\n        batchBar.style.display = stickerBatchMode ? 'flex' : 'none';\n        if (stickerBatchMode) {\n            const cntLbl = document.getElementById('stk-batch-count-label');\n            if (cntLbl) cntLbl.innerText = `已选中 ${selectedStickerIndices.size} 个（点卡片勾选）`;\n            const moveSel = document.getElementById('cfg-batch-move-target');\n            if (moveSel) {\n                const prevMove = moveSel.value;\n                moveSel.innerHTML = groups.map(g => `<option value=\"${escapeHtml(g.id)}\">移动到：${escapeHtml(g.name)}</option>`).join('');\n                if (prevMove && groups.some(g => g.id === prevMove)) moveSel.value = prevMove;\n            }\n        }\n    }\n\n    // 5. 渲染当前展开分组内的表情包网格\n    const grid = document.getElementById('custom-sticker-grid');\n    if (grid) {\n        const groupMap = new Map(groups.map(g => [g.id, g]));\n        const itemsWithIdx = list.map((stk, realIdx) => ({ stk, realIdx })).filter(({ stk }) => {\n            if (expandedStickerGroupId === '__all__') return true;\n            return (stk.group || 'default') === expandedStickerGroupId;\n        });\n\n        if (!itemsWithIdx.length) {\n            grid.innerHTML = '<div style=\"grid-column:1/-1;text-align:center;color:#999;font-size:11.5px;padding:14px 0;\">当前分组暂无表情包，可在下方添加或上传</div>';\n        } else {\n            grid.innerHTML = itemsWithIdx.map(({ stk, realIdx }) => {\n                const grpObj = groupMap.get(stk.group || 'default') || groups[0];\n                const isEffectiveEnabled = (grpObj?.enabled !== false) && (stk.enabled !== false);\n                const isChecked = stk.enabled !== false;\n                const isBatchPicked = selectedStickerIndices.has(realIdx);\n\n                if (stickerBatchMode) {\n                    return `\n                        <div class=\"sticker-card ${isBatchPicked ? 'batch-selected' : ''}\" onclick=\"toggleStickerBatchSelect(${realIdx})\" style=\"cursor:pointer;\">\n                            <button class=\"sticker-check-btn ${isBatchPicked ? 'checked' : ''}\" type=\"button\">${isBatchPicked ? '✓' : ''}</button>\n                            <img src=\"${escapeHtml(stk.src)}\" alt=\"${escapeHtml(stk.name)}\">\n                            <div class=\"sticker-card-name\" title=\"${escapeHtml(stk.name)}\">${escapeHtml(stk.name)}</div>\n                            <div class=\"sticker-group-tag\">${escapeHtml(grpObj?.name || '默认分组')}</div>\n                        </div>\n                    `;\n                }\n\n                return `\n                    <div class=\"sticker-card ${isEffectiveEnabled ? '' : 'stk-disabled'}\">\n                        <button class=\"sticker-check-btn ${isChecked ? 'checked' : ''}\" onclick=\"toggleSingleCustomSticker(${realIdx})\" title=\"${isChecked ? '点击停用此表情' : '点击启用此表情'}\">${isChecked ? '✓' : ''}</button>\n                        <button class=\"sticker-edit-btn\" onclick=\"editCustomStickerName(${realIdx})\" title=\"修改表情包名称\">✎</button>\n                        <button class=\"sticker-del-btn\" onclick=\"deleteCustomSticker(${realIdx})\" title=\"删除\">✕</button>\n                        <img src=\"${escapeHtml(stk.src)}\" alt=\"${escapeHtml(stk.name)}\">\n                        <div class=\"sticker-card-name editable\" onclick=\"editCustomStickerName(${realIdx})\" title=\"${escapeHtml(stk.name)}（点击可修改名字）\">${escapeHtml(stk.name)}</div>\n                        <div class=\"sticker-group-tag\" onclick=\"promptSingleStickerMove(${realIdx})\" title=\"点击选择要移动到的分组\">📁 ${escapeHtml(grpObj?.name || '默认分组')}</div>\n                    </div>\n                `;\n            }).join('');\n        }\n    }\n\n    updateStickerSummaryBadges();\n}\n\nfunction renderBuiltinStickersUI() {\n    const groupEnabled = appState.settings.enableBuiltinStickers !== false;\n    const chk = document.getElementById('cfg-enable-builtin-stickers');\n    if (chk) chk.checked = groupEnabled;\n    const disabledSet = new Set(appState.settings.disabledBuiltinIds || []);\n    const grid = document.getElementById('builtin-sticker-grid');\n    if (grid) {\n        grid.style.display = isBuiltinGridExpanded ? 'grid' : 'none';\n        const list = appState.builtinStickers || [];\n        grid.innerHTML = list.map((stk, idx) => {\n            const src = 'https://i.postimg.cc/' + stk.id;\n            const isChecked = !disabledSet.has(stk.id);\n            const isEffective = groupEnabled && isChecked;\n            return `\n                <div class=\"sticker-card ${isEffective ? '' : 'stk-disabled'}\">\n                    <button class=\"sticker-check-btn ${isChecked ? 'checked' : ''}\" onclick=\"toggleSingleBuiltinSticker(${idx})\" title=\"${isChecked ? '点击停用此内置表情' : '点击启用此内置表情'}\">${isChecked ? '✓' : ''}</button>\n                    <img src=\"${escapeHtml(src)}\" loading=\"lazy\" alt=\"${escapeHtml(stk.name)}\">\n                    <div class=\"sticker-card-name\" title=\"${escapeHtml(stk.name)}\">${escapeHtml(stk.name)}</div>\n                </div>\n            `;\n        }).join('');\n    }\n    updateStickerSummaryBadges();\n}\n\nfunction toggleBuiltinStickers(enabled) {\n    appState.settings.enableBuiltinStickers = !!enabled;\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction toggleSingleBuiltinSticker(idx) {\n    const stk = appState.builtinStickers?.[idx];\n    if (!stk) return;\n    if (!Array.isArray(appState.settings.disabledBuiltinIds)) {\n        appState.settings.disabledBuiltinIds = [];\n    }\n    const existIdx = appState.settings.disabledBuiltinIds.indexOf(stk.id);\n    if (existIdx >= 0) {\n        appState.settings.disabledBuiltinIds.splice(existIdx, 1);\n    } else {\n        appState.settings.disabledBuiltinIds.push(stk.id);\n    }\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction getSelectedTargetGroupId() {\n    ensureStickerGroupsInitialized();\n    const sel = document.getElementById('cfg-stk-target-group');\n    const val = sel ? sel.value : 'default';\n    return appState.assets.stickerGroups.some(g => g.id === val) ? val : 'default';\n}\n\nfunction addCustomStickerByUrl() {\n    const name = document.getElementById('cfg-stk-name').value.trim().replace(/[|:\\[\\]]/g, '');\n    const rawSrc = document.getElementById('cfg-stk-src').value.trim().replace(/\\|/g, '');\n    if (!name || !rawSrc) {\n        alert('请同时填写「表情描述」和「图片ID 或 完整图片网址」');\n        return;\n    }\n    const group = getSelectedTargetGroupId();\n    const id = rawSrc;\n    const src = /^https?:\\/\\//i.test(rawSrc) ? rawSrc : ('https://i.postimg.cc/' + rawSrc);\n    appState.assets.customStickers.push({ id, name, src, isLocal: false, group, enabled: true });\n    expandedStickerGroupId = group;\n    document.getElementById('cfg-stk-name').value = '';\n    document.getElementById('cfg-stk-src').value = '';\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nasync function handleStickerFileUpload(inputEl) {\n    const file = inputEl.files?.[0];\n    if (!file) return;\n    const nameInput = document.getElementById('cfg-stk-name');\n    let name = nameInput.value.trim().replace(/[|:\\[\\]]/g, '');\n    if (!name) {\n        name = file.name.replace(/\\.[^.]+$/, '').replace(/[|:\\[\\]]/g, '').slice(0, 16) || '自制表情';\n    }\n    try {\n        const mime = file.type === 'image/png' ? 'image/png' : 'image/webp';\n        const dataUrl = await compressImageToDataUrl(file, 220, mime, 0.85);\n        const id = 'local_' + Date.now().toString(36);\n        const group = getSelectedTargetGroupId();\n        appState.assets.customStickers.push({ id, name, src: dataUrl, isLocal: true, group, enabled: true });\n        expandedStickerGroupId = group;\n        nameInput.value = '';\n        renderCustomStickersUI();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    } catch (e) {\n        alert('表情包上传失败：' + (e?.message || e));\n    } finally {\n        inputEl.value = '';\n    }\n}\n\nfunction batchImportStickers() {\n    const raw = document.getElementById('cfg-stk-batch').value.trim();\n    if (!raw) return;\n    const group = getSelectedTargetGroupId();\n    const lines = raw.split('\\n').map(l => l.trim()).filter(Boolean);\n    let added = 0;\n    for (const line of lines) {\n        const sepIdx = line.indexOf(':');\n        if (sepIdx <= 0) continue;\n        const name = line.slice(0, sepIdx).trim().replace(/[|:\\[\\]]/g, '');\n        const rawSrc = line.slice(sepIdx + 1).trim().replace(/\\|/g, '');\n        if (!name || !rawSrc) continue;\n        const src = /^https?:\\/\\//i.test(rawSrc) ? rawSrc : ('https://i.postimg.cc/' + rawSrc);\n        appState.assets.customStickers.push({ id: rawSrc, name, src, isLocal: false, group, enabled: true });\n        added += 1;\n    }\n    if (added > 0) {\n        expandedStickerGroupId = group;\n        document.getElementById('cfg-stk-batch').value = '';\n        renderCustomStickersUI();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n        alert(`成功导入 ${added} 个表情包！`);\n    } else {\n        alert('未识别到有效格式，请按「描述:图片ID或网址」每行一条输入。');\n    }\n}\n\nfunction editCustomStickerName(idx) {\n    const stk = appState.assets?.customStickers?.[idx];\n    if (!stk) return;\n    const next = prompt('请输入新的表情包名称/描述（支持中文括号，AI将按此描述选图）：', stk.name || '');\n    if (next === null) return;\n    const clean = next.trim().replace(/[|:\\[\\]]/g, '');\n    if (!clean) {\n        alert('表情包名称不能为空（请勿包含 | : [ ] 符号）。');\n        return;\n    }\n    stk.name = clean;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCustomSticker(idx) {\n    appState.assets.customStickers.splice(idx, 1);\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction clearCustomStickers() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') {\n        if (!confirm('确定清空所有自定义添加的表情包吗？（内置 40 个表情包不受影响）')) return;\n        appState.assets.customStickers = [];\n    } else {\n        const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n        if (!confirm(`确定清空分组「${grp?.name || ''}」内的所有表情包吗？`)) return;\n        appState.assets.customStickers = (appState.assets.customStickers || []).filter(s => (s.group || 'default') !== expandedStickerGroupId);\n    }\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\n// API 方案预设管理\nfunction renderApiProfilesUI() {\n    const s = appState.settings;\n    const profiles = Array.isArray(s.apiProfiles) ? s.apiProfiles : [];\n    const badge = document.getElementById('api-profile-count');\n    if (badge) badge.innerText = `${profiles.length} 个已存方案`;\n    const sel = document.getElementById('cfg-api-profile-select');\n    if (!sel) return;\n    sel.innerHTML = `<option value=\"\">-- 当前临时配置 / 选择已存方案 --</option>` +\n        profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === s.activeApiProfileId ? 'selected' : ''}>${escapeHtml(p.name)}${p.model ? ' (' + escapeHtml(p.model) + ')' : ''}</option>`).join('');\n}\n\nfunction onSwitchApiProfile() {\n    const id = document.getElementById('cfg-api-profile-select').value;\n    appState.settings.activeApiProfileId = id;\n    if (!id) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        return;\n    }\n    const found = (appState.settings.apiProfiles || []).find(p => p.id === id);\n    if (!found) return;\n    appState.settings.apiMode = found.apiMode || 'custom';\n    appState.settings.useStProxy = found.useStProxy !== false;\n    appState.settings.enableStream = found.enableStream !== false;\n    appState.settings.baseUrl = found.baseUrl || '';\n    appState.settings.apiKey = found.apiKey || '';\n    appState.settings.model = found.model || '';\n    appState.settings.temperature = found.temperature ?? 0.85;\n    appState.settings.maxTokens = Math.min(Math.max(1024, Number(found.maxTokens) || 16384), 65536);\n    appState.settings.recentFloors = found.recentFloors ?? 2;\n    renderSettingsUI();\n    updateGeneratingUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已切换到 API 方案「${found.name}」并自动保存！`;\n}\n\nfunction createApiProfile() {\n    collectSettingsFromInputs();\n    const s = appState.settings;\n    const defaultName = `${s.apiMode === 'st_follow' ? '酒馆' : '独立'} · ${s.model || '新方案'}`;\n    const name = prompt('请输入 API 方案名称（方便日后切换）：', defaultName);\n    if (!name || !name.trim()) return;\n    const id = 'apiprof_' + Date.now();\n    if (!Array.isArray(s.apiProfiles)) s.apiProfiles = [];\n    s.apiProfiles.push({\n        id,\n        name: name.trim(),\n        apiMode: s.apiMode,\n        useStProxy: s.useStProxy !== false,\n        enableStream: s.enableStream !== false,\n        baseUrl: s.baseUrl,\n        apiKey: s.apiKey,\n        model: s.model,\n        temperature: s.temperature,\n        maxTokens: s.maxTokens,\n        recentFloors: s.recentFloors\n    });\n    s.activeApiProfileId = id;\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已保存为新 API 方案「${name.trim()}」！`;\n}\n\nfunction updateCurrentApiProfile() {\n    collectSettingsFromInputs();\n    const s = appState.settings;\n    const id = s.activeApiProfileId;\n    if (!id) {\n        createApiProfile();\n        return;\n    }\n    const target = (s.apiProfiles || []).find(p => p.id === id);\n    if (!target) {\n        createApiProfile();\n        return;\n    }\n    Object.assign(target, {\n        apiMode: s.apiMode,\n        useStProxy: s.useStProxy !== false,\n        enableStream: s.enableStream !== false,\n        baseUrl: s.baseUrl,\n        apiKey: s.apiKey,\n        model: s.model,\n        temperature: s.temperature,\n        maxTokens: s.maxTokens,\n        recentFloors: s.recentFloors\n    });\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已更新 API 方案「${target.name}」！`;\n}\n\nfunction renameCurrentApiProfile() {\n    const s = appState.settings, id = s.activeApiProfileId;\n    if (!id) { alert('请先在下拉框中选择一个已保存的 API 方案。'); return; }\n    const target = (s.apiProfiles || []).find(p => p.id === id); if (!target) return;\n    const nextName = prompt('请输入新的 API 方案名称：', target.name || ''); if (nextName === null) return;\n    const clean = nextName.trim().slice(0, 32); if (!clean || clean === target.name) return;\n    target.name = clean; renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ API 方案已重命名为「${clean}」！`;\n}\n\nfunction deleteCurrentApiProfile() {\n    const s = appState.settings;\n    const id = s.activeApiProfileId;\n    if (!id) {\n        alert('请先在下拉框中选择一个已保存的 API 方案。');\n        return;\n    }\n    if (!confirm('确定删除当前选中的 API 方案吗？')) return;\n    s.apiProfiles = (s.apiProfiles || []).filter(p => p.id !== id);\n    s.activeApiProfileId = '';\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 已删除该 API 方案。';\n}\n\n// API 模式切换与设置渲染\nfunction onChangeApiMode() {\n    const mode = document.getElementById('cfg-api-mode').value;\n    document.getElementById('api-custom-fields').style.display = mode === 'st_follow' ? 'none' : 'flex';\n    document.getElementById('api-st-follow-note').style.display = mode === 'st_follow' ? 'block' : 'none';\n}\n\nfunction applyDarkModeToDOM() {\n    const isDark = !!appState.settings?.darkMode;\n    document.body.classList.toggle('dark-mode', isDark);\n    const themeBtn = document.getElementById('qc-theme-btn');\n    if (themeBtn) {\n        themeBtn.innerText = isDark ? '☀️' : '🌙';\n        themeBtn.title = isDark ? '切换为日间樱花模式' : '切换为夜间护眼模式';\n    }\n    const chk = document.getElementById('cfg-dark-mode');\n    if (chk) chk.checked = isDark;\n    const badge = document.getElementById('theme-mode-badge');\n    if (badge) badge.innerText = isDark ? '🌙 夜间护眼模式' : '🌸 日间樱花模式';\n    if (typeof applyShellThemeToDOM === 'function') applyShellThemeToDOM();\n    if (typeof applyKtThemeToDOM === 'function') applyKtThemeToDOM();\n}\n\nfunction toggleDarkMode(forceVal) {\n    const cur = !!appState.settings.darkMode;\n    appState.settings.darkMode = typeof forceVal === 'boolean' ? forceVal : !cur;\n    applyDarkModeToDOM();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction renderSettingsUI() {\n    const s = appState.settings;\n    applyDarkModeToDOM();\n    renderApiProfilesUI();\n    document.getElementById('cfg-auto-gen').checked = s.autoGenerate !== false;\n    const streamChk = document.getElementById('cfg-enable-stream'); if (streamChk) streamChk.checked = s.enableStream !== false;\n    document.getElementById('cfg-api-mode').value = s.apiMode || 'custom';\n    onChangeApiMode();\n    const proxyChk = document.getElementById('cfg-use-st-proxy'); if (proxyChk) proxyChk.checked = s.useStProxy !== false;\n    document.getElementById('cfg-base-url').value = s.baseUrl || '';\n    document.getElementById('cfg-api-key').value = s.apiKey || '';\n    document.getElementById('cfg-model').value = s.model || '';\n    document.getElementById('cfg-temp').value = s.temperature ?? 0.85;\n    document.getElementById('cfg-max-tokens').value = Math.min(Math.max(1024, Number(s.maxTokens) || 16384), 65536);\n    document.getElementById('cfg-recent-floors').value = s.recentFloors ?? 2;\n\n    // 美化（方案预设、机身配色、日历点缀色、壁纸与字体）\n    renderThemeProfilesUI();\n    renderShellThemeUI();\n    renderCalAccentUI();\n    document.getElementById('cfg-wp-url').value = s.wallpaperUrl || '';\n    applyWallpaperToDOM();\n    document.getElementById('cfg-font-url').value = s.fontUrl || '';\n    document.getElementById('cfg-font-family').value = s.fontFamily || '';\n    document.getElementById('cfg-font-weight').value = s.fontWeight || 'normal';\n    applyPhoneFontToDOM(s.fontUrl || '', s.fontFamily || '', s.fontWeight || 'normal');\n\n    // 表情包库（自定义 + 内置）\n    renderCustomStickersUI();\n    renderBuiltinStickersUI();\n\n    // 规范预设\n    const presetSel = document.getElementById('cfg-preset-select');\n    const allPresets = [{ id: 'default', name: '出厂默认 · 全七项App规范', content: appState.defaultRule }, ...(s.presets || [])];\n    presetSel.innerHTML = allPresets.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === s.activePresetId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n    const currentPreset = allPresets.find(p => p.id === s.activePresetId) || allPresets[0];\n    document.getElementById('cfg-rule-text').value = currentPreset ? currentPreset.content : appState.defaultRule;\n\n    renderModuleToggles();\n\n    // 上一轮手机内容继承与防重全局设置\n    const contEn = s.continuityEnabled !== false;\n    const contEnChk = document.getElementById('cfg-cont-enabled');\n    const contArChk = document.getElementById('cfg-cont-antirepeat');\n    const contKktSel = document.getElementById('cfg-cont-kkt-mode');\n    const contTrkInp = document.getElementById('cfg-cont-tracked');\n    const contSubBox = document.getElementById('cfg-cont-sub-options');\n    const contBadge = document.getElementById('cont-mode-badge');\n    if (contEnChk) contEnChk.checked = contEn;\n    if (contArChk) contArChk.checked = s.continuitySendAntiRepeat !== false;\n    if (contKktSel) contKktSel.value = s.continuityKktDefaultMode || 'auto';\n    if (contTrkInp && document.activeElement !== contTrkInp) contTrkInp.value = s.continuityTrackedAccounts || '';\n    if (contSubBox) contSubBox.style.display = contEn ? 'flex' : 'none';\n    if (contBadge) {\n        if (!contEn) {\n            contBadge.innerText = '已关闭（不发旧手机内容）';\n        } else {\n            const kMap = { auto: '智能延续', selected_only: '仅续勾选群', none: '群聊全换新' };\n            contBadge.innerText = `已开启 · ${kMap[s.continuityKktDefaultMode || 'auto'] || '智能延续'}`;\n        }\n    }\n\n    const syncOn = s.autoSyncStoryToKt !== false, pruneOn = s.autoPruneDeletedStoryBubbles !== false;\n    if (document.getElementById('cfg-auto-sync-story')) document.getElementById('cfg-auto-sync-story').checked = syncOn;\n    if (document.getElementById('cfg-auto-prune-story')) document.getElementById('cfg-auto-prune-story').checked = pruneOn;\n    if (document.getElementById('story-sync-mode-badge')) document.getElementById('story-sync-mode-badge').innerText = `${syncOn ? '自动同步' : '仅手动同步'} · ${pruneOn ? '删楼自动清理' : '保留旧气泡'}`;\n\n    renderCustomPromptSlotsUI();\n\n    const personaOn = s.injectUserPersona !== false, useCustomP = !!s.useCustomPersona;\n    if (document.getElementById('cfg-inject-persona')) document.getElementById('cfg-inject-persona').checked = personaOn;\n    if (document.getElementById('cfg-use-custom-persona')) document.getElementById('cfg-use-custom-persona').checked = useCustomP;\n    if (document.getElementById('cfg-custom-persona-row')) document.getElementById('cfg-custom-persona-row').style.display = personaOn ? 'flex' : 'none';\n    document.getElementById('persona-editor-box')?.classList.toggle('open', personaOn && useCustomP);\n    const custTxt = document.getElementById('cfg-custom-persona-text');\n    if (custTxt && document.activeElement !== custTxt) custTxt.value = s.customPersonaText || '';\n\n    const mem = appState.memoryInfo || {}, memBox = document.getElementById('memory-status-box');\n    if (memBox) {\n        const effectiveLen = useCustomP ? String(s.customPersonaText || '').trim().length : Number(mem.personaLength || 0);\n        const personaLine = effectiveLen > 0\n            ? `✅ ${escapeHtml(mem.personaName || '当前人设')}（${useCustomP ? '本地编辑版' : '酒馆同步'} · ${effectiveLen} 字${personaOn ? ' · 每轮自动注入' : ' · 已关闭注入'}）`\n            : `⚠️ ${escapeHtml(mem.personaName || '未检测到人设描述')}${useCustomP ? '（本地编辑框为空）' : ''}`;\n        memBox.innerHTML = `\n            <div><b>当前绑定聊天：</b>${escapeHtml(mem.chatLabel || '未打开聊天')}</div>\n            <div><b>当前用户人设：</b>${personaLine}</div>\n            <div><b>柏宝书记忆接口：</b>${mem.baibaiReady ? `✅ 已连接（API v${escapeHtml(String(mem.baibaiApiVersion || 1))} · ${escapeHtml(mem.coverageText || '摘要完整')} · 正文与摘要无缝去重）` : '⚠️ 未检测到柏宝书（自动降级为近期正文模式）'}</div>\n            <div><b>已保存 KKT 联系人 / 群聊数：</b>${(appState.ktStore?.contacts || []).length} 个</div>\n        `;\n    }\n}\n\nfunction toggleKeyVis() {\n    const el = document.getElementById('cfg-api-key');\n    el.type = el.type === 'password' ? 'text' : 'password';\n}\n\nfunction onSelectModel() {\n    const val = document.getElementById('cfg-model-select').value;\n    if (val) document.getElementById('cfg-model').value = val;\n}\n\nfunction collectSettingsFromInputs() {\n    appState.settings.autoGenerate = document.getElementById('cfg-auto-gen').checked;\n    const streamChk = document.getElementById('cfg-enable-stream'); appState.settings.enableStream = streamChk ? !!streamChk.checked : true;\n    appState.settings.apiMode = document.getElementById('cfg-api-mode').value || 'custom';\n    const proxyChk = document.getElementById('cfg-use-st-proxy'); appState.settings.useStProxy = proxyChk ? !!proxyChk.checked : true;\n    appState.settings.baseUrl = document.getElementById('cfg-base-url').value.trim();\n    appState.settings.apiKey = document.getElementById('cfg-api-key').value.trim();\n    appState.settings.model = document.getElementById('cfg-model').value.trim();\n    appState.settings.temperature = parseFloat(document.getElementById('cfg-temp').value) || 0.85;\n    const rawMaxTok = parseInt(document.getElementById('cfg-max-tokens').value, 10) || 16384;\n    appState.settings.maxTokens = Math.min(Math.max(1024, rawMaxTok), 65536);\n    document.getElementById('cfg-max-tokens').value = appState.settings.maxTokens;\n    appState.settings.recentFloors = parseInt(document.getElementById('cfg-recent-floors').value, 10) || 2;\n}\n\nfunction saveSettingsFromUI() {\n    collectSettingsFromInputs();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ API 与参数设置已保存！';\n}\n\nfunction fetchModels() {\n    collectSettingsFromInputs();\n    const btn = document.getElementById('btn-fetch-models');\n    btn.innerText = '拉取中...';\n    btn.disabled = true;\n    postToHost({\n        type: 'S26_FETCH_MODELS',\n        apiMode: appState.settings.apiMode,\n        useStProxy: appState.settings.useStProxy !== false,\n        baseUrl: appState.settings.baseUrl,\n        apiKey: appState.settings.apiKey\n    });\n}\n\nfunction testApi() {\n    collectSettingsFromInputs();\n    document.getElementById('api-test-badge').innerText = '测试中...';\n    document.getElementById('api-status-msg').innerText = '正在发送连接测试请求...';\n    postToHost({ type: 'S26_TEST_API', settings: appState.settings });\n}\n\nfunction onSwitchPreset() {\n    const id = document.getElementById('cfg-preset-select').value;\n    appState.settings.activePresetId = id;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction createNewPreset() {\n    const name = prompt('请输入新规范预设名称：');\n    if (!name || !name.trim()) return;\n    const id = 'preset_' + Date.now();\n    const content = document.getElementById('cfg-rule-text').value;\n    appState.settings.presets.push({ id, name: name.trim(), content });\n    appState.settings.activePresetId = id;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已新建并切换到规范「${name.trim()}」`;\n}\n\nfunction saveCurrentPreset() {\n    const id = appState.settings.activePresetId;\n    const content = document.getElementById('cfg-rule-text').value;\n    if (id === 'default') {\n        const name = prompt('默认规范受保护，请为修改后的规范输入新名称保存：', '自定义规范 1');\n        if (!name || !name.trim()) return;\n        const newId = 'preset_' + Date.now();\n        appState.settings.presets.push({ id: newId, name: name.trim(), content });\n        appState.settings.activePresetId = newId;\n    } else {\n        const target = appState.settings.presets.find(p => p.id === id);\n        if (target) target.content = content;\n    }\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 规范修改已保存！';\n}\n\nfunction deleteCurrentPreset() {\n    const id = appState.settings.activePresetId;\n    if (id === 'default') {\n        alert('出厂默认规范不可删除。');\n        return;\n    }\n    if (!confirm('确定删除当前自定义规范预设吗？')) return;\n    appState.settings.presets = appState.settings.presets.filter(p => p.id !== id);\n    appState.settings.activePresetId = 'default';\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction resetToDefaultRule() {\n    if (!confirm('确定将当前编辑器恢复为出厂默认规范吗？（已保存的其他自定义预设不会被删除）')) return;\n    appState.settings.activePresetId = 'default';\n    document.getElementById('cfg-rule-text').value = appState.defaultRule;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 已重置为出厂默认规范。';\n}\n\nfunction saveContinuitySettings() {\n    const enEl = document.getElementById('cfg-cont-enabled');\n    const arEl = document.getElementById('cfg-cont-antirepeat');\n    const kktEl = document.getElementById('cfg-cont-kkt-mode');\n    const trkEl = document.getElementById('cfg-cont-tracked');\n    if (enEl) appState.settings.continuityEnabled = !!enEl.checked;\n    if (arEl) appState.settings.continuitySendAntiRepeat = !!arEl.checked;\n    if (kktEl) appState.settings.continuityKktDefaultMode = kktEl.value || 'auto';\n    if (trkEl) appState.settings.continuityTrackedAccounts = trkEl.value.trim();\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction saveStorySyncSettings() {\n    if (document.getElementById('cfg-auto-sync-story')) appState.settings.autoSyncStoryToKt = !!document.getElementById('cfg-auto-sync-story').checked;\n    if (document.getElementById('cfg-auto-prune-story')) appState.settings.autoPruneDeletedStoryBubbles = !!document.getElementById('cfg-auto-prune-story').checked;\n    renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\nfunction requestManualPruneDeletedStoryBubbles() {\n    if (document.getElementById('story-sync-status-note')) document.getElementById('story-sync-status-note').textContent = '正在核对酒馆现存正文楼层并清理已删楼层的残留气泡...';\n    postToHost({ type: 'S26_KT_PRUNE_DELETED_STORY' });\n}\nfunction toggleInjectPersona(enabled) { appState.settings.injectUserPersona = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleUseCustomPersona(enabled) {\n    appState.settings.useCustomPersona = !!enabled;\n    if (enabled && !String(appState.settings.customPersonaText || '').trim() && appState.memoryInfo?.stPersonaDescription) appState.settings.customPersonaText = appState.memoryInfo.stPersonaDescription;\n    renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\nfunction importSTPersonaToLocal() {\n    const raw = String(appState.memoryInfo?.stPersonaDescription || '').trim(), el = document.getElementById('cfg-custom-persona-text'), st = document.getElementById('custom-persona-status');\n    if (!raw) { if (st) st.textContent = '⚠️ 未检测到酒馆当前人设描述，请直接在上方手动填写。'; return; }\n    if (el && el.value.trim() && el.value.trim() !== raw && !confirm('当前本地人设框已有内容，确定用酒馆当前人设覆盖导入吗？')) return;\n    appState.settings.customPersonaText = raw; if (el) el.value = raw;\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (st) st.textContent = `✅ 已导入酒馆当前人设（${raw.length} 字），仅作用于小手机，绝不修改酒馆本体。`;\n}\nfunction saveLocalPersonaText(silent = false) {\n    const el = document.getElementById('cfg-custom-persona-text'), st = document.getElementById('custom-persona-status');\n    appState.settings.customPersonaText = el ? el.value : '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    if (st) { const len = String(appState.settings.customPersonaText || '').trim().length; st.textContent = silent ? `✅ 已自动保存（${len} 字）` : `✅ 本地人设已保存（${len} 字），仅作用于小手机。`; }\n}\nfunction clearLocalPersonaText() {\n    if (!confirm('确定清空小手机本地编辑版人设吗？（不会影响酒馆本体人设）')) return;\n    appState.settings.customPersonaText = '';\n    if (document.getElementById('cfg-custom-persona-text')) document.getElementById('cfg-custom-persona-text').value = '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (document.getElementById('custom-persona-status')) document.getElementById('custom-persona-status').textContent = '✅ 已清空本地人设。';\n}\nfunction getCustomPromptSlots() { if (!Array.isArray(appState.settings.customPromptSlots)) appState.settings.customPromptSlots = []; return appState.settings.customPromptSlots; }\nfunction renderCustomPromptSlotsUI() {\n    const listEl = document.getElementById('custom-prompt-slot-list'), badgeEl = document.getElementById('prompt-slots-badge'), slots = getCustomPromptSlots();\n    const activeCnt = slots.filter(x => x && x.enabled && String(x.content || '').trim()).length;\n    if (badgeEl) badgeEl.textContent = `已启用 ${activeCnt} / ${slots.length} 项`;\n    if (!listEl) return;\n    if (document.activeElement && listEl.contains(document.activeElement) && (document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'INPUT')) return;\n    if (!slots.length) { listEl.innerHTML = '<div class=\"set-note\" style=\"text-align:center;padding:10px 0;\">暂无槽位，点击上方按钮添加。</div>'; return; }\n    listEl.innerHTML = slots.map((slot, idx) => `<div class=\"prompt-slot-item\" data-slot-idx=\"${idx}\"><div class=\"prompt-slot-head\"><input type=\"checkbox\" ${slot.enabled ? 'checked' : ''} onchange=\"updateCustomPromptSlotField(${idx}, 'enabled', this.checked)\"><input type=\"text\" class=\"prompt-slot-name\" value=\"${escapeHtml(slot.name || '')}\" placeholder=\"槽位名称\" onchange=\"updateCustomPromptSlotField(${idx}, 'name', this.value)\"><select class=\"prompt-slot-pos\" onchange=\"updateCustomPromptSlotField(${idx}, 'position', this.value)\"><option value=\"head\" ${slot.position !== 'tail' ? 'selected' : ''}>最前面(前置)</option><option value=\"tail\" ${slot.position === 'tail' ? 'selected' : ''}>最后面(后置)</option></select></div><textarea class=\"prompt-slot-textarea\" placeholder=\"在此粘贴或填写要注入的提示词内容（留空则不注入）...\" onchange=\"updateCustomPromptSlotField(${idx}, 'content', this.value)\">${escapeHtml(slot.content || '')}</textarea><div class=\"prompt-slot-tools\"><span style=\"font-size:10.5px;color:#8890a4;\">${slot.enabled ? (String(slot.content || '').trim() ? '✅ 已启用注入' : '⚠️ 已勾选但内容为空') : '⏸ 未启用'} · ${String(slot.content || '').trim().length} 字</span><div style=\"display:flex;gap:4px;\"><button type=\"button\" class=\"prompt-slot-mini-btn\" onclick=\"moveCustomPromptSlot(${idx}, -1)\" ${idx === 0 ? 'disabled style=\"opacity:0.4;\"' : ''}>↑</button><button type=\"button\" class=\"prompt-slot-mini-btn\" onclick=\"moveCustomPromptSlot(${idx}, 1)\" ${idx === slots.length - 1 ? 'disabled style=\"opacity:0.4;\"' : ''}>↓</button><button type=\"button\" class=\"prompt-slot-mini-btn danger\" onclick=\"deleteCustomPromptSlot(${idx})\">删除</button></div></div></div>`).join('');\n}\nfunction syncSlotsFromDOM() {\n    const listEl = document.getElementById('custom-prompt-slot-list'), slots = getCustomPromptSlots();\n    if (!listEl) return slots;\n    listEl.querySelectorAll('.prompt-slot-item').forEach((row) => {\n        const idx = Number(row.getAttribute('data-slot-idx')); if (!Number.isInteger(idx) || !slots[idx]) return;\n        const chk = row.querySelector('input[type=\"checkbox\"]'), nameInp = row.querySelector('.prompt-slot-name'), posSel = row.querySelector('.prompt-slot-pos'), txt = row.querySelector('.prompt-slot-textarea');\n        if (chk) slots[idx].enabled = !!chk.checked;\n        if (nameInp) slots[idx].name = nameInp.value.trim() || `槽位 ${idx + 1}`;\n        if (posSel) slots[idx].position = posSel.value === 'tail' ? 'tail' : 'head';\n        if (txt) slots[idx].content = txt.value;\n    });\n    return slots;\n}\nfunction updateCustomPromptSlotField(idx, field, value) {\n    const slots = getCustomPromptSlots(); if (!slots[idx]) return;\n    slots[idx][field] = field === 'enabled' ? !!value : (field === 'position' ? (value === 'tail' ? 'tail' : 'head') : String(value ?? ''));\n    saveCustomPromptSlots(true);\n    if (field === 'enabled' || field === 'position') { if (document.activeElement?.blur) document.activeElement.blur(); renderCustomPromptSlotsUI(); }\n    else { const activeCnt = slots.filter(x => x && x.enabled && String(x.content || '').trim()).length; if (document.getElementById('prompt-slots-badge')) document.getElementById('prompt-slots-badge').textContent = `已启用 ${activeCnt} / ${slots.length} 项`; }\n}\nfunction saveCustomPromptSlots(silent = false) {\n    syncSlotsFromDOM(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    const st = document.getElementById('prompt-slots-status'), activeCnt = getCustomPromptSlots().filter(x => x && x.enabled && String(x.content || '').trim()).length;\n    if (st) st.textContent = silent ? `✅ 已自动保存（当前已启用 ${activeCnt} 项注入）` : `✅ 全部自定义提示词槽位已保存（当前已启用 ${activeCnt} 项）！`;\n}\nfunction addCustomPromptSlot(position = 'head') {\n    syncSlotsFromDOM(); const slots = getCustomPromptSlots(), isTail = position === 'tail', sameCount = slots.filter(s => (s.position === 'tail') === isTail).length + 1;\n    const newSlot = { id: 'slot_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), name: isTail ? `后置槽位 ${sameCount}` : `前置槽位 ${sameCount}`, position: isTail ? 'tail' : 'head', enabled: false, content: '' };\n    if (!isTail) { const firstTailIdx = slots.findIndex(s => s.position === 'tail'); if (firstTailIdx >= 0) slots.splice(firstTailIdx, 0, newSlot); else slots.push(newSlot); }\n    else slots.push(newSlot);\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderCustomPromptSlotsUI();\n}\nfunction moveCustomPromptSlot(idx, delta) {\n    syncSlotsFromDOM(); const slots = getCustomPromptSlots(), target = idx + delta;\n    if (idx < 0 || target < 0 || idx >= slots.length || target >= slots.length) return;\n    [slots[idx], slots[target]] = [slots[target], slots[idx]];\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderCustomPromptSlotsUI();\n}\nfunction deleteCustomPromptSlot(idx) {\n    syncSlotsFromDOM(); const slots = getCustomPromptSlots();\n    if (!slots[idx] || !confirm(`确定删除槽位「${slots[idx].name || '未命名'}」吗？`)) return;\n    slots.splice(idx, 1); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderCustomPromptSlotsUI();\n}\nfunction requestRecoverKtFromRounds() { const note = document.getElementById('backup-status-note'); if (note) { note.style.display = 'block'; note.textContent = '正在从历史轮次存档中扫描并补回缺失的 KKT 自动生成消息...'; } postToHost({ type: 'S26_KT_RECOVER_FROM_ROUNDS' }); }\nfunction requestExportChatBackup() { const note = document.getElementById('backup-status-note'); if (note) { note.style.display = 'block'; note.textContent = '正在打包当前聊天的完整小手机存档...'; } postToHost({ type: 'S26_EXPORT_CHAT_BACKUP' }); }\nfunction handleImportChatBackupFile(inputEl) {\n    const file = inputEl?.files?.[0]; if (!file) return;\n    const reader = new FileReader();\n    reader.onload = () => {\n        try {\n            const parsed = JSON.parse(String(reader.result || ''));\n            if (!parsed || typeof parsed !== 'object' || (!parsed.ktStore && !parsed.phoneData && !Array.isArray(parsed.rounds))) { alert('文件格式无效，请选择由小手机导出的 JSON 存档文件。'); return; }\n            if (!confirm(`确认导入该备份并覆盖当前聊天的小手机存档吗？\\n（包含 ${Array.isArray(parsed.rounds) ? parsed.rounds.length : 0} 轮历史存档、${Array.isArray(parsed.ktStore?.contacts) ? parsed.ktStore.contacts.length : 0} 个 KKT 联系人/群聊）`)) return;\n            const note = document.getElementById('backup-status-note'); if (note) { note.style.display = 'block'; note.textContent = '正在恢复备份数据...'; }\n            postToHost({ type: 'S26_IMPORT_CHAT_BACKUP', backup: parsed });\n        } catch (e) { alert('解析 JSON 备份文件失败：' + (e?.message || e)); }\n    };\n    reader.readAsText(file, 'utf-8'); inputEl.value = '';\n}\n\nfunction clearCurrentChatData() {\n    if (!confirm('确定清空当前角色卡/聊天的小手机历史数据吗？')) return;\n    postToHost({ type: 'S26_CLEAR_CHAT_DATA' });\n}\n\nfunction openFactoryResetConfirm() {\n    const box = document.getElementById('factory-reset-confirm-box');\n    const ack = document.getElementById('chk-factory-reset-ack');\n    const inp = document.getElementById('inp-factory-reset-word');\n    const status = document.getElementById('factory-reset-status');\n    if (status) { status.style.display = 'none'; status.innerText = ''; }\n    if (ack) ack.checked = false;\n    if (inp) inp.value = '';\n    if (box) {\n        box.classList.add('open');\n        setTimeout(() => box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60);\n    }\n    updateFactoryResetConfirmState();\n}\n\nfunction cancelFactoryReset() {\n    const box = document.getElementById('factory-reset-confirm-box');\n    const ack = document.getElementById('chk-factory-reset-ack');\n    const inp = document.getElementById('inp-factory-reset-word');\n    if (ack) ack.checked = false;\n    if (inp) inp.value = '';\n    if (box) box.classList.remove('open');\n    updateFactoryResetConfirmState();\n}\n\nfunction updateFactoryResetConfirmState() {\n    const ack = !!document.getElementById('chk-factory-reset-ack')?.checked;\n    const word = String(document.getElementById('inp-factory-reset-word')?.value || '').trim().toUpperCase();\n    const btn = document.getElementById('btn-exec-factory-reset');\n    if (btn) btn.disabled = !(ack && (word === '恢复出厂' || word === 'RESET'));\n}\n\nfunction executeFactoryReset() {\n    const ack = !!document.getElementById('chk-factory-reset-ack')?.checked;\n    const word = String(document.getElementById('inp-factory-reset-word')?.value || '').trim().toUpperCase();\n    if (!(ack && (word === '恢复出厂' || word === 'RESET'))) return;\n    const btn = document.getElementById('btn-exec-factory-reset');\n    if (btn) {\n        btn.disabled = true;\n        btn.innerText = '正在彻底清空...';\n    }\n    postToHost({ type: 'S26_FACTORY_RESET' });\n}\n\nlet pendingGenRequest = { mode: 'all', moduleKey: null };\n\nconst MODULE_DIR_HINTS = {\n    calendar: '例如：加上声乐练习、品牌拍摄或电台日程...',\n    tq: '例如：多一点舞台造型讨论、数据成绩帖和黑帖争议...',\n    kt: '例如：想看 BTS 柾国和 SVT 珉奎的私下群聊，或者某位角色发消息吃醋...',\n    pn: '例如：多一点饭圈吵架、路透猜测或匿名爆料帖...',\n    ins: '例如：想看艺人刚发后台自拍，熟人和粉丝在评论区互动...',\n    tw: '例如：多一点海外粉刷趋势、热转饭拍或 CP 粉发疯...',\n    tk: '例如：想看热门舞蹈 Challenge 或搞笑二创剪辑...',\n    yt: '例如：想看最新打歌舞台直拍和自制团综片段...'\n};\n\nfunction populateDirectionFloorSelector(defaultFloor) {\n    const wrap = document.getElementById('dir-floor-wrap');\n    const sel = document.getElementById('dir-floor-select');\n    const hMeta = appState.historyMeta || {};\n    const aiFloors = Array.isArray(hMeta.aiFloors) ? hMeta.aiFloors : [];\n    if (!wrap || !sel) return;\n    if (!aiFloors.length) {\n        wrap.style.display = 'none';\n        sel.innerHTML = '';\n        return;\n    }\n    wrap.style.display = 'flex';\n    const newest = aiFloors[aiFloors.length - 1]?.floor;\n    // 最新楼层排在最上面，方便一眼核对和选择\n    const descList = [...aiFloors].reverse();\n    sel.innerHTML = descList.map(item => {\n        const isNewest = item.floor === newest;\n        const preview = item.preview ? ` · ${item.preview}` : '';\n        return `<option value=\"${item.floor}\">#${item.floor}楼${isNewest ? '（最新）' : ''}${escapeHtml(preview)}</option>`;\n    }).join('');\n    if (typeof defaultFloor === 'number' && aiFloors.some(x => x.floor === defaultFloor)) {\n        sel.value = String(defaultFloor);\n    } else if (typeof newest === 'number') {\n        sel.value = String(newest);\n    }\n}\n\nfunction getSelectedDirectionFloor() {\n    const wrap = document.getElementById('dir-floor-wrap');\n    const sel = document.getElementById('dir-floor-select');\n    if (!wrap || wrap.style.display === 'none' || !sel || sel.value === '') return null;\n    const n = parseInt(sel.value, 10);\n    return Number.isInteger(n) && n >= 0 ? n : null;\n}\n\nfunction openDirectionModal(mode, moduleKey = null) {\n    pendingGenRequest = { mode, moduleKey };\n    const modal = document.getElementById('s26-dir-modal');\n    const titleEl = document.getElementById('dir-modal-title');\n    const subEl = document.getElementById('dir-modal-sub');\n    const singleWrap = document.getElementById('dir-single-wrap');\n    const allWrap = document.getElementById('dir-all-wrap');\n    const overallLbl = document.getElementById('dir-overall-label');\n    const perAppSum = document.getElementById('dir-perapp-summary');\n    const confirmBtn = document.getElementById('dir-confirm-btn');\n    const hMeta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n\n    const isOld = !!hMeta.isOldRound;\n    const isLatest = !isOld;\n    const displayIdx = (hMeta.cursor < 0 || hMeta.cursor >= hMeta.total - 1) ? hMeta.total : (hMeta.cursor + 1);\n    const targetFloorDefault = isOld\n        ? (typeof hMeta.currentFloor === 'number' ? hMeta.currentFloor : hMeta.latestAiFloor)\n        : hMeta.latestAiFloor;\n\n    if (mode === 'single' && moduleKey) {\n        const meta = MODULES.find(m => m.key === moduleKey);\n        populateDirectionFloorSelector(targetFloorDefault);\n        const floorTag = typeof targetFloorDefault === 'number' ? `#${targetFloorDefault}楼` : '';\n        titleEl.innerText = isOld\n            ? `🔄 重生成旧轮 ${meta ? meta.label : moduleKey}（${floorTag}）`\n            : `🔄 重生成最新 ${meta ? meta.label : moduleKey}（${floorTag || '最新'}）`;\n        if (subEl) {\n            subEl.innerHTML = isOld\n                ? `当前在<b>历史第 ${displayIdx} 轮</b>，将严格读取 <b>${floorTag}及之前</b>的正文与柏宝书记忆（不会混入更新楼层）；可在下方指定楼层或想看的侧重点。`\n                : `当前在<b>最新轮</b>，将基于酒馆<b>最新楼层（${floorTag || '最新'}）</b>刷新此 App；可填写想看的侧重点，留空则默认刷新。`;\n        }\n        singleWrap.style.display = 'flex';\n        allWrap.style.display = 'none';\n        const inp = document.getElementById('dir-single-input');\n        inp.value = '';\n        inp.placeholder = MODULE_DIR_HINTS[moduleKey] || '输入你想看的内容方向（留空则直接生成）...';\n        if (confirmBtn) confirmBtn.innerText = '🔄 立即重生成';\n    } else {\n        if (mode === 'reroll') {\n            populateDirectionFloorSelector(targetFloorDefault);\n            const floorTag = typeof targetFloorDefault === 'number' ? `#${targetFloorDefault}楼` : '最新';\n            titleEl.innerText = isOld\n                ? `🔁 删掉第 ${displayIdx} 轮并重roll（旧楼 ${floorTag}）`\n                : `🔁 删掉最新第 ${displayIdx} 轮并重roll（${floorTag}）`;\n            if (subEl) {\n                subEl.innerHTML = isOld\n                    ? `将<b>原位替换历史第 ${displayIdx} 轮</b>，严格仅注入 <b>${floorTag}及之前</b>的正文与柏宝书记忆（绝不注入后续楼层）。下方可填写重roll侧重点，点取消或失败不会丢原存档。`\n                    : `将<b>替换最新第 ${displayIdx} 轮存档</b>并基于酒馆<b>最新正文（${floorTag}）</b>重新生成。下方可填写本次重roll想看的侧重点，留空则默认重roll。`;\n            }\n            if (overallLbl) overallLbl.innerText = '本次重roll整体想侧重看哪方面（可选）：';\n            if (perAppSum) perAppSum.innerText = '▾ 按单个 App 分别指定重roll侧重（可选）';\n            if (confirmBtn) confirmBtn.innerText = '🔁 确认删旧并重roll';\n        } else {\n            // 桌面「✨ 生成本轮」：在旧轮时默认也是基于该旧轮楼层还是最新？\n            // 规则：若用户在旧轮次界面，允许自由选楼层（默认定位到当前旧轮楼层并可改最新，或者在最新轮直接定位最新楼层）\n            const genDefaultFloor = isOld ? targetFloorDefault : hMeta.latestAiFloor;\n            populateDirectionFloorSelector(genDefaultFloor);\n            const floorTag = typeof genDefaultFloor === 'number' ? `#${genDefaultFloor}楼` : '最新';\n            titleEl.innerText = isOld\n                ? `✨ 保留旧档并新增生成（${floorTag}）`\n                : `✨ 生成新一轮（${floorTag}）`;\n            if (subEl) {\n                subEl.innerHTML = isOld\n                    ? `不删除原第 ${displayIdx} 轮，额外基于 <b>${floorTag}及之前</b>生成一版新存档，并按楼层顺序放在同楼层旁（<b>绝不会顶到后面的最新轮前面</b>）。`\n                    : `将基于所选楼层 <b>${floorTag}</b> 生成新一轮存档（若选了更早的楼层，会自动按楼层归位，不会顶掉最新进度）；留空直接点确认即可。`;\n            }\n            if (overallLbl) overallLbl.innerText = '本轮整体想侧重看哪方面（可选）：';\n            if (perAppSum) perAppSum.innerText = '▾ 按单个 App 分别指定侧重（可选）';\n            if (confirmBtn) confirmBtn.innerText = '🚀 立即生成';\n        }\n        singleWrap.style.display = 'none';\n        allWrap.style.display = 'flex';\n        document.getElementById('dir-overall-input').value = '';\n        const enabled = appState.settings.enabledModules || {};\n        const enabledMods = MODULES.filter(m => enabled[m.key]);\n        const listEl = document.getElementById('dir-perapp-list');\n        listEl.innerHTML = enabledMods.map(m => `\n            <div class=\"s26-dir-perapp-row\">\n                <span class=\"s26-dir-perapp-tag\">${escapeHtml(m.short)}</span>\n                <input type=\"text\" class=\"set-input\" style=\"padding:5px 8px;font-size:11.5px;\" data-mod-dir=\"${m.key}\" placeholder=\"${escapeHtml(MODULE_DIR_HINTS[m.key] || '可选侧重...')}\">\n            </div>\n        `).join('');\n    }\n    populateDirectionContinuityPicker(mode, moduleKey);\n    modal.classList.add('open');\n}\n\nfunction getCurrentRoundIndexInIframe() {\n    const hMeta = appState.historyMeta || { total: 0, cursor: -1 };\n    const total = Array.isArray(appState.continuityRounds) ? appState.continuityRounds.length : (hMeta.total || 0);\n    if (total <= 0) return -1;\n    return (hMeta.cursor < 0 || hMeta.cursor >= total) ? (total - 1) : hMeta.cursor;\n}\n\nfunction resolveDefaultContinuitySourceIdx(rounds, mode, curIdx, targetFloor) {\n    if (!Array.isArray(rounds) || rounds.length === 0) return -1;\n    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;\n\n    if (mode === 'reroll' || mode === 'single') {\n        // 重生成/重roll当前轮时，绝不从正在被替换的 curIdx 本身继承，严格向前找上一轮\n        const upper = curIdx >= 0 ? curIdx - 1 : rounds.length - 2;\n        if (upper < 0) return -1;\n        if (hasFloor) {\n            for (let i = upper; i >= 0; i--) {\n                const sf = rounds[i]?.sourceFloor;\n                if (typeof sf === 'number' && sf < targetFloor) return i;\n            }\n        }\n        return upper;\n    }\n\n    // mode === 'all'（新增一轮）：默认找楼层严格早于 targetFloor 的最近一轮（即真正的上一轮），绝不默认选同楼层已生成的那一轮\n    if (hasFloor) {\n        for (let i = rounds.length - 1; i >= 0; i--) {\n            const sf = rounds[i]?.sourceFloor;\n            if (typeof sf === 'number' && sf < targetFloor) return i;\n        }\n        return -1;\n    }\n    return rounds.length - 1;\n}\n\nfunction getEligibleContinuitySourceRounds(rounds, mode, curIdx, targetFloor) {\n    if (!Array.isArray(rounds) || rounds.length === 0) return [];\n    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;\n    if (mode === 'reroll' || mode === 'single') {\n        const upper = curIdx >= 0 ? curIdx - 1 : rounds.length - 2;\n        return upper >= 0 ? rounds.slice(0, upper + 1) : [];\n    }\n    // mode === 'all'：允许选择所有楼层 <= targetFloor 的历史轮（默认自动锁定严格 < targetFloor 的上一轮）\n    if (hasFloor) {\n        return rounds.filter(r => typeof r?.sourceFloor !== 'number' || r.sourceFloor <= targetFloor);\n    }\n    return rounds;\n}\n\nfunction renderDirContinuityItemsForSource(srcRoundIdx, mode, moduleKey) {\n    const s = appState.settings || {};\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const candPool = (srcRoundIdx >= 0 && rounds[srcRoundIdx]) ? rounds[srcRoundIdx] : { kt: [], social: [] };\n    const enabledMods = s.enabledModules || {};\n\n    const showKkt = (mode === 'single' ? moduleKey === 'kt' : !!enabledMods.kt);\n    const kktSec = document.getElementById('dir-cont-kkt-sec');\n    const kktList = document.getElementById('dir-cont-kkt-list');\n    if (kktSec) kktSec.style.display = showKkt ? 'flex' : 'none';\n    if (kktList) {\n        const ktItems = Array.isArray(candPool.kt) ? candPool.kt : [];\n        if (!ktItems.length) {\n            kktList.innerHTML = `<div class=\"s26-cont-empty\">${srcRoundIdx < 0 ? '当前没有更早的上一轮 KKT 聊天记录' : '所选来源轮次暂无 KKT 聊天记录'}</div>`;\n        } else {\n            kktList.innerHTML = ktItems.map(item => `\n                <label class=\"s26-cont-item\">\n                    <input type=\"checkbox\" class=\"dir-cont-kkt-chk\" value=\"${item.idx}\" onchange=\"onDirKktItemToggle()\">\n                    <div class=\"s26-cont-item-body\">\n                        <div class=\"s26-cont-item-title\">${escapeHtml(item.name || '聊天')}${item.count ? ` (${escapeHtml(item.count)})` : ''}</div>\n                        <div class=\"s26-cont-item-sub\">${escapeHtml(item.preview || item.sub || '无消息预览')}</div>\n                    </div>\n                </label>\n            `).join('');\n        }\n    }\n\n    const socialSec = document.getElementById('dir-cont-social-sec');\n    const socialList = document.getElementById('dir-cont-social-list');\n    const showSocial = (mode === 'single' ? (moduleKey === 'ins' || moduleKey === 'tw') : (!!enabledMods.ins || !!enabledMods.tw));\n    if (socialSec) socialSec.style.display = showSocial ? 'flex' : 'none';\n    if (socialList) {\n        let socItems = Array.isArray(candPool.social)\n            ? candPool.social.filter(item => item.key === 'ins' || item.key === 'tw')\n            : [];\n        if (mode === 'single' && moduleKey) {\n            socItems.sort((a, b) => (b.key === moduleKey ? 1 : 0) - (a.key === moduleKey ? 1 : 0));\n        }\n        if (!socItems.length) {\n            socialList.innerHTML = `<div class=\"s26-cont-empty\">${srcRoundIdx < 0 ? '当前没有更早的上一轮 Ins / X 动态' : '所选来源轮次暂无 Ins / X 动态'}</div>`;\n        } else {\n            socialList.innerHTML = socItems.map(item => `\n                <label class=\"s26-cont-item\">\n                    <input type=\"checkbox\" class=\"dir-cont-soc-chk\" data-key=\"${escapeHtml(item.key)}\" value=\"${item.idx}\" ${item.tracked ? 'checked' : ''} onchange=\"onDirContinuityControlChange()\">\n                    <div class=\"s26-cont-item-body\">\n                        <div class=\"s26-cont-item-title\"><span class=\"s26-cont-plat-tag\">${escapeHtml(item.badge)}</span>${escapeHtml(item.account || item.preview || '动态')}${item.tracked ? '<span class=\"s26-cont-star\">⭐常驻</span>' : ''}</div>\n                        ${item.account ? `<div class=\"s26-cont-item-sub\">${escapeHtml(item.preview || '')}</div>` : ''}\n                    </div>\n                </label>\n            `).join('');\n        }\n    }\n\n    onDirContinuityControlChange();\n}\n\nfunction populateDirectionContinuityPicker(mode, moduleKey, preserveOpen = false) {\n    const s = appState.settings || {};\n    const det = document.getElementById('dir-cont-details');\n    if (det && !preserveOpen) det.open = false;\n\n    if (!preserveOpen) {\n        const enEl = document.getElementById('dir-cont-enabled');\n        const arEl = document.getElementById('dir-cont-antirepeat');\n        const kktModeEl = document.getElementById('dir-cont-kkt-mode');\n        if (enEl) enEl.checked = s.continuityEnabled !== false;\n        if (arEl) arEl.checked = s.continuitySendAntiRepeat !== false;\n        if (kktModeEl) kktModeEl.value = s.continuityKktDefaultMode || 'auto';\n    }\n\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const curIdx = getCurrentRoundIndexInIframe();\n    const targetFloor = getSelectedDirectionFloor();\n    const defaultSrcIdx = resolveDefaultContinuitySourceIdx(rounds, mode, curIdx, targetFloor);\n    const eligible = getEligibleContinuitySourceRounds(rounds, mode, curIdx, targetFloor);\n\n    const srcSel = document.getElementById('dir-cont-source-select');\n    if (srcSel) {\n        const opts = [`<option value=\"-1\">不延续旧轮（无上一轮参考）</option>`];\n        // 最靠近当前轮的排在上面，方便一眼核对\n        [...eligible].reverse().forEach(r => {\n            const fTag = typeof r.sourceFloor === 'number' ? ` · #${r.sourceFloor}楼` : '';\n            const roleTag = r.roundIndex === defaultSrcIdx\n                ? '（上一轮）'\n                : (typeof targetFloor === 'number' && r.sourceFloor === targetFloor ? '（同楼层已有档）' : '');\n            opts.push(`<option value=\"${r.roundIndex}\">第 ${r.roundNumber} 轮${fTag}${roleTag}</option>`);\n        });\n        srcSel.innerHTML = opts.join('');\n        srcSel.value = String(defaultSrcIdx >= 0 && eligible.some(r => r.roundIndex === defaultSrcIdx) ? defaultSrcIdx : -1);\n    }\n\n    const activeSrcIdx = srcSel ? parseInt(srcSel.value, 10) : defaultSrcIdx;\n    renderDirContinuityItemsForSource(Number.isNaN(activeSrcIdx) ? -1 : activeSrcIdx, mode, moduleKey);\n}\n\nfunction onDirFloorSelectChange() {\n    const { mode, moduleKey } = pendingGenRequest || { mode: 'all', moduleKey: null };\n    populateDirectionContinuityPicker(mode, moduleKey, true);\n}\n\nfunction onDirContinuitySourceChange() {\n    const { mode, moduleKey } = pendingGenRequest || { mode: 'all', moduleKey: null };\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const idx = srcSel ? parseInt(srcSel.value, 10) : -1;\n    renderDirContinuityItemsForSource(Number.isNaN(idx) ? -1 : idx, mode, moduleKey);\n}\n\nfunction onDirKktItemToggle() {\n    const checkedKkt = document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').length;\n    const modeSel = document.getElementById('dir-cont-kkt-mode');\n    if (checkedKkt > 0 && modeSel && modeSel.value === 'none') {\n        modeSel.value = 'selected_only';\n    }\n    onDirContinuityControlChange();\n}\n\nfunction batchCheckDirContinuity(kind, checked) {\n    const sel = kind === 'kkt' ? '#dir-cont-kkt-list .dir-cont-kkt-chk' : '#dir-cont-social-list .dir-cont-soc-chk';\n    document.querySelectorAll(sel).forEach(el => { el.checked = !!checked; });\n    if (kind === 'kkt') {\n        const modeSel = document.getElementById('dir-cont-kkt-mode');\n        if (modeSel) {\n            if (checked) {\n                modeSel.value = 'selected_only';\n            } else if (modeSel.value === 'auto') {\n                modeSel.value = 'selected_only';\n            }\n        }\n    }\n    onDirContinuityControlChange();\n}\n\nfunction onDirContinuityControlChange() {\n    const en = !!document.getElementById('dir-cont-enabled')?.checked;\n    const ar = !!document.getElementById('dir-cont-antirepeat')?.checked;\n    const kktMode = document.getElementById('dir-cont-kkt-mode')?.value || 'auto';\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const srcIdx = srcSel ? parseInt(srcSel.value, 10) : -1;\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const srcRound = (srcIdx >= 0 && rounds[srcIdx]) ? rounds[srcIdx] : null;\n\n    const bodyEl = document.getElementById('dir-cont-body');\n    const arWrap = document.getElementById('dir-cont-ar-wrap');\n    const kktList = document.getElementById('dir-cont-kkt-list');\n    if (bodyEl) bodyEl.style.display = en ? 'flex' : 'none';\n    if (arWrap) arWrap.style.opacity = en ? '1' : '0.4';\n    if (kktList) kktList.style.opacity = kktMode === 'none' ? '0.45' : '1';\n\n    const sumEl = document.getElementById('dir-cont-summary');\n    if (sumEl) {\n        if (!en) {\n            sumEl.innerText = '▾ 🔗 上一轮继承与防重（已关闭 · 本轮不发旧手机内容）';\n        } else {\n            const kCnt = document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').length;\n            const sCnt = document.querySelectorAll('#dir-cont-social-list .dir-cont-soc-chk:checked').length;\n            const srcTxt = srcRound ? `源:第${srcRound.roundNumber}轮` : '无上一轮';\n            const kTxt = !srcRound\n                ? ''\n                : (kktMode === 'none'\n                    ? ' · 群全换新'\n                    : (kCnt > 0 ? ` · 续${kCnt}群` : (kktMode === 'selected_only' ? ' · 群全换新' : ' · 群智能')));\n            const sTxt = (srcRound && sCnt > 0) ? ` · 续${sCnt}个Ins/X` : '';\n            const arTxt = ar ? ' · 防重开' : ' · 无防重';\n            sumEl.innerText = `▾ 🔗 上一轮继承与防重（${srcTxt}${kTxt}${sTxt}${arTxt}）`;\n        }\n    }\n}\n\nfunction collectDirectionContinuityChoice() {\n    const enabled = !!document.getElementById('dir-cont-enabled')?.checked;\n    const antiRepeat = !!document.getElementById('dir-cont-antirepeat')?.checked;\n    const kktMode = document.getElementById('dir-cont-kkt-mode')?.value || 'auto';\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const parsedSrc = srcSel ? parseInt(srcSel.value, 10) : -1;\n    const sourceRoundIndex = Number.isInteger(parsedSrc) ? parsedSrc : -1;\n    const selectedKktIndices = [];\n    document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').forEach(el => {\n        const n = parseInt(el.value, 10);\n        if (!Number.isNaN(n)) selectedKktIndices.push(n);\n    });\n    const selectedSocialItems = [];\n    document.querySelectorAll('#dir-cont-social-list .dir-cont-soc-chk:checked').forEach(el => {\n        const key = el.getAttribute('data-key');\n        const idx = parseInt(el.value, 10);\n        if (key && !Number.isNaN(idx)) selectedSocialItems.push({ key, idx });\n    });\n    return { enabled, antiRepeat, kktMode, sourceRoundIndex, selectedKktIndices, selectedSocialItems };\n}\n\nfunction closeDirectionModal() {\n    const modal = document.getElementById('s26-dir-modal');\n    if (modal) modal.classList.remove('open');\n}\n\nfunction confirmDirectionGenerate() {\n    const { mode, moduleKey } = pendingGenRequest;\n    const pickedFloor = getSelectedDirectionFloor();\n    const continuityChoice = collectDirectionContinuityChoice();\n    if (mode === 'single' && moduleKey) {\n        const singleText = document.getElementById('dir-single-input').value.trim();\n        closeDirectionModal();\n        postToHost({\n            type: 'S26_REGEN_SINGLE',\n            moduleKey,\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: singleText ? { singleText } : null\n        });\n    } else if (mode === 'reroll') {\n        const overall = document.getElementById('dir-overall-input').value.trim();\n        const perModule = {};\n        document.querySelectorAll('#dir-perapp-list input[data-mod-dir]').forEach(inp => {\n            const k = inp.getAttribute('data-mod-dir');\n            const v = inp.value.trim();\n            if (k && v) perModule[k] = v;\n        });\n        closeDirectionModal();\n        const hasDir = overall || Object.keys(perModule).length > 0;\n        postToHost({\n            type: 'S26_REROLL_ROUND',\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: hasDir ? { overall, perModule } : null\n        });\n    } else {\n        const overall = document.getElementById('dir-overall-input').value.trim();\n        const perModule = {};\n        document.querySelectorAll('#dir-perapp-list input[data-mod-dir]').forEach(inp => {\n            const k = inp.getAttribute('data-mod-dir');\n            const v = inp.value.trim();\n            if (k && v) perModule[k] = v;\n        });\n        closeDirectionModal();\n        const hasDir = overall || Object.keys(perModule).length > 0;\n        postToHost({\n            type: 'S26_GENERATE_ALL',\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: hasDir ? { overall, perModule } : null\n        });\n    }\n}\n\nfunction requestGenerateAll() {\n    openDirectionModal('all');\n}\n\nfunction requestRegen(moduleKey) {\n    openDirectionModal('single', moduleKey);\n}\n\nfunction isApiConfigured(s) {\n    if (!s.model) return false;\n    if (s.apiMode === 'st_follow') return true;\n    return !!(s.baseUrl && s.apiKey);\n}\n\nfunction updateGeneratingUI() {\n    const genBtn = document.getElementById('qc-gen-btn');\n    const statusText = document.getElementById('qc-status-text');\n    const s = appState.settings;\n    const configured = isApiConfigured(s);\n\n    const pillInfo = document.getElementById('qc-dock-pill-info');\n    if (genBtn) {\n        genBtn.disabled = appState.isGenerating;\n        genBtn.innerText = appState.isGenerating ? '⏳ 生成中...' : '✨ 生成本轮';\n    }\n    if (pillInfo) {\n        if (appState.isGenerating) {\n            pillInfo.innerText = '生成中';\n        } else if (!configured) {\n            pillInfo.innerText = '未配API';\n        } else {\n            const meta = appState.historyMeta || { total: 0, cursor: -1 };\n            if (meta.total > 0) {\n                const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n                const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n                pillInfo.innerText = isLatest ? `第 ${displayIdx}/${meta.total} 轮` : `历史 ${displayIdx}/${meta.total}`;\n            } else {\n                pillInfo.innerText = '已就绪';\n            }\n        }\n    }\n    if (statusText) {\n        if (appState.isGenerating) {\n            statusText.innerText = appState.regenTarget ? `正在单独刷新 ${appState.regenTarget}...` : '正在生成本轮手机动态...';\n        } else if (!configured) {\n            statusText.innerText = '⚠️ 请先点“⚙️ 设置”配置API';\n        } else {\n            const modeTag = s.apiMode === 'st_follow' ? '跟随酒馆' : '独立API';\n            const bb = appState.memoryInfo?.baibaiReady ? '柏宝书' : '正文';\n            statusText.innerText = `✅ ${s.model} (${modeTag}·${bb})`;\n        }\n    }\n    document.querySelectorAll('.nav-regen, .cal-regen-btn, .kt-mini-hdr-btn, .kt-detail-icon-btn').forEach(btn => btn.classList.remove('spinning'));\n    const isKtReplying = !!(appState.isGenerating && appState.regenTarget === 'kt_reply');\n    document.getElementById('kt-send-btn')?.classList.toggle('replying', isKtReplying);\n    document.getElementById('kt-typing-bar')?.classList.toggle('open', isKtReplying);\n    if (appState.isGenerating && appState.regenTarget) {\n        if (appState.regenTarget === 'kt_single') document.getElementById('btn-kt-single-gen')?.classList.add('spinning');\n        else if (appState.regenTarget !== 'kt_reply') document.getElementById(`regen-btn-${appState.regenTarget}`)?.classList.add('spinning');\n    }\n}\n\n// 接收宿主消息\nwindow.addEventListener('message', (event) => {\n    const msg = event.data;\n    if (!msg || msg.source !== 's26-host') return;\n\n    if (msg.type === 'RESET_TO_DESKTOP') {\n        openApp('desktop-page');\n        return;\n    }\n    if (msg.type === 'LOCK_SHELL_HEIGHT' && typeof msg.height === 'number' && msg.height > 300) {\n        const px = msg.height + 'px';\n        document.documentElement.style.height = px;\n        document.body.style.height = px;\n        const shell = document.querySelector('.s26-ultra');\n        if (shell) {\n            shell.style.height = px;\n            shell.style.minHeight = px;\n        }\n        return;\n    }\n    if (msg.type === 'SYNC_STATE') {\n        if (msg.settings) appState.settings = { ...appState.settings, ...msg.settings };\n        if (msg.assets) appState.assets = { ...appState.assets, ...msg.assets };\n        if (Array.isArray(msg.builtinStickers)) appState.builtinStickers = msg.builtinStickers;\n        if (msg.defaultRule) appState.defaultRule = msg.defaultRule;\n        if (msg.phoneData) appState.phoneData = msg.phoneData;\n        if (msg.ktStore) appState.ktStore = msg.ktStore;\n        if (msg.seenApps && typeof msg.seenApps === 'object') appState.seenApps = { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false, ...msg.seenApps };\n        if (msg.modalOpen) {\n            const activePage = document.querySelector('.app-page.active');\n            if (activePage?.id && activePage.id !== 'desktop-page' && activePage.id !== 'settings-page') {\n                const activePrefix = activePage.id.split('-')[0];\n                if (['tq', 'kt', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(activePrefix) && !appState.seenApps[activePrefix]) markAppSeenLocalAndHost(activePrefix);\n            }\n        }\n        if (msg.userName) appState.userName = msg.userName;\n        if (typeof msg.charName === 'string') appState.charName = msg.charName;\n        if (msg.memoryInfo) appState.memoryInfo = msg.memoryInfo;\n        if (msg.historyMeta) appState.historyMeta = msg.historyMeta;\n        if (Array.isArray(msg.continuityRounds)) appState.continuityRounds = msg.continuityRounds;\n        if (typeof msg.isGenerating === 'boolean') appState.isGenerating = msg.isGenerating;\n        appState.regenTarget = msg.regenTarget || null;\n        applyDarkModeToDOM();\n        applyShellThemeToDOM();\n        applyCalAccentToDOM();\n        renderAllPhoneData();\n        renderHistoryBar();\n        renderSettingsUI();\n        updateGeneratingUI();\n    } else if (msg.type === 'STREAM_PROGRESS') {\n        if (appState.isGenerating) {\n            if (msg.text && document.getElementById('qc-status-text')) document.getElementById('qc-status-text').innerText = msg.text;\n            if (msg.pillText && document.getElementById('qc-dock-pill-info')) document.getElementById('qc-dock-pill-info').innerText = msg.pillText;\n        }\n    } else if (msg.type === 'SWITCH_ACTIVE_KT_CONTACT') {\n        if (msg.contactId) { activeKakaoContactId = msg.contactId; if (document.getElementById('kt-detail')?.classList.contains('active')) openKakaoChat(msg.contactId, false); }\n    } else if (msg.type === 'KT_STORY_FLOORS_LIST') {\n        ktSyncFloorCache = Array.isArray(msg.floors) ? msg.floors : [];\n        selectedSyncFloorSet.clear();\n        const firstWithBubbles = ktSyncFloorCache.find(f => Number(f.bubbleCount || 0) > 0);\n        if (firstWithBubbles) selectedSyncFloorSet.add(firstWithBubbles.floor);\n        renderKtSyncFloorList();\n    } else if (msg.type === 'BACKUP_RESULT') {\n        const note = document.getElementById('backup-status-note');\n        if (note && msg.text) { note.style.display = 'block'; note.textContent = msg.text; }\n        if (msg.downloadJson && msg.filename) {\n            try {\n                const blob = new Blob([msg.downloadJson], { type: 'application/json;charset=utf-8' });\n                const url = URL.createObjectURL(blob), a = document.createElement('a');\n                a.href = url; a.download = msg.filename; document.body.appendChild(a); a.click();\n                setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 400);\n            } catch (e) { if (note) note.textContent = '❌ 浏览器阻止了下载：' + (e?.message || e); }\n        }\n    } else if (msg.type === 'KT_PRUNE_RESULT') {\n        if (msg.text && document.getElementById('story-sync-status-note')) document.getElementById('story-sync-status-note').textContent = msg.text;\n        if (msg.text && document.getElementById('qc-status-text')) document.getElementById('qc-status-text').innerText = msg.text;\n    } else if (msg.type === 'KT_TOAST') {\n        if (msg.text && document.getElementById('qc-status-text')) document.getElementById('qc-status-text').innerText = msg.text;\n        const btn = document.getElementById('btn-kt-sync-story');\n        if (btn && msg.btnText) { btn.textContent = msg.btnText; setTimeout(() => { btn.textContent = '📥 同步正文'; }, 1800); }\n        if (msg.askForceResync && msg.skippedDeleted > 0) {\n            setTimeout(() => { if (confirm(`检测到近期正文中有 ${msg.skippedDeleted} 条此前删除过的消息未重新同步。\\n是否忽略删除记录，将它们重新同步回来？`)) postToHost({ type: 'S26_KT_SYNC_STORY', forceResync: true }); }, 60);\n        }\n    } else if (msg.type === 'GENERATION_STATUS') {\n        appState.isGenerating = !!msg.isGenerating;\n        appState.regenTarget = msg.regenTarget || null;\n        updateGeneratingUI();\n        if (msg.error) {\n            const box = document.getElementById('api-status-msg');\n            if (box) box.innerText = '❌ ' + msg.error;\n            const st = document.getElementById('qc-status-text');\n            if (st) st.innerText = '❌ 生成失败（已保留旧数据）';\n        }\n    } else if (msg.type === 'MODELS_RESULT') {\n        const btn = document.getElementById('btn-fetch-models');\n        btn.innerText = '拉取模型';\n        btn.disabled = false;\n        const sel = document.getElementById('cfg-model-select');\n        if (msg.error) {\n            document.getElementById('api-status-msg').innerText = '❌ 拉取模型失败：' + msg.error;\n        } else {\n            const list = msg.models || [];\n            sel.innerHTML = `<option value=\"\">-- 共拉取 ${list.length} 个模型，点击选择 --</option>` +\n                list.map(m => `<option value=\"${escapeHtml(m)}\">${escapeHtml(m)}</option>`).join('');\n            document.getElementById('api-status-msg').innerText = `✅ 成功拉取 ${list.length} 个可用模型！`;\n        }\n    } else if (msg.type === 'TEST_RESULT') {\n        const badge = document.getElementById('api-test-badge');\n        const box = document.getElementById('api-status-msg');\n        if (msg.ok) {\n            badge.innerText = `✅ ${msg.ms}ms`;\n            box.innerText = `✅ 连接成功！响应：${msg.reply}`;\n        } else {\n            badge.innerText = '❌ 失败';\n            box.innerText = `❌ 连接失败：${msg.error}`;\n        }\n    } else if (msg.type === 'FACTORY_RESET_DONE') {\n        expandedStickerGroupId = '';\n        stickerBatchMode = false;\n        selectedStickerIndices.clear();\n        isBuiltinGridExpanded = false;\n        activeKakaoContactId = '';\n        ktManageMode = false;\n        ktHomeBatchMode = false;\n        selectedKtContactIds.clear();\n        updateKtHomeBatchUI();\n        document.getElementById('kt-detail')?.classList.remove('active');\n        closeDirectionModal();\n        cancelFactoryReset();\n        const btn = document.getElementById('btn-exec-factory-reset');\n        if (btn) btn.innerText = '确认彻底恢复出厂';\n        const modSel = document.getElementById('cfg-model-select');\n        if (modSel) modSel.innerHTML = '<option value=\"\">-- 点击上方拉取模型 --</option>';\n        const badge = document.getElementById('api-test-badge');\n        if (badge) badge.innerText = '未测试';\n        const apiMsg = document.getElementById('api-status-msg');\n        if (apiMsg) apiMsg.innerText = '✅ 已恢复出厂设置，请重新填写 API 连接与模型。';\n        const status = document.getElementById('factory-reset-status');\n        if (status) {\n            status.style.display = 'block';\n            status.innerText = '✅ 已彻底清空所有设置、美化、表情包与全部聊天存档并恢复出厂！请前往「🔌 API连接」重新配置接口。';\n        }\n    }\n});\n\n// 移动端输入框聚焦防遮挡\ndocument.addEventListener('focusin', (e) => {\n    const tag = e.target?.tagName;\n    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {\n        postToHost({ type: 'S26_INPUT_FOCUS', focused: true });\n        const setPage = document.getElementById('settings-page');\n        const setBody = document.querySelector('.set-body');\n        if (setBody) setBody.style.paddingBottom = '460px';\n        setTimeout(() => {\n            try {\n                if (setPage && setPage.classList.contains('active') && setBody && setBody.contains(e.target)) {\n                    const rect = e.target.getBoundingClientRect();\n                    setBody.scrollBy({ top: rect.top - 180, behavior: 'smooth' });\n                } else {\n                    e.target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });\n                }\n            } catch {}\n        }, 240);\n    }\n});\n\ndocument.addEventListener('focusout', (e) => {\n    const tag = e.target?.tagName;\n    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {\n        setTimeout(() => {\n            const activeTag = document.activeElement?.tagName;\n            if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {\n                postToHost({ type: 'S26_INPUT_FOCUS', focused: false });\n                const setBody = document.querySelector('.set-body');\n                if (setBody) setBody.style.paddingBottom = '36px';\n            }\n        }, 150);\n    }\n});\n\nopenApp('desktop-page');\npostToHost({ type: 'S26_IFRAME_READY' });\n</script>\n</body>\n</html>";
}

const EXT_NAME = 'S26-Phone-Sidecar';
const LS_SETTINGS_KEY = 's26_phone_sidecar_settings_v4';
const LS_ORB_POS_KEY = 's26_phone_sidecar_orb_pos_v4';
const IDB_NAME = 'S26PhoneSidecarDB_v4';
const IDB_STORE = 'chatStates';
const IDB_ASSETS_STORE = 'globalAssets';

const DEFAULT_KT_THEME_HOST = {
    presetId: 'kkt_sky', color1: '#B2C7D9', color2: '#C6D8E8', bgUrl: '', veilOpacity: 8, bgBlur: 0, fontSize: 13.5, activeProfileId: '',
    bubbleShape: 'classic', bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt',
    meBubbleColor: '#FEE500', meTextColor: '#1f1f1f', charBubbleColor: '#FFFFFF', charTextColor: '#1f1f1f',
    otherBubbleColor: '#F6F7F9', otherTextColor: '#1f1f1f', bubbleAutoText: true, bubbleOpacity: 96
};

const DEFAULT_SETTINGS = {
    autoGenerate: true,
    showOrb: true,
    apiMode: 'custom',
    useStProxy: true,
    enableStream: true,
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: '',
    temperature: 0.85,
    maxTokens: 16384,
    recentFloors: 2,
    autoSyncStoryToKt: true,
    autoPruneDeletedStoryBubbles: true,
    injectUserPersona: true,
    useCustomPersona: false,
    customPersonaText: '',
    customPromptSlots: [
        { id: 'slot_head_1', name: '前置槽位 1', position: 'head', enabled: false, content: '' },
        { id: 'slot_head_2', name: '前置槽位 2', position: 'head', enabled: false, content: '' },
        { id: 'slot_head_3', name: '前置槽位 3', position: 'head', enabled: false, content: '' },
        { id: 'slot_tail_1', name: '后置槽位 1', position: 'tail', enabled: false, content: '' },
        { id: 'slot_tail_2', name: '后置槽位 2', position: 'tail', enabled: false, content: '' }
    ],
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
    activeThemeProfileId: '',
    ktTheme: { ...DEFAULT_KT_THEME_HOST }
};

function emptyPhoneData() {
    return { calendar: {}, tq: [], kt_chats: [], pn: [], ins: [], tw: [], tk: [], yt: [] };
}

function hasAnyPhoneData(d) {
    if (!d || typeof d !== 'object') return false;
    if (d.calendar && d.calendar.date) return true;
    return ['tq', 'kt_chats', 'pn', 'ins', 'tw', 'tk', 'yt'].some(k => Array.isArray(d[k]) && d[k].length > 0);
}

function emptyKtStore() { return { contacts: [], threads: {}, deletedMsgSigs: [], deletedStoryKeys: [], storyRedirects: {} }; }
function emptySeenApps() { return { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false }; }
function allSeenApps() { return { tq: true, kt: true, pn: true, ins: true, tw: true, tk: true, yt: true }; }
function emptyAssets() {
    return { wallpaperDataUrl: '', ktBgDataUrl: '', ktThemeProfiles: [], customAvatars: {}, customStickers: [], stickerGroups: [{ id: 'default', name: '默认分组', enabled: true }], themeProfiles: [] };
}

let settings = loadSettings();
let globalAssets = emptyAssets();
let currentChatKey = '';
let loadedChatKey = '';
let ensureSyncInFlight = null;
let currentPhoneData = emptyPhoneData();
let currentHistoryIndex = { recentTopics: [] };
let currentRounds = [];
let currentKtStore = emptyKtStore();
let currentSeenApps = emptySeenApps();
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
                presets: Array.isArray(parsed.presets) ? parsed.presets : [],
                ktTheme: { ...DEFAULT_KT_THEME_HOST, ...(parsed.ktTheme || {}) },
                customPromptSlots: Array.isArray(parsed.customPromptSlots) ? parsed.customPromptSlots : DEFAULT_SETTINGS.customPromptSlots.map(s => ({ ...s }))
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
    return !!settings.baseUrl;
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
                        ktBgDataUrl: res.ktBgDataUrl || '',
                        ktThemeProfiles: Array.isArray(res.ktThemeProfiles) ? res.ktThemeProfiles : [],
                        customAvatars: (res.customAvatars && typeof res.customAvatars === 'object') ? res.customAvatars : {},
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
        ktBgDataUrl: assets?.ktBgDataUrl || '',
        ktThemeProfiles: Array.isArray(assets?.ktThemeProfiles) ? assets.ktThemeProfiles : [],
        customAvatars: (assets?.customAvatars && typeof assets.customAvatars === 'object') ? assets.customAvatars : {},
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
    const empty = { phoneData: emptyPhoneData(), historyIndex: { recentTopics: [] }, rounds: [], ktStore: emptyKtStore(), seenApps: emptySeenApps() };
    if (!chatKey) return empty;
    try {
        const db = await openIDB();
        return await new Promise((resolve) => {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const req = tx.objectStore(IDB_STORE).get(chatKey);
            req.onsuccess = () => {
                const res = req.result;
                if (res && res.phoneData) {
                    const rounds = Array.isArray(res.rounds) ? res.rounds : [];
                    const latestRoundSeen = rounds.length > 0 ? rounds[rounds.length - 1]?.seenApps : null;
                    resolve({
                        phoneData: { ...emptyPhoneData(), ...res.phoneData },
                        historyIndex: res.historyIndex || { recentTopics: [] },
                        rounds,
                        ktStore: {
                            contacts: Array.isArray(res.ktStore?.contacts) ? res.ktStore.contacts : [],
                            threads: (res.ktStore?.threads && typeof res.ktStore.threads === 'object') ? res.ktStore.threads : {},
                            deletedMsgSigs: Array.isArray(res.ktStore?.deletedMsgSigs) ? res.ktStore.deletedMsgSigs : [],
                            deletedStoryKeys: Array.isArray(res.ktStore?.deletedStoryKeys) ? res.ktStore.deletedStoryKeys : [],
                            storyRedirects: (res.ktStore?.storyRedirects && typeof res.ktStore.storyRedirects === 'object') ? res.ktStore.storyRedirects : {}
                        },
                        seenApps: { ...emptySeenApps(), ...(res.seenApps || latestRoundSeen || {}) }
                    });
                } else resolve(empty);
            };
            req.onerror = () => resolve(empty);
        });
    } catch {
        try {
            const raw = localStorage.getItem('s26_chat_' + chatKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                const rounds = Array.isArray(parsed.rounds) ? parsed.rounds : [];
                const latestRoundSeen = rounds.length > 0 ? rounds[rounds.length - 1]?.seenApps : null;
                return {
                    phoneData: { ...emptyPhoneData(), ...(parsed.phoneData || {}) },
                    historyIndex: parsed.historyIndex || { recentTopics: [] },
                    rounds,
                    ktStore: { ...emptyKtStore(), ...(parsed.ktStore || {}), deletedStoryKeys: Array.isArray(parsed.ktStore?.deletedStoryKeys) ? parsed.ktStore.deletedStoryKeys : [], storyRedirects: (parsed.ktStore?.storyRedirects && typeof parsed.ktStore.storyRedirects === 'object') ? parsed.ktStore.storyRedirects : {} },
                    seenApps: { ...emptySeenApps(), ...(parsed.seenApps || latestRoundSeen || {}) }
                };
            }
        } catch {}
        return empty;
    }
}

async function writeChatRecord(chatKey, phoneData, historyIndex, rounds = currentRounds, ktStore = currentKtStore, seenApps = currentSeenApps, { allowUnloaded = false } = {}) {
    if (!chatKey) return;
    if (!allowUnloaded && loadedChatKey !== chatKey) {
        console.warn('[S26-Phone] 拦截未加载完成的写入请求，保护存档不被覆盖:', chatKey, 'loaded:', loadedChatKey);
        return;
    }
    const payload = { chatKey, phoneData, historyIndex, rounds, ktStore, seenApps, updatedAt: Date.now() };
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

function getEffectiveUserPersonaContext() {
    const base = collectUserPersonaContext();
    if (settings.useCustomPersona) {
        const localDesc = String(settings.customPersonaText || '').trim();
        return { ...base, description: localDesc, charCount: localDesc.length, isCustom: true };
    }
    return { ...base, isCustom: false };
}
function resolvePromptMacros(text, userName = '用户', charName = '主角') {
    let out = String(text || '');
    out = out.replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
    out = out.replace(/\{\{random::([\s\S]*?)\}\}/gi, (_, inner) => {
        const choices = String(inner || '').split('::').filter(Boolean);
        return choices.length ? choices[Math.floor(Math.random() * choices.length)] : '';
    });
    return out;
}
function collectActiveCustomPromptBlocks(userName = '用户', charName = '主角') {
    const slots = Array.isArray(settings.customPromptSlots) ? settings.customPromptSlots : [];
    const heads = [], tails = [];
    for (const s of slots) {
        if (!s || !s.enabled) continue;
        const raw = String(s.content || '').trim();
        if (!raw) continue;
        const resolved = resolvePromptMacros(raw, userName, charName).trim();
        if (!resolved) continue;
        if (s.position === 'tail') tails.push(resolved); else heads.push(resolved);
    }
    return { headText: heads.join('\n\n'), tailText: tails.join('\n\n') };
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
    currentKtStore = emptyKtStore();
    currentSeenApps = emptySeenApps();
    loadedChatKey = currentChatKey;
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

// =========================================================================
// 💬 S26 K-POP KakaoTalk 永久累积库 & 正文规范同步引擎 (v5.0.0)
// =========================================================================
function isUserSenderHost(sender, userName, explicitAvatar = '') {
    if (String(explicitAvatar || '').trim() === '__USER__') return true;
    const s = String(sender || '').trim();
    if (!s) return false;
    const low = s.toLowerCase();
    if (low === 'me' || low === 'user' || low === '__user__' || s === '我' || low === '{{user}}') return true;
    const u = String(userName || '').trim();
    if (u && (s === u || s.includes(u) || (s.length >= 2 && u.includes(s)))) return true;
    return false;
}
function normalizeNameUnicode(raw) {
    let s = String(raw || '').replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, '').replace(/\u00A0/g, ' ');
    try { s = s.normalize('NFC'); } catch {}
    return s.replace(/\s+/g, ' ').trim();
}

function strictIsUserToken(rawToken, userName) {
    const s = normalizeNameUnicode(rawToken);
    if (!s || s.length > 18) return false;
    const low = s.toLowerCase();
    if (low === 'me' || low === 'user' || low === '__user__' || s === '我' || low === '{{user}}') return true;
    const u = normalizeNameUnicode(userName);
    if (!u) return false;
    if (s === u) return true;
    const canon = resolveCanonicalChar(s).canonical;
    return !!(canon && canon === u);
}

function isNonMemberBioToken(raw) {
    const s = normalizeNameUnicode(raw);
    if (!s) return true;
    // 1. 括号不成对（如把双语简介从中间拦腰截断产生的 `...（温流` 或 `泰民）`）
    const openCnt = (s.match(/[（(]/g) || []).length;
    const closeCnt = (s.match(/[）)]/g) || []).length;
    if (openCnt !== closeCnt) return true;
    // 2. 包含明显的句子/简介分隔符或标点
    if (/[—–。！？!?~～]|\s-\s|--|\bvs\b|\d+~\d+/i.test(s)) return true;
    // 3. 长度异常（单个人名不可能超过 30 字，去掉括号译名后也不可能超过 20 字）
    const withoutParen = s.replace(/[（(][^）)]*[）)]/g, '').trim();
    if (s.length > 30 || withoutParen.length > 20) return true;
    // 4. 包含长句/简介高频叙述词（而非人名）
    if (/(?:多亏|昨晚|今晚|今天|明天|刚刚|因为|所以|发挥|大爆发|护嗓|实况|转播|中继|隔壁|同天|回归|打歌|庆祝|讨论|吐槽|吃瓜|关于|室友姐姐|덕분에|어젯밤|오늘|같은\s*날|중계|실시간|룸메이트|컴백|올킬|대박|챙겨준)/.test(s)) {
        return true;
    }
    return false;
}

function resolveCanonicalChar(rawName) {
    const s = normalizeNameUnicode(rawName);
    if (!s) return { canonical: '', display: '', koKey: '', enKey: '', avatar: '' };
    const m = s.match(/^([\s\S]*?)\s*[（(]([^（）()]+)[）)]\s*$/);
    if (m && m[2].trim()) {
        const prefix = m[1].trim();
        const cnRaw = m[2].trim();
        const cn = cnRaw.replace(/\s+/g, '');
        // 提取最后一个韩文词（支持 1 字韩文艺名如 키/뷔/진，以及 2~4 字姓名如 온유/종현/강슬기）
        const koAll = prefix.match(/[가-힣]+/g);
        const koKey = koAll && koAll.length ? koAll[koAll.length - 1] : '';
        const enKey = /^[A-Za-z][A-Za-z0-9._\-\s]{0,16}$/.test(cnRaw) ? cn.toLowerCase() : '';
        return {
            canonical: cn,
            display: prefix ? `${prefix}（${cnRaw}）` : cnRaw,
            koKey,
            enKey,
            avatar: ''
        };
    }
    const clean = s.replace(/\s+/g, '');
    const koAll = s.match(/[가-힣]+/g);
    const koKey = koAll && koAll.length ? koAll[koAll.length - 1] : '';
    const enKey = /^[A-Za-z][A-Za-z0-9._\-\s]{0,16}$/.test(s) ? clean.toLowerCase() : '';
    return { canonical: clean, display: s, koKey, enKey, avatar: '' };
}

function scoreMemberDisplayQuality(displayStr) {
    const s = normalizeNameUnicode(displayStr);
    if (!s) return 0;
    let score = Math.min(s.length, 32);
    if (/[가-힣]/.test(s) && /[（(][一-龥A-Za-z][^（）()]*[）)]/.test(s)) score += 60;
    if (/^[A-Za-z0-9&-]+\s+[가-힣]/.test(s)) score += 25;
    if (/^.+练习生\s+[가-힣]/.test(s)) score += 15;
    return score;
}

function extractDeclaredGroupCount(countHint = '', subStr = '') {
    const ch = String(countHint || '').trim();
    if (ch) { const m1 = ch.match(/(?:^|[^0-9])(\d{1,3})(?:\s*[人명名位])?(?:$|[^0-9])/); if (m1) { const n = parseInt(m1[1], 10); if (n >= 3 && n <= 999) return n; } }
    const sub = String(subStr || '').trim();
    if (sub) {
        const m2 = sub.match(/(?:等共?|共|全员|合计|총|约)\s*(\d{1,3})\s*[人명名位]/); if (m2) { const n = parseInt(m2[1], 10); if (n >= 3 && n <= 999) return n; }
        const m3 = sub.match(/[（(]\s*(?:共|총)?\s*(\d{1,3})\s*[人명名位]\s*[）)]/); if (m3) { const n = parseInt(m3[1], 10); if (n >= 3 && n <= 999) return n; }
    }
    return 0;
}

function isPlaceholderMemberToken(raw) {
    const s = normalizeNameUnicode(raw);
    return !s || /^(?:等|等人|等等|等\s*\d+\s*[人명名位]|等共\s*\d+\s*[人명名位]|共\s*\d+\s*[人명名位]|其他(?:成员|人|工作人员)?|路人.*|외\s*\d+\s*명|등|\.{2,}|…+)$/.test(s);
}

function stripSummaryTailFromMember(raw) {
    return normalizeNameUnicode(raw).replace(/\s*(?:等共?\s*\d+\s*[人명名位]|等人|等\s*$|외\s*\d+\s*명|共\s*\d+\s*[人명名位]).*$/, '').trim();
}

function extractCleanMembersFromSub(subStr, userName = '') {
    const raw = normalizeNameUnicode(subStr);
    if (!raw) return { members: [], subHasUser: false };
    // 若整段是「韩文名单 — 韩文简介（中文名单 — 中文简介）」或「名单 — 简介」，先按双语括号外拆离简介尾巴
    const partsToScan = [];
    const biMatch = raw.match(/^([\s\S]+?)\s*[（(]([^()（）]+)[）)]\s*$/);
    if (biMatch && /[,，、]/.test(biMatch[1]) && /[,，、]/.test(biMatch[2])) {
        // 仅取破折号/冒号前的名单部分（如 `온유, 종현, 키, 민호, 태민 — 오늘 같은 날...` -> `온유, 종현, 키, 민호, 태민`）
        partsToScan.push(biMatch[1].split(/\s*[—–]\s*|\s+--\s+|\s+-\s+|[:：]/)[0]);
        partsToScan.push(biMatch[2].split(/\s*[—–]\s*|\s+--\s+|\s+-\s+|[:：]/)[0]);
    } else if (biMatch && !/[,，、]/.test(biMatch[1])) {
        // 整段是没有逗号的单句双语状态简介（如 402 室友签名），不是成员列表！
        return { members: [], subHasUser: false };
    } else {
        partsToScan.push(raw.split(/\s*[—–]\s*|\s+--\s+|\s+-\s+|[:：]/)[0]);
    }

    const rawTokens = [];
    for (const seg of partsToScan) {
        const cleanedSeg = String(seg || '').replace(/^(?:成员|群成员|멤버|成员列表)\s*[:：]?\s*/i, '').trim();
        if (!cleanedSeg) continue;
        cleanedSeg.split(/[,，、;；·&↔]+/).forEach(t => {
            const tt = normalizeNameUnicode(t);
            if (tt) rawTokens.push(tt);
        });
    }

    let subHasUser = false;
    const validNonUser = [];
    for (const tok of rawTokens) {
        if (isPlaceholderMemberToken(tok) || isNonMemberBioToken(tok)) continue;
        if (strictIsUserToken(tok, userName)) { subHasUser = true; continue; }
        validNonUser.push(tok);
    }
    return { members: dedupeAndNormalizeMembers(validNonUser), subHasUser };
}

function dedupeAndNormalizeMembers(rawList) {
    const entries = [];
    for (const raw of (Array.isArray(rawList) ? rawList : [])) {
        const s = stripSummaryTailFromMember(raw);
        if (!s || isPlaceholderMemberToken(s) || isNonMemberBioToken(s)) continue;
        const info = resolveCanonicalChar(s);
        const disp = info.display || s;
        const candidateKeys = new Set();
        if (info.canonical) candidateKeys.add(info.canonical.toLowerCase());
        if (info.koKey) candidateKeys.add(info.koKey.toLowerCase());
        if (info.enKey) candidateKeys.add(info.enKey.toLowerCase());
        if (candidateKeys.size === 0) candidateKeys.add(s.toLowerCase());

        // 跨语种合并：只要 canonical / koKey / enKey 任意一项命中，就合并为同一人（如 SHINee 온유（温流）与 온유 / 温流）
        let matchedEntry = null;
        for (const ent of entries) {
            for (const k of candidateKeys) {
                if (ent.keys.has(k)) { matchedEntry = ent; break; }
            }
            if (matchedEntry) break;
        }
        if (matchedEntry) {
            candidateKeys.forEach(k => matchedEntry.keys.add(k));
            if (scoreMemberDisplayQuality(disp) > scoreMemberDisplayQuality(matchedEntry.display)) {
                matchedEntry.display = disp;
            }
        } else {
            entries.push({ keys: candidateKeys, display: disp });
        }
    }
    return entries.map(e => e.display);
}

function convertGroupContactToSingleInStore(store, oldContactId, partnerDisplay, preserveSub = '') {
    if (!store || !Array.isArray(store.contacts) || !partnerDisplay) return null;
    const oldContact = store.contacts.find(c => c && c.id === oldContactId);
    if (!oldContact || !oldContact.isGroup) return null;
    const oldMsgs = store.threads?.[oldContactId]?.messages || [];
    const singleContact = ensureSingleContactInStore(store, partnerDisplay, oldContact.avatar || '', preserveSub);
    if (!singleContact) return null;
    if (oldMsgs.length) {
        const migrated = oldMsgs.map(m => ({ ...m, sig: makeMsgSig(singleContact.id, m) }));
        appendMessagesToKtThreadDetailed(store, singleContact.id, migrated, { markUnread: false, skipDeleted: false, forceResync: true });
    }
    store.contacts = store.contacts.filter(c => c.id !== oldContactId);
    if (store.threads && store.threads[oldContactId]) delete store.threads[oldContactId];
    return singleContact;
}

function convertGroupContactToDuoInStore(store, oldContactId) {
    if (!store || !Array.isArray(store.contacts)) return null;
    const oldContact = store.contacts.find(c => c && c.id === oldContactId);
    if (!oldContact || !oldContact.isGroup || oldContact.isDuo) return null;
    const oldMsgs = store.threads?.[oldContactId]?.messages || [], userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    const members = dedupeAndNormalizeMembers([...(Array.isArray(oldContact.members) ? oldContact.members : []), ...oldMsgs.filter(m => m?.sender && m.kind !== 'date' && m.kind !== 'system' && !isUserSenderHost(m.sender, userName, m.avatar)).map(m => m.sender)].filter(x => !isUserSenderHost(x, userName)));
    if (members.length !== 2) return null;
    const duoContact = ensureDuoContactInStore(store, '', members, '');
    if (!duoContact) return null;
    if (oldMsgs.length) appendMessagesToKtThreadDetailed(store, duoContact.id, oldMsgs.map(m => ({ ...m, sig: makeMsgSig(duoContact.id, m) })), { markUnread: false, skipDeleted: false, forceResync: true });
    store.contacts = store.contacts.filter(c => c.id !== oldContactId);
    if (store.threads && store.threads[oldContactId]) delete store.threads[oldContactId];
    return duoContact;
}

function sanitizeKtStoreContacts(store) {
    if (!store || !Array.isArray(store.contacts)) return false;
    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    let changed = false;
    for (const th of Object.values(store.threads || {})) {
        if (!th || !Array.isArray(th.messages)) continue;
        const beforeLen = th.messages.length;
        th.messages = th.messages.filter(m => m && !(m.source === 'story' && m.kind === 'system' && isAppPushNotificationSystemMsg(m.time, m.text)));
        if (th.messages.length !== beforeLen) { if (Number(th.unread || 0) > th.messages.length) th.unread = th.messages.length; changed = true; }
    }
    const groupsToAutoConvertDuo = [];
    const groupsToAutoConvertSingle = [];
    for (const c of store.contacts) {
        if (!c) continue;
        if (c.isDuo) {
            if (Array.isArray(c.members) && c.members.length) {
                const before = JSON.stringify(c.members), cleaned = dedupeAndNormalizeMembers(c.members).slice(0, 2);
                if (JSON.stringify(cleaned) !== before) { c.members = cleaned; changed = true; }
            }
        } else if (c.isGroup) {
            const before = JSON.stringify(c.members || []), thMsgs = store.threads?.[c.id]?.messages || [];
            const hasUserInThread = thMsgs.some(m => m && m.sender && isUserSenderHost(m.sender, userName, m.avatar));
            const existingMembers = Array.isArray(c.members) ? c.members : [];
            const hadCorruptedTokens = existingMembers.some(x => isNonMemberBioToken(x));
            const bioFragments = existingMembers.filter(x => isNonMemberBioToken(x));

            const rawPool = existingMembers.length ? existingMembers : extractCleanMembersFromSub(c.sub || '', userName).members;
            const senderPool = thMsgs.filter(m => m && m.sender && m.kind !== 'date' && m.kind !== 'system' && !isUserSenderHost(m.sender, userName, m.avatar)).map(m => m.sender);
            const extractedCnt = extractDeclaredGroupCount('', c.sub || '');
            if (extractedCnt >= 3 && !(Number(c.totalCount) >= extractedCnt)) { c.totalCount = extractedCnt; changed = true; }

            const removedArr = Array.isArray(c.removedMembers) ? c.removedMembers : [];
            const removedSet = new Set(removedArr.map(x => resolveCanonicalChar(x).canonical).filter(Boolean));
            const isUserRemoved = removedArr.some(x => isUserSenderHost(x, userName));

            // 若之前曾被简介污染（含长句假成员），且消息记录里并没有用户发言、也不是用户手动点「+加成员」加进去的，自动移除误加的自己！
            const rawHasStrictUser = rawPool.some(x => strictIsUserToken(x, userName));
            const shouldKeepUser = !isUserRemoved && (
                hasUserInThread ||
                !!c.userManuallyAdded ||
                (!hadCorruptedTokens && rawHasStrictUser)
            );

            const normalizedNonUser = dedupeAndNormalizeMembers(
                [...rawPool, ...senderPool].filter(x => !isNonMemberBioToken(x) && !strictIsUserToken(x, userName) && !removedSet.has(resolveCanonicalChar(x).canonical))
            );
            const cleaned = shouldKeepUser ? [userName, ...normalizedNonUser] : normalizedNonUser;
            if (JSON.stringify(cleaned) !== before) { c.members = cleaned; changed = true; }
            if (cleaned.length) {
                const newSub = cleaned.join('、');
                if (c.sub !== newSub) { c.sub = newSub; changed = true; }
            }

            const isRealGroupRoomName = /(?:群聊|聊天群|群$|大群|小群|团聊|工作群|단체방|단톡방|단톡|실시간방|중계방|모임|방$)/.test(c.name || '');
            if (!c.forceGroup && !(Number(c.totalCount || 0) >= 3) && normalizedNonUser.length === 1 && shouldKeepUser && (hadCorruptedTokens || !isRealGroupRoomName)) {
                // 自动将误建为群聊的 1 对 1 私聊（如 SM练习生 강슬기）还原为干净的单人私聊，并把原签名保留到 sub
                const savedBio = (bioFragments[0] && !/[（(][^）)]*$/.test(bioFragments[0])) ? bioFragments[0] : '';
                groupsToAutoConvertSingle.push({ id: c.id, partner: normalizedNonUser[0], bio: savedBio });
            } else if (!c.forceGroup && !(Number(c.totalCount || 0) >= 3) && !isRealGroupRoomName && !shouldKeepUser && normalizedNonUser.length === 2) {
                groupsToAutoConvertDuo.push(c.id);
            }
        }
    }
    for (const item of groupsToAutoConvertSingle) { if (convertGroupContactToSingleInStore(store, item.id, item.partner, item.bio)) changed = true; }
    for (const gid of groupsToAutoConvertDuo) { if (convertGroupContactToDuoInStore(store, gid)) changed = true; }
    return changed;
}
function makeMsgSig(contactId, msg) {
    const body = String(msg.text || msg.note || msg.locTitle || msg.amount || '').replace(/\s+/g, '').slice(0, 42);
    return `${contactId}|${msg.kind || 'text'}|${msg.sender || ''}|${msg.time || ''}|${body}`;
}
function parseKoreanTimeMinutes(timeStr) {
    const m = String(timeStr || '').trim().match(/(오전|오후|AM|PM|上午|下午)?\s*(\d{1,2})\s*[:：]\s*(\d{2})/i);
    if (!m) return null;
    let h = parseInt(m[2], 10); const min = parseInt(m[3], 10), tag = (m[1] || '').toLowerCase();
    if ((tag === '오후' || tag === 'pm' || tag === '下午') && h < 12) h += 12;
    if ((tag === '오전' || tag === 'am' || tag === '上午') && h === 12) h = 0;
    return h * 60 + min;
}
function findLastMentionedCharacter(text, store, userName = '') {
    const s = String(text || ''); if (!s) return null;
    const candidates = [], seenKeys = new Set();
    const addCand = (display, canonical, keys) => {
        if (!canonical) return;
        const expanded = [...keys];
        const strippedRole = String(canonical).replace(/(?:经纪人|经理|室长|理事|代表|PD|作家|导演|前辈|欧巴|欧尼|努娜|老师|记者|制作人|社长|局长|组长|队长|忙内|매니저|실장|대표|PD님)$/i, '').trim();
        if (strippedRole && strippedRole.length >= 2 && strippedRole !== canonical) expanded.push(strippedRole);
        for (const k of expanded) {
            const kw = String(k || '').trim(); if (!kw || kw.length < 2) continue;
            const low = kw.toLowerCase(); if (isUserSenderHost(kw, userName) || seenKeys.has(low)) continue;
            seenKeys.add(low); candidates.push({ key: kw, low, display, canonical, avatar: '' });
        }
    };
    for (const c of (store?.contacts || [])) {
        if (!c) continue;
        if (!c.isGroup && !c.isDuo) { const info = resolveCanonicalChar(c.name); addCand(c.name, info.canonical, [c.name, info.canonical, info.koKey, ...(Array.isArray(c.aliases) ? c.aliases : [])]); }
        else if (Array.isArray(c.members)) { for (const m of c.members) { if (!m || isUserSenderHost(m, userName)) continue; const info = resolveCanonicalChar(m); addCand(info.display || m, info.canonical, [m, info.canonical, info.koKey]); } }
    }
    const sLow = s.toLowerCase(); let best = null;
    for (const cand of candidates) {
        const pos = sLow.lastIndexOf(cand.low); if (pos < 0) continue;
        const endPos = pos + cand.low.length;
        if (!best || endPos > best.endPos || (endPos === best.endPos && cand.low.length > best.len)) best = { endPos, len: cand.low.length, display: cand.display, canonical: cand.canonical, avatar: cand.avatar };
    }
    return best;
}
function findSingleContactInStore(store, rawName) {
    const info = resolveCanonicalChar(rawName);
    const cleanRaw = normalizeNameUnicode(rawName);
    if (!info.canonical && !cleanRaw) return null;
    const expectedId = info.canonical ? `single:${info.canonical}` : '';
    const contacts = Array.isArray(store?.contacts) ? store.contacts : [];
    return contacts.find(x => {
        if (!x || x.isGroup || x.isDuo) return false;
        if (expectedId && x.id === expectedId) return true;
        if (info.canonical && x.canonicalName === info.canonical) return true;
        if (Array.isArray(x.aliases) && x.aliases.some(a => a && ((info.canonical && a === info.canonical) || (cleanRaw && a === cleanRaw)))) return true;
        return false;
    }) || null;
}

function ensureSingleContactInStore(store, rawName, explicitAvatar = '', sub = '') {
    const info = resolveCanonicalChar(rawName); if (!info.canonical) return null;
    let c = findSingleContactInStore(store, rawName);
    const id = c ? c.id : `single:${info.canonical}`;
    if (!c) {
        c = { id, name: info.display || rawName, canonicalName: info.canonical, isGroup: false, avatar: explicitAvatar || '', members: [info.display || rawName], sub: sub || 'KakaoTalk 好友', aliases: [], createdAt: Date.now(), updatedAt: Date.now() };
        store.contacts.push(c);
    } else {
        // 用户手动改过名（customNamed）后，绝不被后续正文自动覆盖回去！
        if (!c.customNamed && scoreMemberDisplayQuality(info.display) > scoreMemberDisplayQuality(c.name)) {
            c.name = info.display;
            c.members = [info.display];
        }
        if (sub && (!c.sub || c.sub === 'KakaoTalk 好友')) c.sub = sub;
        c.updatedAt = Date.now();
    }
    if (!store.threads[c.id]) store.threads[c.id] = { contactId: c.id, unread: 0, messages: [] };
    return c;
}
function ensureDuoContactInStore(store, rawChatName, members = [], sub = '') {
    const normMembers = dedupeAndNormalizeMembers(members).slice(0, 2); if (normMembers.length < 2) return null;
    const infos = normMembers.map(m => resolveCanonicalChar(m));
    const pairSorted = [...infos].sort((a, b) => a.canonical.localeCompare(b.canonical, 'zh-Hans-CN'));
    const id = `duo:${pairSorted[0].canonical}__${pairSorted[1].canonical}`;
    const koA = infos[0].koKey || infos[0].canonical, koB = infos[1].koKey || infos[1].canonical;
    const autoName = (koA !== infos[0].canonical || koB !== infos[1].canonical) ? `${koA} ↔ ${koB}（${infos[0].canonical} & ${infos[1].canonical}）` : `${infos[0].canonical} ↔ ${infos[1].canonical}`;
    const cleanName = (rawChatName && /↔|&/.test(rawChatName)) ? String(rawChatName).trim() : autoName;
    let c = store.contacts.find(x => x.id === id);
    if (!c) { c = { id, name: cleanName, canonicalName: `${pairSorted[0].canonical}↔${pairSorted[1].canonical}`, isGroup: false, isDuo: true, rightMember: infos[1].canonical, avatar: '', members: normMembers, sub: sub || `窥屏私聊 · ${infos[0].canonical} ↔ ${infos[1].canonical}`, createdAt: Date.now(), updatedAt: Date.now() }; store.contacts.push(c); }
    else { c.isDuo = true; c.isGroup = false; c.members = dedupeAndNormalizeMembers([...(c.members || []), ...normMembers]).slice(0, 2); if (!c.rightMember && c.members.length >= 2) c.rightMember = resolveCanonicalChar(c.members[1]).canonical; c.updatedAt = Date.now(); }
    if (!store.threads[id]) store.threads[id] = { contactId: id, unread: 0, messages: [] };
    return c;
}
function ensureGroupContactInStore(store, groupName, members = [], sub = '', totalCount = 0) {
    const cleanName = String(groupName || '').trim() || 'K-POP 群聊';
    const inferredCount = Math.max(Number(totalCount) || 0, extractDeclaredGroupCount('', sub));
    const normMembers = dedupeAndNormalizeMembers(members);
    const normCanon = new Set(normMembers.map(m => resolveCanonicalChar(m).canonical).filter(Boolean));
    let c = store.contacts.find(x => x.isGroup && !x.isDuo && (x.name === cleanName || x.canonicalName === cleanName.replace(/\s+/g, '')));
    if (!c && normCanon.size >= 3) {
        c = store.contacts.find(x => {
            if (!x.isGroup || x.isDuo || !Array.isArray(x.members)) return false;
            const existCanon = new Set(x.members.map(m => resolveCanonicalChar(m).canonical));
            if (existCanon.size < 3) return false;
            let overlap = 0; normCanon.forEach(k => { if (existCanon.has(k)) overlap++; });
            return overlap >= 3 && overlap >= Math.max(normCanon.size, existCanon.size) - 1;
        });
    }
    if (!c) {
        const id = `group:${cleanName.replace(/\s+/g, '').slice(0, 24)}_${Date.now().toString(36)}`;
        c = { id, name: cleanName, canonicalName: cleanName.replace(/\s+/g, ''), isGroup: true, avatar: '', members: normMembers, totalCount: inferredCount >= 3 ? inferredCount : 0, sub: normMembers.length ? normMembers.join('、') : (sub || 'K-POP 群聊'), createdAt: Date.now(), updatedAt: Date.now() };
        store.contacts.push(c);
    } else {
        if (normMembers.length) {
            const uName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            const removedArr = Array.isArray(c.removedMembers) ? c.removedMembers : [];
            const removedSet = new Set(removedArr.map(x => resolveCanonicalChar(x).canonical).filter(Boolean));
            const isUserRemoved = removedArr.some(x => isUserSenderHost(x, uName));
            const filteredIncoming = normMembers.filter(m => isUserSenderHost(m, uName) ? !isUserRemoved : !removedSet.has(resolveCanonicalChar(m).canonical));
            if (filteredIncoming.length) c.members = dedupeAndNormalizeMembers([...(c.members || []), ...filteredIncoming]);
        }
        if (inferredCount >= 3 && inferredCount > Number(c.totalCount || 0)) c.totalCount = inferredCount;
        if (c.members && c.members.length && (!sub || /[,，、]/.test(sub))) c.sub = c.members.join('、');
        else if (sub) c.sub = sub;
        c.updatedAt = Date.now();
    }
    if (!store.threads[c.id]) store.threads[c.id] = { contactId: c.id, unread: 0, messages: [] };
    return c;
}
function findChronologicalInsertPos(existingMsgs, newMsg) {
    if (!Array.isArray(existingMsgs) || !existingMsgs.length || newMsg.source !== 'story' || typeof newMsg.sourceFloor !== 'number') return existingMsgs.length;
    const newMin = parseKoreanTimeMinutes(newMsg.time);
    for (let i = 0; i < existingMsgs.length; i++) {
        const em = existingMsgs[i];
        if (!em || em.source !== 'story' || typeof em.sourceFloor !== 'number') continue;
        if (em.sourceFloor > newMsg.sourceFloor) return i;
        if (em.sourceFloor === newMsg.sourceFloor) {
            if (typeof em.lineIndex === 'number' && typeof newMsg.lineIndex === 'number') { if (em.lineIndex > newMsg.lineIndex) return i; }
            else { const emMin = parseKoreanTimeMinutes(em.time); if (emMin !== null && newMin !== null && emMin > newMin) return i; }
        }
    }
    return existingMsgs.length;
}
function appendMessagesToKtThreadDetailed(store, contactId, msgs, { markUnread = true, skipDeleted = true, forceResync = false } = {}) {
    if (!contactId || !Array.isArray(msgs) || !msgs.length) return { added: 0, skippedDeleted: 0 };
    if (!store.threads[contactId]) store.threads[contactId] = { contactId, unread: 0, messages: [] };
    const thread = store.threads[contactId], existingSigs = new Set((thread.messages || []).map(m => m.sig || makeMsgSig(contactId, m)));
    if (!Array.isArray(store.deletedMsgSigs)) store.deletedMsgSigs = [];
    const deletedSet = new Set(store.deletedMsgSigs), uName = collectUserPersonaContext().name || getSTContext()?.name1 || '';
    let added = 0, skippedDeleted = 0, maxReplyPos = -1;
    for (const raw of msgs) {
        if (!raw) continue;
        const msg = { ...raw, id: raw.id || ('m_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7)), createdAt: raw.createdAt || Date.now() };
        msg.sig = raw.sig || (msg.source === 'user' ? `${makeMsgSig(contactId, msg)}|u:${msg.id}` : makeMsgSig(contactId, msg));
        if (msg.source !== 'user' && existingSigs.has(msg.sig)) continue;
        if (deletedSet.has(msg.sig)) {
            if (forceResync) { deletedSet.delete(msg.sig); store.deletedMsgSigs = store.deletedMsgSigs.filter(s => s !== msg.sig); }
            else if (skipDeleted) { skippedDeleted += 1; continue; }
        }
        const insertIdx = findChronologicalInsertPos(thread.messages, msg);
        thread.messages.splice(insertIdx, 0, msg); existingSigs.add(msg.sig); added += 1;
        const isReplyFromOther = msg.kind !== 'date' && msg.kind !== 'system' && msg.source !== 'user' && !isUserSenderHost(msg.sender, uName, msg.avatar);
        if (isReplyFromOther) maxReplyPos = Math.max(maxReplyPos, insertIdx);
        else if (maxReplyPos >= 0 && insertIdx <= maxReplyPos) maxReplyPos += 1;
    }
    if (maxReplyPos >= 0) { for (let k = 0; k <= maxReplyPos && k < thread.messages.length; k++) { if (thread.messages[k] && thread.messages[k].read === false) thread.messages[k].read = true; } }
    if (added > 0) {
        const c = store.contacts.find(x => x.id === contactId); if (c) c.updatedAt = Date.now();
        if (markUnread) { const incoming = msgs.filter(m => m.kind !== 'date' && m.kind !== 'system' && m.source !== 'user').length; thread.unread = Number(thread.unread || 0) + Math.min(added, Math.max(incoming, 0)); }
    }
    return { added, skippedDeleted };
}
function appendMessagesToKtThread(store, contactId, msgs, opts = {}) { return appendMessagesToKtThreadDetailed(store, contactId, msgs, opts).added; }

function isAppPushNotificationSystemMsg(metaTime = '', sysText = '') {
    const mt = String(metaTime || '').trim(), st = String(sysText || '').trim();
    if (mt.includes('|')) return true;
    if (/^(?:KakaoTalk|KKT|카카오톡|Instagram|Ins|Twitter|X|Theqoo|Pann|TikTok|YouTube|WeChat|Line|SMS|Mail|短信|电话|来电|通知|推送|系统通知|应用通知|银行|快递|外卖|日历|备忘录|邮件)(?:\s*[|·\-:：]|$)/i.test(mt)) return true;
    if (/<q>[\s\S]*?<\/q>/i.test(st)) return true;
    if (/메시지\s*\d+\s*개가\s*왔습니다|새\s*메시지가\s*도착|팔로우\s*중인\s*계정이|회원님을\s*언급했습니다|부재중\s*전화|收到来自.{1,36}?的\s*\d+\s*条消息|发来\s*\d+\s*条新?消息|你关注的账号发布了|提到了你|未接来电/i.test(st)) return true;
    return false;
}
function splitLocationInner(inner, trailingCn = '') {
    const segs = []; let buf = '', depth = 0;
    for (let ci = 0; ci < inner.length; ci++) {
        const ch = inner[ci];
        if (ch === '(' || ch === '（') depth += 1;
        else if (ch === ')' || ch === '）') depth = Math.max(0, depth - 1);
        if (ch === '-' && depth === 0) { if (buf.trim()) segs.push(buf.trim()); buf = ''; }
        else buf += ch;
    }
    if (buf.trim()) segs.push(buf.trim());
    let locTitle = segs.length ? segs[segs.length - 1] : inner;
    let locRegion = segs.length > 1 ? segs.slice(0, -1).join('-') : '';
    if (trailingCn && !/[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(locTitle)) locTitle = `${locTitle}（${trailingCn}）`;
    return { locRegion, locTitle };
}
function looksLikeAvatarFile(str) { return /\.(png|jpe?g|webp|gif)$/i.test(String(str || '').trim()); }

function normalizeRichLineCandidate(rawLine) {
    let s = String(rawLine || '').trim();
    if (!s || !s.includes('[')) return '';
    // 去掉行首常见 Markdown 引用/列表/粗体/HTML外层标签，确保与酒馆正文正则一致
    s = s.replace(/^(?:>\s*)+/, '').replace(/^[-*•]\s+/, '').trim();
    if (/^\*\*\[/.test(s) && s.endsWith('**')) s = s.slice(2, -2).trim();
    s = s.replace(/^<\/?(?:p|div|span|content|blockquote|section|article|br)\b[^>]*>/gi, '').replace(/<\/(?:p|div|span|content|blockquote|section|article)>$/gi, '').trim();
    if (!s.startsWith('[')) {
        const tagIdx = s.search(/\[(?:消息|语音|引用|定位|转账|撤回|系统|日期|Msg)(?:[\-|\]])/);
        if (tagIdx > 0) s = s.slice(tagIdx).trim();
    }
    return s.startsWith('[') ? s : '';
}

function parseRichKakaoLine(line, userName, source = 'story', sourceFloor = null) {
    const s = normalizeRichLineCandidate(line);
    if (!s) return null;
    let m = s.match(/^\[日期\]\s*[:：]\s*(.+)$/);
    if (m) return { kind: 'date', sender: '', avatar: '', time: '', text: m[1].trim(), source, sourceFloor };
    m = s.match(/^\[系统(?:[-|]([^\]]+))?\]\s*[:：]\s*(.+)$/);
    if (m) {
        const metaTime = (m[1] || '').trim(), sysText = m[2].trim();
        if (source === 'story' && isAppPushNotificationSystemMsg(metaTime, sysText)) return null;
        return { kind: 'system', sender: '', avatar: '', time: metaTime, text: sysText, source, sourceFloor };
    }
    m = s.match(/^\[引用[-|]([^\]]+)\]\s*[:：]\s*(.+)$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), reply = m[2].trim();
        if (parts.length >= 6 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'quote', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[2], quoteSender: parts[3], quoteType: parts[4], quoteContent: parts.slice(5).join('|'), text: reply, source, sourceFloor }; }
        if (parts.length >= 5) { const sender = parts[0]; return { kind: 'quote', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[1], quoteSender: parts[2], quoteType: parts[3], quoteContent: parts.slice(4).join('|'), text: reply, source, sourceFloor }; }
    }
    m = s.match(/^\[语音[-|]([^\]]+)\]\s*[:：]\s*(.+)$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), text = m[2].trim();
        if (parts.length >= 4 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'voice', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', duration: parts[2], time: parts[3], text, source, sourceFloor }; }
        if (parts.length >= 3) { const sender = parts[0]; return { kind: 'voice', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', duration: parts[1], time: parts[2], text, source, sourceFloor }; }
    }
    m = s.match(/^\[转账[-|]([^\]]+)\](?:\s*[:：]\s*(.*))?$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), note = (m[2] || '').trim();
        if (parts.length >= 4 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'transfer', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', amount: parts[2], time: parts[3], note, text: note, source, sourceFloor }; }
        if (parts.length >= 3) { const sender = parts[0]; return { kind: 'transfer', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', amount: parts[1], time: parts[2], note, text: note, source, sourceFloor }; }
    }
    m = s.match(/^\[定位[-|]([^\]]+)\]\s*[:：]\s*\[([^\]]+)\](?:\s*[（(]([^）)]+)[）)])?$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim());
        const { locRegion, locTitle } = splitLocationInner(m[2].trim(), (m[3] || '').trim());
        if (parts.length >= 3 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'location', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[2], locRegion, locTitle, text: locTitle, source, sourceFloor }; }
        if (parts.length >= 2) { const sender = parts[0]; return { kind: 'location', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[1], locRegion, locTitle, text: locTitle, source, sourceFloor }; }
    }
    m = s.match(/^\[撤回[-|]([^\]]+)\](?:\s*[:：]\s*(.*))?$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), text = (m[2] || '').trim();
        if (parts.length >= 3 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'recall', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[2], text, source, sourceFloor }; }
        if (parts.length >= 2) { const sender = parts[0]; return { kind: 'recall', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[1], text, source, sourceFloor }; }
    }
    m = s.match(/^\[消息[-|]([^\]]+)\]\s*[:：]\s*(.+)$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), content = m[2].trim();
        if (parts.length >= 3 && looksLikeAvatarFile(parts[1])) {
            const sender = parts[0], time = parts.slice(2).join(' ').trim();
            return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time, text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        }
        if (parts.length >= 2) {
            const sender = parts[0], time = parts.slice(1).join(' ').trim();
            // 注意：绝不把 `sender|time` 拼在一起传给 isAppPushNotificationSystemMsg（那样会把所有含 | 的正常消息当成推送过滤掉！）
            if (source === 'story' && isAppPushNotificationSystemMsg(sender, content)) return null;
            return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time, text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        }
    }
    if (s.startsWith('[Msg|') && s.endsWith(']')) {
        const parts = s.slice(1, -1).split('|');
        if (parts.length >= 4) {
            const sender = parts[1].trim(), content = parts.slice(2, parts.length - 1).join('|').trim(), time = parts[parts.length - 1].trim();
            return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time, text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        }
    }
    return null;
}

function extractFloorCleanTextForKt(i, msg) {
    let body = String(msg?.mes || '');
    if (!body && !msg?.is_user && globalThis.STBaiBaiBook && typeof globalThis.STBaiBaiBook.getFloor === 'function') {
        try { const f = globalThis.STBaiBaiBook.getFloor(i); if (f?.body) body = f.body; } catch {}
    }
    return body.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '').trim();
}
function collectStoryFloorsForKtSync(limit = 4, maxFloor = null) {
    const ctx = getSTContext(), chat = Array.isArray(ctx?.chat) ? ctx.chat : [], results = [];
    const startIdx = (typeof maxFloor === 'number' && Number.isInteger(maxFloor) && maxFloor >= 0) ? Math.min(chat.length - 1, maxFloor) : chat.length - 1;
    const scanCap = Math.max(limit * 2, 6); let aiCount = 0;
    for (let i = startIdx; i >= 0 && aiCount < limit && results.length < scanCap; i--) {
        const msg = chat[i]; if (!msg) continue;
        const body = extractFloorCleanTextForKt(i, msg); if (!body) continue;
        const hasBubbleTag = /\[(消息|语音|引用|定位|转账|撤回|Msg)[\-|]/.test(body);
        if (msg.is_user) {
            if (!hasBubbleTag) continue;
            results.unshift({ floor: i, text: body, isUserFloor: true });
        } else if (msg.is_system) {
            // SillyTavern 隐藏楼层会标记 is_system=true；只要含聊天气泡同样照常同步，但不占未隐藏楼层配额
            if (!hasBubbleTag) continue;
            results.unshift({ floor: i, text: body, isUserFloor: false });
        } else {
            aiCount += 1;
            results.unshift({ floor: i, text: body, isUserFloor: false });
        }
    }
    return results;
}
function collectSpecificStoryFloorsForKtSync(floorIndices) {
    const chat = Array.isArray(getSTContext()?.chat) ? getSTContext().chat : [];
    const sorted = [...new Set((Array.isArray(floorIndices) ? floorIndices : []).map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < chat.length))].sort((a, b) => a - b);
    const results = [];
    for (const idx of sorted) {
        const msg = chat[idx]; if (!msg) continue;
        const body = extractFloorCleanTextForKt(idx, msg);
        if (body) results.push({ floor: idx, text: body, isUserFloor: !!msg.is_user });
    }
    return results;
}
function collectAllChatFloorsForKtPicker() {
    const ctx = getSTContext(), chat = Array.isArray(ctx?.chat) ? ctx.chat : [], userName = collectUserPersonaContext().name || ctx?.name1 || '用户', list = [];
    for (let i = chat.length - 1; i >= 0; i--) {
        const msg = chat[i]; if (!msg) continue;
        const body = extractFloorCleanTextForKt(i, msg); if (!body) continue;
        let bubbleCount = 0, firstPrev = ''; const senderSet = [];
        for (const rawLine of body.split('\n')) {
            const trimmed = rawLine.trim(); if (!trimmed || !trimmed.includes('[')) continue;
            const parsed = parseRichKakaoLine(trimmed, userName, 'story', i); if (!parsed) continue;
            bubbleCount += 1;
            if (parsed.sender && parsed.kind !== 'date' && parsed.kind !== 'system') {
                const disp = isUserSenderHost(parsed.sender, userName, parsed.avatar) ? (userName || '我') : (resolveCanonicalChar(parsed.sender).canonical || parsed.sender);
                if (disp && !senderSet.includes(disp)) senderSet.push(disp);
            }
            if (!firstPrev && parsed.kind !== 'date') {
                const txt = parsed.kind === 'voice' ? `[语音] ${parsed.text}` : parsed.kind === 'transfer' ? `[转账 ${parsed.amount}] ${parsed.note || ''}` : parsed.kind === 'location' ? `[定位] ${parsed.locTitle}` : parsed.kind === 'recall' ? `[撤回] ${parsed.text}` : String(parsed.text || '');
                const cleanedTxt = txt.replace(/╒═════|╘═════/g, '').replace(/\[bqb:([^|\]]+):([^\]]+)\]/g, '[$2]').replace(/\s+/g, ' ').trim();
                if (cleanedTxt) firstPrev = cleanedTxt.slice(0, 48);
            }
        }
        list.push({ floor: i, isUser: !!msg.is_user, isHidden: !!msg.is_system, bubbleCount, senders: senderSet.slice(0, 5), preview: firstPrev || body.replace(/\s+/g, ' ').trim().slice(0, 46) });
    }
    return list;
}
function makeStoryBubbleContentKey(msg, userName = '') {
    if (!msg) return '';
    const rawSender = msg.origSender || msg.sender || '';
    const isUser = isUserSenderHost(rawSender, userName, msg.avatar || '');
    const senderKey = isUser ? '__USER__' : (resolveCanonicalChar(rawSender).canonical || String(rawSender).trim());
    return `${msg.kind || 'text'}|${senderKey}|${String(msg.time || '').trim()}|${String(msg.text || msg.note || msg.locTitle || msg.amount || '').replace(/\s+/g, '').slice(0, 48)}`;
}
function collectLiveStoryBubbleIndex() {
    const ctx = getSTContext(), chat = ctx?.chat; if (!Array.isArray(chat)) return null;
    const userName = collectUserPersonaContext().name || ctx?.name1 || '用户', liveKeys = new Set(), liveFloorsByKey = new Map(), bb = globalThis.STBaiBaiBook;
    for (let i = 0; i < chat.length; i++) {
        const msg = chat[i]; if (!msg) continue;
        const textSources = [];
        const rawMes = String(msg.mes || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '').trim();
        if (rawMes) textSources.push(rawMes);
        if (!msg.is_user && bb && typeof bb.getFloor === 'function') {
            try { const bbBody = String(bb.getFloor(i)?.body || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '').trim(); if (bbBody && bbBody !== rawMes) textSources.push(bbBody); } catch {}
        }
        for (const body of textSources) {
            const lines = body.split('\n');
            for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
                const trimmed = lines[lineIdx].trim(); if (!trimmed || !trimmed.includes('[')) continue;
                const parsed = parseRichKakaoLine(trimmed, userName, 'story', i); if (!parsed) continue;
                const key = makeStoryBubbleContentKey(parsed, userName); if (!key) continue;
                liveKeys.add(key); if (!liveFloorsByKey.has(key)) liveFloorsByKey.set(key, []);
                liveFloorsByKey.get(key).push({ floor: i, lineIndex: lineIdx });
            }
        }
    }
    return { liveKeys, liveFloorsByKey, userName, chatLen: chat.length };
}
function pruneDeletedStoryMsgsFromKtStore(store = currentKtStore, { allowEmptyChat = false, force = false } = {}) {
    if (!store || !store.threads || typeof store.threads !== 'object') return { removed: 0, updatedFloor: 0 };
    if (!force && settings.autoPruneDeletedStoryBubbles === false) return { removed: 0, updatedFloor: 0 };
    const { chatKey } = resolveChatIdentity();
    if (!chatKey || (currentChatKey && chatKey !== currentChatKey)) return { removed: 0, updatedFloor: 0 };
    const index = collectLiveStoryBubbleIndex();
    if (!index || (index.chatLen === 0 && !allowEmptyChat)) return { removed: 0, updatedFloor: 0 };
    const { liveKeys, liveFloorsByKey, userName } = index; let removed = 0, updatedFloor = 0;
    for (const thread of Object.values(store.threads)) {
        if (!thread || !Array.isArray(thread.messages) || !thread.messages.length) continue;
        const kept = []; let removedInThread = 0;
        for (const m of thread.messages) {
            if (!m) continue;
            if (m.source !== 'story') { kept.push(m); continue; }
            const key = makeStoryBubbleContentKey(m, userName);
            if (liveKeys.has(key)) {
                const locs = liveFloorsByKey.get(key) || [];
                if (locs.length && typeof m.sourceFloor === 'number' && !locs.some(loc => loc.floor === m.sourceFloor)) { m.sourceFloor = locs[0].floor; m.lineIndex = locs[0].lineIndex; updatedFloor += 1; }
                kept.push(m);
            } else { removed += 1; removedInThread += 1; }
        }
        if (removedInThread > 0) { thread.messages = kept; if (Number(thread.unread || 0) > kept.length) thread.unread = kept.length; if (kept.length === 0) thread.unread = 0; }
    }
    if (removed > 0 && Object.values(store.threads).reduce((acc, th) => acc + Number(th?.unread || 0), 0) === 0) {
        currentSeenApps.kt = true;
        if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: true }; }
    }
    return { removed, updatedFloor };
}
function recordDeletedMessagesInStore(store, msgs, userName = '') {
    if (!store || !Array.isArray(msgs) || !msgs.length) return;
    if (!Array.isArray(store.deletedMsgSigs)) store.deletedMsgSigs = [];
    if (!Array.isArray(store.deletedStoryKeys)) store.deletedStoryKeys = [];
    const uName = userName || collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    for (const m of msgs) {
        if (!m) continue;
        if (m.sig && !store.deletedMsgSigs.includes(m.sig)) store.deletedMsgSigs.push(m.sig);
        if (m.source === 'story' && m.kind !== 'date') {
            const ckey = makeStoryBubbleContentKey(m, uName);
            if (ckey && !store.deletedStoryKeys.includes(ckey)) store.deletedStoryKeys.push(ckey);
            if (ckey && store.storyRedirects && store.storyRedirects[ckey]) delete store.storyRedirects[ckey];
        }
    }
    if (store.deletedMsgSigs.length > 3000) store.deletedMsgSigs = store.deletedMsgSigs.slice(-3000);
    if (store.deletedStoryKeys.length > 3000) store.deletedStoryKeys = store.deletedStoryKeys.slice(-3000);
}
function findExistingGroupInStoreReadOnly(store, groupName, members = []) {
    const cleanName = String(groupName || '').trim() || 'K-POP 群聊';
    const normCanon = new Set(dedupeAndNormalizeMembers(members).map(m => resolveCanonicalChar(m).canonical).filter(Boolean));
    let c = (store.contacts || []).find(x => x && x.isGroup && !x.isDuo && (x.name === cleanName || x.canonicalName === cleanName.replace(/\s+/g, '')));
    if (!c && normCanon.size >= 3) {
        c = (store.contacts || []).find(x => {
            if (!x || !x.isGroup || x.isDuo || !Array.isArray(x.members)) return false;
            const existCanon = new Set(x.members.map(m => resolveCanonicalChar(m).canonical));
            if (existCanon.size < 3) return false;
            let overlap = 0; normCanon.forEach(k => { if (existCanon.has(k)) overlap++; });
            return overlap >= 3 && overlap >= Math.max(normCanon.size, existCanon.size) - 1;
        });
    }
    return c || null;
}
function syncStoryFloorsToKtStoreDetailed(floorsList, store = currentKtStore, { forceResync = false } = {}) {
    if (!Array.isArray(floorsList) || !floorsList.length) return { added: 0, skippedDeleted: 0 };
    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    let totalAdded = 0, totalSkippedDeleted = 0;
    if (!store.storyRedirects || typeof store.storyRedirects !== 'object') store.storyRedirects = {};
    if (!Array.isArray(store.deletedStoryKeys)) store.deletedStoryKeys = [];
    if (!Array.isArray(store.deletedMsgSigs)) store.deletedMsgSigs = [];

    const allSegments = [];
    for (const fl of floorsList) {
        const rawText = String(fl?.text || ''); if (!rawText) continue;
        const lines = rawText.split('\n'); let curSeg = null, gapNarrativeLines = 0, lastNarrativeSnippet = '';
        for (let i = 0; i < lines.length; i++) {
            const trimmed = lines[i].trim(); if (!trimmed) continue;
            const parsed = parseRichKakaoLine(trimmed, userName, 'story', fl.floor);
            if (parsed) {
                parsed.lineIndex = i;
                if (curSeg && parsed.kind === 'system') {
                    const hasPriorChat = curSeg.items.some(it => it.kind !== 'date' && it.kind !== 'system');
                    const isNewChatSys = /添加.*好友|好友|친구를\s*추가|차단|屏蔽|解除屏蔽|拉黑|创建了群|邀请.*加入/i.test(parsed.text || '');
                    const priorNonUsers = new Set(curSeg.items.filter(it => it.sender && it.kind !== 'date' && it.kind !== 'system' && !isUserSenderHost(it.sender, userName, it.avatar)).map(it => resolveCanonicalChar(it.sender).canonical).filter(Boolean));
                    if (hasPriorChat && (isNewChatSys || priorNonUsers.size <= 1)) curSeg = null;
                }
                if (!curSeg) { curSeg = { floor: fl.floor, items: [], beforeContext: lastNarrativeSnippet, gapAfter: '' }; allSegments.push(curSeg); }
                curSeg.items.push(parsed); gapNarrativeLines = 0;
            } else {
                lastNarrativeSnippet = (lastNarrativeSnippet + ' ' + trimmed).slice(-360);
                if (curSeg) { curSeg.gapAfter = (curSeg.gapAfter + ' ' + trimmed).slice(-240); gapNarrativeLines += 1; if (gapNarrativeLines >= 2 || trimmed.length > 55 || /^[-*_]{3,}$/.test(trimmed)) curSeg = null; }
            }
        }
    }
    for (const seg of allSegments) {
        const nonUserSenders = [], seenCanon = new Set();
        for (const item of seg.items) {
            if (!item.sender || item.kind === 'date' || item.kind === 'system' || isUserSenderHost(item.sender, userName, item.avatar)) continue;
            const info = resolveCanonicalChar(item.sender);
            if (info.canonical && !seenCanon.has(info.canonical)) { seenCanon.add(info.canonical); nonUserSenders.push({ raw: item.sender, avatar: item.avatar, ...info }); }
        }
        seg.nonUserSenders = nonUserSenders;
    }
    const globalLiveStoryMap = new Map();
    for (const [cid, th] of Object.entries(store.threads || {})) {
        if (!th || !Array.isArray(th.messages)) continue;
        for (const em of th.messages) { if (!em || em.kind === 'date') continue; const ck = makeStoryBubbleContentKey(em, userName); if (ck && !globalLiveStoryMap.has(ck)) globalLiveStoryMap.set(ck, cid); }
    }
    const deletedStoryKeySet = new Set(store.deletedStoryKeys), deletedSigSet = new Set(store.deletedMsgSigs);
    let lastSingleContactId = '';
    for (let sIdx = 0; sIdx < allSegments.length; sIdx++) {
        const seg = allSegments[sIdx], nonUserSenders = seg.nonUserSenders || [];
        let fallbackPlan = null;
        if (nonUserSenders.length === 1) {
            const p = nonUserSenders[0];
            const existingSingle = findSingleContactInStore(store, p.raw);
            const predictedId = existingSingle ? existingSingle.id : `single:${p.canonical}`;
            fallbackPlan = { type: 'single', predictedId, existing: existingSingle, raw: p.raw, avatar: p.avatar };
            lastSingleContactId = predictedId;
        } else if (nonUserSenders.length === 2 && !seg.items.some(it => it.sender && isUserSenderHost(it.sender, userName, it.avatar)) && !(/群聊|聊天群|微信群|大群|단체방|단톡방|단톡/.test(seg.beforeContext || '') && !/私聊|个人|单独/.test(seg.beforeContext || ''))) {
            const pairSorted = [...nonUserSenders].sort((a, b) => a.canonical.localeCompare(b.canonical, 'zh-Hans-CN'));
            const predictedId = `duo:${pairSorted[0].canonical}__${pairSorted[1].canonical}`;
            fallbackPlan = { type: 'duo', predictedId, existing: (store.contacts || []).find(x => x && x.id === predictedId) || null, members: nonUserSenders.map(x => x.display) };
        } else if (nonUserSenders.length >= 2) {
            const gName = nonUserSenders.slice(0, 3).map(x => x.canonical).join('·') + (nonUserSenders.length > 3 ? '等' : '') + ' 群聊';
            const members = nonUserSenders.map(x => x.display), existing = findExistingGroupInStoreReadOnly(store, gName, members);
            fallbackPlan = { type: 'group', predictedId: existing ? existing.id : '', existing, gName, members };
        } else {
            let matchedChar = null;
            for (const item of seg.items) { if (item.kind === 'quote' && item.quoteSender && !isUserSenderHost(item.quoteSender, userName)) { const qInfo = resolveCanonicalChar(item.quoteSender); if (qInfo.canonical) { matchedChar = { display: qInfo.display, avatar: '', canonical: qInfo.canonical }; break; } } }
            // 优先看紧随其后的下一段是不是对方回复（防止用户发消息时正文里提到第三者名字如“俞永镇理事”被误归给第三者）
            if (!matchedChar && sIdx + 1 < allSegments.length) {
                const nextSeg = allSegments[sIdx + 1];
                if (nextSeg && nextSeg.nonUserSenders.length === 1 && (nextSeg.floor - seg.floor) <= 2) {
                    const gapMention = findLastMentionedCharacter(seg.gapAfter || '', store, userName), nextPartner = nextSeg.nonUserSenders[0];
                    if (!gapMention || gapMention.canonical === nextPartner.canonical) matchedChar = { display: nextPartner.raw, avatar: nextPartner.avatar, canonical: nextPartner.canonical };
                }
            }
            if (!matchedChar && seg.beforeContext) matchedChar = findLastMentionedCharacter(seg.beforeContext, store, userName);
            if (!matchedChar) matchedChar = findLastMentionedCharacter(seg.items.map(it => [it.text, it.note, it.locTitle].filter(Boolean).join(' ')).join(' '), store, userName);
            if (matchedChar) {
                const existingMatched = findSingleContactInStore(store, matchedChar.display);
                const predictedId = existingMatched ? existingMatched.id : `single:${matchedChar.canonical}`;
                fallbackPlan = { type: 'single', predictedId, existing: existingMatched, raw: matchedChar.display, avatar: matchedChar.avatar };
                lastSingleContactId = predictedId;
            } else if (lastSingleContactId) {
                const existing = (store.contacts || []).find(x => x && x.id === lastSingleContactId) || null;
                if (existing) fallbackPlan = { type: 'existing', predictedId: existing.id, existing };
            }
        }
        const redirectedBuckets = new Map(), fallbackItems = [];
        const fallbackThreadSigs = fallbackPlan?.existing ? new Set((store.threads?.[fallbackPlan.existing.id]?.messages || []).map(m => m.sig || makeMsgSig(fallbackPlan.existing.id, m))) : new Set();
        for (const item of seg.items) {
            if (!item) continue;
            const ckey = item.kind !== 'date' ? makeStoryBubbleContentKey(item, userName) : '';
            if (ckey) {
                const redirectedId = store.storyRedirects[ckey];
                if (redirectedId && (store.contacts || []).some(c => c && c.id === redirectedId)) {
                    if (!globalLiveStoryMap.has(ckey) || globalLiveStoryMap.get(ckey) !== redirectedId) { if (!redirectedBuckets.has(redirectedId)) redirectedBuckets.set(redirectedId, []); redirectedBuckets.get(redirectedId).push(item); }
                    continue;
                }
                if (globalLiveStoryMap.has(ckey)) continue;
                if (deletedStoryKeySet.has(ckey)) {
                    if (forceResync) { deletedStoryKeySet.delete(ckey); store.deletedStoryKeys = store.deletedStoryKeys.filter(k => k !== ckey); }
                    else { totalSkippedDeleted += 1; continue; }
                }
            }
            if (!fallbackPlan) continue;
            if (fallbackPlan.predictedId) {
                const predSig = makeMsgSig(fallbackPlan.predictedId, item);
                if (fallbackThreadSigs.has(predSig)) continue;
                if (!forceResync && deletedSigSet.has(predSig)) { totalSkippedDeleted += 1; continue; }
            }
            fallbackItems.push(item);
        }
        for (const [dstId, itemsForDst] of redirectedBuckets.entries()) {
            const res = appendMessagesToKtThreadDetailed(store, dstId, itemsForDst, { markUnread: true, skipDeleted: !forceResync, forceResync });
            totalAdded += res.added; totalSkippedDeleted += res.skippedDeleted;
            if (res.added > 0) itemsForDst.forEach(it => { if (it.kind !== 'date') { const ck = makeStoryBubbleContentKey(it, userName); if (ck) globalLiveStoryMap.set(ck, dstId); } });
        }
        if (fallbackPlan && fallbackItems.length > 0 && (fallbackItems.some(it => it.kind !== 'date') || fallbackPlan.existing)) {
            let targetContact = fallbackPlan.existing || null;
            if (!targetContact) {
                if (fallbackPlan.type === 'single') targetContact = ensureSingleContactInStore(store, fallbackPlan.raw, fallbackPlan.avatar);
                else if (fallbackPlan.type === 'duo') targetContact = ensureDuoContactInStore(store, '', fallbackPlan.members, '');
                else if (fallbackPlan.type === 'group') targetContact = ensureGroupContactInStore(store, fallbackPlan.gName, fallbackPlan.members);
            }
            if (targetContact) {
                const res = appendMessagesToKtThreadDetailed(store, targetContact.id, fallbackItems, { markUnread: true, skipDeleted: !forceResync, forceResync });
                totalAdded += res.added; totalSkippedDeleted += res.skippedDeleted;
                if (res.added > 0) fallbackItems.forEach(it => { if (it.kind !== 'date') { const ck = makeStoryBubbleContentKey(it, userName); if (ck) globalLiveStoryMap.set(ck, targetContact.id); } });
            }
        }
    }
    return { added: totalAdded, skippedDeleted: totalSkippedDeleted };
}
function syncStoryFloorsToKtStore(floorsList, store = currentKtStore, opts = {}) { return syncStoryFloorsToKtStoreDetailed(floorsList, store, opts).added; }
function normalizeLegacyKtMessageObj(m, userName) {
    if (!m) return null;
    if (m.kind) return m;
    const sender = String(m.sender ?? m.n ?? '').trim();
    return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: String(m.time ?? m.t ?? '').trim(), text: sanitizeKakaoStickerHost(String(m.text ?? m.m ?? '').trim()), source: 'ai', sourceFloor: null };
}
function mergeGeneratedKtChatsIntoStore(ktChats, store = currentKtStore) {
    if (!Array.isArray(ktChats) || !ktChats.length) return 0;
    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    let totalAdded = 0;
    for (const chat of ktChats) {
        const msgs = (Array.isArray(chat.messages) ? chat.messages : []).map(m => normalizeLegacyKtMessageObj(m, userName)).filter(Boolean);
        if (!msgs.length) continue;
        let hasUserSender = false; const nonUserSet = new Map();
        msgs.forEach(m => {
            if (!m.sender || m.kind === 'date' || m.kind === 'system') return;
            if (isUserSenderHost(m.sender, userName, m.avatar)) { hasUserSender = true; return; }
            const info = resolveCanonicalChar(m.sender);
            if (info.canonical && !nonUserSet.has(info.canonical)) nonUserSet.set(info.canonical, { raw: m.sender, avatar: m.avatar, ...info });
        });
        const countHint = normalizeNameUnicode(chat.count || ''), chatNameStr = normalizeNameUnicode(chat.name || '');
        const senderDisplays = Array.from(nonUserSet.values()).map(x => x.display);
        const declaredCount = extractDeclaredGroupCount(countHint, chat.sub || '');

        const isExplicitSingleTag = /^(?:单人|1对1|1v1|私聊|个人|2人?)$/i.test(countHint) && !/↔|&/.test(chatNameStr);
        const isRealGroupRoomName = /(?:群聊|聊天群|群$|大群|小群|团聊|工作群|단체방|단톡방|단톡|실시간방|중계방|모임|방$)/.test(chatNameStr);
        const isExplicitDuoTag = /双人|1v1|duo|窥屏|二人|两人/i.test(countHint) || /↔|&/.test(chatNameStr);
        const isExplicitGroupTag = !isExplicitSingleTag && (/群|group/i.test(countHint) || declaredCount >= 3 || isRealGroupRoomName);
        const matchesExistingBigGroup = store.contacts.some(x => x && x.isGroup && !x.isDuo && (Number(x.totalCount || 0) >= 3 || (x.members || []).length >= 3) && (x.name === chatNameStr || x.canonicalName === chatNameStr.replace(/\s+/g, '')));

        // 仅在可能是群聊或双人私聊时才从 chat.sub 提取成员（绝不把单人好友的状态签名拆成群成员！）
        const shouldParseSubMembers = isExplicitGroupTag || isExplicitDuoTag || matchesExistingBigGroup || nonUserSet.size >= 2;
        const parsedSub = shouldParseSubMembers ? extractCleanMembersFromSub(chat.sub || '', userName) : { members: [], subHasUser: false };
        const subMembersClean = parsedSub.members;
        const combinedNonUser = dedupeAndNormalizeMembers([...senderDisplays, ...subMembersClean]);

        const isSingleChat = (isExplicitSingleTag && nonUserSet.size <= 1) || (hasUserSender && nonUserSet.size === 1 && !isExplicitGroupTag && !matchesExistingBigGroup && declaredCount < 3);
        const isDuoChat = !isSingleChat && !hasUserSender && !matchesExistingBigGroup && declaredCount < 3 && !isRealGroupRoomName && (combinedNonUser.length === 2 || (isExplicitDuoTag && nonUserSet.size === 2));
        const isGroupChat = !isSingleChat && !isDuoChat && (isExplicitGroupTag || declaredCount >= 3 || nonUserSet.size >= 3 || (hasUserSender && nonUserSet.size >= 2) || (nonUserSet.size >= 2 && subMembersClean.length >= 3));

        let target = null;
        if (isDuoChat) {
            target = ensureDuoContactInStore(store, chatNameStr, senderDisplays.length === 2 ? senderDisplays : combinedNonUser.slice(0, 2), chat.sub || '');
        } else if (isGroupChat) {
            const baseMembers = dedupeAndNormalizeMembers([...senderDisplays, ...subMembersClean]);
            const includeUser = hasUserSender || parsedSub.subHasUser;
            target = ensureGroupContactInStore(store, chatNameStr, includeUser ? [userName, ...baseMembers] : baseMembers, chat.sub || '', declaredCount);
        } else {
            const firstOther = Array.from(nonUserSet.values())[0];
            target = ensureSingleContactInStore(store, (firstOther && firstOther.raw) || chatNameStr, firstOther?.avatar || '', chat.sub || '');
        }
        if (target) totalAdded += appendMessagesToKtThread(store, target.id, msgs, { markUnread: true, skipDeleted: false });
    }
    return totalAdded;
}
function buildPersistentKtPromptContext(store = currentKtStore) {
    const contacts = Array.isArray(store?.contacts) ? store.contacts : [];
    if (!contacts.length) return '';
    const active = contacts.map(c => ({ c, msgs: store.threads?.[c.id]?.messages || [] })).sort((a, b) => (b.c.updatedAt || 0) - (a.c.updatedAt || 0)).slice(0, 6);
    const uName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    const lines = ['【KakaoTalk 现有持久联系人、群聊与最新记录（系统已自动同步正文气泡；请紧接着最新消息往下续写新对话，严禁复读下面已经发过的原话！）】'];
    active.forEach(({ c, msgs }, idx) => {
        const userInGroup = c.isGroup && (c.members || []).some(m => isUserSenderHost(m, uName));
        const userGroupNote = c.isGroup ? (userInGroup ? `；${uName}（{{user}}）也在本群内，可自然与 TA 互动` : `；注意：${uName}（{{user}}）不在本群成员列表中`) : '';
        const grpCntNote = (c.isGroup && Number(c.totalCount) > (c.members || []).length) ? `全群共 ${c.totalCount} 人，重要活跃成员：` : '群成员：';
        const removedNote = (c.isGroup && Array.isArray(c.removedMembers) && c.removedMembers.length) ? `；严禁在本群发言（已移出）：${c.removedMembers.join('、')}` : '';
        const tag = c.isDuo ? `双人私聊（仅 ${(c.members || []).join(' 与 ')} 两人的私聊，无 {{user}}）` : (c.isGroup ? `群聊（${grpCntNote}${(c.members || []).join('、') || c.sub || ''}，请以这些成员为主自然互动发言${userGroupNote}${removedNote}）` : '单人');
        const recent = msgs.slice(-5).map(m => {
            const body = m.kind === 'voice' ? `[语音 ${m.duration}] ${m.text}` : m.kind === 'transfer' ? `[转账 ${m.amount}] ${m.note}` : m.kind === 'location' ? `[定位] ${m.locTitle}` : m.kind === 'recall' ? `[撤回] ${m.text}` : String(m.text || '').replace(/\[bqb:[^\]]+\]/g, '[表情包]');
            return `  ${m.sender || m.kind}: ${body.slice(0, 65)}`;
        }).join('\n');
        lines.push(`${idx + 1}. ${c.name} | 类型：${tag}\n${recent || '  （暂无记录）'}`);
    });
    return lines.join('\n');
}
async function ensureChatSynced(forceReload = false) {
    const { chatKey } = resolveChatIdentity();
    if (!chatKey) return;
    if (ensureSyncInFlight) {
        if (!forceReload && ensureSyncInFlight.chatKey === chatKey) return await ensureSyncInFlight.promise;
        try { await ensureSyncInFlight.promise; } catch {}
    }
    if (!forceReload && chatKey === currentChatKey && loadedChatKey === chatKey) return;

    const jobPromise = (async () => {
        const rec = await readChatRecord(chatKey);
        currentChatKey = chatKey; loadedChatKey = chatKey;
        currentPhoneData = rec.phoneData; currentHistoryIndex = rec.historyIndex;
        currentRounds = rec.rounds || []; currentKtStore = rec.ktStore || emptyKtStore();
        if (!currentKtStore.storyRedirects || typeof currentKtStore.storyRedirects !== 'object') currentKtStore.storyRedirects = {};
        if (!Array.isArray(currentKtStore.deletedStoryKeys)) currentKtStore.deletedStoryKeys = [];
        currentSeenApps = { ...emptySeenApps(), ...(rec.seenApps || {}) };
        roundCursor = -1;

        let migratedOld = 0;
        if ((currentKtStore.contacts || []).length === 0 && (currentRounds.length > 0 || (currentPhoneData.kt_chats || []).length > 0)) {
            for (const r of currentRounds) { if (Array.isArray(r?.data?.kt_chats) && r.data.kt_chats.length) migratedOld += mergeGeneratedKtChatsIntoStore(r.data.kt_chats, currentKtStore); }
            if (Array.isArray(currentPhoneData?.kt_chats) && currentPhoneData.kt_chats.length) migratedOld += mergeGeneratedKtChatsIntoStore(currentPhoneData.kt_chats, currentKtStore);
            Object.values(currentKtStore.threads || {}).forEach(th => { if (th) th.unread = 0; });
        }
        let addedFromStory = 0;
        if (settings.autoSyncStoryToKt !== false) {
            addedFromStory = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
            if (addedFromStory > 0) {
                currentSeenApps.kt = false;
                if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; }
            }
        }
        const contactsHealed = sanitizeKtStoreContacts(currentKtStore), floorsFixed = ensureRoundFloorsAssigned();
        if (migratedOld > 0 || addedFromStory > 0 || contactsHealed || floorsFixed) {
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        }
        syncStateToIframe();
    })();
    ensureSyncInFlight = { chatKey, promise: jobPromise };
    try { await jobPromise; } finally { if (ensureSyncInFlight && ensureSyncInFlight.promise === jobPromise) ensureSyncInFlight = null; }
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
    if (wantKkt) { const persistKt = buildPersistentKtPromptContext(currentKtStore); if (persistKt) sections.push(persistKt); }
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

function formatHttpErrorPreview(rawText, status, statusText) {
    const t = String(rawText || '').trim();
    if (!t) return statusText || '请求失败';
    if (/<!DOCTYPE html|<html/i.test(t)) {
        const titleMatch = t.match(/<title>([^<]+)<\/title>/i);
        const title = titleMatch ? titleMatch[1].trim() : '';
        if (status === 524 || /524/.test(title)) {
            return `Cloudflare 524 超时（${title || '源站响应超过 100 秒'}）`;
        }
        return title ? `${title}` : `服务器返回 HTML 错误页 (HTTP ${status})`;
    }
    return t.slice(0, 200);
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
                if (chunk?.error) {
                    sseError = typeof chunk.error === 'string'
                        ? chunk.error
                        : (chunk.error.message || JSON.stringify(chunk.error));
                }
                const choice = chunk?.choices?.[0];
                if (choice?.finish_reason) lastFinishReason = choice.finish_reason;
                const deltaText =
                    choice?.delta?.content ??
                    choice?.message?.content ??
                    chunk?.delta?.text ??
                    chunk?.candidates?.[0]?.content?.parts?.[0]?.text ??
                    '';
                if (deltaText) combined += deltaText;
            } catch {}
        }
        if (combined.trim()) return combined;
        if (sseError) throw new Error(`反代返回错误：${sseError}`);
        if (lastFinishReason) throw new Error(`流式返回内容为空（finish_reason: ${lastFinishReason}），请检查模型或触发拦截情况`);
    }

    let data = null;
    try {
        data = JSON.parse(trimmed);
    } catch {
        if (trimmed.includes('<s26_ultra>')) return trimmed;
        throw new Error(`无法解析接口响应：${formatHttpErrorPreview(trimmed, 200, '')}`);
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
        throw new Error(`模型返回内容为空${hint}。请将最大输出设为 16384~65536 或更换模型后重试`);
    }
    return String(content);
}

async function readAIResponseSmart(resp, { expectStream = true } = {}) {
    const contentType = String(resp.headers?.get?.('content-type') || '').toLowerCase();
    const shouldReadStream = !!(resp.body && typeof resp.body.getReader === 'function' && (expectStream || contentType.includes('text/event-stream')));

    if (!shouldReadStream) {
        const rawText = await resp.text().catch(() => '');
        return extractTextFromAIResponse(rawText);
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseBuffer = '';
    let rawAccum = '';
    let combined = '';
    let reasoningChars = 0;
    let sawSseData = false;
    let lastFinishReason = '';
    let sseError = '';
    let lastNotifyTs = 0;

    const notifyProgress = (force = false) => {
        if (!isGenerating) return;
        const now = Date.now();
        if (!force && now - lastNotifyTs < 450) return;
        lastNotifyTs = now;
        if (combined.length > 0) {
            postToIframe({
                type: 'STREAM_PROGRESS',
                text: `⚡ 流式接收中...（已收 ${combined.length} 字）`,
                pillText: `流式 ${combined.length}字`
            });
        } else if (reasoningChars > 0) {
            postToIframe({
                type: 'STREAM_PROGRESS',
                text: `🧠 模型思考中...（已思考 ${reasoningChars} 字）`,
                pillText: `思考中...`
            });
        }
    };

    const processLine = (rawLine) => {
        const line = String(rawLine || '').trim();
        if (!line || line.startsWith(':')) return;
        if (!line.startsWith('data:')) return;
        sawSseData = true;
        const payloadStr = line.slice(5).trim();
        if (!payloadStr || payloadStr === '[DONE]') return;
        try {
            const chunk = JSON.parse(payloadStr);
            if (chunk?.error) {
                sseError = typeof chunk.error === 'string'
                    ? chunk.error
                    : (chunk.error.message || JSON.stringify(chunk.error));
            }
            const choice = chunk?.choices?.[0];
            if (choice?.finish_reason) lastFinishReason = choice.finish_reason;
            const reasoningDelta =
                choice?.delta?.reasoning_content ??
                choice?.delta?.reasoning ??
                chunk?.delta?.thinking ??
                '';
            if (reasoningDelta) reasoningChars += String(reasoningDelta).length;

            const deltaText =
                choice?.delta?.content ??
                choice?.message?.content ??
                chunk?.delta?.text ??
                chunk?.candidates?.[0]?.content?.parts?.[0]?.text ??
                '';
            if (deltaText) combined += String(deltaText);
            notifyProgress(false);
        } catch {}
    };

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const textChunk = decoder.decode(value, { stream: true });
        rawAccum += textChunk;
        sseBuffer += textChunk;
        const parts = sseBuffer.split(/\r?\n/);
        sseBuffer = parts.pop() || '';
        for (const l of parts) processLine(l);
    }
    const tail = decoder.decode();
    if (tail) {
        rawAccum += tail;
        sseBuffer += tail;
    }
    if (sseBuffer.trim()) processLine(sseBuffer);

    if (sawSseData) {
        if (combined.trim()) return combined;
        if (sseError) throw new Error(`反代流式错误：${sseError}`);
        if (lastFinishReason) throw new Error(`流式返回内容为空（finish_reason: ${lastFinishReason}），可能触发敏感词过滤或模型异常`);
    }
    // 兼容服务端忽略 stream:true 直接返回非流式 JSON / 纯文本的情况
    return extractTextFromAIResponse(rawAccum);
}

async function callSecondaryFollowST(messages, customMaxTokens) {
    const ctx = getSTContext();
    if (!ctx) throw new Error('未获取到 SillyTavern 上下文');
    if (!settings.model) throw new Error('请先选择或填写要使用的副模型名称');

    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };

    const useStream = settings.enableStream !== false;
    const oai = ctx.chatCompletionSettings || {};
    const body = {
        messages,
        model: settings.model,
        temperature: Number(settings.temperature) || 0.85,
        max_tokens: safeMaxTokens(customMaxTokens),
        stream: useStream,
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

    if (!resp.ok) {
        const rawText = await resp.text().catch(() => '');
        throw new Error(`酒馆接口 HTTP ${resp.status}: ${formatHttpErrorPreview(rawText, resp.status, resp.statusText)}`);
    }
    return await readAIResponseSmart(resp, { expectStream: useStream });
}

function resolveProxyBaseCandidates(baseUrl) {
    const clean = String(baseUrl || '')
        .trim()
        .replace(/\/+$/, '')
        .replace(/\/chat\/completions$/i, '')
        .replace(/\/models$/i, '');
    if (!clean) return [];
    if (/\/v\d+(?:beta\d*)?(?:\/openai)?$/i.test(clean)) {
        return [clean];
    }
    return [clean + '/v1', clean];
}

function getSTBackendHeaders() {
    const ctx = getSTContext();
    return (ctx && typeof ctx.getRequestHeaders === 'function')
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };
}

async function callSecondaryViaSTProxy(messages, customMaxTokens, baseUrl, apiKey, model) {
    const candidates = resolveProxyBaseCandidates(baseUrl);
    if (!candidates.length) throw new Error('未填写 API Base URL');
    const headers = getSTBackendHeaders();
    const keyStr = String(apiKey || '').trim();
    const temp = Number(settings.temperature) || 0.85;
    const maxTok = safeMaxTokens(customMaxTokens);
    const useStream = settings.enableStream !== false;

    const attempts = [];
    for (const base of candidates) {
        attempts.push({
            messages,
            model,
            temperature: temp,
            max_tokens: maxTok,
            stream: useStream,
            chat_completion_source: 'openai',
            reverse_proxy: base,
            proxy_password: keyStr
        });
        attempts.push({
            messages,
            model,
            temperature: temp,
            max_tokens: maxTok,
            stream: useStream,
            chat_completion_source: 'custom',
            custom_url: base,
            custom_include_headers: keyStr ? JSON.stringify({ Authorization: `Bearer ${keyStr}` }) : ''
        });
    }

    let lastErr = null;
    for (const body of attempts) {
        try {
            const resp = await fetch('/api/backends/chat-completions/generate', {
                method: 'POST',
                headers,
                body: JSON.stringify(body)
            });
            if (!resp.ok) {
                const rawText = await resp.text().catch(() => '');
                lastErr = new Error(`酒馆后端转发 HTTP ${resp.status}: ${formatHttpErrorPreview(rawText, resp.status, resp.statusText)}`);
                continue;
            }
            return await readAIResponseSmart(resp, { expectStream: useStream });
        } catch (e) {
            lastErr = e;
            // 若已连通服务端但属于内容审核拦截，无需重复发起二次请求
            if (/content_filter|sensitive words|prohibited/i.test(String(e?.message || ''))) {
                throw e;
            }
        }
    }
    throw lastErr || new Error('酒馆后端转发请求失败');
}

async function callSecondaryBrowserFetch(messages, customMaxTokens, baseUrl, apiKey, model) {
    const url = resolveChatCompletionsUrl(baseUrl);
    if (!url) throw new Error('未填写 API Base URL');
    const useStream = settings.enableStream !== false;
    const reqHeaders = { 'Content-Type': 'application/json' };
    if (String(apiKey || '').trim()) {
        reqHeaders['Authorization'] = `Bearer ${String(apiKey).trim()}`;
    }
    const resp = await fetch(url, {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify({
            model,
            messages,
            temperature: Number(settings.temperature) || 0.85,
            max_tokens: safeMaxTokens(customMaxTokens),
            stream: useStream
        })
    });

    if (!resp.ok) {
        const rawText = await resp.text().catch(() => '');
        throw new Error(`HTTP ${resp.status}: ${formatHttpErrorPreview(rawText, resp.status, resp.statusText)}`);
    }
    return await readAIResponseSmart(resp, { expectStream: useStream });
}

async function callSecondaryDirectOpenAI(messages, customMaxTokens) {
    if (!settings.baseUrl) throw new Error('未填写 API Base URL');
    if (!settings.model) throw new Error('未选择或填写模型名称');

    const preferProxy = settings.useStProxy !== false;
    if (preferProxy) {
        try {
            return await callSecondaryViaSTProxy(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
        } catch (proxyErr) {
            if (/content_filter|sensitive words|prohibited/i.test(String(proxyErr?.message || ''))) {
                throw proxyErr;
            }
            try {
                return await callSecondaryBrowserFetch(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
            } catch {
                throw proxyErr;
            }
        }
    }

    try {
        return await callSecondaryBrowserFetch(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
    } catch (directErr) {
        const msg = String(directErr?.message || directErr || '');
        if (/failed to fetch|networkerror|load failed|cors/i.test(msg)) {
            return await callSecondaryViaSTProxy(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
        }
        throw directErr;
    }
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
    const KO_REGION_DICT_HOST = {
        '서울': '首尔', '서울시': '首尔市', '서울특별시': '首尔特别市',
        '강남구': '江南区', '서초구': '瑞草区', '용산구': '龙山区', '종로구': '钟路区',
        '중구': '中区', '마포구': '麻浦区', '송파구': '松坡区', '성북구': '城北区',
        '영등포구': '永登浦区', '성동구': '城东区', '광진구': '广津区', '서대문구': '西大门区',
        '청담동': '清潭洞', '압구정동': '狎鸥亭洞', '압구정': '狎鸥亭', '신사동': '新沙洞',
        '논현동': '论岘洞', '삼성동': '三成洞', '역삼동': '驿三洞', '도곡동': '道谷洞',
        '대치동': '大峙洞', '한남동': '汉南洞', '이태원': '梨泰院', '이태원동': '梨泰院洞',
        '성수동': '圣水洞', '성수': '圣水', '합정동': '合井洞', '상암동': '上岩洞', '상암': '上岩',
        '여의도': '汝矣岛', '여의도동': '汝矣岛洞', '명동': '明洞', '홍대': '弘大',
        '잠실': '蚕室', '잠실동': '蚕室洞', '고척동': '高尺洞', '반포동': '盘浦洞',
        '부산': '釜山', '인천': '仁川', '제주': '济州', '제주도': '济州岛',
        '경기도': '京畿道', '분당': '盆唐', '판교': '板桥',
        '도쿄': '东京', '오사카': '大阪', '미국': '美国', '로스앤젤레스': '洛杉矶', '뉴욕': '纽约'
    };
    const quickTransRegion = (rawReg) => {
        const s = String(rawReg || '').trim();
        if (!s || !needsChineseTranslation(s)) return s;
        const toks = s.split(/[-·,\s]+/).map(x => x.trim()).filter(Boolean);
        const mapped = toks.map(tk => KO_REGION_DICT_HOST[tk] || '');
        return (toks.length && mapped.every(Boolean)) ? `${s}（${mapped.join('-')}）` : s;
    };

    ktChats.forEach((chat, cIdx) => {
        (chat?.messages || []).forEach((msg, mIdx) => {
            if (!msg || msg.kind === 'date') return;
            if (msg.kind === 'location') {
                if (msg.locRegion) {
                    msg.locRegion = quickTransRegion(msg.locRegion);
                    if (needsChineseTranslation(msg.locRegion)) tasks.push({ cIdx, mIdx, field: 'locRegion', orig: String(msg.locRegion).trim() });
                }
                const lt = String(msg.locTitle || msg.text || '').trim();
                if (lt && needsChineseTranslation(lt)) tasks.push({ cIdx, mIdx, field: 'locTitle', orig: lt });
                return;
            }
            const raw = String(msg.text ?? msg.m ?? '');
            if (!raw || (raw.includes('╒═════') && raw.includes('╘═════'))) return;
            const parts = [];
            let last = 0, m;
            tokenRegex.lastIndex = 0;
            while ((m = tokenRegex.exec(raw)) !== null) {
                if (m.index > last) parts.push({ type: 'text', value: raw.slice(last, m.index) });
                parts.push({ type: 'emoji', value: m[0] });
                last = m.index + m[0].length;
            }
            if (last < raw.length) parts.push({ type: 'text', value: raw.slice(last) });
            parts.forEach((part, pIdx) => {
                if (part.type === 'text' && needsChineseTranslation(part.value)) {
                    tasks.push({ cIdx, mIdx, field: 'text', pIdx, parts, orig: part.value.trim() });
                }
            });
        });
    });

    if (tasks.length === 0) return;
    const batch = tasks.slice(0, 20);
    const listText = batch.map((t, idx) => `${idx + 1}. ${t.orig}`).join('\n');
    try {
        const repairPrompt = `以下是几条遗漏了中文翻译的 KakaoTalk 聊天外语原文或地点名。请按自然口语化的韩式语感逐条补写中文翻译（保留 ㅋㅋ/ㅎㅎ/ㅠㅠ 等语气词，常用称呼如 오빠:欧巴 / 형:哥 / 언니:欧尼 / 누나:努娜 / 야:呀 / 대박:大发）。\n严格只按编号逐行输出中文翻译，格式为 \`编号|中文翻译\`，不要输出外语原文、不要加括号、不要输出任何解释文字：\n\n${listText}`;
        const raw = await callSecondaryAI([
            { role: 'system', content: '你是专业的韩娱聊天双语翻译助手，只按要求输出 `编号|中文翻译`。' },
            { role: 'user', content: repairPrompt }
        ], 4096);
        const cleaned = String(raw || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').trim();
        const transMap = new Map();
        cleaned.split('\n').forEach(line => {
            const m = line.trim().match(/^(\d+)\s*[|｜:：.、]\s*(.+)$/);
            if (m) {
                const idx = parseInt(m[1], 10) - 1;
                const cn = m[2].trim().replace(/^[（(]|[）)]$/g, '').trim();
                if (idx >= 0 && idx < batch.length && cn) transMap.set(idx, cn);
            }
        });
        const touchedMsgs = new Map();
        batch.forEach((task, idx) => {
            const cn = transMap.get(idx);
            if (!cn) return;
            const targetMsg = ktChats[task.cIdx]?.messages?.[task.mIdx];
            if (!targetMsg) return;
            if (task.field === 'locTitle') { targetMsg.locTitle = `${task.orig}（${cn}）`; targetMsg.text = targetMsg.locTitle; }
            else if (task.field === 'locRegion') { targetMsg.locRegion = `${task.orig}（${cn}）`; }
            else if (task.parts) { task.parts[task.pIdx].value = `${task.orig}（${cn}）`; touchedMsgs.set(`${task.cIdx}_${task.mIdx}`, task); }
        });
        touchedMsgs.forEach(task => {
            const targetMsg = ktChats[task.cIdx]?.messages?.[task.mIdx];
            if (targetMsg && task.parts) {
                const joined = task.parts.map(p => p.value).join('');
                targetMsg.text = joined; targetMsg.m = joined;
                if (targetMsg.kind === 'transfer') targetMsg.note = joined;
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

    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    const parsed = emptyPhoneData();
    const presentModules = new Set();
    let currentApp = null;
    let currentKtChat = null;
    const rawLines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const lines = [];
    for (let idx = 0; idx < rawLines.length; idx++) {
        let cur = rawLines[idx];
        const isRichLine = /^\[(消息|语音|引用|定位|转账|撤回|系统|日期)([\-|\]]|$)/.test(cur);
        if (!isRichLine && cur.startsWith('[') && !cur.endsWith(']') && !/^\[(Theqoo|KakaoTalk|Pann|Instagram|Twitter|TikTok|YouTube)\]/i.test(cur)) {
            while (idx + 1 < rawLines.length && !cur.endsWith(']')) {
                const nxt = rawLines[idx + 1];
                if (/^\[(CalendarWidget\||Theqoo\]|KakaoTalk\]|Pann\]|Instagram\]|Twitter\]|TikTok\]|YouTube\]|Post\||Chat\||Msg\||Feed\||Tweet\||Video\||消息|语音|引用|定位|转账|撤回|系统|日期)/i.test(nxt)) break;
                cur += ' ' + nxt; idx += 1;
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

        if (currentApp === 'kt') {
            if (line.startsWith('[Chat|') && line.endsWith(']')) {
                const parts = line.slice(1, -1).split('|');
                currentKtChat = { name: parts[1] || 'Chat', count: parts[2] || '', sub: parts[3] || '', messages: [] };
                parsed.kt_chats.push(currentKtChat);
                continue;
            }
            const richMsg = parseRichKakaoLine(line, userName, 'ai', null);
            if (richMsg) {
                if (!currentKtChat) { currentKtChat = { name: richMsg.sender || 'Chat', count: '单人', sub: '', messages: [] }; parsed.kt_chats.push(currentKtChat); }
                currentKtChat.messages.push(richMsg);
                continue;
            }
        }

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
        const persona = getEffectiveUserPersonaContext();
        const userName = persona.name || ctx?.name1 || '用户';
        const charName = ctx?.name2 || '主角';

        // 确定本次生成的目标楼层与时间线参考点：
        // - 只要指定了 targetFloor 且早于最新楼层（或处于旧轮次重生成/重roll），严格回溯至该楼层，绝不注入后续楼层
        const latestFloorNow = getLatestAiFloorIndex();
        const hasExplicitFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;
        const effectiveFloor = hasExplicitFloor ? targetFloor : latestFloorNow;
        const isRewind = hasExplicitFloor && (latestFloorNow === null || effectiveFloor < latestFloorNow);

        const recentFloors = collectRecentNovelFloors(Number(settings.recentFloors) || 2, isRewind ? effectiveFloor : null);
        pruneDeletedStoryMsgsFromKtStore(currentKtStore);
        if (settings.autoSyncStoryToKt !== false) syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), isRewind ? effectiveFloor : null), currentKtStore);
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

        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const userPrompt = [
            taskInstruction.trim(), directionBlock.trim(), personaBlock, bbMem.textBlock, continuity,
            `【近期小说正文（作为本轮手机内容直接依据）】\n${recentNovelText}`, customBlocks.tailText
        ].filter(Boolean).join('\n\n====================\n\n');
        const rawReply = await callSecondaryAI([
            { role: 'system', content: [customBlocks.headText, baseRule].filter(Boolean).join('\n\n') },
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

        const updatedBadgeKeys = new Set();
        for (const key of targetKeys) {
            if (key === 'calendar' && parsed.calendar?.date) baseDataForMerge.calendar = parsed.calendar;
            else if (key === 'kt' && parsed.kt_chats.length > 0) { const ktAdded = mergeGeneratedKtChatsIntoStore(parsed.kt_chats, currentKtStore); baseDataForMerge.kt_chats = parsed.kt_chats; if (ktAdded > 0) updatedBadgeKeys.add('kt'); }
            else if (Array.isArray(parsed[key]) && parsed[key].length > 0) { baseDataForMerge[key] = parsed[key]; if (['tq', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(key)) updatedBadgeKeys.add(key); }
        }
        let nextSeenApps;
        if (mode === 'all') nextSeenApps = { ...emptySeenApps(), ...((targetInsertIdx > 0 && currentRounds[targetInsertIdx - 1]?.seenApps) || currentSeenApps || {}) };
        else if (mode === 'reroll' && replaceIndex >= 0 && currentRounds[replaceIndex]) nextSeenApps = { ...emptySeenApps(), ...(currentRounds[replaceIndex].seenApps || currentSeenApps || {}) };
        else nextSeenApps = { ...emptySeenApps(), ...(currentSeenApps || {}) };
        updatedBadgeKeys.forEach(k => { nextSeenApps[k] = false; });
        currentPhoneData = baseDataForMerge; currentSeenApps = nextSeenApps;

        if (mode === 'all') {
            const newEntry = { savedAt: Date.now(), sourceFloor: typeof resolvedSourceFloor === 'number' ? resolvedSourceFloor : null, data: JSON.parse(JSON.stringify(currentPhoneData)), seenApps: { ...currentSeenApps } };
            let insertedAt = findChronologicalInsertIndex(currentRounds, newEntry.sourceFloor);
            currentRounds.splice(insertedAt, 0, newEntry);
            while (currentRounds.length > 8) { if (insertedAt === 0) currentRounds.splice(1, 1); else { currentRounds.shift(); insertedAt -= 1; } }
            roundCursor = insertedAt === currentRounds.length - 1 ? -1 : insertedAt;
        } else if (mode === 'reroll' && replaceIndex >= 0 && currentRounds[replaceIndex]) {
            currentRounds[replaceIndex] = { savedAt: Date.now(), sourceFloor: typeof resolvedSourceFloor === 'number' ? resolvedSourceFloor : currentRounds[replaceIndex].sourceFloor ?? null, data: JSON.parse(JSON.stringify(currentPhoneData)), seenApps: { ...currentSeenApps } };
            roundCursor = replaceIndex === currentRounds.length - 1 ? -1 : replaceIndex;
        } else if (currentRounds.length > 0) {
            const idx = roundCursor >= 0 ? roundCursor : currentRounds.length - 1;
            if (currentRounds[idx]) { currentRounds[idx].data = JSON.parse(JSON.stringify(currentPhoneData)); currentRounds[idx].seenApps = { ...currentSeenApps }; if (typeof resolvedSourceFloor === 'number') currentRounds[idx].sourceFloor = resolvedSourceFloor; }
        }
        currentHistoryIndex = { recentTopics: rebuildRecentTopicsFromRounds(currentRounds) };
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);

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

// --- KKT 双发送键互动引擎（仅本地保存，绝不注入酒馆正文） & 单对话续写 ---
function buildUserKtMsgObject(msgPayload, userName, fallbackTime = '') {
    const p = msgPayload && typeof msgPayload === 'object' ? msgPayload : {};
    const kind = p.kind || 'text', time = String(p.time || fallbackTime || '').trim();
    const base = { kind, sender: userName, avatar: '__USER__', time, read: false, source: 'user', sourceFloor: null };
    if (kind === 'voice') return { ...base, duration: String(p.duration || "5''").trim(), text: String(p.text || '').trim() };
    if (kind === 'location') { const locTitle = String(p.locTitle || p.text || '').trim(); return { ...base, locRegion: String(p.locRegion || '').trim(), locTitle, text: locTitle }; }
    if (kind === 'transfer') { const note = String(p.note ?? p.text ?? '').trim(); return { ...base, amount: String(p.amount || '').trim(), note, text: note }; }
    if (kind === 'quote') return { ...base, quoteSender: String(p.quoteSender || '').trim(), quoteType: String(p.quoteType || '文字').trim(), quoteContent: String(p.quoteContent || '').trim(), text: String(p.text || '').trim() };
    return { ...base, text: String(p.text || '').trim() };
}
function formatKtMsgForAiPrompt(m) {
    if (!m) return '';
    if (m.kind === 'voice') return `[语音|${m.sender}|${m.duration}|${m.time}]（语音内容）：${m.text}`;
    if (m.kind === 'transfer') return `[转账|${m.sender}|${m.amount}|${m.time}]（转账金额：${m.amount}${m.note ? '，备注：' + m.note : ''}）`;
    if (m.kind === 'location') return `[定位|${m.sender}|${m.time}]（分享定位：${m.locRegion ? m.locRegion + '-' : ''}${m.locTitle}）`;
    if (m.kind === 'recall') return `[撤回|${m.sender}|${m.time}]（已撤回原话：${m.text}）`;
    if (m.kind === 'quote') return `[引用|${m.sender}|${m.time}|${m.quoteSender}|${m.quoteType}|${m.quoteContent}]：${m.text}`;
    if (m.kind === 'system') return `[系统|${m.time}]：${m.text}`;
    if (m.kind === 'date') return `[日期]: ${m.text}`;
    const raw = String(m.text || '');
    if (raw.includes('╒═════') && raw.includes('╘═════')) return `[Msg|${m.sender}|[发送了照片，画面内容：${raw.replace(/╒═════|╘═════/g, '').trim()}]|${m.time}]`;
    return `[Msg|${m.sender}|${raw.replace(/\[bqb:([^|\]]+):([^\]]+)\]/g, '[$2（表情包）]')}|${m.time}]`;
}
function splitCombinedTextAndStickerMsgs(msgs) {
    const out = [], tokenRe = /\[bqb:([^|\]]+):([^\]]+)\]/g;
    for (const m of (Array.isArray(msgs) ? msgs : [])) {
        if (!m || m.kind !== 'text') { if (m) out.push(m); continue; }
        const raw = String(m.text || ''); if (!raw.includes('[bqb:')) { out.push(m); continue; }
        const parts = []; let last = 0, match; tokenRe.lastIndex = 0;
        while ((match = tokenRe.exec(raw)) !== null) { if (match.index > last) { const seg = raw.slice(last, match.index).trim(); if (seg) parts.push(seg); } parts.push(match[0]); last = match.index + match[0].length; }
        if (last < raw.length) { const seg = raw.slice(last).trim(); if (seg) parts.push(seg); }
        if (parts.length <= 1) out.push(m); else parts.forEach(p => out.push({ ...m, id: undefined, sig: undefined, text: p }));
    }
    return out;
}
async function appendUserStageMessage(contactId, msgPayload, fallbackTime = '') {
    await ensureChatSynced();
    const contact = (currentKtStore.contacts || []).find(c => c.id === contactId); if (!contact) return null;
    const userName = getEffectiveUserPersonaContext().name || getSTContext()?.name1 || '我';
    const userMsg = buildUserKtMsgObject(msgPayload, userName, fallbackTime);
    if (userMsg.kind === 'text' && !userMsg.text) return null;
    if (contact.isGroup && !contact.isDuo) {
        if (!(contact.members || []).some(m => isUserSenderHost(m, userName))) { contact.members = [userName, ...(contact.members || [])]; contact.sub = contact.members.join('、'); }
        if (Array.isArray(contact.removedMembers)) contact.removedMembers = contact.removedMembers.filter(r => !isUserSenderHost(r, userName));
    }
    appendMessagesToKtThread(currentKtStore, contactId, [userMsg], { markUnread: false, skipDeleted: false });
    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
    syncStateToIframe();
    return { contact, userName, userMsg };
}
async function handleKakaoStageMessage({ contactId, msgPayload, timeStr }) { await appendUserStageMessage(contactId, msgPayload, timeStr); }
async function handleKakaoTriggerReply({ contactId, pendingText = '', pendingPayload = null, timeStr = '' }) {
    await ensureChatSynced();
    const contact = (currentKtStore.contacts || []).find(c => c.id === contactId); if (!contact) return;
    if (pendingPayload) await appendUserStageMessage(contactId, pendingPayload, timeStr);
    else if (String(pendingText || '').trim()) await appendUserStageMessage(contactId, { kind: 'text', text: String(pendingText).trim(), time: timeStr }, timeStr);
    if (!isApiReady()) { postToIframe({ type: 'KT_TOAST', text: '⚠️ 消息已上屏，但尚未配置副 API 无法触发回复' }); return; }
    if (isGenerating) return;
    isGenerating = true; regenTarget = 'kt_reply'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'kt_reply' });
    try {
        const ctx = getSTContext(), persona = getEffectiveUserPersonaContext(), userName = persona.name || ctx?.name1 || '我', charName = ctx?.name2 || '主角';
        const baseRule = getActiveRuleContent().replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
        const allMsgs = currentKtStore.threads?.[contactId]?.messages || [], userBurst = [];
        for (let i = allMsgs.length - 1; i >= 0; i--) {
            const m = allMsgs[i]; if (!m) break;
            if (m.kind === 'date' || m.kind === 'system') continue;
            if (m.source === 'user' || isUserSenderHost(m.sender, userName, m.avatar)) userBurst.unshift(m); else break;
        }
        const recentHistory = allMsgs.slice(-18).map(formatKtMsgForAiPrompt).filter(Boolean).join('\n');
        const userBurstText = userBurst.length ? userBurst.map(formatKtMsgForAiPrompt).join('\n') : '（请承接上方最新记录自然回复）';
        const latestFloors = collectRecentNovelFloors(1, null);
        const storyRef = latestFloors.length ? `\n【当前故事背景参考（最新正文节选）】\n${latestFloors[0].text.slice(-1500)}\n` : '';
        const personaHint = (settings.injectUserPersona !== false && persona.description) ? `\n【当前用户（${userName}）人设参考（遵守非全知边界）】\n${persona.description.slice(0, 1400)}\n` : '';
        const removedBan = (contact.isGroup && Array.isArray(contact.removedMembers) && contact.removedMembers.length) ? `；注意：${contact.removedMembers.join('、')} 已移出本群，严禁发言` : '';
        const chatDesc = contact.isGroup
            ? (Number(contact.totalCount) > (contact.members || []).length ? `K-POP 大型群聊「${contact.name}」（全群共 ${contact.totalCount} 人，重要活跃成员：${(contact.members || []).join('、') || contact.sub}${removedBan}；请由 1~3 位相关群成员自然互动回复）` : `K-POP 群聊「${contact.name}」（群成员：${(contact.members || []).join('、') || contact.sub}${removedBan}；请由 1~3 位群成员自然回应）`)
            : `单人私聊对象「${contact.name}」（${contact.sub || 'KakaoTalk 好友'}）`;
        const prompt = `你正在扮演 KakaoTalk ${chatDesc} 中的角色。${personaHint}${storyRef}
用户（${userName}）刚刚连续发来了以下消息（请务必仔细阅读其中的文字、照片画面描述、语音内容、定位地点、转账金额备注、引用对象与表情包含义，并全部自然回应）：
${userBurstText}

【回复硬性规则（极其重要！）】
1. **多条短消息拆分（绝不发一长段文字！）**：模拟真实韩国艺人/好友 KakaoTalk 聊天习惯，必须将回复自然拆成 **2~5 条简短、口语化的独立消息行**（**最少 2 条、最多绝对不超过 5 条**；每条只说 1~2 句短话，严禁把所有话挤进一个长气泡！）。
2. **禁止代替用户发言**：绝对不要替 ${userName}（我）发消息。
3. **双语与富媒体格式**：严格遵守系统提示词的韩式口语风格、\`韩文原文（中文翻译）\` 双语格式与表情包白名单（无需写头像文件名）：
   - 普通消息：\`[Msg|发送人|韩文原文（中文翻译）|时间]\`
   - 表情包（可选 0~1 个，算在总条数 ≤ 5 内，单独占一行）：\`[Msg|发送人|[bqb:图片ID:表情描述]|时间]\`
   - 也支持语音 \`[语音|发送人|时长|时间]：内容\`、照片 \`[Msg|发送人|╒═════ 画面描述 ╘═════|时间]\`、定位 \`[定位|发送人|时间]：[서울-성수동（首尔-圣水洞）-地点（中文）]\`、转账、引用回复等。
4. 只输出这 2~5 条消息行，严禁输出任何解释、序号或多余文字。

【本对话最近聊天记录】
${recentHistory}`;
        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const raw = await callSecondaryAI([{ role: 'system', content: [customBlocks.headText, baseRule].filter(Boolean).join('\n\n') }, { role: 'user', content: [prompt, customBlocks.tailText].filter(Boolean).join('\n\n') }], 4096);
        const cleaned = String(raw || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<\/?s26_ultra>/gi, '').trim();
        const rawParsed = [];
        for (const line of cleaned.split('\n')) {
            const parsed = parseRichKakaoLine(line, userName, 'ai', null);
            if (!parsed || (parsed.sender && isUserSenderHost(parsed.sender, userName, parsed.avatar))) continue;
            rawParsed.push(parsed);
        }
        const finalMsgs = splitCombinedTextAndStickerMsgs(rawParsed).slice(0, 5);
        if (finalMsgs.length > 0) { await repairMissingKakaoTranslations([{ messages: finalMsgs }]); appendMessagesToKtThread(currentKtStore, contactId, finalMsgs, { markUnread: false, skipDeleted: false }); }
        else throw new Error('对方回复解析为空，请重试');
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        isGenerating = false; regenTarget = null; updateOrbVisualState(); syncStateToIframe();
    } catch (err) {
        console.warn('[S26-Phone] KKT 回复失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
    }
}
async function handleKakaoSendMessage({ contactId, text, timeStr }) { await handleKakaoTriggerReply({ contactId, pendingText: text, timeStr }); }
async function handleKakaoGenerateSingleChat({ contactId, direction = '' }) {
    if (isGenerating) return;
    await ensureChatSynced();
    const contact = (currentKtStore.contacts || []).find(c => c.id === contactId); if (!contact) return;
    if (!isApiReady()) { postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '请先在设置中配置副 API 接口与模型！' }); return; }
    isGenerating = true; regenTarget = 'kt_single'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'kt_single' });
    try {
        const ctx = getSTContext(), persona = getEffectiveUserPersonaContext(), userName = persona.name || ctx?.name1 || '用户', charName = ctx?.name2 || '主角';
        const recentFloors = collectRecentNovelFloors(Number(settings.recentFloors) || 2, null);
        pruneDeletedStoryMsgsFromKtStore(currentKtStore);
        if (settings.autoSyncStoryToKt !== false) syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
        const bbMem = collectBaiBaiBookMemory(null, recentFloors.length > 0 ? recentFloors[0].floor : null);
        const recentHistory = (currentKtStore.threads?.[contactId]?.messages || []).slice(-18).map(formatKtMsgForAiPrompt).filter(Boolean).join('\n');
        const baseRule = getActiveRuleContent().replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
        const chatScope = contact.isDuo
            ? `双人私聊「${contact.name}」（仅限 ${(contact.members || []).join(' 与 ')} 两人之间的 1 对 1 窥屏私聊，${userName} 不在此对话中！请只输出这两人的来回消息，不要让 ${userName} 或其他群成员发言）`
            : (contact.isGroup
                ? (() => {
                    const ban = (Array.isArray(contact.removedMembers) && contact.removedMembers.length) ? `；注意：${contact.removedMembers.join('、')} 已移出本群，严禁让其发言` : '';
                    const userNote = (contact.members || []).some(m => isUserSenderHost(m, userName)) ? `；${userName} 也在本群中，可自然互动` : `；注意：${userName} 不在本群中（窥屏视角），不要让 ${userName} 发言`;
                    return Number(contact.totalCount) > (contact.members || []).length
                        ? `大型群聊「${contact.name}」（全群共 ${contact.totalCount} 人，重要活跃角色：${(contact.members || []).join('、') || contact.sub || 'K-POP 艺人'}；主要围绕这些重要角色自然互动${userNote}${ban}）`
                        : `群聊「${contact.name}」（群成员：${(contact.members || []).join('、') || contact.sub || 'K-POP 艺人'}；请让以上群成员自然参与发言${userNote}${ban}）`;
                })()
                : `单人私聊「${contact.name}」（${contact.sub || 'K-POP 好友'}）`);
        const recentNovelText = recentFloors.length ? recentFloors.map(f => `[第 ${f.floor} 楼正文]\n${f.text}`).join('\n\n---\n\n') : '（当前暂无小说正文，请根据韩娱 K-POP 背景自然续写）';
        const personaBlock = (settings.injectUserPersona !== false && persona.description) ? `【当前用户（${userName}）人设描述】\n${persona.description.slice(0, 1800)}` : '';
        const userPrompt = [
            `【本次任务：仅为 KakaoTalk ${chatScope} 单独续写 6~14 条新聊天记录】`,
            `1. 只输出这个聊天的消息行（禁止输出 Theqoo/Pann/Ins/X/TikTok/YouTube/日历 等其他 App，禁止输出解释文字）。`,
            `2. 必须紧接着下方【当前已有聊天记录】的结尾继续往下聊，**严禁重复已经说过的话或刚同步的正文原话**！`,
            `3. 可自然穿插普通消息 \`[Msg|发送人|韩文（中文）|时间]\`、表情包（文字与 \`[bqb:图片ID:描述]\` 拆成连续两条）、以及语音 \`[语音|发送人|时长|时间]：内容\`、引用、图片 \`╒═════ 描述 ╘═════\`、定位（附中文翻译）、转账、撤回等。`,
            direction ? `4. 用户指定本段聊天剧情方向：${direction}` : '',
            personaBlock, bbMem.textBlock,
            `【当前已有聊天记录（请接着往下续写，不要重复）】\n${recentHistory || '（暂无历史记录，请自然开启对话）'}`,
            `【近期小说正文参考】\n${recentNovelText}`
        ].filter(Boolean).join('\n\n====================\n\n');
        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const raw = await callSecondaryAI([{ role: 'system', content: [customBlocks.headText, baseRule].filter(Boolean).join('\n\n') }, { role: 'user', content: [userPrompt, customBlocks.tailText].filter(Boolean).join('\n\n====================\n\n') }], 8192);
        const cleaned = String(raw || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').trim();
        const addedMsgs = [];
        for (const line of cleaned.split('\n')) { const parsed = parseRichKakaoLine(line, userName, 'ai', null); if (parsed) addedMsgs.push(parsed); }
        if (addedMsgs.length === 0) throw new Error('未能解析出有效聊天消息，请检查模型输出或重试');
        await repairMissingKakaoTranslations([{ messages: addedMsgs }]);
        appendMessagesToKtThread(currentKtStore, contactId, addedMsgs, { markUnread: false, skipDeleted: false });
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        isGenerating = false; regenTarget = null; updateOrbVisualState(); syncStateToIframe();
    } catch (err) {
        console.error('[S26-Phone] 单独生成 KKT 失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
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

async function fetchModelsViaSTProxy(baseUrl, apiKey) {
    const candidates = resolveProxyBaseCandidates(baseUrl);
    if (!candidates.length) return { models: [], error: '请先填写 API Base URL' };
    const headers = getSTBackendHeaders();
    const keyStr = String(apiKey || '').trim();
    const attempts = [];
    for (const base of candidates) {
        attempts.push({
            chat_completion_source: 'openai',
            reverse_proxy: base,
            proxy_password: keyStr
        });
        attempts.push({
            chat_completion_source: 'custom',
            custom_url: base,
            custom_include_headers: keyStr ? JSON.stringify({ Authorization: `Bearer ${keyStr}` }) : ''
        });
    }

    let lastErr = '';
    for (const body of attempts) {
        try {
            const res = await fetch('/api/backends/chat-completions/status', {
                method: 'POST',
                headers,
                body: JSON.stringify(body)
            });
            if (!res.ok) {
                lastErr = `酒馆转发 HTTP ${res.status}`;
                continue;
            }
            const data = await res.json();
            const arr = Array.isArray(data?.models)
                ? data.models
                : Array.isArray(data?.data)
                    ? data.data
                    : Array.isArray(data)
                        ? data
                        : [];
            const models = [...new Set(arr.map(item => typeof item === 'string' ? item : (item?.id || item?.name)).filter(Boolean))].sort();
            if (models.length > 0) {
                return { models, error: '' };
            }
            lastErr = '接口返回模型列表为空';
        } catch (e) {
            lastErr = e?.message || String(e);
        }
    }
    return { models: [], error: lastErr || '酒馆后端转发拉取模型失败' };
}

async function fetchModelsViaBrowserDirect(baseUrl, apiKey) {
    const urls = resolveModelsUrls(baseUrl);
    if (!urls.length) return { models: [], error: '请先填写 API Base URL' };
    const keyStr = String(apiKey || '').trim();
    let lastErr = '';
    for (const url of urls) {
        try {
            const res = await fetch(url, {
                headers: keyStr ? { 'Authorization': `Bearer ${keyStr}` } : {}
            });
            if (!res.ok) {
                lastErr = `HTTP ${res.status}`;
                continue;
            }
            const data = await res.json();
            const arr = Array.isArray(data?.data)
                ? data.data
                : Array.isArray(data?.models)
                    ? data.models
                    : Array.isArray(data)
                        ? data
                        : [];
            const models = [...new Set(arr.map(item => typeof item === 'string' ? item : (item?.id || item?.name)).filter(Boolean))].sort();
            if (models.length > 0) {
                return { models, error: '' };
            }
            lastErr = '接口返回模型列表为空';
        } catch (e) {
            lastErr = e?.message || String(e);
        }
    }
    return { models: [], error: lastErr || '无法拉取模型，请手动输入模型名' };
}

async function handleFetchModels({ apiMode, useStProxy, baseUrl, apiKey }) {
    if (apiMode === 'st_follow') {
        await handleFetchModelsFollowST();
        return;
    }
    if (!String(baseUrl || '').trim()) {
        postToIframe({ type: 'MODELS_RESULT', error: '请先填写 API Base URL' });
        return;
    }

    const preferProxy = typeof useStProxy === 'boolean' ? useStProxy : (settings.useStProxy !== false);
    const first = preferProxy
        ? await fetchModelsViaSTProxy(baseUrl, apiKey)
        : await fetchModelsViaBrowserDirect(baseUrl, apiKey);
    if (first.models.length > 0) {
        postToIframe({ type: 'MODELS_RESULT', models: first.models });
        return;
    }

    const second = preferProxy
        ? await fetchModelsViaBrowserDirect(baseUrl, apiKey)
        : await fetchModelsViaSTProxy(baseUrl, apiKey);
    if (second.models.length > 0) {
        postToIframe({ type: 'MODELS_RESULT', models: second.models });
        return;
    }

    postToIframe({ type: 'MODELS_RESULT', error: first.error || second.error || '无法拉取模型，请手动输入模型名' });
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
    const ctx = getSTContext(), { chatLabel } = resolveChatIdentity(), bbStatus = collectBaiBaiBookStatus(), persona = collectUserPersonaContext();
    const aiFloors = collectRecentAiFloorList(25), latestAiFloor = aiFloors.length > 0 ? aiFloors[aiFloors.length - 1].floor : null, oldRoundFlag = isViewingOldRound();
    let currentFloor = null;
    if (currentRounds.length > 0) { const idx = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1); const f = currentRounds[idx]?.sourceFloor; currentFloor = typeof f === 'number' ? f : (oldRoundFlag ? null : latestAiFloor); }
    postToIframe({
        type: 'SYNC_STATE', settings, assets: globalAssets, builtinStickers: BUILTIN_STICKERS, defaultRule: DEFAULT_PROMPT_RULE,
        phoneData: currentPhoneData, ktStore: currentKtStore, seenApps: currentSeenApps,
        modalOpen: !!document.getElementById('s26-phone-modal')?.classList.contains('open'),
        userName: persona.name || ctx?.name1 || '我', charName: ctx?.name2 || '',
        memoryInfo: { chatLabel, personaName: persona.name, personaLength: persona.charCount, stPersonaDescription: persona.description || '', baibaiReady: bbStatus.ready, baibaiApiVersion: bbStatus.apiVersion, coverageText: bbStatus.coverageText },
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
        case 'S26_KT_SEND': await handleKakaoSendMessage(msg); break;
        case 'S26_KT_STAGE_MSG': await handleKakaoStageMessage(msg); break;
        case 'S26_KT_TRIGGER_REPLY': await handleKakaoTriggerReply(msg); break;
        case 'S26_KT_GENERATE_CHAT': await handleKakaoGenerateSingleChat(msg); break;
        case 'S26_KT_LIST_STORY_FLOORS': { await ensureChatSynced(); postToIframe({ type: 'KT_STORY_FLOORS_LIST', floors: collectAllChatFloorsForKtPicker() }); break; }
        case 'S26_KT_RECOVER_FROM_ROUNDS': {
            await ensureChatSynced(); let recovered = 0; const roundsList = Array.isArray(currentRounds) ? currentRounds : [];
            for (const r of roundsList) { if (Array.isArray(r?.data?.kt_chats) && r.data.kt_chats.length > 0) recovered += mergeGeneratedKtChatsIntoStore(r.data.kt_chats, currentKtStore); }
            if (Array.isArray(currentPhoneData?.kt_chats) && currentPhoneData.kt_chats.length > 0) recovered += mergeGeneratedKtChatsIntoStore(currentPhoneData.kt_chats, currentKtStore);
            const healed = sanitizeKtStoreContacts(currentKtStore);
            if (recovered > 0 || healed) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            postToIframe({ type: 'BACKUP_RESULT', text: recovered > 0 ? `✅ 已从 ${roundsList.length} 轮历史存档中成功补回 ${recovered} 条自动生成的 KKT 消息！` : `✓ 已检查全部 ${roundsList.length} 轮历史存档，其中的 KKT 自动生成消息均已在当前列表中，无遗漏。` });
            break;
        }
        case 'S26_EXPORT_CHAT_BACKUP': {
            await ensureChatSynced(); const { chatLabel } = resolveChatIdentity();
            const safeName = String(chatLabel || 's26_kpop').replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g, '_').slice(0, 32), dateStr = new Date().toISOString().slice(0, 10);
            const backupObj = { backupFormat: 's26-kpop-chat-backup-v1', exportedAt: new Date().toISOString(), chatKey: currentChatKey, chatLabel, phoneData: currentPhoneData, historyIndex: currentHistoryIndex, rounds: currentRounds, ktStore: currentKtStore, seenApps: currentSeenApps };
            const msgTotal = Object.values(currentKtStore?.threads || {}).reduce((s, t) => s + (t?.messages?.length || 0), 0);
            postToIframe({ type: 'BACKUP_RESULT', downloadJson: JSON.stringify(backupObj, null, 2), filename: `S26KpopPhone_${safeName}_${dateStr}.json`, text: `✅ 备份已导出（含 ${currentRounds.length} 轮存档、${(currentKtStore.contacts || []).length} 个联系人/群聊、共 ${msgTotal} 条 KKT 消息）。` });
            break;
        }
        case 'S26_IMPORT_CHAT_BACKUP': {
            await ensureChatSynced(); const b = msg.backup; if (!b || typeof b !== 'object') break;
            if (b.phoneData && typeof b.phoneData === 'object') currentPhoneData = { ...emptyPhoneData(), ...b.phoneData };
            if (b.historyIndex && typeof b.historyIndex === 'object') currentHistoryIndex = b.historyIndex;
            if (Array.isArray(b.rounds)) currentRounds = b.rounds;
            if (b.ktStore && typeof b.ktStore === 'object') currentKtStore = { contacts: Array.isArray(b.ktStore.contacts) ? b.ktStore.contacts : [], threads: (b.ktStore.threads && typeof b.ktStore.threads === 'object') ? b.ktStore.threads : {}, deletedMsgSigs: Array.isArray(b.ktStore.deletedMsgSigs) ? b.ktStore.deletedMsgSigs : [], deletedStoryKeys: Array.isArray(b.ktStore.deletedStoryKeys) ? b.ktStore.deletedStoryKeys : [], storyRedirects: (b.ktStore.storyRedirects && typeof b.ktStore.storyRedirects === 'object') ? b.ktStore.storyRedirects : {} };
            if (b.seenApps && typeof b.seenApps === 'object') currentSeenApps = { ...emptySeenApps(), ...b.seenApps };
            roundCursor = -1; loadedChatKey = currentChatKey;
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps, { allowUnloaded: true });
            syncStateToIframe();
            const msgTotal = Object.values(currentKtStore?.threads || {}).reduce((s, t) => s + (t?.messages?.length || 0), 0);
            postToIframe({ type: 'BACKUP_RESULT', text: `✅ 存档恢复成功！已还原 ${currentRounds.length} 轮历史存档与 ${msgTotal} 条 KKT 消息。` });
            break;
        }
        case 'S26_KT_PRUNE_DELETED_STORY': {
            await ensureChatSynced();
            const { removed, updatedFloor } = pruneDeletedStoryMsgsFromKtStore(currentKtStore, { allowEmptyChat: false, force: true });
            if (removed > 0 || updatedFloor > 0) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            postToIframe({ type: 'KT_PRUNE_RESULT', removed, text: removed > 0 ? `✅ 已精准清理 ${removed} 条来自已删/换页正文楼层的残留气泡（小手机手发与副API消息未受影响）！` : '✓ 核对完成：当前 KKT 中的正文气泡均存在于酒馆正文，无废楼层残留。' });
            break;
        }
        case 'S26_KT_SYNC_STORY': {
            await ensureChatSynced();
            const forceResync = !!msg.forceResync, hasExplicitSelection = Array.isArray(msg.selectedFloors) && msg.selectedFloors.length > 0;
            const { removed: prunedCnt, updatedFloor: prunedMoved } = pruneDeletedStoryMsgsFromKtStore(currentKtStore);
            const syncFloors = hasExplicitSelection ? collectSpecificStoryFloorsForKtSync(msg.selectedFloors) : collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 6), null);
            const { added, skippedDeleted } = syncStoryFloorsToKtStoreDetailed(syncFloors, currentKtStore, { forceResync });
            const healed = sanitizeKtStoreContacts(currentKtStore);
            if (added > 0 || prunedCnt > 0 || prunedMoved > 0 || healed) await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            const floorDesc = hasExplicitSelection ? `所选 ${syncFloors.length} 层楼` : '正文', cleanSuffix = prunedCnt > 0 ? `，同时清理 ${prunedCnt} 条已删楼层气泡` : '';
            postToIframe({ type: 'KT_TOAST', btnText: added > 0 ? `✅ +${added}条` : (prunedCnt > 0 ? `🧹 -${prunedCnt}条` : '✓ 已最新'), text: added > 0 ? `✅ 已从${floorDesc}同步 ${added} 条消息到 KKT${cleanSuffix}` : (prunedCnt > 0 ? `🧹 已自动清理 ${prunedCnt} 条已删楼层的残留气泡` : `✓ ${floorDesc}消息均已同步，无新增`), askForceResync: (!forceResync && added === 0 && skippedDeleted > 0), skippedDeleted });
            break;
        }
        case 'S26_KT_MARK_READ': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th) { th.unread = 0; await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); }
            break;
        }
        case 'S26_KT_TRANSLATE_LOCATION': {
            await ensureChatSynced();
            const targetMsg = (currentKtStore.threads?.[msg.contactId]?.messages || []).find(m => m && m.id === msg.msgId && m.kind === 'location');
            if (!targetMsg) break;
            const rawTitle = String(targetMsg.locTitle || targetMsg.text || '').trim(), rawRegion = String(targetMsg.locRegion || '').trim(), itemsToTrans = [];
            if (rawTitle && !targetMsg.locTitleCn && needsChineseTranslation(rawTitle)) itemsToTrans.push({ field: 'locTitleCn', orig: rawTitle });
            if (rawRegion && !targetMsg.locRegionCn && needsChineseTranslation(rawRegion)) itemsToTrans.push({ field: 'locRegionCn', orig: rawRegion });
            if (itemsToTrans.length > 0 && isApiReady()) {
                try {
                    const raw = await callSecondaryAI([{ role: 'system', content: '你是专业的韩语地名/地址中文翻译助手，只按 `编号|中文地名` 逐行输出，不要输出原文、括号或多余解释。' }, { role: 'user', content: `请将以下韩国地点/区域名称准确自然地翻译成中文，严格按 \`编号|中文翻译\` 逐行输出：\n\n${itemsToTrans.map((it, idx) => `${idx + 1}. ${it.orig}`).join('\n')}` }], 1024);
                    String(raw || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').trim().split('\n').forEach(line => {
                        const mm = line.trim().match(/^(\d+)\s*[|｜:：.、]\s*(.+)$/); if (!mm) return;
                        const idx = parseInt(mm[1], 10) - 1, cn = mm[2].trim().replace(/^[（(]|[）)]$/g, '').trim();
                        if (idx >= 0 && idx < itemsToTrans.length && cn) targetMsg[itemsToTrans[idx].field] = cn;
                    });
                    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                    syncStateToIframe();
                } catch (e) { console.warn('[S26-Phone] 翻译定位卡片失败:', e); postToIframe({ type: 'KT_TOAST', text: '❌ 定位翻译失败，请检查副 API 连接' }); syncStateToIframe(); }
            } else if (!isApiReady()) { postToIframe({ type: 'KT_TOAST', text: '⚠️ 请先在「⚙️ 设置」配置副 API 后再点翻译' }); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_DELETE_MSG': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th && Array.isArray(th.messages)) {
                const target = th.messages.find(m => m.id === msg.msgId); if (target) recordDeletedMessagesInStore(currentKtStore, [target]);
                th.messages = th.messages.filter(m => m.id !== msg.msgId);
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            }
            break;
        }
        case 'S26_KT_DELETE_MSGS': {
            const th = currentKtStore.threads?.[msg.contactId], idSet = new Set(Array.isArray(msg.msgIds) ? msg.msgIds : []);
            if (th && Array.isArray(th.messages) && idSet.size > 0) {
                recordDeletedMessagesInStore(currentKtStore, th.messages.filter(m => m && idSet.has(m.id)));
                th.messages = th.messages.filter(m => !idSet.has(m.id));
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            }
            break;
        }
        case 'S26_KT_MOVE_MSGS': {
            const srcId = msg.sourceContactId; let dstId = msg.targetContactId;
            const idSet = new Set(Array.isArray(msg.msgIds) ? msg.msgIds : []), srcTh = currentKtStore.threads?.[srcId];
            if (!srcTh || !Array.isArray(srcTh.messages) || idSet.size === 0) break;
            if (!dstId && msg.createNew && (msg.createNew.name || (msg.createNew.isDuo && Array.isArray(msg.createNew.members) && msg.createNew.members.length >= 2))) {
                const created = msg.createNew.isDuo ? ensureDuoContactInStore(currentKtStore, msg.createNew.name || '', msg.createNew.members || [], msg.createNew.sub || '') : (msg.createNew.isGroup ? ensureGroupContactInStore(currentKtStore, msg.createNew.name, msg.createNew.members || [], msg.createNew.sub || '') : ensureSingleContactInStore(currentKtStore, msg.createNew.name, '', msg.createNew.sub || ''));
                if (created) dstId = created.id;
            }
            if (!dstId || dstId === srcId) break;
            const dstContact = (currentKtStore.contacts || []).find(c => c.id === dstId); if (!dstContact) break;
            const toMove = srcTh.messages.filter(m => idSet.has(m.id)); if (!toMove.length) break;
            const userNameForMove = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            if (!Array.isArray(currentKtStore.deletedMsgSigs)) currentKtStore.deletedMsgSigs = [];
            if (!currentKtStore.storyRedirects || typeof currentKtStore.storyRedirects !== 'object') currentKtStore.storyRedirects = {};
            const movedPrepared = toMove.map(m => {
                const oldSig = m.sig || makeMsgSig(srcId, m);
                if (oldSig && !currentKtStore.deletedMsgSigs.includes(oldSig)) currentKtStore.deletedMsgSigs.push(oldSig);
                const ckey = makeStoryBubbleContentKey(m, userNameForMove);
                if (ckey && m.source === 'story') { currentKtStore.storyRedirects[ckey] = dstId; if (Array.isArray(currentKtStore.deletedStoryKeys)) currentKtStore.deletedStoryKeys = currentKtStore.deletedStoryKeys.filter(k => k !== ckey); }
                const clone = { ...m, manuallyMoved: true }; clone.sig = makeMsgSig(dstId, clone); return clone;
            });
            if (currentKtStore.deletedMsgSigs.length > 3000) currentKtStore.deletedMsgSigs = currentKtStore.deletedMsgSigs.slice(-3000);
            srcTh.messages = srcTh.messages.filter(m => !idSet.has(m.id));
            const { added } = appendMessagesToKtThreadDetailed(currentKtStore, dstId, movedPrepared, { markUnread: false, skipDeleted: false, forceResync: true });
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将 ${added || toMove.length} 条消息移至「${dstContact.name}」` });
            break;
        }
        case 'S26_KT_CLEAR_THREAD': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th && Array.isArray(th.messages)) { recordDeletedMessagesInStore(currentKtStore, th.messages); th.messages = []; th.unread = 0; await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_DELETE_CONTACT': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th && Array.isArray(th.messages)) recordDeletedMessagesInStore(currentKtStore, th.messages);
            currentKtStore.contacts = (currentKtStore.contacts || []).filter(c => c.id !== msg.contactId);
            if (currentKtStore.threads) delete currentKtStore.threads[msg.contactId];
            if (currentKtStore.storyRedirects && typeof currentKtStore.storyRedirects === 'object') { for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) { if (v === msg.contactId) delete currentKtStore.storyRedirects[k]; } }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        }
        case 'S26_KT_DELETE_CONTACTS': {
            await ensureChatSynced();
            const idSet = new Set(Array.isArray(msg.contactIds) ? msg.contactIds.filter(Boolean) : []);
            if (idSet.size === 0) break;
            let deletedCount = 0;
            for (const cid of idSet) {
                const exists = (currentKtStore.contacts || []).some(c => c && c.id === cid);
                if (exists) deletedCount += 1;
                const th = currentKtStore.threads?.[cid];
                if (th && Array.isArray(th.messages) && th.messages.length) {
                    recordDeletedMessagesInStore(currentKtStore, th.messages);
                }
                if (currentKtStore.threads && currentKtStore.threads[cid]) delete currentKtStore.threads[cid];
            }
            currentKtStore.contacts = (currentKtStore.contacts || []).filter(c => c && !idSet.has(c.id));
            if (currentKtStore.storyRedirects && typeof currentKtStore.storyRedirects === 'object') {
                for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) {
                    if (idSet.has(v)) delete currentKtStore.storyRedirects[k];
                }
            }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已批量删除 ${deletedCount} 个联系人/群聊（不会自动复活）` });
            break;
        }
        case 'S26_KT_MERGE_CONTACTS': {
            await ensureChatSynced();
            const rawIds = [...new Set(Array.isArray(msg.contactIds) ? msg.contactIds.filter(Boolean) : [])];
            if (rawIds.length < 2) break;
            const keepId = rawIds[0];
            const mergeIds = rawIds.slice(1);
            const mergeIdSet = new Set(mergeIds);
            const keepContact = (currentKtStore.contacts || []).find(c => c && c.id === keepId);
            if (!keepContact) break;

            const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            if (!Array.isArray(currentKtStore.deletedMsgSigs)) currentKtStore.deletedMsgSigs = [];
            if (!currentKtStore.storyRedirects || typeof currentKtStore.storyRedirects !== 'object') currentKtStore.storyRedirects = {};

            const collectedMsgs = [];
            const extraMembers = [];
            for (const srcId of mergeIds) {
                const srcContact = (currentKtStore.contacts || []).find(c => c && c.id === srcId);
                if (srcContact && keepContact.isGroup && Array.isArray(srcContact.members)) {
                    extraMembers.push(...srcContact.members);
                }
                if (srcContact && !keepContact.isGroup && !keepContact.isDuo) {
                    if (!Array.isArray(keepContact.aliases)) keepContact.aliases = [];
                    [srcContact.name, srcContact.canonicalName, ...(Array.isArray(srcContact.aliases) ? srcContact.aliases : [])].forEach(a => {
                        const cleanA = normalizeNameUnicode(a);
                        if (cleanA && !keepContact.aliases.includes(cleanA)) keepContact.aliases.push(cleanA);
                    });
                }
                const srcTh = currentKtStore.threads?.[srcId];
                if (srcTh && Array.isArray(srcTh.messages)) {
                    for (const m of srcTh.messages) {
                        if (!m) continue;
                        const oldSig = m.sig || makeMsgSig(srcId, m);
                        if (oldSig && !currentKtStore.deletedMsgSigs.includes(oldSig)) currentKtStore.deletedMsgSigs.push(oldSig);
                        const ckey = makeStoryBubbleContentKey(m, userName);
                        if (ckey && m.source === 'story') {
                            currentKtStore.storyRedirects[ckey] = keepId;
                            if (Array.isArray(currentKtStore.deletedStoryKeys)) {
                                currentKtStore.deletedStoryKeys = currentKtStore.deletedStoryKeys.filter(k => k !== ckey);
                            }
                        }
                        const clone = { ...m, manuallyMoved: true };
                        clone.sig = makeMsgSig(keepId, clone);
                        collectedMsgs.push(clone);
                    }
                }
                if (currentKtStore.threads && currentKtStore.threads[srcId]) delete currentKtStore.threads[srcId];
            }
            if (currentKtStore.deletedMsgSigs.length > 3000) {
                currentKtStore.deletedMsgSigs = currentKtStore.deletedMsgSigs.slice(-3000);
            }
            // 更新所有原本指向被合并对话的 storyRedirects 到保留项
            for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) {
                if (mergeIdSet.has(v)) currentKtStore.storyRedirects[k] = keepId;
            }
            if (collectedMsgs.length > 0) {
                appendMessagesToKtThreadDetailed(currentKtStore, keepId, collectedMsgs, { markUnread: false, skipDeleted: false, forceResync: true });
            }
            if (keepContact.isGroup && extraMembers.length > 0) {
                const hasUser = (keepContact.members || []).some(m => isUserSenderHost(m, userName)) || extraMembers.some(m => isUserSenderHost(m, userName));
                const mergedNonUser = dedupeAndNormalizeMembers([...(keepContact.members || []), ...extraMembers].filter(m => !isUserSenderHost(m, userName)));
                keepContact.members = hasUser ? [userName, ...mergedNonUser] : mergedNonUser;
                keepContact.sub = keepContact.members.join('、') || keepContact.sub;
            }
            keepContact.updatedAt = Date.now();
            currentKtStore.contacts = (currentKtStore.contacts || []).filter(c => c && !mergeIdSet.has(c.id));
            sanitizeKtStoreContacts(currentKtStore);
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将 ${mergeIds.length} 个重复对话合并保留到「${keepContact.name}」` });
            break;
        }
        case 'S26_KT_CREATE_CONTACT': {
            if (msg.isDuo) ensureDuoContactInStore(currentKtStore, msg.name || '', msg.members || [], msg.sub || '');
            else if (msg.isGroup) ensureGroupContactInStore(currentKtStore, msg.name, msg.members || [], msg.sub || '', Number(msg.totalCount) || 0);
            else ensureSingleContactInStore(currentKtStore, msg.name, '', msg.sub || '');
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        }
        case 'S26_KT_ADD_GROUP_MEMBER': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup), rawNames = Array.isArray(msg.names) ? msg.names : [];
            if (c && rawNames.length) {
                const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
                let wantsAddUser = false, changed = false; const nonUserRaw = [];
                for (const n of rawNames) { if (isUserSenderHost(n, userName)) wantsAddUser = true; else nonUserRaw.push(n); }
                const incomingNonUser = dedupeAndNormalizeMembers(nonUserRaw);
                if (wantsAddUser) { c.userManuallyAdded = true; if (Array.isArray(c.removedMembers)) c.removedMembers = c.removedMembers.filter(r => !isUserSenderHost(r, userName)); if (!(c.members || []).some(m => isUserSenderHost(m, userName))) { c.members = [userName, ...(c.members || [])]; changed = true; } }
                if (incomingNonUser.length) {
                    const addedCanons = new Set(incomingNonUser.map(m => resolveCanonicalChar(m).canonical));
                    if (Array.isArray(c.removedMembers)) c.removedMembers = c.removedMembers.filter(r => !addedCanons.has(resolveCanonicalChar(r).canonical));
                    const curHasUser = (c.members || []).some(m => isUserSenderHost(m, userName));
                    const mergedNonUser = dedupeAndNormalizeMembers([...(c.members || []).filter(m => !isUserSenderHost(m, userName)), ...incomingNonUser]);
                    c.members = curHasUser ? [userName, ...mergedNonUser] : mergedNonUser; changed = true;
                }
                if (changed) { c.sub = c.members.join('、'); if (Number(c.totalCount) > 0 && c.members.length > Number(c.totalCount)) c.totalCount = c.members.length; c.updatedAt = Date.now(); await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            }
            break;
        }
        case 'S26_KT_REMOVE_GROUP_MEMBER': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup), targetName = String(msg.memberName || '').trim();
            if (c && targetName) {
                const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户', removingUser = isUserSenderHost(targetName, userName), targetCanon = resolveCanonicalChar(targetName).canonical, beforeLen = (c.members || []).length;
                c.members = (c.members || []).filter(m => !(removingUser && isUserSenderHost(m, userName)) && m !== targetName && !(targetCanon && resolveCanonicalChar(m).canonical === targetCanon));
                if (c.members.length !== beforeLen) {
                    if (!Array.isArray(c.removedMembers)) c.removedMembers = [];
                    if (removingUser) { c.userManuallyAdded = false; if (!c.removedMembers.some(r => isUserSenderHost(r, userName))) c.removedMembers.push(userName); }
                    else if (targetCanon && !c.removedMembers.includes(targetCanon)) c.removedMembers.push(targetCanon);
                    c.forceGroup = true; c.sub = c.members.join('、') || 'K-POP 群聊'; c.updatedAt = Date.now();
                    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
                }
            }
            break;
        }
        case 'S26_KT_RENAME_GROUP': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup), newName = String(msg.newName || '').trim();
            if (c && newName) { c.name = newName; c.canonicalName = newName.replace(/\s+/g, ''); c.customNamed = true; c.updatedAt = Date.now(); await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_RENAME_CONTACT': {
            await ensureChatSynced();
            const oldId = String(msg.contactId || '').trim();
            const c = (currentKtStore.contacts || []).find(x => x && x.id === oldId && !x.isGroup && !x.isDuo);
            const newName = normalizeNameUnicode(msg.newName || '');
            if (!c || !newName) break;

            const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            const oldName = c.name || '';
            const oldCanon = c.canonicalName || resolveCanonicalChar(oldName).canonical;
            const newInfo = resolveCanonicalChar(newName);
            const newCanon = newInfo.canonical || newName.replace(/\s+/g, '');

            // 1. 记录旧名字与旧规范名到 aliases，以后同步正文若再出现旧错字名，自动归入此人绝不重开重复窗口
            if (!Array.isArray(c.aliases)) c.aliases = [];
            [oldName, oldCanon].forEach(a => {
                const ca = normalizeNameUnicode(a);
                if (ca && ca !== newName && ca !== newCanon && !c.aliases.includes(ca)) c.aliases.push(ca);
            });

            c.name = newName;
            c.canonicalName = newCanon;
            c.members = [newName];
            c.customNamed = true;
            c.updatedAt = Date.now();

            // 2. 若新 ID `single:${newCanon}` 未被其他联系人占用，顺滑迁移 ID 与线程/重定向映射
            const candidateNewId = `single:${newCanon}`;
            let finalId = oldId;
            if (candidateNewId !== oldId && !(currentKtStore.contacts || []).some(x => x && x.id === candidateNewId)) {
                c.id = candidateNewId;
                finalId = candidateNewId;
                if (currentKtStore.threads && currentKtStore.threads[oldId]) {
                    currentKtStore.threads[candidateNewId] = { ...currentKtStore.threads[oldId], contactId: candidateNewId };
                    delete currentKtStore.threads[oldId];
                }
                if (currentKtStore.storyRedirects && typeof currentKtStore.storyRedirects === 'object') {
                    for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) {
                        if (v === oldId) currentKtStore.storyRedirects[k] = candidateNewId;
                    }
                }
            }

            // 3. 同步修正该对话内对方所有历史气泡上的发信人名（保留 origSender 确保删楼核对与去重 100% 正常）
            const th = currentKtStore.threads?.[finalId];
            if (th && Array.isArray(th.messages)) {
                th.messages.forEach(m => {
                    if (!m || m.kind === 'date' || m.kind === 'system') return;
                    if (m.source === 'user' || isUserSenderHost(m.sender, userName, m.avatar)) return;
                    if (!m.origSender && m.sender) m.origSender = m.sender;
                    m.sender = newName;
                });
            }

            // 4. 若曾给旧名字上传过自定义头像，一并迁移到新名字键下
            if (oldCanon && newCanon && oldCanon !== newCanon && globalAssets?.customAvatars?.[oldCanon] && !globalAssets.customAvatars[newCanon]) {
                globalAssets.customAvatars[newCanon] = globalAssets.customAvatars[oldCanon];
                await writeGlobalAssets(globalAssets);
            }

            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            if (finalId !== oldId) {
                postToIframe({ type: 'SWITCH_ACTIVE_KT_CONTACT', contactId: finalId });
            }
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将联系人改名为「${newName}」` });
            break;
        }
        case 'S26_KT_EDIT_CONTACT_SUB': {
            await ensureChatSynced();
            const c = (currentKtStore.contacts || []).find(x => x && x.id === msg.contactId && !x.isGroup && !x.isDuo);
            if (c) {
                c.sub = normalizeNameUnicode(msg.newSub || '') || 'KakaoTalk 好友';
                c.updatedAt = Date.now();
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
            }
            break;
        }
        case 'S26_KT_SET_GROUP_COUNT': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup);
            if (c) { const n = parseInt(msg.totalCount, 10); c.totalCount = (!Number.isNaN(n) && n >= 3 && n <= 999) ? n : 0; c.updatedAt = Date.now(); await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_CONVERT_TO_DUO': {
            const duo = convertGroupContactToDuoInStore(currentKtStore, msg.contactId);
            if (duo) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); postToIframe({ type: 'SWITCH_ACTIVE_KT_CONTACT', contactId: duo.id }); }
            break;
        }
        case 'S26_KT_SWAP_DUO_SIDE': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isDuo);
            if (c && Array.isArray(c.members) && c.members.length >= 2) {
                const c0 = resolveCanonicalChar(c.members[0]).canonical, c1 = resolveCanonicalChar(c.members[1]).canonical;
                c.rightMember = ((c.rightMember ? resolveCanonicalChar(c.rightMember).canonical : c1) === c1) ? c0 : c1;
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            }
            break;
        }
        case 'S26_MARK_APP_SEEN': {
            const appKey = String(msg.appKey || '').trim();
            if (['tq', 'kt', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(appKey)) {
                currentSeenApps[appKey] = true;
                if (currentRounds.length > 0) { const idx = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1); if (currentRounds[idx]) currentRounds[idx].seenApps = { ...emptySeenApps(), ...(currentRounds[idx].seenApps || {}), ...currentSeenApps }; }
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            }
            break;
        }
        case 'S26_CLEAR_CHAT_DATA':
            currentPhoneData = emptyPhoneData(); currentHistoryIndex = { recentTopics: [] }; currentRounds = []; currentKtStore = emptyKtStore(); currentSeenApps = emptySeenApps(); roundCursor = -1;
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        case 'S26_FACTORY_RESET': await performFactoryReset(); break;
        case 'S26_SWITCH_ROUND': {
            if (!currentRounds.length) break;
            const cur = roundCursor < 0 ? currentRounds.length - 1 : roundCursor, next = Math.min(Math.max(0, cur + (Number(msg.delta) || 0)), currentRounds.length - 1);
            roundCursor = next === currentRounds.length - 1 ? -1 : next;
            currentPhoneData = JSON.parse(JSON.stringify(currentRounds[next].data));
            currentSeenApps = { ...(next < currentRounds.length - 1 ? allSeenApps() : emptySeenApps()), ...(currentRounds[next].seenApps || {}) };
            syncStateToIframe();
            break;
        }
        case 'S26_DELETE_ROUND': {
            if (!currentRounds.length) break;
            const cur = roundCursor < 0 ? currentRounds.length - 1 : roundCursor; currentRounds.splice(cur, 1);
            if (currentRounds.length === 0) { roundCursor = -1; currentPhoneData = emptyPhoneData(); currentHistoryIndex = { recentTopics: [] }; currentSeenApps = emptySeenApps(); }
            else { const next = Math.min(cur, currentRounds.length - 1); roundCursor = next === currentRounds.length - 1 ? -1 : next; currentPhoneData = JSON.parse(JSON.stringify(currentRounds[next].data)); currentSeenApps = { ...allSeenApps(), ...(currentRounds[next].seenApps || {}) }; currentHistoryIndex = { recentTopics: rebuildRecentTopicsFromRounds(currentRounds) }; }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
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
        ensureChatSynced().then(async () => {
            if (!currentChatKey || loadedChatKey !== currentChatKey) return;
            if (settings.autoSyncStoryToKt !== false) {
                const added = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
                if (added > 0) {
                    currentSeenApps.kt = false;
                    if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; }
                    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                }
            }
            syncStateToIframe();
        });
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
            <b>🌸 S26 Ultra K-POP 小手机</b>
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

    let storyReconcileTimer = null;
    const scheduleStoryReconcile = ({ allowEmptyChat = false, shouldAutoSync = false } = {}) => {
        clearTimeout(storyReconcileTimer);
        storyReconcileTimer = setTimeout(async () => {
            try {
                await ensureChatSynced();
                const { removed, updatedFloor } = pruneDeletedStoryMsgsFromKtStore(currentKtStore, { allowEmptyChat });
                let added = 0;
                if (shouldAutoSync && settings.autoSyncStoryToKt !== false) {
                    added = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
                    if (added > 0) { currentSeenApps.kt = false; if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; } }
                }
                if (removed > 0 || updatedFloor > 0 || added > 0) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); if (iframeReady) syncStateToIframe(); }
            } catch {}
        }, 240);
    };
    const onAiTurnFinished = async () => {
        try {
            await ensureChatSynced();
            const { removed, updatedFloor } = pruneDeletedStoryMsgsFromKtStore(currentKtStore);
            let added = 0;
            if (settings.autoSyncStoryToKt !== false) {
                added = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
                if (added > 0) { currentSeenApps.kt = false; if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; } }
            }
            if (removed > 0 || updatedFloor > 0 || added > 0) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); if (iframeReady) syncStateToIframe(); }
        } catch {}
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
    if (event_types.MESSAGE_RECEIVED) eventSource.on(event_types.MESSAGE_RECEIVED, onAiTurnFinished);
    if (event_types.MESSAGE_DELETED) eventSource.on(event_types.MESSAGE_DELETED, () => { lastTriggeredSignature = ''; scheduleStoryReconcile({ allowEmptyChat: true, shouldAutoSync: false }); });
    if (event_types.MESSAGE_SWIPED) eventSource.on(event_types.MESSAGE_SWIPED, () => { lastTriggeredSignature = ''; scheduleStoryReconcile({ allowEmptyChat: false, shouldAutoSync: true }); });
    if (event_types.MESSAGE_EDITED) eventSource.on(event_types.MESSAGE_EDITED, () => { scheduleStoryReconcile({ allowEmptyChat: false, shouldAutoSync: true }); });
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