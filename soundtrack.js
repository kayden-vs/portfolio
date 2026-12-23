// The Long Way Home. The performance is streamed on demand, independent
// of the animation clock. Only the stars in Skills play live notes.
(() => {
  const track = document.querySelector("#score");
  const button = document.querySelector("header .audio");
  if (!track.canPlayType("audio/mpeg")) {
    button.hidden = true;
    return;
  }

  let context, volume, pin, pause;
  let playing = false;
  let revision = 0;

  function setup() {
    // Keep the view clear for visitors who haven't turned on the music.
    track.src = track.dataset.src;
    pin = button.cloneNode(true);
    pin.id = "music-pin";
    pin.addEventListener("click", toggle);
    document.body.append(pin);
    if (!window.AudioContext) return;
    context = new AudioContext();
    volume = context.createGain();
    volume.gain.value = 0;
    context.createMediaElementSource(track).connect(volume);
    volume.connect(context.destination);
  }

  function display() {
    document.body.classList.toggle("listening", playing);
    for (const control of [button, pin]) {
      control.setAttribute("aria-pressed", String(playing));
      control.title = playing ? "Pause music" : "Play music";
      control.setAttribute("aria-label", control.title);
    }
  }

  function stop() {
    track.pause();
    context?.suspend();
  }

  function sync() {
    const id = ++revision;
    clearTimeout(pause);
    if (document.hidden) {
      stop();
      return;
    }
    if (volume) {
      volume.gain.setTargetAtTime(
        playing ? 0.72 : 0,
        context.currentTime,
        0.07,
      );
    }
    if (!playing) {
      pause = setTimeout(stop, volume ? 330 : 0);
      return;
    }
    // Both calls start inside the user gesture. Ignore an interrupted
    // play promise if the user has already changed their mind.
    Promise.all([context?.resume(), track.play()]).catch(() => {
      if (id !== revision) return;
      playing = false;
      stop();
      display();
    });
  }

  function toggle() {
    if (!pin) setup();
    playing = !playing;
    display();
    sync();
  }
  button.addEventListener("click", toggle);
  document.addEventListener("visibilitychange", () => {
    if (playing) sync();
    else if (pin && document.hidden) stop();
  });

  // Each group answers the piano in D major pentatonic.
  window.addEventListener("chime", ({ detail }) => {
    if (!playing || context?.state !== "running") return;
    const key = [74, 76, 78, 81, 83][detail];
    if (key == null) return;
    const t = context.currentTime;
    for (const [ratio, level, decay] of [
      [1, 0.044, 2.2],
      [2.002, 0.009, 1.1],
      [3.01, 0.003, 0.5],
    ]) {
      const voice = context.createOscillator();
      const envelope = context.createGain();
      voice.frequency.value = 440 * 2 ** ((key - 69) / 12) * ratio;
      envelope.gain.setValueAtTime(0, t);
      envelope.gain.linearRampToValueAtTime(level, t + 0.025);
      envelope.gain.exponentialRampToValueAtTime(0.00001, t + decay);
      voice.connect(envelope).connect(volume);
      voice.start(t);
      voice.stop(t + decay);
    }
  });
})();
