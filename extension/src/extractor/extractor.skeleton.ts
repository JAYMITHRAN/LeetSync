import { IProblem } from '../types/problem.interface';
import { ISubmission } from '../types/submission.interface';

export interface IExtractor {
  extractProblem(): Promise<IProblem | null>;
  extractSubmission(): Promise<ISubmission | null>;
}

/**
 * Extractor Architecture Skeleton
 * DO NOT implement LeetCode extraction or scraping logic yet per specifications.
 */
export class ExtractorSkeleton implements IExtractor {
  public async extractProblem(): Promise<IProblem | null> {
    // Placeholder skeleton: Logic to be implemented in future phase
    return Promise.resolve(null);
  }

  public async extractSubmission(): Promise<ISubmission | null> {
    // Placeholder skeleton: Logic to be implemented in future phase
    return Promise.resolve(null);
  }
}
