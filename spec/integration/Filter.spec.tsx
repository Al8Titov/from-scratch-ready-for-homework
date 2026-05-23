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

async function toggleFilter() {
  await userEvent.click(
    screen.getByRole("button", { name: /фильтр невыполненных/i })
  );
}

describe("Список задач", () => {
  // Как пользователь, я хочу включить фильтр,
  // чтобы в списке остались только невыполненные задачи.
  it("с включенным фильтром", async () => {
    render(<App />);

    await addTask("купить хлеб");
    await addTask("выгулять собаку");

    const [firstCheckbox] = screen.getAllByRole("checkbox");
    await userEvent.click(firstCheckbox);

    await toggleFilter();

    const items = screen.getAllByRole("listitem");

    expect(items).toHaveLength(1);
    expect(screen.getByText("выгулять собаку")).toBeInTheDocument();
    expect(screen.queryByText("купить хлеб")).not.toBeInTheDocument();
  });

  // Как пользователь, я хочу выключить фильтр,
  // чтобы снова видеть и выполненные, и невыполненные задачи.
  it("с выключенным фильтром", async () => {
    render(<App />);

    await addTask("купить хлеб");
    await addTask("выгулять собаку");

    const [firstCheckbox] = screen.getAllByRole("checkbox");
    await userEvent.click(firstCheckbox);

    await toggleFilter();
    await toggleFilter();

    const items = screen.getAllByRole("listitem");

    expect(items).toHaveLength(2);
    expect(screen.getByText("купить хлеб")).toBeInTheDocument();
    expect(screen.getByText("выгулять собаку")).toBeInTheDocument();
  });

  // Как пользователь, я хочу видеть состояние кнопки фильтра,
  // чтобы понимать, включён фильтр или нет.
  it("кнопка фильтрации отражает включённое состояние", async () => {
    render(<App />);

    await addTask("купить хлеб");

    const filterBtn = screen.getByRole("button", {
      name: /фильтр невыполненных/i,
    });

    expect(filterBtn).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(filterBtn);

    expect(filterBtn).toHaveAttribute("aria-pressed", "true");
  });
});
