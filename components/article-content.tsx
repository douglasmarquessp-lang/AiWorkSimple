import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { prepareArticleContent } from '@/lib/article-content';

interface ArticleContentProps {
  content: string;
}

export function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div className="article-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{prepareArticleContent(content)}</ReactMarkdown>
    </div>
  );
}
