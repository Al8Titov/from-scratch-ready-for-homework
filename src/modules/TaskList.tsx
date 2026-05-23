import { useDispatch, useSelector } from "react-redux";
import { Empty } from "src/components/Empty";
import { FilterButton } from "src/components/FilterButton";
import { List } from "src/components/List";
import {
  deleteTask,
  filteredTasksSelector,
  isFilterActiveSelector,
  toggleFilter,
  toggleTask,
} from "src/store/taskSlice";

export const TaskList = () => {
  const items = useSelector(filteredTasksSelector);
  const filterActive = useSelector(isFilterActiveSelector);
  const dispatch = useDispatch();

  const handleDelete = (id: Task["id"]) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: Task["id"]) => {
    dispatch(toggleTask(id));
  };

  const handleFilterToggle = () => {
    dispatch(toggleFilter());
  };

  return (
    <>
      <FilterButton active={filterActive} onClick={handleFilterToggle} />
      {items.length > 0 ? (
        <List items={items} onDelete={handleDelete} onToggle={handleToggle} />
      ) : (
        <Empty />
      )}
    </>
  );
};
