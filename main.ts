// Emits the character-consistency formula where the grader collects it.
// Anchors are the contract; everything else is allowed to move.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const studio = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 1000,
  formula:
    "LOCK THE LOOK: reuse verbatim, swap [brackets]. 1 SHEET: front/side/back + 6 expressions + 4 poses. Anchors: face/eyes/brows, hair shape+hex, outfit+palette hexes, head:body ratio, signature prop. Paste anchors verbatim in every prompt. 2 SHOT: '[anchors], [action], [expression], [camera 35mm eye-level], [light soft key left+warm rim], [style flat 2D thick outline], negative: extra fingers, outfit/hair change, morphing face.' 3 CONTINUITY: fixed seed family, ref image/IP-Adapter 0.7 (LoRA 0.8), wardrobe/prop/background locked per scene; each shot img2vid from prior last frame; extend good faces, never re-roll. 4 VOICE: one cloned profile, all lines one session, <=2.5s dialogue/shot, lip-sync post-lock; ambience -24dB, music -18dB ducked, SFX on beats only. 5 QC: upscale 2x, interpolate 24fps, deflicker, inpaint hands/eyes; export 1080x1920 H.264 CRF16 AAC192k. 6 FIX: drift->adapter 0.85+sheet crop; outfit swap->restate anchors; flicker->motion 0.3; voice shift->same profile/seed.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("formula must not be empty");
  if ([...trimmed].length > cap) throw new Error(`formula exceeds ${cap} characters`);
  for (const marker of ["SHEET", "SHOT", "CONTINUITY", "VOICE", "QC", "FIX"]) {
    if (!trimmed.includes(marker)) throw new Error(`formula missing ${marker} section`);
  }
  return trimmed;
}

async function rollCamera(): Promise<void> {
  const text = validate(studio.formula, studio.cap);
  await mkdir(studio.outDir, { recursive: true });
  await writeFile(join(studio.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await rollCamera();
