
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
    images: {
      url: string;
    }[];
  };

  // Original price and Product Discount
  price: {
    id?: string;
    value: CartPrice;
    discounted?: {
      value: CartPrice;
      discount?: {
        typeId: string;
        id: string;
      };
    };
  };

  // Cart Discount applied to this line item
  discountedPrice?: {
    value: CartPrice;
    includedDiscounts: CartDiscount[];
  };

  // Discount allocation for specific quantities
  discountedPricePerQuantity?: {
    quantity: number;
    discountedPrice: {
      value: CartPrice;
      includedDiscounts: CartDiscount[];
    };
  }[];

  totalPrice: CartPrice;
}

export interface CartDiscountCode {
  discountCode: {
    typeId: string;
    id: string;
    obj?: {
      id: string;
      code: string;
      key: string;
      isActive: boolean;
    };
  };
  state: string;
}

export interface CartTaxedPrice {
  totalNet: CartPrice;
  totalGross: CartPrice;
  totalTax: CartPrice;
}

export interface CartData {
  id: string;
  version: number;
  lineItems: CartLineItem[];
  totalPrice: CartPrice;

  discountCodes?: CartDiscountCode[];

  taxedPrice?: CartTaxedPrice;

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
