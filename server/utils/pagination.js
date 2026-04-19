function buildPagination(query) {
  const page = Number(query.page || 1);
  const limit = Number(query.limit || 12);
  const offset = (page - 1) * limit;
  return { limit, offset, page };
}

function buildFilter(query) {
  const filters = {};
  if (query.category) filters['$category.name$'] = query.category;
  if (query.year) filters.year = query.year;
  if (query.rating) filters.rating = query.rating;
  if (query.search) filters.title = { [require('sequelize').Op.substring]: query.search };
  return filters;
}

module.exports = { buildPagination, buildFilter };
