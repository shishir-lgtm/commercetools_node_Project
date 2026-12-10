
export interface CreateProductRequest {
  name: string;
  slug: string;
  productTypeId: string;
  description?: string;
  key?: string;
  sku: string;
  size: string;
  color: string;
  fabric?: string;
}
