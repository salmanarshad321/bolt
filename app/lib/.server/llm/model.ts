import { getOpenAIModel as getNVIDIAOpenAIModel } from './openai-model';

export function getOpenAIModel(apiKey: string) {
  return getNVIDIAOpenAIModel(apiKey);
}
