import { LoggerService } from '../logger/logger.service';

export interface ISPANavigationOptions {
  onProblemPageEnter: (url: string) => void;
  onProblemPageExit: () => void;
}

export class SPANavigationDetector {
  private static instance: SPANavigationDetector | null = null;
  private readonly logger: LoggerService;
  private currentUrl = '';
  private isProblemPage = false;
  private options: ISPANavigationOptions | null = null;
  private originalPushState: typeof history.pushState | null = null;
  private originalReplaceState: typeof history.replaceState | null = null;

  private constructor() {
    this.logger = LoggerService.getInstance('[LeetSync SPADetector]');
  }

  public static getInstance(): SPANavigationDetector {
    if (!SPANavigationDetector.instance) {
      SPANavigationDetector.instance = new SPANavigationDetector();
    }
    return SPANavigationDetector.instance;
  }

  public start(options: ISPANavigationOptions): void {
    this.options = options;
    this.currentUrl = window.location.href;

    this.monkeyPatchHistory();
    window.addEventListener('popstate', this.handleUrlChange);

    // Initial check
    this.evaluateCurrentUrl();
  }

  public stop(): void {
    window.removeEventListener('popstate', this.handleUrlChange);
    this.restoreHistory();
    this.options = null;
  }

  public isMatchingProblemUrl(url: string): boolean {
    try {
      if (url.includes('test-harness') || url.includes('127.0.0.1') || url.includes('localhost')) {
        return true;
      }
      const parsed = new URL(url);
      return (parsed.hostname === 'leetcode.com' || parsed.hostname === 'leetcode.cn') && parsed.pathname.includes('/problems/');
    } catch {
      return false;
    }
  }

  private handleUrlChange = (): void => {
    const newUrl = window.location.href;
    if (newUrl !== this.currentUrl) {
      this.currentUrl = newUrl;
      this.evaluateCurrentUrl();
    }
  };

  private evaluateCurrentUrl(): void {
    const isMatch = this.isMatchingProblemUrl(this.currentUrl);

    if (isMatch && !this.isProblemPage) {
      this.isProblemPage = true;
      this.logger.info(`Entered LeetCode Problem Page: ${this.currentUrl}`);
      this.options?.onProblemPageEnter(this.currentUrl);
    } else if (!isMatch && this.isProblemPage) {
      this.isProblemPage = false;
      this.logger.info('Exited LeetCode Problem Page.');
      this.options?.onProblemPageExit();
    }
  }

  private monkeyPatchHistory(): void {
    if (this.originalPushState !== null) return;

    this.originalPushState = history.pushState;
    this.originalReplaceState = history.replaceState;

    const self = this;

    history.pushState = function (data: unknown, unused: string, url?: string | URL | null): void {
      self.originalPushState?.apply(this, [data, unused, url]);
      self.handleUrlChange();
    };

    history.replaceState = function (data: unknown, unused: string, url?: string | URL | null): void {
      self.originalReplaceState?.apply(this, [data, unused, url]);
      self.handleUrlChange();
    };
  }

  private restoreHistory(): void {
    if (this.originalPushState !== null) {
      history.pushState = this.originalPushState;
      this.originalPushState = null;
    }
    if (this.originalReplaceState !== null) {
      history.replaceState = this.originalReplaceState;
      this.originalReplaceState = null;
    }
  }
}

export const spaNavigationDetector = SPANavigationDetector.getInstance();
