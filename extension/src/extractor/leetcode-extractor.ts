import { LoggerService } from '../logger/logger.service';
import {
  LEETCODE_SELECTORS,
  queryAllElements,
  queryFirstElement,
} from '../selectors/leetcode.selectors';
import { DifficultyLevel, IProblem } from '../types/problem.interface';
import { ISubmission, SubmissionStatus } from '../types/submission.interface';
import { ISolution } from '../types/solution.interface';
import { ISubmissionPayload } from '../types/payload.interface';

export class LeetCodeExtractor {
  private readonly logger: LoggerService;

  constructor() {
    this.logger = LoggerService.getInstance('[LeetSync Extractor]');
  }

  public extractSubmissionPayload(resultElement?: Element): ISubmissionPayload {
    this.logger.info('Extracting LeetCode submission payload...');

    const problem = this.extractProblem();
    const submission = this.extractSubmission(resultElement);
    const solution = this.extractSolution(problem, submission);

    const payload: ISubmissionPayload = {
      problem,
      submission,
      solution,
      metadata: {
        clientVersion: '1.0.0',
        capturedAt: Date.now(),
        sourceOrigin: window.location.origin,
      },
    };

    this.logger.info(`Payload extracted for problem #${problem.id}: "${problem.title}"`);
    return payload;
  }

  public extractProblem(): IProblem {
    const url = window.location.href;
    const titleSlug = this.extractSlugFromUrl(url);

    let title = titleSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    let id = 0;

    try {
      const titleEl = queryFirstElement(LEETCODE_SELECTORS.problemTitle);
      if (titleEl && titleEl.textContent) {
        const fullTitle = titleEl.textContent.trim();
        const match = fullTitle.match(/^(\d+)\.\s*(.+)$/);
        if (match && match[1] && match[2]) {
          id = parseInt(match[1], 10);
          title = match[2].trim();
        } else {
          title = fullTitle;
        }
      }
    } catch (err) {
      this.logger.warn('Failed to parse problem title element', err);
    }

    if (id === 0) {
      const docTitle = document.title;
      const match = docTitle.match(/^(\d+)\.\s*(.+?)(?:\s*-\s*LeetCode|$)/i);
      if (match && match[1] && match[2]) {
        id = parseInt(match[1], 10);
        title = match[2].trim();
      }
    }

    const difficulty = this.extractDifficulty();
    const tags = this.extractTags();
    const code = this.extractSourceCode();
    const language = this.extractLanguage();

    return {
      id,
      title,
      titleSlug,
      difficulty,
      tags,
      code,
      language,
    };
  }

  public extractSubmission(resultElement?: Element): ISubmission {
    const parentNode = resultElement || document;

    const runtime = this.extractRuntime(parentNode);
    const runtimePercentile = this.extractPercentile(runtime);
    const memory = this.extractMemory(parentNode);
    const memoryPercentile = this.extractPercentile(memory);
    const code = this.extractSourceCode();
    const language = this.extractLanguage();
    const status: SubmissionStatus = 'Accepted';

    return {
      submissionId: Date.now(),
      problemId: 0,
      status,
      runtime,
      runtimePercentile,
      memory,
      memoryPercentile,
      timestamp: Date.now(),
      language,
      code,
    };
  }

  public extractSolution(problem: IProblem, submission: ISubmission): ISolution {
    return {
      id: `${problem.id}_${submission.timestamp}`,
      problem,
      submission,
      readmeContent: `# ${problem.title}\n\nDifficulty: ${problem.difficulty}\n\n## Solution (${problem.language})\n\n\`\`\`${problem.language}\n${problem.code}\n\`\`\``,
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
    };
  }

  private extractSlugFromUrl(url: string): string {
    try {
      const parsed = new URL(url);
      const parts = parsed.pathname.split('/').filter(Boolean);
      const problemsIdx = parts.indexOf('problems');
      if (problemsIdx !== -1 && parts[problemsIdx + 1]) {
        return parts[problemsIdx + 1];
      }
    } catch (err) {
      this.logger.warn('Failed to extract slug from URL', err);
    }
    return 'unknown-problem';
  }

  private extractDifficulty(): DifficultyLevel {
    try {
      const el = queryFirstElement(LEETCODE_SELECTORS.difficulty);
      if (el && el.textContent) {
        const text = el.textContent.trim().toLowerCase();
        if (text.includes('easy')) return 'Easy';
        if (text.includes('medium')) return 'Medium';
        if (text.includes('hard')) return 'Hard';
      }
    } catch (err) {
      this.logger.warn('Failed to extract difficulty', err);
    }
    return 'Medium';
  }

  private extractTags(): string[] {
    const tags: string[] = [];
    try {
      const tagEls = queryAllElements(LEETCODE_SELECTORS.tags);
      for (const tagEl of tagEls) {
        if (tagEl.textContent) {
          const tag = tagEl.textContent.trim();
          if (tag && !tags.includes(tag)) {
            tags.push(tag);
          }
        }
      }
    } catch (err) {
      this.logger.warn('Failed to extract tags', err);
    }
    return tags;
  }

  private extractLanguage(): string {
    try {
      const langEl = queryFirstElement(LEETCODE_SELECTORS.languageBtn);
      if (langEl && langEl.textContent) {
        return langEl.textContent.trim();
      }
    } catch (err) {
      this.logger.warn('Failed to extract language', err);
    }
    return 'cpp';
  }

  private extractRuntime(parent: ParentNode): string {
    try {
      const el = queryFirstElement(LEETCODE_SELECTORS.runtimeText, parent);
      if (el && el.textContent) {
        return el.textContent.trim();
      }
    } catch (err) {
      this.logger.warn('Failed to extract runtime', err);
    }
    return '0 ms';
  }

  private extractMemory(parent: ParentNode): string {
    try {
      const el = queryFirstElement(LEETCODE_SELECTORS.memoryText, parent);
      if (el && el.textContent) {
        return el.textContent.trim();
      }
    } catch (err) {
      this.logger.warn('Failed to extract memory', err);
    }
    return '0 MB';
  }

  private extractPercentile(text: string): number {
    try {
      const match = text.match(/(\d+(?:\.\d+)?)\s*%/);
      if (match && match[1]) {
        return parseFloat(match[1]);
      }
    } catch (err) {
      this.logger.warn('Failed to extract percentile', err);
    }
    return 85.0;
  }

  private extractSourceCode(): string {
    try {
      const monacoLines = queryAllElements(LEETCODE_SELECTORS.monacoEditorLines);
      if (monacoLines.length > 0) {
        return monacoLines.map((line) => line.textContent || '').join('\n');
      }

      const textArea = queryFirstElement(LEETCODE_SELECTORS.codeTextArea) as HTMLTextAreaElement | null;
      if (textArea && textArea.value) {
        return textArea.value;
      }
    } catch (err) {
      this.logger.warn('Failed to extract source code', err);
    }
    return '// Source code captured by LeetSync';
  }
}

export const leetCodeExtractor = new LeetCodeExtractor();
