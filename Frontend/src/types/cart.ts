
export interface CartPrice {
  currencyCode: string;
  centAmount: number;
}

export interface CartAttribute {
  name: string;
  value: string;
}

export interface CartLineItem {
  id: string;
  productId: string;
  productKey: string;
  name: Record<string, string>;
  quantity: number;
  variant: {
    id: number;
    sku?: string;
    attributes: CartAttribute[];
    images: { url: string }[];
  };
  price: {
    value: CartPrice;
    discounted?: {
      value: CartPrice;
    };
  };
  totalPrice: CartPrice;
}

export interface CartData {
  id: string;
  version: number;
  lineItems: CartLineItem[];
  totalPrice: CartPrice;
  taxedPrice?: {
    totalNet: CartPrice;
    totalGross: CartPrice;
    totalTax: CartPrice;
  };
  totalLineItemQuantity?: number;
  discountOnTotalPrice?: {
  discountedAmount: {
    currencyCode: string;
    centAmount: number;
    fractionDigits: number;
  };
  includedDiscounts: {
    discount: {
      typeId: string;
      id: string;
    };
    discountedAmount: {
      currencyCode: string;
      centAmount: number;
      fractionDigits: number;
    };
  }[];
  discountedNetAmount?: {
    currencyCode: string;
    centAmount: number;
    fractionDigits: number;
  };
  discountedGrossAmount?: {
    currencyCode: string;
    centAmount: number;
    fractionDigits: number;
  };
};
}

export interface CartResponse {
  success: boolean;
  cart: CartData;
}
