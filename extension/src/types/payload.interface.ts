import { IProblem } from './problem.interface';
import { ISubmission } from './submission.interface';
import { ISolution } from './solution.interface';

export interface IPayloadMetadata {
  readonly clientVersion: string;
  readonly capturedAt: number;
  readonly sourceOrigin: string;
}

export interface ISubmissionPayload {
  readonly submission: ISubmission;
  readonly problem: IProblem;
  readonly solution: ISolution;
  readonly metadata: IPayloadMetadata;
}
