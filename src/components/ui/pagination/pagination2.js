const Pagination2 = ({ totalPages, currentPage, onPageChange }) => {
  const MAX_VISIBLE_PAGES = 5;

  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    if (totalPages <= MAX_VISIBLE_PAGES) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const half = Math.floor(MAX_VISIBLE_PAGES / 2);
    let start = currentPage - half;
    let end = currentPage + half;

    if (start < 1) {
      start = 1;
      end = MAX_VISIBLE_PAGES;
    } else if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const pageNumbers = getPageNumbers();
  const showStartEllipsis = pageNumbers[0] > 2;
  const showEndEllipsis = pageNumbers[pageNumbers.length - 1] < totalPages - 1;

  return totalPages > 1 && (
    <div className="flex items-center justify-center gap-1 my-6">
      {/* First Page Button */}
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-600 
                  bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300
                  disabled:opacity-50 disabled:cursor-not-allowed 
                  hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        aria-label="First page"
      >
        «
      </button>

      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-600 
                  bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300
                  disabled:opacity-50 disabled:cursor-not-allowed 
                  hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        aria-label="Previous page"
      >
        ‹
      </button>

      {/* First Page (when not in visible range) */}
      {pageNumbers[0] > 1 && (
        <button
          onClick={() => onPageChange(1)}
          className={`px-3 py-1.5 text-sm font-medium rounded-lg border ${
            1 === currentPage
              ? "bg-blue-600 dark:bg-blue-700 text-white border-blue-600 dark:border-blue-700"
              : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          } transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800`}
        >
          1
        </button>
      )}

      {/* Start Ellipsis */}
      {showStartEllipsis && (
        <span className="px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400">
          ...
        </span>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1.5 text-sm font-medium rounded-lg border ${
            page === currentPage
              ? "bg-blue-600 dark:bg-blue-700 text-white border-blue-600 dark:border-blue-700"
              : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          } transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800`}
        >
          {page}
        </button>
      ))}

      {/* End Ellipsis */}
      {showEndEllipsis && (
        <span className="px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400">
          ...
        </span>
      )}

      {/* Last Page (when not in visible range) */}
      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <button
          onClick={() => onPageChange(totalPages)}
          className={`px-3 py-1.5 text-sm font-medium rounded-lg border ${
            totalPages === currentPage
              ? "bg-blue-600 dark:bg-blue-700 text-white border-blue-600 dark:border-blue-700"
              : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          } transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800`}
        >
          {totalPages}
        </button>
      )}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-600 
                  bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300
                  disabled:opacity-50 disabled:cursor-not-allowed 
                  hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        aria-label="Next page"
      >
        ›
      </button>

      {/* Last Page Button */}
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-600 
                  bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300
                  disabled:opacity-50 disabled:cursor-not-allowed 
                  hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        aria-label="Last page"
      >
        »
      </button>
    </div>
  );
};

export default Pagination2;
