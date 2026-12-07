const preference = 'mg-interaction-sound';
interface Cue {
  notes: readonly number[];
  step: number;
  tail: number;
  glide: number;
  level: number;
  wave?: OscillatorType;
}

const cues: Record<string, Cue> = {
  ui: { notes: [420, 560], step: .022, tail: .06, glide: -240, level: .24, wave: 'triangle' },
  menu: { notes: [335, 440], step: .018, tail: .049, glide: -320, level: .21, wave: 'triangle' },
  theme: { notes: [315, 510], step: .04, tail: .085, glide: -95, level: .25 },
  draft: { notes: [440, 554, 660], step: .043, tail: .105, glide: -115, level: .28 },
  verixa: { notes: [645, 915], step: .036, tail: .072, glide: -320, level: .23, wave: 'triangle' },
  'verixa-reset': { notes: [590, 380], step: .034, tail: .066, glide: 160, level: .22, wave: 'triangle' },
  'verixa-logo': { notes: [320, 680, 1050], step: .044, tail: .091, glide: -340, level: .24, wave: 'triangle' },
  capture: { notes: [320, 520, 710], step: .028, tail: .059, glide: -390, level: .23, wave: 'triangle' },
  extract: { notes: [550, 680, 760], step: .023, tail: .056, glide: -180, level: .23, wave: 'triangle' },
  verify: { notes: [320, 270], step: .047, tail: .082, glide: 140, level: .25, wave: 'triangle' },
  approve: { notes: [395, 395], step: .058, tail: .065, glide: 80, level: .24 },
  analyze: { notes: [440, 550], step: .032, tail: .085, glide: -190, level: .24 },
  gst: { notes: [520, 650, 520], step: .034, tail: .076, glide: -105, level: .23 },
  financials: { notes: [440, 554, 750], step: .037, tail: .091, glide: -65, level: .24 },
  insights: { notes: [470, 590, 705, 890], step: .041, tail: .101, glide: -115, level: .26 },
  'docmint-reset': { notes: [490, 330], step: .03, tail: .061, glide: 180, level: .22 },
  'docmint-logo': { notes: [294, 392, 587], step: .047, tail: .11, glide: -130, level: .25 },
};

const outputLevel = .66;
const cueGap = .23;

let enabled = true;
let audio: AudioContext | undefined;
let bus: GainNode | undefined;
let nextCueAt = 0;
let activeCue: GainNode | undefined;
let generation = 0;
let pending: Promise<void> | undefined;

async function unlock() {
  if (!audio) {
    audio = new AudioContext();
    bus = audio.createGain();
    bus.gain.value = outputLevel;
    bus.connect(audio.destination);
    audio.addEventListener('statechange', sync);
  }
  if (audio.state === 'running') return;
  pending ??= audio.resume().finally(() => { pending = undefined; });
  await pending;
}

export async function playCue(name = 'ui', fromGesture = false) {
  if (!enabled || document.hidden) return;
  const request = generation;
  if (fromGesture && audio?.state !== 'running') {
    if (!navigator.userActivation?.isActive) return;
    try { await unlock(); } catch { sync(); return; }
  }
  if (!enabled || request !== generation || audio?.state !== 'running' || !bus) return;
  const context = audio;
  const now = context.currentTime;
  if (now < nextCueAt) return;

  const cue = Object.hasOwn(cues, name) ? cues[name] : cues.ui;
  const start = now + .004;
  const end = start + (cue.notes.length - 1) * cue.step + cue.tail;
  nextCueAt = Math.max(start + cueGap, end + .018);

  const voice = context.createGain();
  voice.connect(bus);
  activeCue = voice;
  cue.notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const onset = start + index * cue.step;
    const release = onset + cue.tail;
    oscillator.type = cue.wave ?? 'sine';
    oscillator.frequency.value = frequency;
    oscillator.detune.setValueAtTime(cue.glide, onset);
    oscillator.detune.linearRampToValueAtTime(0, onset + .019);
    envelope.gain.setValueAtTime(.0001, onset);
    envelope.gain.exponentialRampToValueAtTime(cue.level / (1 + index * .52), onset + .0035);
    envelope.gain.exponentialRampToValueAtTime(.0001, release);
    oscillator.connect(envelope).connect(voice);
    oscillator.start(onset);
    oscillator.stop(release);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
      if (index === cue.notes.length - 1) {
        voice.disconnect();
        if (activeCue === voice) activeCue = undefined;
      }
    };
  });
}

function muteCurrentCue() {
  if (!activeCue || !audio) return;
  activeCue.gain.setTargetAtTime(0, audio.currentTime, .002);
}

const controls = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-sound]'));
function sync() {
  for (const button of controls) {
    button.setAttribute('aria-pressed', String(enabled));
    button.dataset.audioState = enabled ? (audio?.state === 'running' ? 'ready' : 'awaiting-gesture') : 'off';
    button.title = (enabled && audio?.state !== 'running' ? button.dataset.startHint : undefined) ?? '';
  }
}
if ('AudioContext' in window) {
  try { enabled = localStorage.getItem(preference) !== 'off'; } catch { /* Storage unavailable. */ }
  sync();
  for (const button of controls) {
    button.hidden = false;
    button.addEventListener('click', () => {
      enabled = !enabled;
      generation++;
      if (!enabled) muteCurrentCue();
      try { localStorage.setItem(preference, enabled ? 'on' : 'off'); } catch { /* Page preference still works. */ }
      sync();
      if (enabled) void playCue('draft', true);
    });
  }
  window.addEventListener('storage', (event) => {
    if (event.storageArea !== localStorage || (event.key !== preference && event.key !== null)) return;
    enabled = event.newValue !== 'off';
    generation++;
    if (!enabled) muteCurrentCue();
    sync();
  });
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest<HTMLElement>('[data-sfx], summary, a[href], button');
    if (!target || target.matches('[data-sound], [data-draft] button[type=submit]') ||
      (target instanceof HTMLButtonElement && target.disabled && !target.hasAttribute('data-clear'))) return;
    if (target.closest('[data-workflow], [data-tabs], [data-brand-play]')) return;
    const cue = target.dataset.sfx ?? (target.tagName === 'SUMMARY' ? 'menu' :
      target.closest('theme-control') ? 'theme' : target.matches('[data-clear]') ? 'verixa-reset' :
      target.closest('.case-verixa') ? 'verixa' : 'ui');
    void playCue(cue, true);
  });
  document.addEventListener('change', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.matches('[data-report] input[type=checkbox]')) void playCue('verixa', true);
    else if (event.target.matches('[data-draft] select')) void playCue('ui', true);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && event.target instanceof Element && event.target.closest('details[open]')) {
      void playCue('menu', true);
    }
  }, true);
}
