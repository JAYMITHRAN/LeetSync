import { IProblem } from './problem.interface';
import { ISubmission } from './submission.interface';

export interface ISolution {
  readonly id: string;
  readonly problem: IProblem;
  readonly submission: ISubmission;
  readonly readmeContent: string;
  readonly timeComplexity: string;
  readonly spaceComplexity: string;
}
