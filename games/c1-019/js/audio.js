// The four local cues are edited ElevenLabs foley. No network service is
// involved at play time. Decode alongside the GLBs, unlock on a real gesture.
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const names = ['hover', 'scuttle', 'laser', 'fizz'];

export function createAudio(button) {
  const buffers = {};
  const played = { laser: 0, scuttle: 0, fizz: 0 };
  const steps = new WeakMap();
  let context, master, motor, motorLevel, motorPan;
  let muted = false, paused = false, lastShot = -Infinity;
  let lastCut = null, steering = 0, lastYaw = 0;
  const enabled = () => !muted && !paused && !document.hidden;
  const audible = () => context && enabled();

  async function preload() {
    const decoder = new OfflineAudioContext(1, 1, 24000);
    await Promise.all(names.map(async name => {
      const response = await fetch(new URL('../audio/' + name + '.wav', import.meta.url));
      if (!response.ok) throw new Error(name + ': HTTP ' + response.status);
      buffers[name] = await decoder.decodeAudioData(await response.arrayBuffer());
    }));
  }
  const ready = preload().catch(error => console.warn('Game audio unavailable', error));

  function volume() {
    if (master) master.gain.setTargetAtTime(enabled() ? .85 : 0, context.currentTime, .012);
  }
  function unlock() {
    if (muted || !window.AudioContext) return;
    if (!context) {
      context = new AudioContext({ latencyHint: 'interactive' });
      master = context.createGain();
      const limiter = context.createDynamicsCompressor();
      limiter.threshold.value = -9;
      limiter.knee.value = 5;
      limiter.ratio.value = 8;
      limiter.attack.value = .002;
      limiter.release.value = .13;
      master.connect(limiter).connect(context.destination);
      volume();
      ready.then(() => {
        if (!buffers.hover) return;
        motor = context.createBufferSource();
        motor.buffer = buffers.hover;
        motor.loop = true;
        motorLevel = context.createGain();
        motorLevel.gain.value = 0;
        motorPan = context.createStereoPanner();
        motor.connect(motorLevel).connect(motorPan).connect(master);
        motor.start();
      });
    }
    if (context.state !== 'running') context.resume().catch(() => {});
  }
  function toggle() {
    muted = !muted;
    button.setAttribute('aria-pressed', String(!muted));
    button.querySelector('span').textContent = muted ? 'Sound off' : 'Sound on';
    if (!muted) unlock();
    volume();
  }
  button.addEventListener('click', () => { toggle(); button.blur(); });
  document.addEventListener('visibilitychange', volume);
  window.addEventListener('pointerdown', event => {
    if (!button.contains(event.target)) unlock();
  }, true);
  window.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    if (event.code === 'KeyM') toggle();
    else if (event.target !== button) unlock();
  }, true);

  // Short envelopes let us play different groups of taps from the same
  // recording without introducing clicks or leaving long overlapping tails.
  function cue(name, level, pan, rate, offset = 0, length = Infinity) {
    if (!audible() || !buffers[name]) return;
    const source = context.createBufferSource();
    const gain = context.createGain(), stereo = context.createStereoPanner();
    source.buffer = buffers[name];
    source.playbackRate.value = rate;
    stereo.pan.value = clamp(pan, -.92, .92);
    const now = context.currentTime;
    const duration = Math.min(length, (source.buffer.duration - offset) / rate);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + .003);
    gain.gain.setValueAtTime(level, now + duration * .70);
    gain.gain.linearRampToValueAtTime(0, now + duration);
    source.connect(gain).connect(stereo).connect(master);
    source.start(now, offset);
    source.stop(now + duration);
    played[name]++;
  }

  function fire(shot) {
    if (!audible()) return;
    const now = context.currentTime;
    const rapid = now - lastShot < .23;
    lastShot = now;
    const play = () => cue('laser', rapid ? .285 : .41, shot.way.x * .42,
      1 + .044 * Math.sin(shot.volley * 2.4), 0, rapid ? .32 : .65);
    if (buffers.laser) play();
    else ready.then(() => { if (context.currentTime - now < .15) play(); });
  }

  function cut(x, y, z, slot, outage) {
    if (!audible() || z > 16 || z < -95) return;
    const distance = Math.hypot(x - listener.x, y - listener.y, z - listener.z);
    const level = .56 * clamp(1 - distance / 105, 0, 1);
    if (level < .035 || outage < .01) return;
    const before = played.fizz;
    cue('fizz', level, (x - listener.x) / distance, .88 + (slot % 5) * .063, 0, outage);
    if (before !== played.fizz) lastCut = slot;
  }

  const listener = { x: 0, y: 9, z: 0 };
  const walkers = [];
  function update(dt, game, drone, swarm) {
    const stop = game.paused || game.phase === 'over';
    if (paused !== stop) { paused = stop; volume(); }
    if (!audible() || !dt) return;
    const { position, velocity, rpm, rpmFlare, accel } = drone.flight;
    listener.x = position.x; listener.y = position.y; listener.z = position.z;
    const yaw = drone.aim.yaw;
    const turn = Math.abs(yaw - lastYaw) / dt;
    lastYaw = yaw;
    steering = Math.max(steering * Math.exp(-7 * dt), Math.min(1, Math.abs(accel.x) / 220 + turn * .08));
    if (motor) {
      const rate = game.phase === 'downed' ? .58 :
        clamp(.25 + .75 * rpm + .3 * rpmFlare + .18 * steering + .0025 * velocity.x, .7, 1.65);
      const now = context.currentTime;
      motor.playbackRate.setTargetAtTime(rate, now, .055);
      motorLevel.gain.setTargetAtTime(.082 + .036 * steering + .019 * Math.abs(rate - 1), now, .09);
      motorPan.pan.setTargetAtTime(clamp(velocity.x * .012, -.25, .25), now, .06);
    }

    // Follow the two alternating tripods of the actual Walk action. Keep
    // only the nearest three walkers in the mix, even in a full swarm.
    walkers.length = 0;
    for (const sp of swarm.pool) {
      if (!sp.active || sp.state !== 'walk' || sp.clip !== 'Walk' || sp.speedNow < .3) continue;
      const d = sp.root.position.distanceTo(position);
      if (d < 82) walkers.push({ sp, d });
    }
    walkers.sort((a, b) => a.d - b.d);
    for (let i = 0; i < Math.min(3, walkers.length); i++) {
      const { sp, d } = walkers[i];
      const walk = sp.actions.Walk;
      const half = Number(walk.time >= walk.getClip().duration * .5);
      if (steps.get(sp) === half) continue;
      steps.set(sp, half);
      const level = .63 * (1 - d / 82) / (1 + .48 * i);
      const pan = (sp.root.position.x - position.x) / Math.max(15, d);
      const rate = (sp.deck === 'ground' ? .84 : 1.04) + (sp.id % 7) * .03;
      cue('scuttle', level, pan, rate, (played.scuttle * .427 + sp.id * .31) % 2.2, .145);
    }
  }

  function stats() {
    return { state: context?.state ?? 'locked', loaded: Object.keys(buffers).length, muted, paused,
      pitch: motor?.playbackRate.value ?? 0, lastCut, ...played };
  }
  return { update, fire, cut, stats };
}
