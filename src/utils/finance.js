export function calculateLoan({ amount, rate, years }) {
  const monthlyRate = rate / 100 / 12;
  const n = years * 12;

  const monthlyPayment =
    (amount * monthlyRate * Math.pow(1 + monthlyRate, n)) /
    (Math.pow(1 + monthlyRate, n) - 1);

  let balance = amount;
  let schedule = [];
  let totalInterest = 0;

  for (let i = 1; i <= n; i++) {
    const interest = balance * monthlyRate;
    const principal = monthlyPayment - interest;

    balance -= principal;
    totalInterest += interest;

    schedule.push({
      month: i,
      payment: monthlyPayment,
      principal,
      interest,
      balance: Math.max(balance, 0),
    });
  }

  return {
    monthlyPayment,
    totalInterest,
    totalPaid: monthlyPayment * n,
    schedule,
  };
}