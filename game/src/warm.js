// Shaders that were started together also finish together, unless something
// asks for one of them early. Wait here without freezing the page.
export async function built(renderer, alive = () => true) {
  const started = [...renderer.info.programs];
  // A driver can stall completion queries indefinitely. After the warm-up
  // budget, let Three.js finish any remaining programs on first use.
  const deadline = performance.now() + 15000;
  while (alive() && performance.now() < deadline && started.some(program => program.usedTimes > 0 && !program.isReady())) {
    await new Promise(resolve => setTimeout(resolve, 4));
  }
}

// Replay.start can draw on demand if the cockpit precompile failed. Only
// defer that preparation error while the renderer still has a live context.
export function warmApproach(approach, renderer) {
  return approach.ready().catch(error => {
    if (renderer.getContext()?.isContextLost() !== false) throw error;
  });
}
