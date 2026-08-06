export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface IProblem {
  readonly id: number;
  readonly title: string;
  readonly titleSlug: string;
  readonly difficulty: DifficultyLevel;
  readonly tags: readonly string[];
  readonly code: string;
  readonly language: string;
}
