// Voce italiana del browser e piccoli suoni. Se mancano, il gioco funziona lo stesso.
let audio;
function nota(freq, quando, durata, forma = 'triangle') {
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + quando;
  o.type = forma; o.frequency.value = freq;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + durata);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + durata + .02);
}
const MELODIE = { ok: [523, 784], no: [220, 196], tic: [660], festa: [523, 659, 784, 1047, 784, 1047] };
function suono(nome) {
  if (!S.voce) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume()?.catch(() => {});
    MELODIE[nome].forEach((f, i) => nota(f, i * .12, .2, nome === 'no' ? 'sine' : 'triangle'));
  } catch {}
}
const haVoce = 'speechSynthesis' in window;
if (haVoce) try { speechSynthesis.getVoices(); } catch {}
function parla(testo, forza) {
  if (!haVoce || (!S.voce && !forza)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(testo.replace(/…/g, ', '));
    u.lang = 'it-IT'; u.rate = .85;
    const v = speechSynthesis.getVoices().find(v => /^it/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch {}
}
