export function filterEvents(events, searchText, selectedCategory) {
  return events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchText.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory ? event.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });
}