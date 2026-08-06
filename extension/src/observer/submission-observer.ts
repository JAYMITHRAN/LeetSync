import { LoggerService } from '../logger/logger.service';
import { LEETCODE_SELECTORS, queryFirstElement } from '../selectors/leetcode.selectors';

export type OnAcceptedCallback = (resultElement: Element) => void;

export class SubmissionObserver {
  private readonly logger: LoggerService;
  private observer: MutationObserver | null = null;
  private isObservingState = false;
  private onAcceptedCallback: OnAcceptedCallback | null = null;
  private processedNodes: Set<Element> = new Set();
  private lastProcessedSignature = '';
  private lastProcessedTimestamp = 0;
  private readonly DUPLICATE_COOLDOWN_MS = 3000;

  constructor() {
    this.logger = LoggerService.getInstance('[LeetSync Observer]');
  }

  public startObserving(onAccepted: OnAcceptedCallback): void {
    if (this.isObservingState) {
      this.stopObserving();
    }

    this.onAcceptedCallback = onAccepted;
    const targetNode = this.getObservationTarget();

    if (!targetNode) {
      this.logger.warn('Observation target container not found in DOM.');
      return;
    }

    this.observer = new MutationObserver(this.handleMutations);

    // Observe strictly childList and subtree of target node
    this.observer.observe(targetNode, {
      childList: true,
      subtree: true,
    });

    this.isObservingState = true;
    this.logger.info('MutationObserver started watching DOM for accepted submissions.');

    // Immediate check in case result is already rendered
    this.scanForAcceptedResult(targetNode);
  }

  public stopObserving(): void {
    if (this.observer !== null) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.isObservingState = false;
    this.onAcceptedCallback = null;
    this.processedNodes.clear();
    this.logger.info('MutationObserver disconnected.');
  }

  public isObserving(): boolean {
    return this.isObservingState;
  }

  private getObservationTarget(): ParentNode | null {
    // Observe root or main container subtree
    return (
      (document.getElementById('__next') as ParentNode | null) ||
      (document.getElementById('app') as ParentNode | null) ||
      (document.getElementById('root') as ParentNode | null) ||
      document.body
    );
  }

  private handleMutations = (mutations: MutationRecord[]): void => {
    for (const mutation of mutations) {
      if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
        for (const node of Array.from(mutation.addedNodes)) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            this.scanForAcceptedResult(node as Element);
          }
        }
      }
    }
  };

  private scanForAcceptedResult(root: ParentNode): void {
    const resultElement = queryFirstElement(LEETCODE_SELECTORS.resultContainer, root) ||
      queryFirstElement(LEETCODE_SELECTORS.statusText, root);

    if (!resultElement) return;

    if (this.processedNodes.has(resultElement)) {
      return;
    }

    const textContent = (resultElement.textContent || '').trim();
    if (this.isAcceptedStatus(textContent)) {
      const signature = `${textContent}_${resultElement.className}_${resultElement.children.length}`;
      const now = Date.now();

      // Duplicate prevention check
      if (
        signature === this.lastProcessedSignature &&
        now - this.lastProcessedTimestamp < this.DUPLICATE_COOLDOWN_MS
      ) {
        return;
      }

      this.processedNodes.add(resultElement);
      this.lastProcessedSignature = signature;
      this.lastProcessedTimestamp = now;

      this.logger.info('Detected "Accepted" submission result in DOM!');
      this.onAcceptedCallback?.(resultElement);
    }
  }

  private isAcceptedStatus(text: string): boolean {
    if (!text) return false;
    const lower = text.toLowerCase();

    // Must strictly equal or start with "accepted"
    const isAccepted = lower.includes('accepted') &&
      !lower.includes('wrong answer') &&
      !lower.includes('error') &&
      !lower.includes('exceeded');

    return isAccepted;
  }
}

export const submissionObserver = new SubmissionObserver();
