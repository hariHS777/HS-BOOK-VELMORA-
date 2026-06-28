/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class AmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private isPlaying: boolean = false;
  private lfo: OscillatorNode | null = null;

  constructor() {}

  private init() {
    if (this.ctx) return;

    // Support standard AudioContext
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    
    // Master Gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    // Warm Lowpass Filter
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.setValueAtTime(320, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(2.5, this.ctx.currentTime);
    this.filter.connect(this.masterGain);

    // Delay/Reverb Loop for Space
    this.delayNode = this.ctx.createDelay(2.0);
    this.delayNode.delayTime.setValueAtTime(0.6, this.ctx.currentTime);
    
    this.delayGain = this.ctx.createGain();
    this.delayGain.gain.setValueAtTime(0.45, this.ctx.currentTime); // 45% feedback

    // Connect filter to delay, and delay feedback loop
    this.filter.connect(this.delayNode);
    this.delayNode.connect(this.delayGain);
    this.delayGain.connect(this.delayNode); // feedback loop
    this.delayGain.connect(this.masterGain); // send to output
  }

  public async start() {
    this.init();
    if (!this.ctx || this.isPlaying) return;

    // Resume context if suspended
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    this.isPlaying = true;

    // Fade in master volume
    this.masterGain?.gain.cancelScheduledValues(t);
    this.masterGain?.gain.setValueAtTime(0, t);
    this.masterGain?.gain.linearRampToValueAtTime(0.4, t + 2.5); // Warm ambient volume

    // Create Oscillators for Warm Pad Chord
    // Chord: A1 (55Hz), A2 (110Hz), E3 (164.8Hz), C4 (261.6Hz), E4 (329.6Hz)
    const frequencies = [55.0, 110.0, 164.81, 261.63, 329.63];
    const types: OscillatorType[] = ["triangle", "sine", "triangle", "sine", "triangle"];

    this.oscillators = [];

    frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.filter) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = types[idx % types.length];
      osc.frequency.setValueAtTime(freq, t);
      
      // Detune slightly to create thick chorus effect
      const detuneAmount = (idx - 2) * 4.5 + (Math.random() - 0.5) * 3;
      osc.detune.setValueAtTime(detuneAmount, t);

      // Low volume for individual oscillators so they don't clip
      oscGain.gain.setValueAtTime(idx === 0 ? 0.25 : 0.12, t);

      osc.connect(oscGain);
      oscGain.connect(this.filter);
      
      osc.start(t);
      this.oscillators.push(osc);
    });

    // Create LFO to slowly sweep the filter cutoff (breathing library effect)
    this.lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    
    this.lfo.frequency.setValueAtTime(0.08, t); // Very slow sweep (12 seconds)
    lfoGain.gain.setValueAtTime(120, t); // Sweep range (120 Hz)

    this.lfo.connect(lfoGain);
    if (this.filter) {
      lfoGain.connect(this.filter.frequency);
    }
    this.lfo.start(t);

    // Start random chime generator (ambient magic gold dust)
    this.startChimeLoop();
  }

  public stop() {
    if (!this.isPlaying || !this.ctx) return;

    const t = this.ctx.currentTime;
    
    // Fade out volume
    this.masterGain?.gain.cancelScheduledValues(t);
    this.masterGain?.gain.setValueAtTime(this.masterGain.gain.value, t);
    this.masterGain?.gain.linearRampToValueAtTime(0, t + 1.8);

    // Stop oscillators after fade out completes
    setTimeout(() => {
      if (!this.isPlaying) {
        this.oscillators.forEach(osc => {
          try { osc.stop(); } catch(e) {}
        });
        this.oscillators = [];
        
        try { this.lfo?.stop(); } catch(e) {}
        this.lfo = null;
      }
    }, 2000);

    this.isPlaying = false;
    if (this.chimeTimer) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
  }

  private startChimeLoop() {
    if (this.chimeTimer) clearInterval(this.chimeTimer);

    // Trigger first chime after a short delay
    setTimeout(() => this.triggerChime(), 1000);

    // Repeat at random intervals between 4 and 9 seconds
    this.chimeTimer = window.setInterval(() => {
      if (this.isPlaying && Math.random() > 0.3) {
        this.triggerChime();
      }
    }, 5500);
  }

  public triggerChime() {
    if (!this.ctx || !this.isPlaying || !this.filter) return;

    const t = this.ctx.currentTime;
    
    // Magical Pentatonic Notes (frequencies): A5 (880), C6 (1046.5), D6 (1174.7), E6 (1318.5), G6 (1568), A6 (1760)
    const notes = [880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.00];
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);

    // Soft high volume trigger with instant rise and long golden decay
    gainNode.gain.setValueAtTime(0, t);
    gainNode.gain.linearRampToValueAtTime(0.04 + Math.random() * 0.03, t + 0.1); // soft peaks
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 4.5); // long sustain decay

    osc.connect(gainNode);
    
    // Connect to the delay/reverb channel to maximize magical cathedral depth
    if (this.delayNode) {
      gainNode.connect(this.delayNode);
    }
    gainNode.connect(this.masterGain!);

    osc.start(t);
    osc.stop(t + 5.0);
  }
}
