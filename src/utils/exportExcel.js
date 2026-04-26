import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export function exportToExcel(loanA, loanB) {
  const formatData = (schedule) =>
    schedule.map((row) => ({
      Month: row.month,
      Payment: row.payment.toFixed(2),
      Principal: row.principal.toFixed(2),
      Interest: row.interest.toFixed(2),
      Balance: row.balance.toFixed(2),
    }));

  const wb = XLSX.utils.book_new();

  const wsA = XLSX.utils.json_to_sheet(formatData(loanA.schedule));
  const wsB = XLSX.utils.json_to_sheet(formatData(loanB.schedule));

  XLSX.utils.book_append_sheet(wb, wsA, "Loan A");
  XLSX.utils.book_append_sheet(wb, wsB, "Loan B");

  const excelBuffer = XLSX.write(wb, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/octet-stream",
  });

  saveAs(file, "Loan_Comparison.xlsx");
}