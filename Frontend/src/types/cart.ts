
export interface CartPrice {
  currencyCode: string;
  centAmount: number;
  fractionDigits?: number;
}

export interface CartAttribute {
  name: string;
  value: string;
}

export interface CartDiscount {
  discount: {
    typeId: string;
    id: string;
  };
  discountedAmount: CartPrice;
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

  discountedPrice?: {
    value: CartPrice;
    includedDiscounts: CartDiscount[];
  };

  discountedPricePerQuantity?: {
    quantity: number;
    discountedPrice: {
      value: CartPrice;
      includedDiscounts: CartDiscount[];
    };
  }[];

  totalPrice: CartPrice;
}

export interface CartData {
  id: string;
  version: number;
  lineItems: CartLineItem[];
  totalPrice: CartPrice;

  discountCodes?: {
    discountCode: {
      typeId: string;
      id: string;
    };
    state: string;
  }[];

  taxedPrice?: {
    totalNet: CartPrice;
    totalGross: CartPrice;
    totalTax: CartPrice;
  };

  totalLineItemQuantity?: number;

  discountOnTotalPrice?: {
    discountedAmount: CartPrice;
    includedDiscounts: CartDiscount[];
    discountedNetAmount?: CartPrice;
    discountedGrossAmount?: CartPrice;
  };
}

export interface CartResponse {
  success: boolean;
  message?: string;
  cart: CartData;
}
