import { LoggerService } from '../logger/logger.service';
import { StorageService } from '../storage/storage.abstraction';
import { MessageBus } from '../shared/message-bus';
import { SPANavigationDetector } from '../utils/spa-navigation';
import { SubmissionObserver } from '../observer/submission-observer';
import { LeetCodeExtractor } from '../extractor/leetcode-extractor';
import { DevelopmentStorageService } from '../storage/development-storage.service';
import { ISubmissionPayload } from '../types/payload.interface';

export class ContentController {
  private readonly logger: LoggerService;
  private readonly storage: StorageService;
  private readonly messageBus: MessageBus;
  private readonly spaDetector: SPANavigationDetector;
  private readonly observer: SubmissionObserver;
  private readonly extractor: LeetCodeExtractor;

  constructor() {
    this.logger = LoggerService.getInstance('[LeetSync ContentScript]');
    this.storage = StorageService.getInstance();
    this.messageBus = MessageBus.getInstance();
    this.spaDetector = SPANavigationDetector.getInstance();
    this.observer = new SubmissionObserver();
    this.extractor = new LeetCodeExtractor();
  }

  public initialize(): void {
    this.logger.info('Content script initialized on LeetCode.');

    this.spaDetector.start({
      onProblemPageEnter: (url: string) => this.handleProblemPageEnter(url),
      onProblemPageExit: () => this.handleProblemPageExit(),
    });
  }

  public getMessageBus(): MessageBus {
    return this.messageBus;
  }

  public getObserver(): SubmissionObserver {
    return this.observer;
  }

  public getExtractor(): LeetCodeExtractor {
    return this.extractor;
  }

  private async handleProblemPageEnter(url: string): Promise<void> {
    const state = await this.storage.getState();
    if (!state.isEnabled) {
      this.logger.info('Extension is disabled in storage settings. Observer not started.');
      return;
    }

    this.logger.info(`Started observing problem page: ${url}`);
    this.observer.startObserving((resultElement: Element) => {
      this.handleAcceptedSubmission(resultElement);
    });
  }

  private handleProblemPageExit(): void {
    this.logger.info('Exited problem page. Disconnecting observer.');
    this.observer.stopObserving();
  }

  private async handleAcceptedSubmission(resultElement: Element): Promise<void> {
    try {
      this.logger.info('Handling accepted submission event...');
      const payload: ISubmissionPayload = this.extractor.extractSubmissionPayload(resultElement);

      this.logger.info('Successfully extracted submission payload:', {
        problemId: payload.problem.id,
        title: payload.problem.title,
        status: payload.submission.status,
        runtime: payload.submission.runtime,
        memory: payload.submission.memory,
      });

      // Pass payload to DevelopmentStorageService (Validates, Serializes JSON, Logs to console, and Downloads JSON)
      const devStorage = DevelopmentStorageService.getInstance();
      await devStorage.savePayload(payload);
    } catch (err) {
      this.logger.warn('Error occurred while handling accepted submission', err);
    }
  }
}
