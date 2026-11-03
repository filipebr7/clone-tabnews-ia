import "@testing-library/jest-dom";

/* jsdom não implementa canvas 2D nem matchMedia: usamos dublês simples. */
export function fakeContext() {
  const gradient = { addColorStop: jest.fn() };
  return {
    clearRect: jest.fn(),
    fillRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    ellipse: jest.fn(),
    fill: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    stroke: jest.fn(),
    save: jest.fn(),
    restore: jest.fn(),
    translate: jest.fn(),
    rotate: jest.fn(),
    scale: jest.fn(),
    createLinearGradient: jest.fn(() => gradient),
  };
}

beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = jest.fn(() => fakeContext());
  window.matchMedia = jest.fn((query) => ({
    matches: false,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
  window.scrollTo = jest.fn();
});
