"use strict";

const { OfflineAudioContext } = require("../src");

function run(label, lx, ly, lz, fx, fy, fz) {
  try {
    const ctx = new OfflineAudioContext(2, 16, 3000);
    const src = ctx.createBufferSource();
    const buf = ctx.createBuffer(1, 16, 3000);
    buf.getChannelData(0).fill(1);
    src.buffer = buf;
    const panner = ctx.createPanner();
    ctx.listener.setPosition(lx, ly, lz);
    ctx.listener.setOrientation(fx, fy, fz, 0, 1, 0);
    panner.setPosition(2, 0, -2);
    src.connect(panner);
    panner.connect(ctx.destination);
    src.start(0);
    return ctx.startRendering().then((audio) => {
      console.log(label, audio.getChannelData(0)[0], audio.getChannelData(1)[0]);
    }).catch((err) => {
      console.log(label, err && err.message ? err.message : err);
    });
  } catch (err) {
    console.log(label, err && err.message ? err.message : err);
    return Promise.resolve();
  }
}

run("朝门", 0, 0, 0, 0, 0, -1)
  .then(() => run("朝东", 0, 0, 0, 1, 0, 0))
  .then(() => run("侧步", 0.5, 0, 0, 0, 0, -1))
  .then(() => run("侧转", 0.5, 0, 0, 1, 0, 0));
