const Pagination = ({
  currentPage,
  totalPages,
  total,
  limit,
  setCurrentPage,
}) => {
  const startItem = total === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, total);

  const goToPrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="flex justify-between items-center mt-5 flex-wrap gap-3">
      
      {/* Info */}
      <p className="text-sm text-gray-500">
        {total === 0
          ? "No records found"
          : `Showing ${startItem} - ${endItem} of ${total}`}
      </p>

      {/* Buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          disabled={currentPage <= 1}
          onClick={goToPrev}
          className="px-3 py-1 border rounded-lg disabled:opacity-50"
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;

          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 border rounded-lg transition ${
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          disabled={currentPage >= totalPages}
          onClick={goToNext}
          className="px-3 py-1 border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export { Pagination };