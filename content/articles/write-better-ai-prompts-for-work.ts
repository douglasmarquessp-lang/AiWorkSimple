import type { LocalArticle } from '@/lib/local-articles';
import { SITE_OWNER } from '@/lib/site';

const article: LocalArticle = {
  slug: 'write-better-ai-prompts-for-work',
  title: 'How to Write Better AI Prompts for Work: A Practical Framework',
  metaTitle: 'How to Write Better AI Prompts for Work (Practical Framework)',
  description:
    'A simple five-part framework for writing AI prompts that produce useful work output, with before-and-after examples and common mistakes to avoid.',
  category: 'Guides',
  tags: ['prompting', 'ChatGPT', 'Claude', 'AI writing'],
  author: SITE_OWNER,
  publishedAt: '2026-12-21',
  updatedAt: '2026-12-30',
  keyword: 'AI prompts for work',
  image: '/articles/ai-prompt-framework.svg',
  imageAlt: 'Diagram of the five parts of a work prompt: context, task, audience, format and constraints, leading to a better draft',
  body: `
Most disappointing AI output has the same cause: the request was too vague. When you ask an AI assistant to "write an email about the project delay", it has to guess who the email is for, what the delay is, how formal to be and what you want the reader to do next. It fills those gaps with safe, generic choices, and you get a safe, generic email.

The good news is that you do not need special tricks or secret phrases to get better results. You need to give the model the same information you would give a capable new colleague. This guide walks through a simple framework for writing AI prompts for work. You can use it with any assistant, including ChatGPT, Claude, Gemini or Copilot.

The idea matches what the vendors recommend. OpenAI's own [prompting guide for ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-for-chatgpt) says to be clear and specific, give enough context, and refine the prompt after you see the first answer.

## The five-part prompt framework

A useful work prompt usually covers five things. You will not need all five every time, but checking them takes ten seconds and saves several rounds of back-and-forth.

1. **Context** – the situation and the background the model cannot know.
2. **Task** – exactly what you want it to produce.
3. **Audience** – who will read or use the output.
4. **Format** – length, structure and style.
5. **Constraints** – what to avoid, what must be included and what "good" looks like.

### 1. Context: share what only you know

AI models know a lot about the world in general and nothing about your project, your customer or your company's history. Context is where most of the quality comes from.

Useful context includes the goal behind the task, relevant facts and numbers, what has already been tried, and any documents the model should use. If you can paste in the source material, such as meeting notes, a previous report or a product description, do it. A model working from your real notes will invent far less than one working from a one-line summary.

### 2. Task: use a clear verb and a clear deliverable

"Help me with the launch" is a topic, not a task. Compare it with "Draft three subject lines for the launch announcement email" or "Turn these notes into a one-page project brief". A good task names one deliverable. If you need several things, either list them explicitly or ask for them one at a time.

### 3. Audience: say who it is for

The same information should be written very differently for your CFO, a new customer and your own team. Tell the model who the reader is and what they care about. For example: "The reader is a busy operations manager who wants to know whether this affects their team's schedule."

### 4. Format: describe the shape of the output

If you want bullet points, a table, a two-paragraph email or a 150-word summary, say so. Format instructions are some of the most reliable instructions a model follows, and they make output much easier to use without editing.

### 5. Constraints: set the boundaries

Constraints prevent the most common annoyances. Examples:

- "Do not invent figures. If information is missing, write [MISSING] instead."
- "Avoid jargon and buzzwords."
- "Keep it under 120 words."
- "Use American English."
- "Include the March 14 deadline."

The first example is especially valuable for work tasks. Asking the model to flag gaps rather than fill them reduces the chance of confident-sounding mistakes.

## A before-and-after example

Here is a typical first attempt:

> Write an email about the project delay.

And here is the same request using the framework:

> **Context:** We are building a new customer portal for a client. Launch was planned for March 3. Their security review took two weeks longer than expected, so launch will move to March 17. Everything else is on track.
>
> **Task:** Draft an email from me (project lead) to the client's head of operations explaining the new date.
>
> **Audience:** She is supportive but under pressure from her own leadership, so she needs something she can forward.
>
> **Format:** Under 150 words. Short paragraphs. Subject line first.
>
> **Constraints:** Do not blame the security team. Do not apologize more than once. End with a clear next step: a 15-minute call this week.

The second prompt takes about a minute longer to write. In return, the first draft is usually close to sendable, and you spend your time adjusting tone rather than rewriting from scratch.

## A second example: messy notes into an update

The framework also works when the source is messy. The notes below are invented for illustration.

> **Context:** These are my raw notes from today's project meeting: "Ana finished supplier list. Two quotes in, third late. Budget ok?? Need decision on packaging by Friday. Leo off next week."
>
> **Task:** Turn them into a status update.
>
> **Audience:** My manager, who reads updates on her phone.
>
> **Format:** Three short bullets: done, at risk, decision needed.
>
> **Constraints:** Use only what is in the notes. If something is unclear, list it as a question for me instead of guessing.

A good answer to this prompt has three bullets plus at least one question: is the budget confirmed or not? If the assistant writes "the budget is on track", it guessed. That is your cue to correct it, and a reason to keep the last constraint in your saved version.

| What went wrong | Which part was missing |
| --- | --- |
| The tone is too formal or too casual | Audience |
| The answer is far too long | Format |
| It includes facts you never gave it | Constraints |
| It is correct but useless | Context |
| It covers three topics at once | Task |

Use this table in reverse. When an answer disappoints you, find the row that matches and fix only that part of the prompt.

## Iterate instead of starting over

Treat the first answer as a draft, not a verdict. Specific follow-up instructions work better than starting a new chat:

- "Make the second paragraph more direct."
- "Give me two alternative openings: one formal, one friendly."
- "What information is missing that would make this stronger?"
- "Shorten this by a third without losing the deadline or the call to action."

That third question is underrated. Asking the model what it needs often reveals context you forgot to include.

## Give examples when style matters

If you need a particular voice, such as the style of your company newsletter, show an example rather than describing it. Paste one or two short samples and say "Match the tone and structure of these examples." Models are usually better at imitating a concrete sample than at interpreting adjectives like "punchy" or "professional but warm". OpenAI's [prompt best practices](https://help.openai.com/en/articles/6654000) make the same point: show the output format you want through examples.

Be careful to strip personal or confidential information from examples before you paste them, and follow your organization's rules about which tools are approved for which kinds of data.

## Save prompts you reuse

If you write the same kind of thing every week, such as status updates, meeting summaries or customer replies, save the prompt as a template. Most assistants now let you store custom instructions, project files or reusable prompts. A simple document of your best prompts is also fine.

A reusable template might look like this:

> Summarize the meeting notes below for people who missed the meeting.
> Format: three sections – Decisions, Action items (owner and due date), Open questions.
> Keep it under 200 words. If an owner or date is missing, write [UNASSIGNED].
>
> Notes: [paste here]

## Common mistakes to avoid

**Asking for everything at once.** A prompt that asks for research, a strategy, a slide outline and an email in one go usually does all four badly. Break large jobs into steps.

**Trusting facts without checking.** AI models can produce plausible but wrong names, numbers, quotes and dates. Check anything that will be published, sent to a client or used for a decision.

**Over-engineering.** You do not need elaborate role-play or long lists of rules for simple tasks. If a short prompt gives you what you need, use it.

**Forgetting the reader.** Output can be technically correct and still miss the point if the model does not know who it is for.

## A quick checklist

Before you press enter on an important prompt, ask yourself:

- Have I given the background the model cannot know?
- Is there one clear deliverable?
- Have I said who the audience is?
- Have I described the format and length?
- Have I told it what to avoid, and to flag missing information instead of guessing?

## Where to go next

Better prompts make every AI tool more useful, but the right tool still matters. If you are deciding which assistant to use for writing, our [AI writing tools comparison](/resources/ai-writing) covers the main options and their trade-offs. And once you have a prompt you use every week, you may be ready to [build your first simple AI workflow](/articles/build-your-first-ai-workflow).

## Sources

- OpenAI Help Center: [Prompt engineering best practices for ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-for-chatgpt)
- OpenAI Help Center: [Best practices for prompt engineering](https://help.openai.com/en/articles/6654000)
`,
};

export default article;
