export function searchCatalogueItems(items, query = '', category = 'All equipment') {
  const needle = String(query).trim().toLocaleLowerCase();
  return items.filter((item) => {
    const haystack = [item.name, item.model, item.aliases, item.category, item.type]
      .filter(Boolean).join(' ').toLocaleLowerCase();
    return (!needle || haystack.includes(needle)) &&
      (category === 'All equipment' || item.category === category);
  });
}
