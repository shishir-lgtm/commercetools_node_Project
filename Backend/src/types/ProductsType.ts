import type { AttributeDefinitionDraft } from "@commercetools/platform-sdk";

export interface CreateProductTypeRequest {
  key: string;
  name: string;
  description: string;
  attributes: AttributeDefinitionDraft[];
}