// backend/src/services/salesService.js

let salesData = [];

/**
 * Called once from index.js after CSV load
 */
function setSalesData(data) {
  salesData = data;
}

function applySearch(data, search) {
  if (!search) return data;
  const term = search.toLowerCase();

  return data.filter((row) => {
    const name = (row.customerName || "").toLowerCase();
    const phone = (row.phoneNumber || "").toLowerCase();
    return name.includes(term) || phone.includes(term);
  });
}

function applyFilters(data, filters) {
  return data.filter((row) => {
    // Region
    if (filters.regions.length > 0 &&
        !filters.regions.includes(row.customerRegion)) {
      return false;
    }

    // Gender
    if (filters.genders.length > 0 &&
        !filters.genders.includes(row.gender)) {
      return false;
    }

    // Age range
    if (filters.ageMin != null && row.age != null && row.age < filters.ageMin) {
      return false;
    }
    if (filters.ageMax != null && row.age != null && row.age > filters.ageMax) {
      return false;
    }

    // Product Category
    if (filters.productCategories.length > 0 &&
        !filters.productCategories.includes(row.productCategory)) {
      return false;
    }

    // Tags (multi-select – row must contain ALL selected tags)
    if (filters.tags.length > 0) {
      const rowTags = row.tags || [];
      const hasAll = filters.tags.every((tag) => rowTags.includes(tag));
      if (!hasAll) return false;
    }

    // Payment Method
    if (filters.paymentMethods.length > 0 &&
        !filters.paymentMethods.includes(row.paymentMethod)) {
      return false;
    }

    // Date range
    if (filters.dateFrom || filters.dateTo) {
      const rowDate = new Date(row.date);
      if (filters.dateFrom) {
        const from = new Date(filters.dateFrom);
        if (rowDate < from) return false;
      }
      if (filters.dateTo) {
        const to = new Date(filters.dateTo);
        if (rowDate > to) return false;
      }
    }

    return true;
  });
}

function applySorting(data, sort) {
  const { by, order } = sort;
  const factor = order === "asc" ? 1 : -1;

  const sorted = [...data].sort((a, b) => {
    if (by === "date") {
      const da = new Date(a.date);
      const db = new Date(b.date);
      if (da < db) return -1 * factor;
      if (da > db) return 1 * factor;
      return 0;
    }

    if (by === "quantity") {
      const qa = a.quantity || 0;
      const qb = b.quantity || 0;
      if (qa < qb) return -1 * factor;
      if (qa > qb) return 1 * factor;
      return 0;
    }

    if (by === "customerName") {
      const na = (a.customerName || "").toLowerCase();
      const nb = (b.customerName || "").toLowerCase();
      if (na < nb) return -1 * factor;
      if (na > nb) return 1 * factor;
      return 0;
    }

    return 0;
  });

  // For Date (Newest First) requirement, default is date + desc
  return sorted;
}

function applyPagination(data, pagination) {
  const page = Math.max(pagination.page, 1);
  const limit = pagination.limit || 10;
  const total = data.length;
  const totalPages = Math.max(Math.ceil(total / limit), 1);
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    page,
    limit,
    total,
    totalPages,
    data: data.slice(start, end),
  };
}

function getSales(queryObject) {
  const { search, filters, sort, pagination } = queryObject;

  let filtered = applySearch(salesData, search);
  filtered = applyFilters(filtered, filters);
  filtered = applySorting(filtered, sort);

  return applyPagination(filtered, pagination);
}

module.exports = {
  setSalesData,
  getSales,
};
