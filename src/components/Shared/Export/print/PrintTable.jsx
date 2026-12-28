
const PrintTable = ({
  columns = [],
  data = [],
  footerRow,
}) => {
  const getNumericValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return 0;
    }

    return Number(String(value).replace(/,/g, "")) || 0;
  };

  const getAmountClass = (value, dataIndex) => {
    if (dataIndex === "debit") {
      return "text-rose-600";
    }

    if (
      dataIndex === "balance" &&
      getNumericValue(value) < 0
    ) {
      return "text-rose-600";
    }

    return "text-slate-700";
  };

  const isAmountColumn = (key) =>
    ["debit", "credit", "balance"].includes(key);

  // Get the displayed text for measuring each column.
  const getDisplayText = (value, column) => {
    if (value === null || value === undefined || value === "") {
      return "-";
    }

    if (isAmountColumn(column.dataIndex)) {
      return Number(value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }

    return String(value);
  };

  // Calculate content-based widths for every column
  // except Description.
  const getColumnWidth = (column) => {
    if (column.dataIndex === "description") {
      return null;
    }

    const headerLength = String(column.title || "").length;

    const dataLengths = data.map((row) =>
      getDisplayText(row[column.dataIndex], column).length
    );

    const footerLength = footerRow?.[column.dataIndex]
      ? String(footerRow[column.dataIndex]).length
      : 0;

    const longestLength = Math.max(
      headerLength,
      ...dataLengths,
      footerLength
    );

    // Character-based width with room for cell padding.
    return `${longestLength + 2}ch`;
  };

  return (
    <table
      className="print-statement-table border-collapse text-sm"
      style={{
        width: "100%",
        tableLayout: "fixed",
        height: "auto",
      }}
    >
      <colgroup>
        {columns.map((column, index) => (
          <col
            key={index}
            style={{
              width:
                column.dataIndex === "description"
                  ? "auto"
                  : getColumnWidth(column),
            }}
          />
        ))}
      </colgroup>

      <thead>
        <tr className="bg-emerald-700 text-white">
          {columns.map((column, index) => (
            <th
              key={index}
              style={{
                whiteSpace: "nowrap",
                textAlign: column.align || "left",
                padding: "8px 10px",
                boxSizing: "border-box",
              }}
              className="border border-gray-300"
            >
              {column.title}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, rowIndex) => (
          <tr
            key={rowIndex}
            className="even:bg-gray-50"
          >
            {columns.map((column, colIndex) => {
              const value = row[column.dataIndex];
              const isAmount = isAmountColumn(column.dataIndex);
              const isDesc = column.dataIndex === "description";

              return (
                <td
                  key={colIndex}
                  style={{
                    whiteSpace: isDesc ? "normal" : "nowrap",
                    overflowWrap: isDesc ? "anywhere" : "normal",
                    wordBreak: "normal",
                    verticalAlign: "top",
                    boxSizing: "border-box",
                    padding: "8px 10px",
                    fontSize: isAmount ? "12px" : undefined,
                    lineHeight: isDesc ? "1.5" : undefined,
                    textAlign: column.align || "left",
                  }}
                  className={`border border-gray-300 ${
                    isAmount
                      ? getAmountClass(value, column.dataIndex)
                      : ""
                  }`}
                >
                  {column.render
                    ? column.render(value, rowIndex, row)
                    : value ?? "-"}
                </td>
              );
            })}
          </tr>
        ))}

        {footerRow && (
          <tr className="bg-slate-100 font-bold border-t-2 border-slate-500">
            {columns.map((column, index) => {
              const footerValue = footerRow[column.dataIndex];

              if (column.dataIndex === "description") {
                return (
                  <td
                    key={index}
                    style={{
                      textAlign: "right",
                      padding: "8px 10px",
                    }}
                    className="border border-gray-300 text-slate-700"
                  >
                    Total
                  </td>
                );
              }

              if (isAmountColumn(column.dataIndex)) {
                return (
                  <td
                    key={index}
                    style={{
                      whiteSpace: "nowrap",
                      padding: "8px 10px",
                      fontSize: "12px",
                      textAlign: "right",
                    }}
                    className={`border border-gray-300 ${getAmountClass(
                      footerValue,
                      column.dataIndex
                    )}`}
                  >
                    {footerValue ?? "-"}
                  </td>
                );
              }

              return (
                <td
                  key={index}
                  className="border border-gray-300"
                />
              );
            })}
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default PrintTable;
