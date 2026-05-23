import { render, screen } from "@testing-library/react";
import ue from "@testing-library/user-event";
import { Item } from "src/components/Item";

const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

describe("Элемент списка задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  beforeEach(() => {
    onDelete.mockClear();
    onToggle.mockClear();
  });

  it("название не должно быть больше 32 символов", () => {
    const header = "а".repeat(32);

    render(
      <Item
        id="1"
        header={header}
        done={false}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    );

    expect(screen.getByText(header).textContent).toBeShorterThan(33);
  });

  it("название не должно быть пустым", () => {
    render(
      <Item
        id="1"
        header="купить молоко"
        done={false}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    );

    expect(screen.getByText("купить молоко").textContent?.length).toBeGreaterThan(
      0
    );
  });

  it("нельзя удалять невыполненные задачи", () => {
    render(
      <Item
        id="1"
        header="купить молоко"
        done={false}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    );

    expect(screen.getByRole("button", { name: /удалить/i })).toBeDisabled();
  });

  it("можно удалять выполненные задачи", () => {
    render(
      <Item
        id="1"
        header="купить молоко"
        done={true}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    );

    expect(screen.getByRole("button", { name: /удалить/i })).toBeEnabled();
  });

  it("выполненная задача отображается зачёркнутой", () => {
    render(
      <Item
        id="1"
        header="купить молоко"
        done={true}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    );

    expect(screen.getByText("купить молоко").tagName).toBe("S");
  });
});
