export type SubmissionStatus = 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Memory Limit Exceeded' | 'Compile Error' | 'Runtime Error' | 'Pending';

export interface ISubmission {
  readonly submissionId: number;
  readonly problemId: number;
  readonly status: SubmissionStatus;
  readonly runtime: string;
  readonly runtimePercentile: number;
  readonly memory: string;
  readonly memoryPercentile: number;
  readonly timestamp: number;
  readonly language: string;
  readonly code: string;
}
