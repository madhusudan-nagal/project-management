import { useState } from "react";
import { IoPencil, IoTrash } from "react-icons/io5";
import { Tooltip } from "react-tooltip";

const headerCss =
  "sticky top-0 z-10 px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800";
const cellCss =
  "text-sm px-4 py-3 border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 truncate";

export default function Table({ data, columns, onEdit, onDelete }) {
  // selected filter for each column, e.g. { status: "Completed" }
  const [filters, setFilters] = useState({});

  // save the selected filter for one column
  const handleFilter = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  // keep a row only if it matches every selected filter
  const filteredData = data.filter((row) => {
    for (const key in filters) {
      if (filters[key] && row[key] !== filters[key]) return false;
    }
    return true;
  });

  return (
    <>
      <div className="max-h-112.5 overflow-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <table className="w-full min-w-180 table-fixed text-left">
          {/* ---------- Header: column titles and filters ---------- */}
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={headerCss}
                  style={{ width: column.width }}
                >
                  {column.filterOptions ? (
                    <select
                      value={filters[column.key] || ""}
                      onChange={(e) => handleFilter(column.key, e.target.value)}
                      className="bg-transparent text-xs font-semibold cursor-pointer focus:outline-none dark:[color-scheme:dark]"
                    >
                      <option value="">{column.title}: All</option>
                      {column.filterOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    column.title
                  )}
                </th>
              ))}
              <th className={headerCss} style={{ width: "90px" }}>
                Action
              </th>
            </tr>
          </thead>

          {/* ---------- Body: the data rows ---------- */}
          <tbody>
            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="py-6 text-center text-sm text-slate-400"
                >
                  No results found
                </td>
              </tr>
            )}

            {filteredData.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => {
                  // text for the tooltip: empty for custom (render) cells
                  const tip = column.render ? "" : row[column.key];

                  return (
                    <td
                      key={column.key}
                      className={cellCss}
                      data-tooltip-id={tip ? "table-tooltip" : undefined}
                      data-tooltip-content={tip}
                    >
                      {column.render ? (
                        column.render(row)
                      ) : (
                        <span
                          className={
                            column.className
                              ? column.className(row[column.key])
                              : ""
                          }
                        >
                          {row[column.key]}
                        </span>
                      )}
                    </td>
                  );
                })}

                {/* action cell: one per row */}
                <td className={cellCss}>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => onEdit(row)} aria-label="Edit">
                      <IoPencil className="text-lg text-blue-500 hover:text-blue-700" />
                    </button>
                    <button type="button" onClick={() => onDelete(row)} aria-label="Delete">
                      <IoTrash className="text-lg text-red-500 hover:text-red-700" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* one shared tooltip for every cell */}
      <Tooltip
        id="table-tooltip"
        className="z-50 max-w-xs text-xs whitespace-normal wrap-anywhere"
      />
    </>
  );
}
