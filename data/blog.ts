import { BlogPost } from '@/lib/types';

export const blogPosts: BlogPost[] = [
  {
    "id": "b-gamma-free-pptx-export-test",
    "slug": "gamma-free-pptx-export-test",
    "title": "Gamma 免费版导出 PPT 实测：能改字、改表格、换图吗？",
    "summary": "用三页中文周报跑一遍 Gamma 免费版。导出 PPTX 后实测修改标题、表格单元格和封面图片，并说明免费版标记与版式核对的限制。",
    "content": "<p>AI 做完的 PPT，看起来不错，交给同事之后还能不能改？我们用 Gamma 免费版做了一份三页中文周报，导出为 PowerPoint（PPTX）。结论：<strong>这份样稿的标题、表格和图片都能单独改</strong>，不是把整页压成一张图。免费导出的文件带 Gamma 品牌标记。</p>\n<h2>怎么测：三页中文周报</h2>\n<p>在免费工作区生成三页：封面放独立插图，第二页写周报交付流程，第三页放两列验收清单。成稿后，进入「分享 → 导出 → PowerPoint」，保留「可编辑表格」选项，下载 PPTX。全过程没有升级或购买。</p>\n<h2>导出后，三处改动都保存下来了</h2>\n<ul>\n<li><strong>改标题：</strong>给「三步做完周报」加上「｜已编辑」，其他文字没有跟着变。</li>\n<li><strong>改表格：</strong>把「B」那一行的状态从「通过」改成「复核通过」，不用重画整张表。</li>\n<li><strong>换封面图：</strong>用另一张图替换原来的独立图片，标题仍然是文字。</li>\n</ul>\n<p>修改的是导出的 PPTX 文件，不是 Gamma 网页里的原稿。用文件编辑工具修改并保存后，重新读取 PPTX，三处改动都保留了。<strong>这是对文件可编辑性的验证</strong>；没有在 Windows 版 PowerPoint 里逐页比对字体、换行、图片裁切或间距。</p>\n<h2>免费版够不够用？</h2>\n<p>如果只是把可编辑初稿交给同事，这次样稿验证了最基本的交付要求，不用为了导出先付费。如果要交给客户，先用对方实际使用的 Office 打开，检查中文字体、换行和图片，再保存、重开一次。如果交付要求不能出现 Gamma 标记，再考虑是否需要付费。这个小测试不代表所有模板和复杂版式都一样。</p>\n<p>只为导出和修改 PPTX，不必先升级。如果成稿不能有 Gamma 标记，再比较 Plus。<a class=\"underline font-medium\" href=\"https://tool.link.cn/tools/cur-111-gamma.html?from=gamma-pptx-test\">看免费版与付费方案怎么选</a>。</p>\n<p class=\"text-sm\">操作参考： <a class=\"underline\" href=\"https://help.gamma.app/en/articles/8022861-what-s-the-easiest-way-to-export-my-gamma\">Gamma 官方导出说明</a>。</p>\n<h2>想自己试一遍</h2>\n<p>用自己的中文内容做三页：一页放标题和图片，一页放流程，一页放表格。导出之后先改一处，再决定是否要订阅。</p>\n<p><strong>联盟披露：</strong>本站是 Gamma 联盟合作伙伴；通过详情页的推广链接购买符合条件的订阅，本站可能获得佣金。详情页也保留了无追踪的官网入口。<br><a class=\"underline font-medium\" href=\"/tool/gamma\">查看 Gamma 工具详情</a></p>",
    "tags": [
      "Gamma",
      "PowerPoint",
      "AI 工具实测",
      "办公效率"
    ],
    "author": "AI Tool Hub",
    "publishedAt": "2026-12-10",
    "updatedAt": "2026-12-15",
    "readingTime": 3,
    "featured": true
  },
  {
    "id": "b-claude-code-handoff",
    "slug": "claude-code-project-handoff",
    "title": "Claude Code 用不了，手上的项目怎么继续？",
    "summary": "旧工具写 HANDOFF.md，新工具读项目和交接文件。附两段可直接复制的提示词，以及旧工具已经打不开时的处理方法。",
    "content": "<p><strong>一句话：让旧工具写一份交接文件，把项目文件和交接文件一起交给新工具。新工具先读、先核对，再接着做。</strong> 不用搬整段聊天，也不是把旧账号导进新工具。</p>\n<h2>1. 旧工具还能打开：复制下面这段给它</h2>\n<pre>请在项目根目录写一份 HANDOFF.md。写清楚：\n1. 项目是做什么的、代码放在哪个目录或分支。\n2. 已经做到哪一步、哪些还没完成或已经试过没成功。\n3. 下一步只做哪一件事，哪些文件或功能不要动。\n4. 怎么运行和测试，哪些结果已经验证、哪些还没验证。\n只写交接说明，不改代码。不要包含密码、密钥、令牌或客户资料。\n如果你不能在项目里写文件，就输出这份 Markdown，由我保存。</pre>\n<h2>2. 打开新工具：给它项目文件和 HANDOFF.md</h2>\n<p>在 Codex 或其他新工具里打开同一个本地项目目录，或打开项目仓库的副本。确认 <code>HANDOFF.md</code> 在里面，然后复制这一段：</p>\n<pre>先读项目根目录的 HANDOFF.md，对照代码和提交记录，告诉我交接说明里哪些能核实、哪些还不确定，以及下一步你准备怎么做。\n先只读，不改代码、不读取密钥、不接触支付或部署设置。等我确认，再在测试分支继续。</pre>\n<p><strong>如果旧工具已经打不开：</strong>不用等它导出。只要项目文件或仓库还在，就让新工具先只读看项目说明、代码和提交记录，补写一份 HANDOFF.md。不知道的地方标出来，不猜。只有存放在旧工具里的聊天或文件，不会因此被找回来。</p>\n<h2>交接后，用一道小题试一下</h2><p>例如，有个页面把免费模板的按钮写成了「购买」。让候选工具先找出负责显示按钮的代码，再只改免费项，保持原有查看或复制动作不变，也不要改变付费入口。最后检查差异和测试结果。</p>\n<p>候选可以从 <a href=\"https://learn.chatgpt.com/docs/codex/cli\">Codex CLI 官方文档</a>和 <a href=\"https://github.com/QwenLM/qwen-code\">Qwen Code 官方项目</a>开始。请先确认账号、地区、实际选用的模型服务和收费方式。本文提供验证流程，不是两款工具的实测排名，也不代表任何服务在所有地区都可用。若原问题是地区限制，请查 <a href=\"https://www.anthropic.com/legal/supported-regions\">Anthropic 的官方政策</a>，不要把可以付费当成可以长期使用。</p>\n<h2>看结果，再决定要不要换</h2><ul><li>能不能讲清项目目前做到哪里？</li><li>是否只改了该改的地方，免费按钮和付费入口是否分别正常？</li><li>测试是真通过，还是没跑？你花了多久复核？</li></ul><p>过不了关，就先别让它接手真实项目。通过一次小任务也不代表能接管生产。真正可迁移的，是你留下的项目说明、代码和验收标准。</p>\n<h2>分享账号</h2><p><a href=\"https://x.com/passerbyRichard\">X：@passerbyRichard</a> · <a href=\"https://www.tiktok.com/@passerby.richard\">TikTok：@passerby.richard</a> · <a href=\"https://www.youtube.com/@passerbyRichard\">YouTube：行色路人 Passerby</a></p>",
    "tags": [
      "AI 编程",
      "项目交接",
      "Claude Code",
      "Codex",
      "Qwen Code"
    ],
    "author": "AI Tool Hub",
    "publishedAt": "2026-12-09",
    "updatedAt": "2026-12-09",
    "readingTime": 4,
    "featured": true
  },
  {
    id: 'b1',
    slug: 'claude-opus-4-8-sonnet-4-8-released',
    title: 'Claude Opus 4.8 + Sonnet 4.8 同周发布：Anthropic 的六月攻势',
    summary: 'Anthropic 在5月底连续发布 Opus 4.8（5/29）和 Sonnet 4.8（5/31），跳过4.7版本号。Opus 4.8 在 SWE-Bench Pro 达69.2%，新增 effort 控制和快速模式2.5倍提速。',
    content: `<p>Anthropic 在 2026 年 5 月底打出了强力组合拳——<strong>Opus 4.8</strong>（5月29日）和 <strong>Sonnet 4.8</strong>（5月31日）在同一周内相继发布。</p>

<h2>Opus 4.8：新一代编程之王</h2>
<p>Opus 4.8 在 SWE-Bench Pro 上达到 69.2%，超越了 GPT-5.5 和 Gemini 3.1 Pro。主要升级包括：</p>
<ul>
<li><strong>Effort 程度控制</strong>：high/extra/max 三档，让用户按需权衡质量与速度</li>
<li><strong>快速模式 2.5 倍提速</strong>：API 定价不变，常规 $5/$25，快速 $10/$50 每百万 token</li>
<li><strong>编程可靠性提升 4 倍</strong>：代码缺憾不加说明的概率降至前代 1/4</li>
<li><strong>亲社会对齐创新高</strong>：安全性指标继续领先</li>
</ul>

<h2>Sonnet 4.8：跳过 4.7 的惊喜</h2>
<p>直接跳过 4.7 版本号的 Sonnet 4.8 支持 1M token 上下文，面向日常对话和轻量编程场景优化。API 定价与之前保持一致。</p>

<h2>战略背景</h2>
<p>这些发布发生在 Anthropic Q2 预计首次运营盈利（$5.59亿，营收$109亿同比+130%）和 Andrej Karpathy 加盟预训练团队的大背景下。6月15日起 Agent SDK 将实行独立计费拆分。</p>`,
    tags: ['Claude', 'Anthropic', 'Opus 4.8', 'Sonnet 4.8', 'AI模型', '编程AI'],
    author: 'AI Tool Hub 编辑部',
    publishedAt: '2026-06-01',
    updatedAt: '2026-06-01',
    readingTime: 5,
    featured: true,
  },
  {
    id: 'b2',
    slug: 'deepseek-v4-1-multimodal-mcp-coming-june',
    title: 'DeepSeek V4.1 预告：首次多模态 + MCP 协议适配',
    summary: '梁文锋宣布 V4.1 将于 6 月发布，首次集成图像+音频多模态理解，深度适配 MCP 协议，支持企业级微调与私有化部署。同时 V4-Pro API 永久降价 75%。',
    content: `<p>DeepSeek 创始人梁文锋在 5 月 26 日正式宣布：<strong>DeepSeek V4.1 将于 6 月发布</strong>，这是 V4 系列的首次重大更新。</p>

<h2>V4.1 核心升级</h2>
<ul>
<li><strong>多模态能力</strong>：首次集成图像理解和音频理解，打破纯文本局限</li>
<li><strong>MCP 协议适配</strong>：深度适配 Model Context Protocol，支持工具调用生态</li>
<li><strong>企业级部署</strong>：支持微调和私有化部署方案</li>
</ul>

<h2>V4-Pro 永久降价 75%</h2>
<p>从 5 月 22 日起，V4-Pro API 永久降至原价 1/4：</p>
<ul>
<li>输入（缓存命中）：¥0.025/百万 token</li>
<li>输入（缓存未命中）：¥3/百万 token</li>
<li>输出：¥6/百万 token</li>
</ul>
<p>这是全球大模型 API 的最低价格，约合 $0.435/$0.84 每百万 token。</p>

<h2>开源生态</h2>
<p>DeepSeek 已组建内部 Harness 代码 Agent 团队（对标 Claude Code），$500 亿估值首轮融资完成。V4 系列采用 MIT 许可证完全开源，是 GPT/Claude/Gemini 之外最值得关注的国产开源替代。</p>`,
    tags: ['DeepSeek', '开源AI', '国产AI', 'V4.1', '多模态', 'MCP', 'API降价'],
    author: 'AI Tool Hub 编辑部',
    publishedAt: '2026-06-01',
    updatedAt: '2026-06-01',
    readingTime: 4,
    featured: true,
  },
  {
    id: 'b3',
    slug: 'github-copilot-token-billing-june-1-effect',
    title: 'GitHub Copilot 6月1日 Token 计费正式生效：开发者必读',
    summary: 'GitHub Copilot 于 6 月 1 日起正式从「按请求计费」转为「按 Token 用量计费」，年付套餐永久停售，免费模型兜底取消。对开发者的实际影响有多大？',
    content: `<p>GitHub Copilot 在 2026 年 6 月 1 日迎来了重大计费变革——<strong>AI Credits 按用量计费正式生效</strong>。</p>

<h2>核心变化</h2>
<ul>
<li><strong>计费模式</strong>：从「按请求次数」全面转为「按 Token 消耗量」</li>
<li><strong>年付套餐停售</strong>：永久停售，已订阅用户继续使用至到期</li>
<li><strong>免费兜底取消</strong>：不再提供免费模型限额兜底</li>
<li><strong>基础价格</strong>：$10/月起，具体费用视 Token 消耗而定</li>
</ul>

<h2>对开发者的影响</h2>
<p>对于轻度使用者，新计费可能降低成本；但对于重度依赖 Copilot Chat、代码审查等高 Token 消耗功能的开发者，月费用可能显著上升。建议开发者：</p>
<ol>
<li>监控自己的 Token 消耗模式</li>
<li>评估是否需要调整使用习惯</li>
<li>考虑 Cursor、Windsurf 等替代方案作为补充</li>
</ol>

<h2>行业趋势</h2>
<p>从按请求到按 Token 的转型是行业大趋势（Google I/O 2026 也宣布了类似变化）。AI 编程工具正在从「无限自助餐」走向「按量付费」，这对精确度要求更高的专业开发者来说未必是坏事。</p>`,
    tags: ['GitHub Copilot', 'AI编程', 'Token计费', '开发者工具', '计费变革'],
    author: 'AI Tool Hub 编辑部',
    publishedAt: '2026-06-01',
    updatedAt: '2026-06-01',
    readingTime: 4,
    featured: false,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}