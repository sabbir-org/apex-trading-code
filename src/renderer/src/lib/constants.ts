type Action = {
  product: {
    create: string;
    update: string;
    stock: string;
    sell: string;
    edit: string;
  };
  customer: {
    create: string;
    update: string;
    edit: string;
    details: string;
    pay: string;
    paid: string;
  };
  supplier: {
    create: string;
    update: string;
    edit: string;
    details: string;
  };
  sale: {
    create: string;
    update: string;
    edit: string;
    cart: string;
    billwarning: string;
  };
  purchase: {
    create: string;
    update: string;
    cart: string;
  };
  common: {
    searchuser: string;
    shortinv: string;
    shortmemo: string;
    startupsync: string;
    autosync: string;
    delete: string;
    release: string;
  };
};

export const action: Action = {
  product: {
    create: "new-product",
    update: "update-product",
    stock: "stock-product",
    sell: "sell-product",
    edit: "edit-product"
  },
  customer: {
    create: "new-customer",
    update: "update-customer",
    edit: "edit-customer",
    details: "customer-details",
    pay: "make-payment",
    paid: "customer-paid"
  },
  supplier: {
    create: "new-supplier",
    update: "update-supplier",
    edit: "edit-supplier",
    details: "supplier-details"
  },
  sale: {
    create: "new-sale",
    update: "update-sale",
    edit: "edit-sale",
    cart: "search-product",
    billwarning: "bill-warning"
  },
  purchase: {
    create: "new-purchase",
    update: "update-purchase",
    cart: "purchase-cart"
  },
  common: {
    searchuser: "search-user",
    shortinv: "short-invoice",
    shortmemo: "short-memo",
    startupsync: "startup-sync",
    autosync: "auto-backup",
    delete: "trash",
    release: "release"
  }
};

export const paymentOptions = ["Cash", "Cheque", "Card", "Mfs"];
export const monthOptions: string[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

export const yearOptions = () => {
  const currentYear = new Date().getFullYear();
  const years: number[] = [];
  for (let i = 0; i < 10; i++) {
    years.push(currentYear - i);
  }
  return years;
};

export type TlicenseData = {
  success: boolean;
  message: string;
  code: number;
};
