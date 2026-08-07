import { LoggerService } from '../logger/logger.service';
import { ISubmissionPayload } from '../types/payload.interface';

export interface IMVPJSONPayload {
  readonly platform: string;
  readonly problem: {
    readonly id: number | null;
    readonly title: string | null;
    readonly titleSlug: string | null;
    readonly difficulty: string | null;
    readonly tags: readonly string[] | null;
    readonly url: string | null;
    readonly language: string | null;
  };
  readonly submission: {
    readonly submissionId: number | null;
    readonly status: string | null;
    readonly runtime: string | null;
    readonly runtimePercentile: number | null;
    readonly memory: string | null;
    readonly memoryPercentile: number | null;
    readonly timestamp: number | null;
    readonly language: string | null;
    readonly code: string | null;
  };
  readonly solution: {
    readonly id: string | null;
    readonly timeComplexity: string | null;
    readonly spaceComplexity: string | null;
    readonly readmeContent: string | null;
  };
}

export class DevelopmentStorageService {
  private static instance: DevelopmentStorageService | null = null;
  private readonly logger: LoggerService;

  private constructor() {
    this.logger = LoggerService.getInstance('[LeetSync DevStorage]');
  }

  public static getInstance(): DevelopmentStorageService {
    if (!DevelopmentStorageService.instance) {
      DevelopmentStorageService.instance = new DevelopmentStorageService();
    }
    return DevelopmentStorageService.instance;
  }

  public async savePayload(payload: ISubmissionPayload): Promise<void> {
    try {
      this.logger.info('Processing submission payload in DevelopmentStorageService...');

      const mvpPayload = this.buildMvpPayload(payload);

      if (!this.validatePayload(mvpPayload)) {
        this.logger.warn('Payload validation warning: Some fields were missing or null.', {
          problemSlug: mvpPayload.problem.titleSlug,
        });
      }

      const jsonString = this.serializeJson(mvpPayload);

      this.logJson(mvpPayload, jsonString);

      // Stream payload directly to Web Dashboard Daemon Server
      await this.syncToDaemon(jsonString);
    } catch (err) {
      this.logger.warn('Non-fatal error in DevelopmentStorageService payload handling', err);
    }
  }

  private async syncToDaemon(jsonString: string): Promise<void> {
    try {
      this.logger.info('Transmitting payload directly to LeetSync Dashboard Daemon on http://localhost:9422/api/sync...');
      await fetch('http://localhost:9422/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: jsonString,
      });
      this.logger.info('Successfully mapped JSON payload directly to Web Dashboard!');
    } catch (err) {
      this.logger.warn('Could not connect to Daemon Bridge on port 9422.', err);
    }
  }

  private buildMvpPayload(payload: Partial<ISubmissionPayload>): IMVPJSONPayload {
    const problem = payload.problem;
    const submission = payload.submission;
    const solution = payload.solution;

    const slug = problem?.titleSlug || null;

    return {
      platform: 'leetcode',
      problem: {
        id: problem?.id ?? null,
        title: problem?.title ?? null,
        titleSlug: slug,
        difficulty: problem?.difficulty ?? null,
        tags: problem?.tags ? [...problem.tags] : null,
        url: slug ? `https://leetcode.com/problems/${slug}/` : null,
        language: problem?.language ?? null,
      },
      submission: {
        submissionId: submission?.submissionId ?? null,
        status: submission?.status ?? 'Accepted',
        runtime: submission?.runtime ?? null,
        runtimePercentile: submission?.runtimePercentile ?? null,
        memory: submission?.memory ?? null,
        memoryPercentile: submission?.memoryPercentile ?? null,
        timestamp: submission?.timestamp ?? Date.now(),
        language: submission?.language ?? null,
        code: submission?.code ?? null,
      },
      solution: {
        id: solution?.id ?? null,
        timeComplexity: solution?.timeComplexity ?? null,
        spaceComplexity: solution?.spaceComplexity ?? null,
        readmeContent: solution?.readmeContent ?? null,
      },
    };
  }

  private validatePayload(payload: IMVPJSONPayload): boolean {
    return Boolean(
      payload &&
      payload.platform === 'leetcode' &&
      payload.problem &&
      payload.submission
    );
  }

  private serializeJson(payload: IMVPJSONPayload): string {
    try {
      return JSON.stringify(payload, null, 2);
    } catch (err) {
      this.logger.warn('JSON serialization failed. Returning empty object representation.', err);
      return '{\n  "platform": "leetcode",\n  "error": "serialization_failed"\n}';
    }
  }

  private logJson(payload: IMVPJSONPayload, jsonString: string): void {
    console.log('[LeetSync MVP] Complete JSON Payload Object:', payload);
    console.log('[LeetSync MVP] Serialized JSON string:\n' + jsonString);
    this.logger.info(`JSON payload logged for problem slug: ${payload.problem.titleSlug || 'unknown'}`);
  }

  private async downloadJson(_problemSlug: string, _jsonString: string): Promise<void> {
    // Local disk download disabled - Direct GitHub Push enabled
    return;
  }
}

export const developmentStorageService = DevelopmentStorageService.getInstance();
