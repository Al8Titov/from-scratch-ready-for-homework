import { App } from "src/App";
import { render, screen } from "@testing-library/react";
import ue from "@testing-library/user-event";
const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

async function addTask(header: string) {
  const inputEl = screen.getByRole("textbox");
  const addBtnEl = screen.getByAltText(/Добавить/i);

  await userEvent.clear(inputEl);
  await userEvent.type(inputEl, header);
  await userEvent.click(addBtnEl);
}

describe("Оповещение при вополнении задачи", () => {
  it("появляется и содержит заголовок задачи", async () => {
    render(<App />);

    await addTask("купить молоко");

    const checkbox = screen.getByRole("checkbox");
    await userEvent.click(checkbox);

    expect(
      screen.getByText('Задача "купить молоко" завершена')
    ).toBeInTheDocument();
  });

  it("одновременно может отображаться только одно", async () => {
    render(<App />);

    await addTask("первая задача");
    await addTask("вторая задача");

    const [firstCheckbox, secondCheckbox] = screen.getAllByRole("checkbox");

    await userEvent.click(firstCheckbox);
    await userEvent.click(secondCheckbox);

    const notifiers = screen.getAllByText(/Задача ".*" завершена/);

    expect(notifiers).toHaveLength(1);
    expect(notifiers[0]).toHaveTextContent('Задача "вторая задача" завершена');
  });
});
