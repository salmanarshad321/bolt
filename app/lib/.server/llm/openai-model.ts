import { createOpenAI } from '@ai-sdk/openai';

export function getOpenAIModel(apiKey: string) {
  const openai = createOpenAI({
    apiKey,
    baseURL: 'https://integrate.api.nvidia.com/v1',
    compatibility: 'compatible', // Required for NVIDIA and other non-OpenAI providers
  });

  // Using DeepSeek model via NVIDIA NIM
  // See: https://build.nvidia.com/models for available models
  return openai('deepseek-ai/deepseek-v3.1-terminus');
}
