// Four bars of electric piano with a second, offset voice. The browser
// schedules the notes on its audio clock, independently of the visuals.
(() => {
  const switches = document.querySelectorAll(".audio, #avatar, #headset");
  const beat = 60 / 72;
  const chords = [
    [38, 57, 60, 64, 65],
    [43, 55, 59, 62, 64],
    [36, 55, 59, 62, 64],
    [41, 57, 60, 64, 67],
  ];
  const melody = [
    [72, 76, 69],
    [67, 71, 74],
    [67, 64, 62],
    [69, 67, 64],
    [69, 72, 76],
    [74, 71, 67],
    [64, 67, 71],
    [72, 76, 79],
  ];
  let context,
    volume,
    echo,
    feedback,
    timer,
    pause,
    nextBar,
    bar = 0;
  let playing = false;

  function setup() {
    context = new AudioContext();
    volume = context.createGain();
    volume.gain.value = 0;
    volume.connect(context.destination);
    echo = context.createDelay();
    echo.delayTime.value = beat * 0.75;
    feedback = context.createGain();
    feedback.gain.value = 0.25;
    echo.connect(feedback);
    feedback.connect(echo);
    feedback.connect(volume);
    nextBar = context.currentTime + 0.05;
  }

  function piano(key, start, level, decay) {
    const hz = 440 * 2 ** ((key - 69) / 12);
    for (const [overtone, gain, length] of [
      [1, 1, 1],
      [2, 0.34, 0.63],
      [3.01, 0.1, 0.28],
    ]) {
      const wave = context.createOscillator();
      wave.frequency.value = hz * overtone;
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(level * gain, start + 0.033);
      envelope.gain.exponentialRampToValueAtTime(
        0.00001,
        start + decay * length,
      );
      wave.connect(envelope);
      envelope.connect(volume);
      envelope.connect(echo);
      wave.start(start);
      wave.stop(start + decay * length);
    }
  }

  function schedule() {
    if (nextBar > context.currentTime + 0.4) return;
    nextBar = Math.max(nextBar, context.currentTime + 0.02);
    const notes = chords[bar % chords.length];
    notes.forEach((key, i) =>
      piano(key, nextBar + i * 0.038, i === 0 ? 0.16 : 0.066, 6),
    );
    melody[bar % melody.length].forEach((key, i) => {
      piano(key, nextBar + [1.5, 2.25, 3.5][i] * beat, 0.045, 3);
    });
    nextBar += beat * 4;
    bar++;
  }

  function sync() {
    clearInterval(timer);
    clearTimeout(pause);
    const audible = playing && !document.hidden;
    volume.gain.setTargetAtTime(audible ? 0.34 : 0, context.currentTime, 0.1);
    if (audible) {
      context.resume();
      schedule();
      timer = setInterval(schedule, 150);
    } else {
      pause = setTimeout(() => context.suspend(), 600);
    }
  }

  window.addEventListener("chime", (e) => {
    if (!playing) return;
    const key = [72, 76, 79, 81, 84][e.detail];
    piano(key, context.currentTime, 0.088, 1.8);
    piano(key + 7, context.currentTime + 0.12, 0.054, 1.34);
  });

  function toggle() {
    if (!context) setup();
    playing = !playing;
    sync();
    for (const button of switches) {
      button.setAttribute("aria-pressed", String(playing));

      button.title = playing ? "Pause music" : "Play music";
      if (button.id === "avatar")
        button.querySelector(".hint span").textContent = playing
          ? "Tap to pause"
          : "Tap for music!";
      document.body.classList.toggle("listening", playing);

      button.setAttribute(
        "aria-label",
        button.id === "avatar"
          ? button.querySelector(".hint span").textContent +
              " on Rohit’s headphones"
          : button.title,
      );
    }
  }
  if (!window.AudioContext) {
    document.querySelector(".audio").hidden = true;
    document.querySelector(".hint").hidden = true;
    document.querySelector("#avatar").disabled = true;
    document.querySelector("#headset").disabled = true;
    return;
  }
  switches.forEach((button) => button.addEventListener("click", toggle));
  document.addEventListener("visibilitychange", () => {
    if (context) sync();
  });
})();
