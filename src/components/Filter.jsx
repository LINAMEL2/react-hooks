function Filter({ setTitleFilter, setRatingFilter }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-6">
      <input
        type="text"
        placeholder="Filtrer par titre"
        className="px-4 py-2 rounded-lg outline-none w-60"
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
