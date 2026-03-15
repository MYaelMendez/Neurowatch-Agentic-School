export type ModuleId = 'agentic_arch' | 'tool_mcp' | 'claude_code' | 'prompt_eng' | 'context_rel' | 'meta_6' | 'meta_7' | 'meta_8' | 'meta_9' | 'meta_10';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Module {
  id: ModuleId;
  title: string;
  description: string;
  content: string;
  questions: Question[];
}

export interface UserProgress {
  completedModules: ModuleId[];
  scores: Record<string, number>;
}
