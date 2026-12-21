import type { LocalArticle } from '@/lib/local-articles';
import buildYourFirstAiWorkflow from './build-your-first-ai-workflow';
import evaluateAiToolsBeforeYouPay from './evaluate-ai-tools-before-you-pay';
import writeBetterAiPromptsForWork from './write-better-ai-prompts-for-work';

/** Register every local article here. */
export const LOCAL_ARTICLES: LocalArticle[] = [
  writeBetterAiPromptsForWork,
  buildYourFirstAiWorkflow,
  evaluateAiToolsBeforeYouPay,
];
