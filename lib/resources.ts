/**
 * Resource guides: one page per category at /resources/[slug].
 *
 * Editorial notes
 * - Pricing and plans change often. Keep descriptions qualitative ("free plan
 *   available", "paid add-on") and verify them before each review date bump.
 * - `affiliateUrl` is optional. When set, the CTA uses it and the link is
 *   marked rel="sponsored". When empty, the CTA goes to the official site.
 * - Do not claim hands-on testing results unless they actually happened.
 */

export interface ResourceTool {
  name: string;
  vendor: string;
  /** Official website. */
  url: string;
  /** Affiliate / tracking link, if the site has a relationship with the vendor. */
  affiliateUrl?: string;
  bestFor: string;
  freePlan: string;
  pricing: string;
  /** Official pricing page. `checked` is the ISO date of the copy the price text came from, when known. */
  pricingSource?: { url: string; checked?: string };
  summary: string;
  pros: string[];
  cons: string[];
}

export interface ResourceFaq {
  q: string;
  a: string;
}

export interface ResourceCategory {
  slug: string;
  /** Short name used on cards and in navigation. */
  title: string;
  /** H1 / SEO title. */
  headline: string;
  description: string;
  cardDescription: string;
  /** ISO date of the last editorial review. */
  lastReviewed: string;
  intro: string[];
  tools: ResourceTool[];
  howToChoose: string[];
  faqs: ResourceFaq[];
  relatedArticles?: string[];
}

