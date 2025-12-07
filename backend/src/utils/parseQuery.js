// backend/src/utils/parseQuery.js

function parseArrayParam(param) {
  if (!param) return [];
  return param.split(",").map((v) => v.trim()).filter(Boolean);
}

function parseNumber(value, fallback = null) {
  if (value === undefined || value === null || value === "") return fallback;
  const n = Number(value);
  return Number.isNaN(n) ? fallback : n;
}

function parseQuery(query) {
  const {
    search,
    region,
    gender,
    productCategory,
    tags,
    paymentMethod,
    dateFrom,
    dateTo,
    ageMin,
    ageMax,
    sortBy,
    sortOrder,
    page,
    limit,
  } = query;

  return {
    search: search ? String(search).trim() : "",
    filters: {
      regions: parseArrayParam(region),
      genders: parseArrayParam(gender),
      productCategories: parseArrayParam(productCategory),
      tags: parseArrayParam(tags),
      paymentMethods: parseArrayParam(paymentMethod),
      dateFrom: dateFrom || null,
      dateTo: dateTo || null,
      ageMin: parseNumber(ageMin),
      ageMax: parseNumber(ageMax),
    },
    sort: {
      by: sortBy || "date", // "date" | "quantity" | "customerName"
      order: sortOrder === "asc" ? "asc" : "desc",
    },
    pagination: {
      page: parseNumber(page, 1),
      limit: parseNumber(limit, 10),
    },
  };
}

module.exports = {
  parseQuery,
};
