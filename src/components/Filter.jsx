function Filter({ setTitleFilter, setRatingFilter }) {
  return (
    <div className="flex gap-4 justify-center mb-6">
      <input
        type="text"
        placeholder="Filtrer par titre"
        className="px-4 py-2 rounded-lg outline-none"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        min="0"
        max="5"
        placeholder="Note min"
        className="px-4 py-2 rounded-lg outline-none w-28"
        onChange={(e) => setRatingFilter(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;
