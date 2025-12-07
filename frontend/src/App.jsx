import { useEffect, useMemo, useState } from "react";
import "./styles/global.css";
import SearchBar from "./components/SearchBar";
import FiltersPanel from "./components/FiltersPanel";
import SortDropdown from "./components/SortDropdown";
import SalesTable from "./components/SalesTable";
import Pagination from "./components/Pagination";
import { fetchSales } from "./services/api";

const DEFAULT_FILTERS = {
  regions: [],
  genders: [],
  ageMin: null,
  ageMax: null,
  productCategories: [],
  tags: [],
  paymentMethods: [],
  dateFrom: null,
  dateTo: null,
};

export default function App() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState({ sortBy: "date", sortOrder: "desc" });
  const [page, setPage] = useState(1);

  const [rows, setRows] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [options, setOptions] = useState({
    regions: [],
    genders: [],
    productCategories: [],
    paymentMethods: [],
  });

  const queryParams = useMemo(
    () => ({
      search: search || undefined,
      region: filters.regions.join(",") || undefined,
      gender: filters.genders.join(",") || undefined,
      productCategory: filters.productCategories.join(",") || undefined,
      tags: filters.tags.join(",") || undefined,
      paymentMethod: filters.paymentMethods.join(",") || undefined,
      ageMin: filters.ageMin ?? undefined,
      ageMax: filters.ageMax ?? undefined,
      dateFrom: filters.dateFrom || undefined,
      dateTo: filters.dateTo || undefined,
      sortBy: sort.sortBy,
      sortOrder: sort.sortOrder,
      page,
      limit: 10,
    }),
    [search, filters, sort, page]
  );

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSales(queryParams);
        setRows(data.data || []);
        setTotalPages(data.totalPages || 1);
        setTotal(data.total || 0);

        const regionSet = new Set(options.regions);
        const genderSet = new Set(options.genders);
        const categorySet = new Set(options.productCategories);
        const paymentSet = new Set(options.paymentMethods);

        (data.data || []).forEach((row) => {
          if (row.customerRegion) regionSet.add(row.customerRegion);
          if (row.gender) genderSet.add(row.gender);
          if (row.productCategory) categorySet.add(row.productCategory);
          if (row.paymentMethod) paymentSet.add(row.paymentMethod);
        });

        setOptions({
          regions: Array.from(regionSet),
          genders: Array.from(genderSet),
          productCategories: Array.from(categorySet),
          paymentMethods: Array.from(paymentSet),
        });
      } catch (err) {
        console.error("Failed to fetch sales:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [queryParams]);

  return (
    <div className="app-root">
      {/* Top bar */}
      <div className="topbar">
        <div className="topbar-left">
          <div className="logo-circle">TS</div>
          <div>
            <div className="topbar-title">TruEstate Retail</div>
            <div className="topbar-subtitle">Sales Management Dashboard</div>
          </div>
        </div>
        <div className="topbar-right">
          <span className="chip chip-soft">Total Records: {total}</span>
        </div>
      </div>

      <main className="app-container">
        {/* Search + sort row */}
        <section className="search-sort-row">
          <div className="search-block">
            <SearchBar
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
            />
          </div>
          <div className="sort-block">
            <SortDropdown
              sortBy={sort.sortBy}
              sortOrder={sort.sortOrder}
              onChange={(s) => {
                setSort(s);
                setPage(1);
              }}
            />
          </div>
        </section>

        {/* Main grid: sidebar + table */}
        <section className="app-layout">
          <aside>
            <FiltersPanel
              filters={filters}
              onChange={(v) => {
                setFilters(v);
                setPage(1);
              }}
              availableOptions={options}
            />
          </aside>

          <section className="main-panel">
            <SalesTable rows={rows} loading={loading} />
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </section>
        </section>
      </main>
    </div>
  );
}
