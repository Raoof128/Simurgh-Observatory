// Shaders that were started together also finish together, unless something
// asks for one of them early. Wait here without freezing the page.
export async function built(renderer, alive = () => true) {
  const started = [...renderer.info.programs];
  while (alive() && started.some(program => program.usedTimes > 0 && !program.isReady())) {
    await new Promise(resolve => setTimeout(resolve, 4));
  }
}
