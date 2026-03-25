export class FilmAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private noiseNode: AudioBufferSourceNode | null = null
  private noiseGain: GainNode | null = null
  private humOsc: OscillatorNode | null = null
  private humGain: GainNode | null = null
  private alarmOsc: OscillatorNode | null = null
  private alarmGain: GainNode | null = null
  private heartOsc: OscillatorNode | null = null
  private heartGain: GainNode | null = null

  init() {
    if (this.ctx) return
    this.ctx = new AudioContext()
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.value = 0.3
    this.masterGain.connect(this.ctx.destination)
  }

  // White noise / static
  startStatic(volume = 0.15) {
    if (!this.ctx || !this.masterGain) return
    const bufferSize = this.ctx.sampleRate * 2
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }
    this.noiseNode = this.ctx.createBufferSource()
    this.noiseNode.buffer = buffer
    this.noiseNode.loop = true
    this.noiseGain = this.ctx.createGain()
    this.noiseGain.gain.value = volume

    // Band-pass filter for more VHS-like static
    const filter = this.ctx.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.value = 3000
    filter.Q.value = 0.5

    this.noiseNode.connect(filter)
    filter.connect(this.noiseGain)
    this.noiseGain.connect(this.masterGain)
    this.noiseNode.start()
  }

  setStaticVolume(volume: number) {
    if (this.noiseGain) {
      this.noiseGain.gain.setTargetAtTime(volume, this.ctx!.currentTime, 0.1)
    }
  }

  stopStatic() {
    try {
      this.noiseNode?.stop()
    } catch {}
    this.noiseNode = null
    this.noiseGain = null
  }

  // Low frequency hum
  startHum(volume = 0.08) {
    if (!this.ctx || !this.masterGain) return
    this.humOsc = this.ctx.createOscillator()
    this.humOsc.type = "sawtooth"
    this.humOsc.frequency.value = 60
    this.humGain = this.ctx.createGain()
    this.humGain.gain.value = volume

    const filter = this.ctx.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.value = 200

    this.humOsc.connect(filter)
    filter.connect(this.humGain)
    this.humGain.connect(this.masterGain)
    this.humOsc.start()
  }

  setHumVolume(volume: number) {
    if (this.humGain) {
      this.humGain.gain.setTargetAtTime(volume, this.ctx!.currentTime, 0.1)
    }
  }

  stopHum() {
    try {
      this.humOsc?.stop()
    } catch {}
    this.humOsc = null
    this.humGain = null
  }

  // Alarm sound
  startAlarm(volume = 0.1) {
    if (!this.ctx || !this.masterGain) return
    this.alarmOsc = this.ctx.createOscillator()
    this.alarmOsc.type = "square"
    this.alarmOsc.frequency.value = 440
    this.alarmGain = this.ctx.createGain()
    this.alarmGain.gain.value = 0

    // LFO for pulsing
    const lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()
    lfo.frequency.value = 2
    lfoGain.gain.value = volume
    lfo.connect(lfoGain)
    lfoGain.connect(this.alarmGain.gain)
    lfo.start()

    this.alarmOsc.connect(this.alarmGain)
    this.alarmGain.connect(this.masterGain)
    this.alarmOsc.start()
  }

  stopAlarm() {
    try {
      this.alarmOsc?.stop()
    } catch {}
    this.alarmOsc = null
    this.alarmGain = null
  }

  // Heartbeat
  startHeartbeat(volume = 0.12) {
    if (!this.ctx || !this.masterGain) return
    this.heartOsc = this.ctx.createOscillator()
    this.heartOsc.type = "sine"
    this.heartOsc.frequency.value = 40
    this.heartGain = this.ctx.createGain()
    this.heartGain.gain.value = 0

    // Pulse at heartbeat rate
    const lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()
    lfo.frequency.value = 1.2 // ~72 BPM
    lfoGain.gain.value = volume
    lfo.connect(lfoGain)
    lfoGain.connect(this.heartGain.gain)
    lfo.start()

    this.heartOsc.connect(this.heartGain)
    this.heartGain.connect(this.masterGain)
    this.heartOsc.start()
  }

  stopHeartbeat() {
    try {
      this.heartOsc?.stop()
    } catch {}
    this.heartOsc = null
    this.heartGain = null
  }

  // Short burst static pop
  playPop() {
    if (!this.ctx || !this.masterGain) return
    const bufferSize = this.ctx.sampleRate * 0.08
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      const envelope = 1 - i / bufferSize
      data[i] = (Math.random() * 2 - 1) * envelope * envelope
    }
    const source = this.ctx.createBufferSource()
    source.buffer = buffer
    const gain = this.ctx.createGain()
    gain.gain.value = 0.4
    source.connect(gain)
    gain.connect(this.masterGain)
    source.start()
  }

  dispose() {
    this.stopStatic()
    this.stopHum()
    this.stopAlarm()
    this.stopHeartbeat()
    try {
      this.ctx?.close()
    } catch {}
    this.ctx = null
  }
}
