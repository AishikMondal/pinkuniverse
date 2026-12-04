// All optional media paths. Leave a value empty to hide/disable that asset cleanly.

export const assets = {
  // VIDEO 2 — spaceship game + birthday cake reveal. Verified direct MP4 on ImageKit.
  birthdayRevealVideo: 'https://ik.imagekit.io/s5mzdtoem/gemini_generated_video_f9de3fa0.mp4',

  // VIDEO 1 — Gemini-generated spaceship clip.
  // The public share page (https://share.gemini.google/xmJclkffUPaA) is a
  // JavaScript app that sends X-Frame-Options: DENY, so it cannot be embedded
  // or used as a direct media source. Download it, upload the MP4, and paste
  // the direct URL below. Empty means the illustrated Pip scene is shown.
  spaceshipVideo: '',
  spaceshipSharePage: 'https://share.gemini.google/xmJclkffUPaA',

  // Background music — intentionally empty. Add your own authorized audio file
  // (for example '/audio/background.mp3' after placing it in public/audio).
  // The music control stays hidden until a source exists.
  music: '',
} as const;
