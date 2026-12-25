
const PrintTable = ({
  columns = [],
  data = [],
  footerRow,
}) => {
  const getNumericValue = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return 0;
    }

    return Number(String(value).replace(/,/g, "")) || 0;
  };

  // Amount color rules
  const getAmountClass = (value, dataIndex) => {
    // Debit is always red
    if (dataIndex === "debit") {
      return "text-rose-600";
    }

    // Balance is red only when negative
    if (
      dataIndex === "balance" &&
      getNumericValue(value) < 0
    ) {
      return "text-rose-600";
    }

    // Credit and positive balance
    return "text-slate-700";
  };

  // Identify amount columns
  const isAmountColumn = (dataIndex) =>
    ["debit", "credit", "balance"].includes(dataIndex);

  return (
    <table
      className="print-statement-table w-full border-collapse text-sm"
      style={{
        width: "100%",
        height: "auto",
        tableLayout: "auto",
      }}
    >
      <thead>
        <tr className="bg-emerald-700 text-white">
          {columns.map((column, index) => (
            <th
              key={index}
              style={{
                width: column.width,
                whiteSpace: "nowrap",
                boxSizing: "border-box",
              }}
              className="border border-gray-300 px-3 py-2 text-left"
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

              const isAmount = isAmountColumn(
                column.dataIndex
              );

              return (
                <td
                  key={colIndex}
                  style={{
                    width: column.width,
                    whiteSpace: isAmount ? "nowrap" : "normal",
                    verticalAlign: "top",
                    boxSizing: "border-box",
                    paddingLeft: isAmount ? "8px" : undefined,
                    paddingRight: isAmount ? "12px" : undefined,
                    fontSize: isAmount ? "12px" : undefined,
                  }}
                  className={`border border-gray-300 py-2 ${
                    !isAmount ? "px-3" : ""
                  } ${
                    column.align === "right"
                      ? "text-right"
                      : column.align === "center"
                      ? "text-center"
                      : "text-left"
                  } ${
                    isAmount
                      ? getAmountClass(value, column.dataIndex)
                      : ""
                  }`}
                >
                  {column.render
                    ? column.render(value, rowIndex, row)
                    : value}
                </td>
              );
            })}
          </tr>
        ))}

        {footerRow && (
          <tr className="bg-slate-100 font-bold border-t-2 border-slate-500">
            {columns.map((column, index) => {
              const footerValue =
                footerRow[column.dataIndex];

              switch (column.dataIndex) {
                case "description":
                  return (
                    <td
                      key={index}
                      className="border border-gray-300 px-3 py-2 text-right text-slate-700"
                    >
                      Total
                    </td>
                  );

                case "debit":
                case "credit":
                case "balance":
                  return (
                    <td
                      key={index}
                      style={{
                        whiteSpace: "nowrap",
                        boxSizing: "border-box",
                        paddingLeft: "8px",
                        paddingRight: "12px",
                        fontSize: "12px",
                      }}
                      className={`border border-gray-300 py-2 text-right ${getAmountClass(
                        footerValue,
                        column.dataIndex
                      )}`}
                    >
                      {footerValue}
                    </td>
                  );

                default:
                  return (
                    <td
                      key={index}
                      className="border border-gray-300"
                    />
                  );
              }
            })}
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default PrintTable;
