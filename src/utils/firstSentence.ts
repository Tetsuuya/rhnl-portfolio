// "Next.js" and "v2.0" don't end a sentence: the mark has to be followed by a space or the end.
export const firstSentence = (text: string): string => text.trim().match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ?? text.trim();
