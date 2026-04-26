import { useState } from "react";
import { motion } from "framer-motion";

import Sidebar from "./components/Sidebar";
import { calculateLoan } from "./utils/finance";
import AmortizationTable from "./components/AmortizationTable";
import Chart from "./components/Chart";
import { exportToExcel } from "./utils/exportExcel";
import { formatCurrency } from "./utils/format";

function App() {
  const [data, setData] = useState(null);

  return (
    <div className="container">

      <Sidebar
        onCalculate={(a, b) => {
          setData({
            a: calculateLoan(a),
            b: calculateLoan(b),
          });
        }}
      />

      <div className="main">

        <h1>LeMarin Financial Dashboard</h1>

        {!data && (
          <p style={{ opacity: 0.6 }}>
            Enter loan parameters to generate analysis
          </p>
        )}

        {data && (
          <>
            {/* ACTIONS */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              <button onClick={() => setData(null)} style={{ width: "auto" }}>
                New Calculation
              </button>

              <button
                onClick={() => exportToExcel(data.a, data.b)}
                style={{ width: "auto" }}
              >
                Export Excel
              </button>
            </div>

            {/* SUMMARY */}
            <div className="grid">

              <motion.div className="card" whileHover={{ scale: 1.02 }}>
                <h2>Loan A</h2>
                <p>Monthly: {formatCurrency(data.a.monthlyPayment)}</p>
                <p>Interest: {formatCurrency(data.a.totalInterest)}</p>
                <p>Total: {formatCurrency(data.a.totalPaid)}</p>
              </motion.div>

              <motion.div className="card" whileHover={{ scale: 1.02 }}>
                <h2>Loan B</h2>
                <p>Monthly: {formatCurrency(data.b.monthlyPayment)}</p>
                <p>Interest: {formatCurrency(data.b.totalInterest)}</p>
                <p>Total: {formatCurrency(data.b.totalPaid)}</p>
              </motion.div>

            </div>

            {/* DIFFERENCE */}
            <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2>Difference Analysis</h2>

              <p className="red">
                Monthly: {formatCurrency(
                  data.a.monthlyPayment - data.b.monthlyPayment
                )}
              </p>

              <p className="green">
                Interest: {formatCurrency(
                  data.a.totalInterest - data.b.totalInterest
                )}
              </p>

              <p>
                Total Paid: {formatCurrency(
                  data.a.totalPaid - data.b.totalPaid
                )}
              </p>
            </motion.div>

            {/* GRAPH */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Chart loanA={data.a} loanB={data.b} />
            </motion.div>

            {/* TABLES */}
            <div className="grid">

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <AmortizationTable loan={data.a} title="Loan A" />
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <AmortizationTable loan={data.b} title="Loan B" />
              </motion.div>

            </div>

          </>
        )}
      </div>
    </div>
  );
}

export default App;