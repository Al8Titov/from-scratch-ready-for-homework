type Props = {
  active: boolean;
  onClick: () => void;
};

export const FilterButton = ({ active, onClick }: Props) => {
  return (
    <button
      type="button"
      className="button filter-button"
      aria-pressed={active}
      aria-label="Фильтр невыполненных"
      onClick={onClick}
    >
      Фильтр
    </button>
  );
};
