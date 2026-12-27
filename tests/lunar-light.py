"""Measure the lunar framebuffer offline, without producing images or footage.

Run python3 tests/lunar-light.py --metal on macOS. Pass --fallback to simulate
the absence of float render targets. Timing includes synchronous readback
from one warmed draw and does not measure sustained gameplay performance.
"""

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HARNESS = """
import * as THREE from 'three';
import { createLunarWorld } from './game/src/lunar-world.js';
import { lunarStops } from './game/src/lunar-motion.js';

function probe() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const gl = renderer.getContext();
  const forced = location.hash === '#fallback';
  const has = renderer.extensions.has.bind(renderer.extensions);
  if (forced) renderer.extensions.has = name => name !== 'EXT_color_buffer_float' && has(name);
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;
  renderer.debug.onShaderError = (ctx, program, vert, frag) => {
    throw new Error([ctx.getProgramInfoLog(program), ctx.getShaderInfoLog(vert),
      ctx.getShaderInfoLog(frag)].join(' '));
  };
  const results = [];
  const deck = [];
  let world;
  const render = renderer.render.bind(renderer);
  let passes = 0;
  renderer.render = (...args) => {
    passes++;
    return render(...args);
  };

  // Project into the final drawing buffer. WebGL reads from the bottom left.
  // A small patch off the pupil stays inside the lit iris at both densities.
  function sample(point) {
    const p = new THREE.Vector3();
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    if (!world.project(...point, p) || !p.toArray().every(Number.isFinite)) {
      throw new Error('Invalid projection of ' + point);
    }
    const x = Math.floor((1 + p.x) * w / 2), y = Math.floor((1 + p.y) * h / 2);
    const radius = Math.max(2, Math.floor(h / 120)), n = 2 * radius + 1;
    if (x < radius || x >= w - radius || y < radius || y >= h - radius) {
      throw new Error('Sample outside drawing buffer');
    }
    const pixels = new Uint8Array(n * n * 4);
    gl.readPixels(x - radius, y - radius, n, n, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    const error = gl.getError();
    if (gl.isContextLost() || error !== gl.NO_ERROR) throw new Error('WebGL error ' + error);
    // Decode displayed sRGB for relative luminance. Red is reported in bytes.
    const linear = x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
    let red = 0, luminance = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      red += pixels[i];
      luminance += .2126 * linear(pixels[i] / 255) + .7152 * linear(pixels[i + 1] / 255)
        + .0722 * linear(pixels[i + 2] / 255);
    }
    return { red: red / (n * n), luminance: luminance / (n * n) };
  }

  function measure(phase, low) {
    const core = phase !== 'relay';
    const pilot = core ? lunarStops.core : lunarStops.relay;
    world.resetVega(pilot, 0);
    // Reduced motion immediately settles the shutters. Hold the extraction
    // view on both sides of shutdown so the same surface is measured.
    const draw = () => world.render(3, 1 / 60, pilot, 0, 0, 0, phase, true, core);
    draw();
    renderer.info.reset();
    passes = 0;
    const start = performance.now();
    draw();
    if (renderer.getRenderTarget()) throw new Error('Render target still bound');
    const hdr = !low && renderer.extensions.has('EXT_color_buffer_float');
    if (passes !== (hdr ? 5 : 1)) throw new Error('Unexpected render count ' + passes);
    const light = sample(core ? [.44, 3.82, -8.396] : [-8, 2.055, 2.70]);
    const elapsed = performance.now() - start;
    const { calls, triangles } = renderer.info.render;
    if (![light.red, light.luminance, calls, triangles, elapsed].every(Number.isFinite)
        || !calls || !triangles || light.luminance <= 0) {
      throw new Error('Empty or invalid ' + phase + ' draw');
    }
    results.push({ quality: low ? 'Low' : 'High', phase, passes, calls, triangles,
      drawAndReadMs: +elapsed.toFixed(2),
      red: +light.red.toFixed(2),
      luminance: +light.luminance.toFixed(5) });
    return light;
  }

  function measureDeck(phase) {
    // Sample the same unmarked metal plate beside the core, well away from
    // the moving pack and the marked centreline. It has no self-emission.
    const pilot = { x: 1.8, z: -3 };
    world.resetVega(pilot, 0);
    world.render(3, 1 / 60, pilot, 0, -.42, 0, phase, true);
    return sample([1.78, 0, -6.45]);
  }

  try {
    world = createLunarWorld(renderer, null, false);
    for (const low of [false, true]) {
      if (low) world.resize(true);
      measure('relay', low);
      const live = measure('core', low), off = measure('secure', low);
      if (live.red - off.red < 12 || live.luminance <= off.luminance) {
        throw new Error('No visible iris power loss ' + JSON.stringify(results));
      }
      const before = measureDeck('core'), after = measureDeck('secure');
      deck.push({ quality: low ? 'Low' : 'High', before, after });
      if (before.red <= after.red) throw new Error('No deck light loss ' + JSON.stringify(deck));
    }
    return { floatTargets: renderer.extensions.has('EXT_color_buffer_float'), forced, results, deck };
  } finally {
    world?.dispose();
    renderer.dispose();
  }
}

try {
  document.body.textContent = JSON.stringify(probe());
} catch (error) {
  document.body.textContent = JSON.stringify({ failure: String(error.stack || error) });
}
"""


def check(args: argparse.Namespace, directory: Path) -> None:
    entry = directory / "index.html"
    entry.write_text('<!doctype html><body><script src="probe.js"></script>', encoding="utf8")
    subprocess.run(
        [str(ROOT / "node_modules/.bin/esbuild"), "--bundle", "--platform=browser",
         "--log-level=warning", f"--outfile={directory / 'probe.js'}"],
        cwd=ROOT, input=HARNESS, text=True, check=True, timeout=60,
    )
    flags = (
        ["--enable-gpu", "--use-angle=metal"] if args.metal
        else ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
    )
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.browser, args=flags, headless=True)
        try:
            page = browser.new_page(
                viewport={"width": 800, "height": 450}, offline=True, service_workers="block",
            )
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
            page.goto(entry.as_uri() + ("#fallback" if args.fallback else ""), timeout=120_000)
            report = json.loads(page.locator("body").inner_text(timeout=5000))
            if errors or "failure" in report:
                raise RuntimeError((errors, report.get("failure")))
            print(f"Chromium {browser.version}", json.dumps(report, indent=2))
        finally:
            browser.close()


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--browser", type=Path)
    cli.add_argument("--metal", action="store_true")
    cli.add_argument("--fallback", action="store_true")
    try:
        with tempfile.TemporaryDirectory(prefix="lunar-light-") as folder:
            check(cli.parse_args(), Path(folder))
    except (OSError, ValueError, PlaywrightError, RuntimeError, subprocess.SubprocessError) as error:
        raise SystemExit(f"Lunar lighting check failed: {error}") from error
