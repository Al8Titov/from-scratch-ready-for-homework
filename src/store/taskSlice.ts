import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./configureStore";

export interface taskListState {
  list: Task[];
  notification: string;
  showUncompletedOnly: boolean;
}

const initialState: taskListState = {
  list: [],
  notification: "",
  showUncompletedOnly: false,
};

export const taskListSlice = createSlice({
  name: "taskList",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task["header"]>) => {
      const uncompleted = state.list.filter((task) => !task.done).length;

      if (uncompleted >= 10) {
        return;
      }

      state.list.push({
        id: crypto.randomUUID(),
        header: action.payload,
        done: false,
      });
    },
    completeTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (task) {
        task.done = true;
      }
    },
    toggleTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (task) {
        task.done = !task.done;

        if (task.done) {
          state.notification = `Задача "${task.header}" завершена`;
        }
      }
    },
    deleteTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (!task?.done) {
        return;
      }

      state.list = state.list.filter((x) => x.id !== action.payload);
    },
    toggleFilter: (state) => {
      state.showUncompletedOnly = !state.showUncompletedOnly;
    },
    setNotification: (state, action: PayloadAction<Task["header"]>) => {
      state.notification = `Задача "${action.payload}" завершена`;
    },
    clearNotification: (state) => {
      state.notification = "";
    },
    resetState: () => initialState,
  },
});

export const {
  addTask,
  completeTask,
  deleteTask,
  toggleTask,
  toggleFilter,
  clearNotification,
  resetState,
} = taskListSlice.actions;

export default taskListSlice.reducer;

export const tasksSelector = (state: RootState) => state.taskList.list;

export const filteredTasksSelector = (state: RootState) => {
  const { list, showUncompletedOnly } = state.taskList;

  return showUncompletedOnly ? list.filter((task) => !task.done) : list;
};

export const isFilterActiveSelector = (state: RootState) =>
  state.taskList.showUncompletedOnly;

export const canAddTaskSelector = (state: RootState) =>
  state.taskList.list.filter((task) => !task.done).length < 10;

export const fullCount = (state: RootState) => state.taskList.list.length;

export const completeCount = (state: RootState) =>
  state.taskList.list.filter((x) => x.done).length;

export const uncompleteCount = (state: RootState) =>
  state.taskList.list.filter((x) => !x.done).length;

export const getNotification = (state: RootState) =>
  state.taskList.notification