const LAST_REVIEWED = '2026-12-21';

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    slug: 'ai-writing',
    title: 'AI Writing',
    headline: 'Best AI Writing Tools: An Honest Comparison',
    description:
      'Compare ChatGPT, Claude, Grammarly and Jasper for drafting emails, posts and documents: strengths, limits, free plans and who each one is for.',
    cardDescription: 'Draft emails, posts, and documents faster with tools that adapt to your voice.',
    lastReviewed: LAST_REVIEWED,
    intro: [
      'AI writing tools are best at the first 70% of a piece of writing: getting a draft on the page, restructuring a messy outline, or offering three alternative subject lines. The last 30%—facts, judgment and your own voice—still needs you.',
      'The tools below fall into two groups. General-purpose assistants (ChatGPT, Claude) can write almost anything if you give them good instructions. Specialized tools (Grammarly, Jasper) wrap AI around a specific workflow, such as polishing text where you already write or producing on-brand marketing copy.',
    ],
    tools: [
      {
        name: 'ChatGPT',
        vendor: 'OpenAI',
        url: 'https://chatgpt.com/',
        bestFor: 'All-round drafting, brainstorming and rewriting',
        freePlan: 'Yes',
        pricing: 'Free plan; paid individual and team plans with higher limits and newer models.',
        summary:
          'The most widely used general-purpose assistant. It handles everything from email replies to long-form outlines, and custom instructions let you set a default tone so you are not repeating yourself every time.',
        pros: [
          'Very flexible: one tool for many writing tasks',
          'Large ecosystem of tutorials, templates and integrations',
          'Can work with files you upload, such as notes or a previous report',
        ],
        cons: [
          'Default output can sound generic without clear guidance',
          'Can state incorrect facts confidently, so check anything that matters',
        ],
      },
      {
        name: 'Claude',
        vendor: 'Anthropic',
        url: 'https://claude.ai/',
        bestFor: 'Long documents, careful editing and natural-sounding prose',
        freePlan: 'Yes',
        pricing: 'Free plan; Pro $20 per month ($17 billed annually); Max $100 and Ultra $200 per month; Team from $25 per seat per month ($20 billed annually).',
        pricingSource: { url: 'https://claude.com/pricing', checked: '2026-12-30' },
        summary:
          'A general-purpose assistant that many writers like for long-form work. It handles long inputs well, which makes it useful for summarizing and editing large documents or keeping a consistent voice across a long piece.',
        pros: [
          'Handles long documents and detailed instructions well',
          'Output often needs less editing to sound natural',
          'Projects let you keep reference material together for repeat tasks',
        ],
        cons: [
          'Usage limits on the free plan can be reached quickly on long tasks',
          'As with any AI model, facts and figures still need checking',
        ],
      },
      {
        name: 'Grammarly',
        vendor: 'Superhuman',
        url: 'https://www.grammarly.com/',
        bestFor: 'Polishing text inside the apps you already use',
        freePlan: 'Yes',
        pricing: 'Free plan; Pro from $12 per month; Enterprise by quote.',
        pricingSource: { url: 'https://www.grammarly.com/plans', checked: '2026-12-30' },
        summary:
          'Grammarly works as a browser extension and desktop app, so suggestions appear in email, documents and chat without copying and pasting. Its generative features can draft or rewrite a paragraph in place.',
        pros: [
          'Works where you already write, with little setup',
          'Good at catching small errors and unclear sentences',
          'Team features help keep a shared style',
        ],
        cons: [
          'Less suited to producing long drafts from scratch',
          'Some suggestions flatten personal style if accepted blindly',
        ],
      },
      {
        name: 'Jasper',
        vendor: 'Jasper AI',
        url: 'https://www.jasper.ai/',
        bestFor: 'Marketing teams that need on-brand copy at volume',
        freePlan: 'Free trial',
        pricing: 'Pro $69 per month ($59 billed annually) with a 7-day free trial; Business by quote.',
        pricingSource: { url: 'https://www.jasper.ai/pricing', checked: '2026-12-30' },
        summary:
          'Jasper is built for marketing content. Brand voice settings, templates and campaign workflows help teams produce consistent copy across channels, rather than one-off answers in a chat window.',
        pros: [
          'Brand voice and style guide features',
          'Templates for common marketing formats',
          'Collaboration features for teams',
        ],
        cons: [
          'Costs more than general-purpose assistants for individual use',
          'Overkill if you only need occasional help writing',
        ],
      },
    ],
    howToChoose: [
      'If you want one tool for many tasks, start with the free plan of a general assistant (ChatGPT or Claude) and use it for a week on real work.',
      'If your main need is cleaner everyday writing, a tool that works inside your existing apps (Grammarly) saves the most friction.',
      'If you run marketing for a brand, look at whether brand voice and team features (Jasper) justify the higher price.',
      'Whatever you choose, keep a short “style brief” you can paste in: audience, tone, words to avoid. It improves results more than switching tools.',
    ],
    faqs: [
      {
        q: 'Will AI-written content hurt my SEO?',
        a: 'Search engines say they focus on whether content is helpful, not on how it was produced. Thin, unedited AI text tends to perform poorly because it adds little value. Use AI for drafts and structure, then add your own expertise, examples and fact-checking.',
      },
      {
        q: 'Is it safe to paste confidential documents into an AI writing tool?',
        a: 'Check the vendor’s data and privacy settings first. Business plans usually offer stronger guarantees, such as not using your data for training. When in doubt, remove names, numbers and other sensitive details before pasting.',
      },
      {
        q: 'Do I need a paid plan?',
        a: 'Not to start. Free plans are enough to learn what works for you. Upgrade when you regularly hit usage limits or need team features.',
      },
    ],
  },
  {
    slug: 'ai-productivity',
    title: 'AI Productivity',
    headline: 'Best AI Productivity Tools for Everyday Work',
    description:
      'Notion AI, Microsoft 365 Copilot, Gemini for Google Workspace and Otter.ai compared: which AI assistant fits your notes, meetings and daily workflow.',
    cardDescription: 'Assistants and copilots that organize your day, notes and meetings.',
    lastReviewed: LAST_REVIEWED,
    intro: [
      'The most useful AI productivity tool is usually the one built into software you already live in. An assistant inside your notes, documents or email can summarize, draft and search without you switching windows.',
      'Start by asking where your time actually goes—meetings, email, searching for information, writing updates—and pick the tool that targets that bottleneck.',
    ],
    tools: [
      {
        name: 'Notion AI',
        vendor: 'Notion',
        url: 'https://www.notion.com/product/ai',
        bestFor: 'Teams that keep notes, docs and wikis in Notion',
        freePlan: 'Limited trial',
        pricing: 'Limited AI trial on Free and Plus; AI is included in the Business plan at $20 per member per month.',
        pricingSource: { url: 'https://www.notion.com/pricing', checked: '2026-12-30' },
        summary:
          'Notion AI can summarize pages, draft documents, fill database properties and answer questions using the content in your workspace. It is most valuable when your team already documents its work in Notion.',
        pros: [
          'Answers questions using your own workspace content',
          'Useful for meeting notes, project summaries and wikis',
          'No extra app to learn if you already use Notion',
        ],
        cons: [
          'Value depends on how much of your work lives in Notion',
          'Results are only as good as the pages it can search',
        ],
      },
      {
        name: 'Microsoft 365 Copilot',
        vendor: 'Microsoft',
        url: 'https://www.microsoft.com/microsoft-365/copilot',
        bestFor: 'Organizations that run on Outlook, Word, Excel and Teams',
        freePlan: 'No (some features in consumer plans)',
        pricing: 'Business add-on per user; some Copilot features are included in certain consumer plans.',
        summary:
          'Copilot works across Microsoft 365 apps: summarizing Teams meetings, drafting Outlook replies, creating first drafts in Word and helping analyze data in Excel. Admins can manage it centrally.',
        pros: [
          'Deep integration with Microsoft 365 apps and data',
          'Meeting recaps and email summaries can save real time',
          'Enterprise security and admin controls',
        ],
        cons: [
          'Business licenses are a significant extra cost per user',
          'Works best when files and permissions are well organized',
        ],
      },
      {
        name: 'Gemini for Google Workspace',
        vendor: 'Google',
        url: 'https://workspace.google.com/solutions/ai/',
        bestFor: 'Teams using Gmail, Docs, Sheets and Meet',
        freePlan: 'Included in many Workspace plans',
        pricing: 'Available in Google Workspace business plans; check your plan for current features.',
        summary:
          'Gemini helps you write in Docs and Gmail, summarize long email threads, organize data in Sheets and take notes in Meet. Like Copilot, its main advantage is that it sits inside tools you already use.',
        pros: [
          'Built into Gmail, Docs, Sheets and Meet',
          'Useful thread and document summaries',
          'Familiar interface for Google Workspace users',
        ],
        cons: [
          'Feature availability varies by plan and region',
          'Less useful if your team works mostly outside Google tools',
        ],
      },
      {
        name: 'Otter.ai',
        vendor: 'Otter.ai',
        url: 'https://otter.ai/',
        bestFor: 'Meeting transcription and searchable notes',
        freePlan: 'Yes (300 minutes a month)',
        pricing: 'Free plan; Pro $16.99 per user per month ($8.33 billed annually); Business $30 ($19.99 billed annually).',
        pricingSource: { url: 'https://otter.ai/pricing', checked: '2026-12-30' },
        summary:
          'Otter joins your video calls, transcribes them and produces summaries and action items. It works across common meeting platforms, so it is a good choice if your team uses more than one.',
        pros: [
          'Works with several meeting platforms',
          'Searchable transcripts and automatic summaries',
          'Easy to share notes with people who missed the call',
        ],
        cons: [
          'Transcription accuracy drops with poor audio or heavy accents',
          'Always tell participants a meeting is being recorded',
        ],
      },
    ],
    howToChoose: [
      'Map your week: if meetings dominate, start with a meeting assistant; if documents dominate, start with the AI built into your docs.',
      'Prefer the assistant inside your existing suite (Microsoft 365 or Google Workspace) before adding a new app.',
      'Run a two-week trial on one workflow, such as weekly status updates, and measure how long it takes before and after.',
      'Check admin and privacy controls before rolling anything out to a team.',
    ],
    faqs: [
      {
        q: 'Can AI really save me hours each week?',
        a: 'It can save meaningful time on repetitive tasks like summarizing meetings or drafting routine emails, but the amount varies a lot by role. Measure one workflow before and after rather than relying on vendor claims.',
      },
      {
        q: 'Is it legal to record and transcribe meetings?',
        a: 'Rules differ by country and state, and many require consent from everyone on the call. Always announce that a meeting is being recorded and follow your organization’s policy.',
      },
      {
        q: 'Should I use several AI assistants at once?',
        a: 'Usually not at first. Each new tool adds logins, costs and another place to look for information. Pick one, build a habit, then add more only for clear gaps.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    headline: 'Best AI Automation Tools: Zapier vs Make vs n8n vs Power Automate',
    description:
      'Compare Zapier, Make, n8n and Microsoft Power Automate for connecting apps and automating workflows with AI steps: ease of use, flexibility and cost.',
    cardDescription: 'Connect your apps and automate repetitive workflows end to end.',
    lastReviewed: LAST_REVIEWED,
    intro: [
      'Automation platforms connect the apps you use and move information between them: a form submission becomes a CRM contact, an email attachment is saved to a folder, a new lead triggers a Slack message. AI steps add the ability to classify, summarize or draft text inside those workflows.',
      'The main trade-off is ease of use versus flexibility and cost at scale. Visual, beginner-friendly tools are quick to start; more technical tools give you more control and can be cheaper for high volumes.',
    ],
    tools: [
      {
        name: 'Zapier',
        vendor: 'Zapier',
        url: 'https://zapier.com/',
        bestFor: 'Non-technical users who want the widest app coverage',
        freePlan: 'Yes (100 tasks a month)',
        pricing: 'Free plan with two-step workflows only; Professional from $19.99 and Team from $69 per month, billed annually.',
        pricingSource: { url: 'https://zapier.com/pricing', checked: '2026-12-30' },
        summary:
          'Zapier connects thousands of apps through simple trigger-and-action workflows called Zaps. Built-in AI features help you describe a workflow in plain language and add AI steps for summarizing or categorizing data.',
        pros: [
          'Very large library of app integrations',
          'Easiest learning curve of the group',
          'AI steps and natural-language workflow builder',
        ],
        cons: [
          'Costs can rise quickly with high task volumes',
          'Complex branching logic is harder than in more technical tools',
        ],
      },
      {
        name: 'Make',
        vendor: 'Make',
        url: 'https://www.make.com/',
        bestFor: 'Visual thinkers building multi-step scenarios',
        freePlan: 'Yes (1,000 credits a month)',
        pricing: 'Free plan with 1,000 credits a month; paid Core, Pro and Teams plans priced by credits.',
        pricingSource: { url: 'https://www.make.com/en/pricing', checked: '2026-12-09' },
        summary:
          'Make (formerly Integromat) uses a visual canvas where you can see data flow between steps. It handles branching, loops and data transformation well, and often costs less than Zapier for complex workflows.',
        pros: [
          'Clear visual builder for complex workflows',
          'Strong data mapping and transformation tools',
          'Often good value for multi-step scenarios',
        ],
        cons: [
          'Steeper learning curve than Zapier',
          'Fewer native integrations, though HTTP modules fill many gaps',
        ],
      },
      {
        name: 'n8n',
        vendor: 'n8n',
        url: 'https://n8n.io/',
        bestFor: 'Technical teams that want control or self-hosting',
        freePlan: 'Self-hosted community edition',
        pricing: 'Self-hosted community edition is free; cloud Starter €20 and Pro €50 per month, billed annually, with a free trial.',
        pricingSource: { url: 'https://n8n.io/pricing/', checked: '2026-12-30' },
        summary:
          'n8n is a workflow automation tool with a source-available license that you can self-host. It is popular for building AI agent workflows because it combines a visual editor with code nodes and flexible AI integrations.',
        pros: [
          'Self-hosting option for data control and lower cost at scale',
          'Code nodes when the visual builder is not enough',
          'Strong support for AI and agent-style workflows',
        ],
        cons: [
          'Self-hosting means you are responsible for updates and uptime',
          'Best suited to users comfortable with technical concepts',
        ],
      },
      {
        name: 'Power Automate',
        vendor: 'Microsoft',
        url: 'https://www.microsoft.com/power-platform/products/power-automate',
        bestFor: 'Organizations standardized on Microsoft 365',
        freePlan: 'Included with some Microsoft 365 plans',
        pricing: 'Standard connectors come with many Microsoft 365 plans; premium features are paid.',
        summary:
          'Power Automate automates workflows across Microsoft apps such as Outlook, SharePoint, Teams and Excel, and also supports desktop automation. Copilot can help you create flows by describing them.',
        pros: [
          'Native fit with Microsoft 365 and enterprise governance',
          'Desktop (RPA) automation for legacy apps',
          'May already be included in your license',
        ],
        cons: [
          'Premium connectors and features add licensing complexity',
          'Interface can feel heavy for small, simple automations',
        ],
      },
    ],
    howToChoose: [
      'Write down one workflow you repeat every week and the apps it touches. Check that each app has an integration in the tool you are considering.',
      'If you are new to automation, start with Zapier or Make on a free plan.',
      'If you handle sensitive data or expect high volumes, consider n8n self-hosted or your existing Microsoft license.',
      'Add AI steps only where judgment is needed (classifying, summarizing). Plain rules are cheaper and more predictable.',
    ],
    faqs: [
      {
        q: 'Do I need to know how to code?',
        a: 'No. Zapier and Make are designed for non-developers. Some coding knowledge helps with advanced cases, especially in n8n.',
      },
      {
        q: 'What is the difference between a task and an operation?',
        a: 'Both are billing units that count the steps your automations run. Exactly what counts differs by platform, so estimate your monthly volume before choosing a plan.',
      },
      {
        q: 'Can AI automations make mistakes?',
        a: 'Yes. AI steps can misclassify or misread data. Keep a human review step for anything customer-facing or financial until you trust the workflow.',
      },
    ],
  },
  {
    slug: 'ai-marketing',
    title: 'AI Marketing',
    headline: 'Best AI Marketing Tools for Small Teams',
    description:
      'HubSpot, Semrush, Copy.ai and Surfer compared: AI tools for CRM, SEO research, marketing copy and content optimization, with honest pros and cons.',
    cardDescription: 'Plan campaigns, research keywords and produce marketing content with AI.',
    lastReviewed: LAST_REVIEWED,
    intro: [
      'AI marketing tools help with research, planning and production: finding keywords, drafting campaign copy, optimizing pages and personalizing emails. They do not replace knowing your customer.',
      'For small teams, the best results usually come from pairing one research tool (to decide what to make) with one production tool (to make it faster), rather than buying an all-in-one suite on day one.',
    ],
    tools: [
      {
        name: 'HubSpot (Breeze AI)',
        vendor: 'HubSpot',
        url: 'https://www.hubspot.com/products/artificial-intelligence',
        bestFor: 'Small businesses wanting CRM, email and AI in one place',
        freePlan: 'Yes (up to 2 users)',
        pricing: 'Free tools for up to 2 users; paid Starter, Professional and Enterprise tiers. Professional and Enterprise add a one-time onboarding fee.',
        pricingSource: { url: 'https://www.hubspot.com/pricing/marketing', checked: '2026-12-30' },
        summary:
          'HubSpot combines CRM, email marketing and content tools, with AI features (Breeze) for drafting emails, summarizing contact records and building content. It suits teams that want their marketing data in one system.',
        pros: [
          'CRM, email and content in one platform',
          'Generous free tools for getting started',
          'AI features use your CRM context',
        ],
        cons: [
          'Advanced features sit in higher-priced tiers',
          'Can be more platform than a solo marketer needs',
        ],
      },
      {
        name: 'Semrush',
        vendor: 'Semrush',
        url: 'https://www.semrush.com/',
        bestFor: 'SEO and competitive research',
        freePlan: 'Limited free account',
        pricing: 'SEO plan $139 per month ($117.33 billed annually); bundles with AI search tools from $199 per month.',
        pricingSource: { url: 'https://www.semrush.com/prices/' },
        summary:
          'Semrush is a research suite for SEO, paid search and content marketing. It shows what keywords competitors rank for and where the opportunities are, and includes AI-assisted content tools.',
        pros: [
          'Deep keyword and competitor data',
          'Site audits that surface technical SEO issues',
          'Useful for planning content around real search demand',
        ],
        cons: [
          'Expensive for occasional use',
          'Large feature set takes time to learn',
        ],
      },
      {
        name: 'Copy.ai',
        vendor: 'Copy.ai',
        url: 'https://www.copy.ai/',
        bestFor: 'Repeatable go-to-market copy workflows',
        freePlan: 'None listed',
        pricing: 'No free plan on the pricing page. Chat $29 per month ($24 billed annually); Growth from $1,000 per month.',
        pricingSource: { url: 'https://www.copy.ai/prices', checked: '2026-12-30' },
        summary:
          'Copy.ai focuses on marketing and sales copy, with workflows that turn inputs (a product page, a prospect list) into outputs (ad variations, outreach emails) in a repeatable way.',
        pros: [
          'Workflows for repeatable marketing and sales tasks',
          'Quick variations for ads, emails and social posts',
        ],
        cons: [
          'Output still needs editing for accuracy and voice',
          'Overlaps with what general assistants can do for simple tasks',
          'Big price jump from the Chat plan to the Growth plan',
        ],
      },
      {
        name: 'Surfer',
        vendor: 'Surfer',
        url: 'https://surfer.ai/',
        bestFor: 'Optimizing articles for specific search queries',
        freePlan: 'Free trial',
        pricing: 'Paid plans, with a free trial for new accounts; check the site for current prices.',
        summary:
          'Surfer analyzes top-ranking pages for a query and gives you guidance on topics, structure and terms to cover. It works well as a checklist for writers who already know their subject.',
        pros: [
          'Clear, actionable content briefs and scores',
          'Integrates with common writing tools',
          'Helps writers cover a topic thoroughly',
        ],
        cons: [
          'Chasing a score can lead to bloated content',
          'No permanent free plan',
        ],
      },
    ],
    howToChoose: [
      'Decide what limits your growth today: not knowing what to create (research), not having time to create it (production), or not following up with leads (CRM).',
      'Start with free tiers: HubSpot’s free tools and Semrush’s limited account are enough to learn whether you need more.',
      'Treat AI-generated copy as a first draft. Your offer, proof and customer insight are what make marketing work.',
      'Avoid buying overlapping tools. A general AI assistant plus one specialized tool covers most small-team needs.',
    ],
    faqs: [
      {
        q: 'Can AI write my ads and landing pages?',
        a: 'It can produce useful drafts and variations to test. Make sure every claim is accurate and that you follow the advertising rules of each platform and your country.',
      },
      {
        q: 'Do I need an SEO tool if I am just starting?',
        a: 'Not immediately. Free sources such as Google Search Console can take you a long way. Paid SEO tools become valuable once you publish regularly and want to prioritize topics.',
      },
      {
        q: 'Is AI-generated content allowed on social platforms?',
        a: 'Generally yes, but some platforms require labels for realistic AI images or video, especially in ads. Check each platform’s current policy.',
      },
    ],
  },
  {
    slug: 'ai-research',
    title: 'AI Research',
    headline: 'Best AI Research Tools for Finding and Summarizing Information',
    description:
      'Perplexity, Gemini Notebook, Elicit and Consensus compared: AI tools that search, cite sources and summarize documents and academic papers.',
    cardDescription: 'Summarize, analyze, and find sourced answers across large amounts of information.',
    lastReviewed: LAST_REVIEWED,
    intro: [
      'AI research tools are most useful when they show their sources. A good tool lets you click through to the original page or paper and check that the summary is accurate.',
      'There are two kinds of research tools here: those that search the web or academic literature for you, and those that work mainly with documents you add. Many people use one of each.',
    ],
    tools: [
      {
        name: 'Perplexity',
        vendor: 'Perplexity AI',
        url: 'https://www.perplexity.ai/',
        bestFor: 'Quick web research with cited answers',
        freePlan: 'Yes',
        pricing: 'Free plan; paid plan with more advanced searches and models.',
        summary:
          'Perplexity answers questions by searching the web and summarizing what it finds, with numbered citations next to each claim. It is a fast way to get oriented on a new topic.',
        pros: [
          'Citations make it easy to verify claims',
          'Follow-up questions keep context',
          'Good for current events and fast-moving topics',
        ],
        cons: [
          'Summaries can misrepresent a source; click through to check',
          'Quality depends on the pages it finds',
        ],
      },
      {
        name: 'Gemini Notebook',
        vendor: 'Google',
        url: 'https://notebooklm.google/',
        bestFor: 'Working with your own documents and notes',
        freePlan: 'Yes',
        pricing: 'Free to use; higher limits available through some Google plans.',
        summary:
          'Gemini Notebook (called NotebookLM until July 2026) answers questions using the sources in your notebook, such as PDFs, documents and web pages, and cites the passages it used. It can also search the web for sources to add. You can turn your material into study guides and audio overviews.',
        pros: [
          'Grounded in your sources, which reduces made-up answers',
          'Citations link to exact passages',
          'Useful for reports, course material and research packs',
        ],
        cons: [
          'Answers are only as good as the sources in the notebook',
          'Check what you upload against your organization’s data policies',
        ],
      },
      {
        name: 'Elicit',
        vendor: 'Elicit',
        url: 'https://elicit.com/',
        bestFor: 'Literature reviews and academic research',
        freePlan: 'Yes (basic)',
        pricing: 'Basic free plan; paid plans start with Plus at $11 per month.',
        pricingSource: { url: 'https://elicit.com/pricing', checked: '2026-12-30' },
        summary:
          'Elicit searches academic papers, summarizes findings and extracts data such as sample size or methodology into a table. It speeds up the early stages of a literature review.',
        pros: [
          'Searches a large database of academic papers',
          'Extracts key details into comparable tables',
          'Saves time screening many papers',
        ],
        cons: [
          'Not a substitute for reading key papers in full',
          'Coverage varies by field',
        ],
      },
      {
        name: 'Consensus',
        vendor: 'Consensus',
        url: 'https://consensus.app/',
        bestFor: 'Checking what research says about a specific question',
        freePlan: 'Yes',
        pricing: 'Free plan with limits; paid plan for unlimited advanced searches.',
        summary:
          'Consensus answers yes/no and “what does the evidence say” questions by searching peer-reviewed research and summarizing the findings, with links to each paper.',
        pros: [
          'Focused on peer-reviewed sources',
          'Quick overview of where the evidence points',
          'Simple, question-first interface',
        ],
        cons: [
          'Simplifies nuanced research into short answers',
          'Less useful for business or news topics',
        ],
      },
    ],
    howToChoose: [
      'For general questions and current topics, use a web research tool with citations (Perplexity).',
      'For your own reports, contracts or course material, use a document-grounded tool (Gemini Notebook).',
      'For academic work, combine a paper search tool (Elicit or Consensus) with reading the most important papers yourself.',
      'Always open the cited source before you rely on a claim, especially for numbers, quotes and dates.',
    ],
    faqs: [
      {
        q: 'Can I trust AI research summaries?',
        a: 'Treat them as a starting point. Tools with citations make checking easy, but summaries can still misread or overstate a source.',
      },
      {
        q: 'Can I cite an AI tool in academic work?',
        a: 'Cite the original sources, not the AI tool. Check your institution’s policy on disclosing AI assistance.',
      },
      {
        q: 'Is my uploaded data private?',
        a: 'It depends on the vendor and your plan. Read the privacy settings and avoid uploading confidential or personal data unless your organization has approved the tool.',
      },
    ],
  },
  {
    slug: 'ai-design',
    title: 'AI Design',
    headline: 'Best AI Design Tools for Non-Designers and Small Teams',
    description:
      'Canva, Adobe Firefly, Midjourney and Figma compared: AI tools for social graphics, image generation, brand assets and interface design.',
    cardDescription: 'Create visuals, mockups, and brand assets with AI-assisted design tools.',
    lastReviewed: LAST_REVIEWED,
    intro: [
      'AI design tools range from all-in-one editors with AI features to pure image generators. For most business use—social posts, presentations, simple ads—an editor with templates and AI helpers gets you further than a generator alone.',
      'Before using AI-generated images commercially, check the tool’s license terms and avoid generating images that imitate a specific living artist, a real person or a trademark.',
    ],
    tools: [
      {
        name: 'Canva (Magic Studio)',
        vendor: 'Canva',
        url: 'https://www.canva.com/',
        bestFor: 'Social graphics, presentations and simple marketing assets',
        freePlan: 'Yes',
        pricing: 'Free plan; paid plans unlock premium content, brand kits and more AI usage.',
        summary:
          'Canva combines a huge template library with AI features for generating images, removing backgrounds, resizing designs for different platforms and drafting text. It is the easiest place for non-designers to start.',
        pros: [
          'Templates for almost every format',
          'AI tools built into a simple editor',
          'Brand kits keep colors and fonts consistent',
        ],
        cons: [
          'Template-based designs can look generic',
          'Advanced AI features and assets require a paid plan',
        ],
      },
      {
        name: 'Adobe Firefly',
        vendor: 'Adobe',
        url: 'https://www.adobe.com/products/firefly.html',
        bestFor: 'Commercial-safe image generation and editing',
        freePlan: 'Yes (limited credits)',
        pricing: 'Limited free credits; paid plans and Creative Cloud subscriptions include more.',
        summary:
          'Firefly is Adobe’s family of generative AI tools, also built into Photoshop and Illustrator. Adobe positions it as designed for commercial use, which matters for businesses worried about licensing.',
        pros: [
          'Designed with commercial use in mind',
          'Integrates with Photoshop, Illustrator and Express',
          'Strong editing tools such as generative fill',
        ],
        cons: [
          'Credit limits can be confusing',
          'Best value only if you already use Adobe tools',
        ],
      },
      {
        name: 'Midjourney',
        vendor: 'Midjourney',
        url: 'https://www.midjourney.com/',
        bestFor: 'Distinctive, high-quality image generation',
        freePlan: 'No',
        pricing: 'Paid subscription plans.',
        summary:
          'Midjourney is known for striking, artistic images and offers fine control over style. It is a favorite for concept art, mood boards and creative campaigns.',
        pros: [
          'High image quality and aesthetic range',
          'Style and reference controls',
          'Active community for inspiration',
        ],
        cons: [
          'No free plan',
          'Not a layout tool: you still need an editor for finished designs',
        ],
      },
      {
        name: 'Figma',
        vendor: 'Figma',
        url: 'https://www.figma.com/',
        bestFor: 'Interface design, prototypes and design collaboration',
        freePlan: 'Yes',
        pricing: 'Free starter plan; Professional $15 per editor per month ($12 billed annually); Organization $45 per editor, billed annually.',
        pricingSource: { url: 'https://www.figma.com/pricing/' },
        summary:
          'Figma is the standard tool for designing websites and apps. Its AI features help generate first drafts of layouts, rename layers, create content and turn designs into prototypes faster.',
        pros: [
          'Industry standard for UI and product design',
          'Excellent real-time collaboration',
          'AI features speed up repetitive design tasks',
        ],
        cons: [
          'Learning curve for non-designers',
          'More than you need for simple social graphics',
        ],
      },
    ],
    howToChoose: [
      'For everyday marketing graphics, start with Canva’s free plan.',
      'If licensing matters for commercial work, prefer tools with clear commercial-use terms (such as Adobe Firefly) and read them.',
      'Use image generators (Midjourney) for concepts and visuals, then finish layouts in an editor.',
      'For websites and apps, learn Figma; its AI features are a bonus, not the main reason to use it.',
    ],
    faqs: [
      {
        q: 'Can I use AI-generated images commercially?',
        a: 'Often yes, but it depends on the tool’s terms and your plan. Copyright protection for purely AI-generated images is limited in many countries, so you may not be able to stop others from reusing them.',
      },
      {
        q: 'Will AI replace designers?',
        a: 'AI tools speed up production, but brand strategy, layout judgment and understanding the audience still need a human. Many designers now use AI as one tool among many.',
      },
      {
        q: 'Which tool is best for logos?',
        a: 'AI can help explore ideas, but a logo needs to be simple, original and legally safe to register. Treat AI output as inspiration and refine it, ideally with a designer.',
      },
    ],
  },
];

export function getResourceCategory(slug: string): ResourceCategory | undefined {
  return RESOURCE_CATEGORIES.find((c) => c.slug === slug);
}

/** CTA link for a tool: the affiliate link when there is one, otherwise the official site. */
export function toolLink(tool: ResourceTool): { href: string; rel: string; isAffiliate: boolean } {
  if (tool.affiliateUrl) {
    return { href: tool.affiliateUrl, rel: 'sponsored nofollow noopener noreferrer', isAffiliate: true };
  }
  return { href: tool.url, rel: 'nofollow noopener noreferrer', isAffiliate: false };
}
