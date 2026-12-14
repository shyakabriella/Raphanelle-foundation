export const donationConfig = {
  enquiryMode: "email" as const,
  currencies: ["RWF", "USD", "EUR", "GBP"],
  amounts: { RWF: [5000,10000,25000,50000,100000], USD: [], EUR: [], GBP: [] } as Record<string, number[]>,
  paymentMethods: [] as string[],
  recurringPaymentsAvailable: false,
};
