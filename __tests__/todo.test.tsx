import { render, screen, fireEvent } from "@testing-library/react";
import TodoPage from "../src/app/todo/page";
import { fetchTasks } from "../src/services/todoService";

jest.mock("../src/services/todoService");

const mockedFetchTasks = fetchTasks as jest.MockedFunction<typeof fetchTasks>;

describe("Todo Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedFetchTasks.mockResolvedValue([]);
  });

  it("should display the todo list heading", () => {
    render(<TodoPage />);

    expect(
      screen.getByRole("heading", { name: /todo list/i }),
    ).toBeInTheDocument();
  });

  it("should display a task input field", () => {
    render(<TodoPage />);

    expect(screen.getByRole("textbox", { name: /task/i })).toBeInTheDocument();
  });

  it("should display an add task button", () => {
    render(<TodoPage />);

    expect(
      screen.getByRole("button", { name: /add task/i }),
    ).toBeInTheDocument();
  });

  it("should add a new task to the todo list", () => {
    render(<TodoPage />);

    const input = screen.getByRole("textbox", {
      name: /task/i,
    });

    const button = screen.getByRole("button", {
      name: /add task/i,
    });

    fireEvent.change(input, {
      target: { value: "Finish homework" },
    });

    fireEvent.click(button);

    expect(screen.getByText("Finish homework")).toBeInTheDocument();
  });

  it("should not add an empty task", () => {
    render(<TodoPage />);

    const button = screen.getByRole("button", {
      name: /add task/i,
    });

    fireEvent.click(button);

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("should mark a task as completed", () => {
    render(<TodoPage />);

    const input = screen.getByRole("textbox", {
      name: /task/i,
    });

    const button = screen.getByRole("button", {
      name: /add task/i,
    });

    fireEvent.change(input, {
      target: { value: "Finish homework" },
    });

    fireEvent.click(button);

    const checkbox = screen.getByRole("checkbox", {
      name: /finish homework/i,
    });

    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("should delete a task from the todo list", () => {
    render(<TodoPage />);

    const input = screen.getByRole("textbox", {
      name: /task/i,
    });

    const addButton = screen.getByRole("button", {
      name: /add task/i,
    });

    fireEvent.change(input, {
      target: { value: "Finish homework" },
    });

    fireEvent.click(addButton);

    const deleteButton = screen.getByRole("button", {
      name: /delete/i,
    });

    fireEvent.click(deleteButton);

    expect(screen.queryByText("Finish homework")).not.toBeInTheDocument();
  });

  it("should load tasks from the mocked service", async () => {
    mockedFetchTasks.mockResolvedValue([
      {
        id: 1,
        text: "Study for exam",
        completed: false,
      },
      {
        id: 2,
        text: "Complete assignment",
        completed: true,
      },
    ]);

    render(<TodoPage />);

    expect(await screen.findByText("Study for exam")).toBeInTheDocument();

    expect(screen.getByText("Complete assignment")).toBeInTheDocument();

    expect(mockedFetchTasks).toHaveBeenCalledTimes(1);
  });

  it("should display an error when loading tasks fails", async () => {
    mockedFetchTasks.mockRejectedValue(new Error("Network error"));

    render(<TodoPage />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Failed to load tasks",
    );

    expect(mockedFetchTasks).toHaveBeenCalledTimes(1);
  });
});
