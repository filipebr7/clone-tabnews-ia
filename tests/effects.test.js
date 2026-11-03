import { launchConfetti, launchStarshow, STARSHOW_DURATION } from "../app/effects";
import { fakeContext } from "./setup";

/* Roda os quadros de requestAnimationFrame manualmente, a ~60fps */
function driveFrames() {
  const queue = [];
  jest.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    queue.push(cb);
    return queue.length;
  });
  return function run(maxMs) {
    let now = 0;
    let frames = 0;
    while (queue.length && now <= maxMs) {
      queue.shift()(now);
      now += 16;
      frames++;
    }
    return { frames, pending: queue.length };
  };
}

function canvasWith(ctx) {
  const canvas = document.createElement("canvas");
  canvas.getContext = jest.fn(() => ctx);
  return canvas;
}

afterEach(() => jest.restoreAllMocks());

describe("launchStarshow (easter egg da pizza doce)", () => {
  test("desenha estrelas cadentes com rastro e fogos de artifício", () => {
    const run = driveFrames();
    const ctx = fakeContext();
    expect(launchStarshow(canvasWith(ctx))).toBe(true);

    run(2500);

    // Estrelas cadentes: rastro em degradê (linha) + cabeça brilhante
    expect(ctx.createLinearGradient).toHaveBeenCalled();
    expect(ctx.stroke).toHaveBeenCalled();
    expect(ctx.lineTo).toHaveBeenCalled();
    // Fogos: rastro do foguete e faíscas da explosão
    expect(ctx.fillRect).toHaveBeenCalled();
    expect(ctx.arc.mock.calls.length).toBeGreaterThan(500);
  });

  test("as estrelas caem de cima para baixo", () => {
    const run = driveFrames();
    const ctx = fakeContext();
    launchStarshow(canvasWith(ctx));
    run(100);
    // Primeiro gradiente: cabeça (y1) abaixo do fim do rastro (y2)
    const [, headY, , tailY] = ctx.createLinearGradient.mock.calls[0];
    expect(headY).toBeGreaterThan(tailY);
  });

  test("termina sozinha e limpa a tela", () => {
    const run = driveFrames();
    const ctx = fakeContext();
    launchStarshow(canvasWith(ctx));
    const { pending } = run(STARSHOW_DURATION + 1000);
    expect(pending).toBe(0);
    const lastClear = ctx.clearRect.mock.calls.at(-1);
    expect(lastClear).toEqual([0, 0, window.innerWidth, window.innerHeight]);
  });

  test("respeita prefers-reduced-motion", () => {
    window.matchMedia.mockImplementation(() => ({ matches: true }));
    const raf = jest.spyOn(window, "requestAnimationFrame");
    const ctx = fakeContext();
    expect(launchStarshow(canvasWith(ctx))).toBe(false);
    expect(raf).not.toHaveBeenCalled();
  });

  test("não quebra sem canvas ou sem contexto 2D", () => {
    expect(launchStarshow(null)).toBe(false);
    expect(launchStarshow(canvasWith(null))).toBe(false);
  });
});

describe("launchConfetti", () => {
  test("anima e termina", () => {
    const run = driveFrames();
    const ctx = fakeContext();
    // confete usa performance.now() como início
    jest.spyOn(performance, "now").mockReturnValue(0);
    expect(launchConfetti(canvasWith(ctx))).toBe(true);
    const { pending } = run(6000);
    expect(pending).toBe(0);
    expect(ctx.fillRect).toHaveBeenCalled();
  });
});
