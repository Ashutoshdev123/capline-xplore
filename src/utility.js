// Utility functions for text processing
export const removeAnnotations = (text) => {
  if (!text) return '';
  return text.replace(/【\d+:\d+†source】/g, '');
};

export const processFormattedText = (text) => {
  if (!text) return '';

  let processedText = text;

  // Step 1: Remove annotations like [6:0†source]
  processedText = processedText.replace(/\[\d+:\d+†source\]/g, '');

  // Step 2: Convert Markdown headers to HTML headers
  processedText = processedText
    .replace(/^### (.*?)$/gm, '<h3>$1</h3>')
    .replace(/^#### (.*?)$/gm, '<h4>$1</h4>')
    .replace(/^## (.*?)$/gm, '<h2>$1</h2>')
    .replace(/^# (.*?)$/gm, '<h1>$1</h1>');

  // Step 3: Convert bold text (both **bold** and __bold__)
  processedText = processedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  processedText = processedText.replace(/__(.*?)__/g, '<strong>$1</strong>');

  // Step 4: Convert numbered lists (1., 2., etc.) with proper spacing
  processedText = processedText.replace(
    /^(\d+)\.\s*(.+)$/gm,
    '<div class="list-item" style="margin-top: 1em; font-weight: bold;">$1. $2</div>'
  );

  // Step 5: Convert hyphenated items into bullet points with padding and spacing
  processedText = processedText.replace(
    /^-\s*(.+)$/gm,
    '<div class="list-item" style="padding-left: 1em; margin-bottom: 0.5em;">• $1</div>'
  );

  // Step 6: Additional formatting for major sections like "Types of Leaves"
  processedText = processedText.replace(
    /(\d+\.\s*Types of Leaves)/g,
    '<h3 style="margin-top: 1em; font-weight: bold;">$1</h3>'
  );

  return processedText;
};

export function getGreetingMessage() {
  const currentHour = new Date().getHours();

  if (currentHour >= 5 && currentHour < 12) {
    return '☀️ Good morning';
  }
  if (currentHour >= 12 && currentHour < 17) {
    return '🌞 Good afternoon';
  }
  if (currentHour >= 17 && currentHour < 21) {
    return '🌆 Good evening';
  }
  return '🌌 Quiet evening ahead';
}
