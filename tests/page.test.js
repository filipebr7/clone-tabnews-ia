import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "../app/page";
import { QUESTIONS } from "../app/questions";
import * as effects from "../app/effects";

jest.mock("../app/effects", () => ({
  launchConfetti: jest.fn(() => true),
  launchStarshow: jest.fn(() => true),
}));

const CORRECT = Object.fromEntries(QUESTIONS.map(({ q, a }) => [q, a[0]]));

beforeEach(() => {
  jest.useFakeTimers();
  effects.launchConfetti.mockClear();
  effects.launchStarshow.mockClear();
});
afterEach(() => jest.useRealTimers());

function setup() {
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
  render(<Home />);
  return user;
}

/* Responde as 10 perguntas acertando `hits` delas */
async function playQuiz(user, hits) {
  await user.click(screen.getByRole("button", { name: "Começar" }));
  for (let i = 0; i < QUESTIONS.length; i++) {
    const question = QUESTIONS.find(({ q }) => screen.queryByText(q));
    const right = CORRECT[question.q];
    const wrong = question.a.find((opt) => opt !== right);
    const target = i < hits ? right : wrong;
    await user.click(screen.getByRole("button", { name: new RegExp(escape(target)) }));
    act(() => jest.advanceTimersByTime(400));
  }
}
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const doce = () => screen.getByRole("button", { name: /Um doce/ });
const pizza = () => screen.getByRole("button", { name: /Uma pizza/ });
const confirmar = () => screen.getByRole("button", { name: "Confirmar" });

describe("prêmio para quem acerta 80% ou mais", () => {
  test("pede confirmação antes de registrar o doce", async () => {
    const user = setup();
    await playQuiz(user, 10);
    expect(screen.getByText(/Você acertou 10 de 10/)).toBeInTheDocument();

    expect(screen.queryByRole("button", { name: "Confirmar" })).not.toBeInTheDocument();
    await user.click(doce());
    expect(doce()).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Você escolheu/)).toHaveTextContent("um doce 🍬");
    expect(screen.queryByText(/Escolha registrada/)).not.toBeInTheDocument();

    await user.click(confirmar());
    expect(screen.getByRole("status")).toHaveTextContent("te deve um doce 🍬");
    expect(effects.launchStarshow).not.toHaveBeenCalled();
  });

  test("pede confirmação antes de registrar a pizza (com 8 de 10)", async () => {
    const user = setup();
    await playQuiz(user, 8);
    expect(screen.getByText(/Você acertou 8 de 10/)).toBeInTheDocument();

    await user.click(pizza());
    expect(screen.getByText(/Você escolheu/)).toHaveTextContent("uma pizza 🍕");
    await user.click(confirmar());
    expect(screen.getByRole("status")).toHaveTextContent("te deve uma pizza 🍕");
  });

  test("“Mudar de ideia” desfaz a seleção sem registrar nada", async () => {
    const user = setup();
    await playQuiz(user, 10);
    await user.click(pizza());
    await user.click(screen.getByRole("button", { name: "Mudar de ideia" }));
    expect(pizza()).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByRole("button", { name: "Confirmar" })).not.toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  test("clicar de novo desmarca a opção", async () => {
    const user = setup();
    await playQuiz(user, 10);
    await user.click(doce());
    await user.click(doce());
    expect(doce()).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByRole("button", { name: "Confirmar" })).not.toBeInTheDocument();
  });

  test("easter egg: escolher os dois vira pizza doce com estrelas e fogos", async () => {
    const user = setup();
    await playQuiz(user, 10);
    await user.click(doce());
    await user.click(pizza());
    expect(doce()).toHaveAttribute("aria-pressed", "true");
    expect(pizza()).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Os dois\?!/)).toHaveTextContent("uma pizza doce 🍕🍫");

    const confettiBefore = effects.launchConfetti.mock.calls.length;
    await user.click(confirmar());

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Easter egg desbloqueado");
    expect(status).toHaveTextContent("te deve uma pizza doce 🍕🍫");
    expect(effects.launchStarshow).toHaveBeenCalledTimes(1);
    expect(effects.launchStarshow.mock.calls[0][0]).toBeInstanceOf(HTMLCanvasElement);
    expect(effects.launchConfetti.mock.calls.length).toBe(confettiBefore);
  });

  test("desmarcar um dos dois volta para o prêmio simples", async () => {
    const user = setup();
    await playQuiz(user, 10);
    await user.click(pizza());
    await user.click(doce());
    await user.click(pizza());
    expect(screen.getByText(/Você escolheu/)).toHaveTextContent("um doce 🍬");
    await user.click(confirmar());
    expect(screen.getByRole("status")).not.toHaveTextContent("pizza doce");
    expect(effects.launchStarshow).not.toHaveBeenCalled();
  });
});

test("abaixo de 80% não oferece prêmio", async () => {
  const user = setup();
  await playQuiz(user, 7);
  expect(screen.getByText(/Você acertou 7 de 10/)).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /Um doce/ })).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Tentar de novo" })).toBeInTheDocument();
});
