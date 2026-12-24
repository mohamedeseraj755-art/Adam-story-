export function canUseSpeech(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!canUseSpeech()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore errors from browsers blocking synthesis cancel
  }
}

export function speakStoryText(text: string, onEnd?: () => void): boolean {
  if (!canUseSpeech()) return false;
  try {
    window.speechSynthesis.cancel();
    // Remove Arabic diacritic quotes/emojis so English voice reads smoothly
    const clean = text
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
      .replace(/﴿[^﴾]*﴾/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'en-GB';
    utterance.rate = 0.92;
    utterance.pitch = 1.04;
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}
