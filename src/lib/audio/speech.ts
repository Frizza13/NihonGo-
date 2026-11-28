export interface SpeechAvailability {
  supported: boolean;
  hasJapaneseVoice: boolean;
  voicesLoaded: boolean;
}

export function getSpeechAvailability(): SpeechAvailability {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { supported: false, hasJapaneseVoice: false, voicesLoaded: true };
  }
  const voices = window.speechSynthesis.getVoices();
  const hasJapaneseVoice = voices.some(
    (v) => v.lang && v.lang.toLowerCase().startsWith('ja'),
  );
  return {
    supported: true,
    hasJapaneseVoice,
    voicesLoaded: voices.length > 0,
  };
}

export function subscribeSpeechVoicesChanged(cb: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return () => {};
  }
  const synth = window.speechSynthesis;
  if (typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', cb);
    return () => synth.removeEventListener('voiceschanged', cb);
  }
  return () => {};
}

export function speakJapanese(text: string, rate = 1.0): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
    if (jpVoice) {
      utterance.voice = jpVoice;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
