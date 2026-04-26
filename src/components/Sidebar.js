import { useState } from "react";

export default function Sidebar({ onCalculate }) {

  const [loanA, setLoanA] = useState({ amount: "", rate: "", years: "", months: "" });
  const [loanB, setLoanB] = useState({ amount: "", rate: "", years: "", months: "" });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    const check = (loan, name) => {
      if (!loan.amount || loan.amount <= 0)
        newErrors[name + "Amount"] = "Enter valid amount";

      if (!loan.rate || loan.rate <= 0)
        newErrors[name + "Rate"] = "Enter valid interest";

      if ((loan.years || 0) < 0)
        newErrors[name + "Years"] = "Invalid years";

      if ((loan.months || 0) < 0 || loan.months > 11)
        newErrors[name + "Months"] = "0–11 only";
    };

    check(loanA, "A");
    check(loanB, "B");

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = () => {
    if (!validate()) return;

    const totalYearsA = Number(loanA.years || 0) + Number(loanA.months || 0) / 12;
    const totalYearsB = Number(loanB.years || 0) + Number(loanB.months || 0) / 12;

    onCalculate(
      { ...loanA, years: totalYearsA },
      { ...loanB, years: totalYearsB }
    );
  };

  const handleReset = () => {
    setLoanA({ amount: "", rate: "", years: "", months: "" });
    setLoanB({ amount: "", rate: "", years: "", months: "" });
    setErrors({});
  };

  const renderInput = (label, value, setter, field, errorKey) => (
    <>
      <label>{label}</label>
      <input
        placeholder={label}
        value={value}
        onChange={(e) =>
          setter(prev => ({
            ...prev,
            [field]: e.target.value.replace(/[^0-9.]/g, "")
          }))
        }
      />
      {errors[errorKey] && <div className="error">{errors[errorKey]}</div>}
    </>
  );

  return (
    <div className="sidebar">

      <div className="logo">LeMarin</div>

      <h3 className="section-title">Loan A</h3>

      {renderInput("Amount ($)", loanA.amount, setLoanA, "amount", "AAmount")}
      {renderInput("Interest Rate (%)", loanA.rate, setLoanA, "rate", "ARate")}
      {renderInput("Years", loanA.years, setLoanA, "years", "AYears")}
      {renderInput("Months (0-11)", loanA.months, setLoanA, "months", "AMonths")}

      <h3 className="section-title">Loan B</h3>

      {renderInput("Amount ($)", loanB.amount, setLoanB, "amount", "BAmount")}
      {renderInput("Interest Rate (%)", loanB.rate, setLoanB, "rate", "BRate")}
      {renderInput("Years", loanB.years, setLoanB, "years", "BYears")}
      {renderInput("Months (0-11)", loanB.months, setLoanB, "months", "BMonths")}

      <button onClick={handleCalculate}>
        Calculate
      </button>

      <button
        onClick={handleReset}
        style={{ marginTop: 10, background: "#333", color: "white" }}
      >
        Reset
      </button>

    </div>
  );
}