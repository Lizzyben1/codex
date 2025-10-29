export class AudioManager {
  constructor() {
    this.audioEnabled = true;
    this.context = null;
  }

  toggle() {
    this.audioEnabled = !this.audioEnabled;
    return this.audioEnabled;
  }

  playTone(type = 'neutral') {
    if (!this.audioEnabled) return;
    if (!window.AudioContext) return;

    if (!this.context) {
      this.context = new AudioContext();
    }

    const duration = 0.2;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type === 'win' ? 'triangle' : type === 'lose' ? 'sawtooth' : 'sine';
    oscillator.frequency.value = type === 'win' ? 880 : type === 'lose' ? 220 : 440;
    gain.gain.value = 0.05;

    oscillator.connect(gain);
    gain.connect(this.context.destination);

    oscillator.start();
    oscillator.stop(this.context.currentTime + duration);
  }
}
