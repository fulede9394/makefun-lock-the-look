# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/fulede9394/makefun-lock-the-look/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/fulede9394/makefun-lock-the-look/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A reusable AI-video formula that keeps one animated character recognizable in every shot, with a steady voice and a polished finish.

## Entry

> LOCK THE LOOK: reuse verbatim, swap [brackets]. 1 SHEET: front/side/back + 6 expressions + 4 poses. Anchors: face/eyes/brows, hair shape+hex, outfit+palette hexes, head:body ratio, signature prop. Paste anchors verbatim in every prompt. 2 SHOT: '[anchors], [action], [expression], [camera 35mm eye-level], [light soft key left+warm rim], [style flat 2D thick outline], negative: extra fingers, outfit/hair change, morphing face.' 3 CONTINUITY: fixed seed family, ref image/IP-Adapter 0.7 (LoRA 0.8), wardrobe/prop/background locked per scene; each shot img2vid from prior last frame; extend good faces, never re-roll. 4 VOICE: one cloned profile, all lines one session, <=2.5s dialogue/shot, lip-sync post-lock; ambience -24dB, music -18dB ducked, SFX on beats only. 5 QC: upscale 2x, interpolate 24fps, deflicker, inpaint hands/eyes; export 1080x1920 H.264 CRF16 AAC192k. 6 FIX: drift->adapter 0.85+sheet crop; outfit swap->restate anchors; flicker->motion 0.3; voice shift->same profile/seed.

## Run

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
