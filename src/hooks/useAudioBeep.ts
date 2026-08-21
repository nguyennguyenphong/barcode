export function useAudioBeep() {
  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioCtx.currentTime); // 800 Hz beep
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.12); // Beep for 120ms

      if (navigator.vibrate) {
        navigator.vibrate(100); // Vibrate for 100ms
      }
    } catch (e) {
      console.warn('Thiết bị không hỗ trợ AudioContext hoặc rung phản hồi:', e);
    }
  };

  return { playBeep };
}
