export interface CatalogueSearchItem {
  name: string;
  model?: string;
  aliases?: string;
  category: string;
  type?: string;
}
export function searchCatalogueItems<T extends CatalogueSearchItem>(items: T[], query?: string, category?: string): T[];
