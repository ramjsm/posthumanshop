import type { Mutation } from '~/types/catalog';

/**
 * Gets the image path for a mutation based on its name/model code
 */
export const getImageForMutation = (mutation: Mutation): string | null => {
  const modelMatches: Record<string, string> = {
    'ACS-9': '/images/ACS-9.png',
    'HLF-12': '/images/HLF-12.png', 
    'TMP-88': '/images/TMP-88.png'
  };
  
  // Check if mutation name contains any of the model codes
  for (const [code, imagePath] of Object.entries(modelMatches)) {
    if (mutation.name.includes(code)) {
      return imagePath;
    }
  }
  
  return null;
};

/**
 * Gets a fallback emoji for mutations without images based on category
 */
export const getFallbackEmojiForMutation = (mutation: Mutation): string => {
  const categoryEmojis: Record<string, string> = {
    'neural-enhancement': '🧠',
    'physical-augmentation': '💪',
    'sensory-modification': '👁️',
    'metabolic-alteration': '🫀',
    'genetic-rewrite': '🧬',
    'cybernetic-integration': '🤖',
    'bio-weaponry': '⚔️',
    'aesthetic-modification': '✨'
  };
  
  return categoryEmojis[mutation.category] || '🧪';
};