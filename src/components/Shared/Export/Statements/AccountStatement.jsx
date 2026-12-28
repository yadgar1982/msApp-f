import dayjs from "dayjs";

import PrintLayout from "../print/PrintLayout";
import PrintHeader from "../print/PrintHeader";
import PrintInfo from "../print/PrintInfo";
import PrintTable from "../print/PrintTable";

const AccountStatement = ({
  logo,
  brand,
  branch,
  account,
  accountHolder,
  currency,
  fromDate,
  toDate,
  currentBalance,
  statementTotals,
  statementBalance,
  rows,
  landscape = false,
}) => {
  const formatAmount = (value) => {
    const amount = Number(value || 0);

    return amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

// const columns = [
//   {
//     title: "#",
//     dataIndex: "no",
//     width: 32,
//     align: "center",
//   },
//   {
//     title: "Date",
//     dataIndex: "date",
//     width: 80,
//     align: "center",
//     render: (value) => (
//       <span style={{ whiteSpace: "nowrap" }}>
//         {value || "-"}
//       </span>
//     ),
//   },
//   {
//     title: "Transaction ID",
//     dataIndex: "transactionId",
//     width: 110,
//     render: (value) => (
//       <span style={{ whiteSpace: "nowrap" }}>
//         {value || "-"}
//       </span>
//     ),
//   },
//   {
//     title: "Transfer No",
//     dataIndex: "transferNo",
//     width: 90,
//     align: "center",
//     render: (value) => (
//       <span style={{ whiteSpace: "nowrap" }}>
//         {value || "-"}
//       </span>
//     ),
//   },
//   {
//     title: "Description",
//     dataIndex: "description",
//     width: 300,
//     render: (value) => (
//       <span
//         style={{
//           display: "block",
//           whiteSpace: "normal",
//           overflowWrap: "break-word",
//           wordBreak: "normal",
//           lineHeight: "1.5",
//         }}
//       >
//         {value || "-"}
//       </span>
//     ),
//   },
//   {
//     title: "Debit",
//     dataIndex: "debit",
//     width: 85,
//     align: "right",
//     render: (value) =>
//       value !== "" && value !== null && value !== undefined
//         ? formatAmount(value)
//         : "-",
//   },
//   {
//     title: "Credit",
//     dataIndex: "credit",
//     width: 85,
//     align: "right",
//     render: (value) =>
//       value !== "" && value !== null && value !== undefined
//         ? formatAmount(value)
//         : "-",
//   },
//   {
//     title: "Balance",
//     dataIndex: "balance",
//     width: 100,
//     align: "right",
//     render: (value) =>
//       value !== "" && value !== null && value !== undefined
//         ? formatAmount(value)
//         : "-",
//   },
// ];


const columns = [
  {
    title: "#",
    dataIndex: "no",
    align: "center",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value ?? "-"}
      </span>
    ),
  },
  {
    title: "Date",
    dataIndex: "date",
    align: "center",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value || "-"}
      </span>
    ),
  },
  {
    title: "Transaction ID",
    dataIndex: "transactionId",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value || "-"}
      </span>
    ),
  },
  {
    title: "Transfer No",
    dataIndex: "transferNo",
    align: "center",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value || "-"}
      </span>
    ),
  },
  {
    title: "Description",
    dataIndex: "description",
    render: (value) => (
      <span
        style={{
          display: "block",
          whiteSpace: "normal",
          overflowWrap: "anywhere",
          wordBreak: "normal",
          lineHeight: "1.5",
          width: "100%",
        }}
      >
        {value || "-"}
      </span>
    ),
  },
  {
    title: "Debit",
    dataIndex: "debit",
    align: "right",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value !== "" && value != null
          ? formatAmount(value)
          : "-"}
      </span>
    ),
  },
  {
    title: "Credit",
    dataIndex: "credit",
    align: "right",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value !== "" && value != null
          ? formatAmount(value)
          : "-"}
      </span>
    ),
  },
  {
    title: "Balance",
    dataIndex: "balance",
    align: "right",
    render: (value) => (
      <span style={{ whiteSpace: "nowrap" }}>
        {value !== "" && value != null
          ? formatAmount(value)
          : "-"}
      </span>
    ),
  },
];
  return (
    <PrintLayout
      landscape={landscape}

      header={
        <PrintHeader
          logo={logo}
          company={brand}
          branch={branch}
          title="ACCOUNT STATEMENT"
        />
      }

      info={
        <PrintInfo
          items={[
            {
              label: "Account Holder",
              value: accountHolder,
            },

            {
              label: "Account Number",
              value: account,
            },

            {
              label: "Currency",
              value: currency || "All",
            },

            {
              label: "Branch",
              value: branch,
            },

            {
              label: "Statement Period",
              value: `${
                fromDate
                  ? dayjs(fromDate).format("DD/MM/YYYY")
                  : "-"
              } → ${
                toDate
                  ? dayjs(toDate).format("DD/MM/YYYY")
                  : "-"
              }`,
            },

            {
              label: "Printed On",
              value: dayjs().format(
                "DD/MM/YYYY hh:mm A"
              ),
            },
          ]}
        />
      }

      summary={
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: "6px",
            padding: "8px 2px",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              color: "#64748b",
              fontWeight: 500,
            }}
          >
            Balance:
          </span>

          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color:
                Number(currentBalance) < 0
                  ? "#dc2626"
                  : "#334155",
            }}
          >
            {formatAmount(currentBalance)}
          </span>
        </div>
      }

      table={
        <PrintTable
          columns={columns}
          data={rows}

          footerRow={{
            debit: formatAmount(
              statementTotals?.debit
            ),

            credit: formatAmount(
              statementTotals?.credit
            ),

            balance: formatAmount(
              statementBalance
            ),
          }}
      
        />
      }

      footer={null}
    />
  );
};

export default AccountStatement;