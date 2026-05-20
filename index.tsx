import React, { useMemo, useState, ReactNode, useEffect } from "react";
import Swal from "sweetalert2";
import "./main.css";

interface Brand {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  brandId: number;
  xs: number;
  s: number;
  m: number;
  l: number;
  pricePkr: number;
  extraPkr: number;
  extraBdt: number;
  weightKg: number;
  status: string;
  sold: number;
}

interface UtilityItem {
  id: number;
  name: string;
  qty: number;
  charge: number;
}

const initialBrands: Brand[] = [
  { id: 1, name: "Gulljee" },
  { id: 2, name: "Ethnic" },
];

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Rozana Suit E4430",
    brandId: 1,
    xs: 2,
    s: 5,
    m: 5,
    l: 2,
    pricePkr: 5990,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 2,
    name: "Rozana Suit E4402",
    brandId: 1,
    xs: 2,
    s: 4,
    m: 4,
    l: 2,
    pricePkr: 6490,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 3,
    name: "Rozana Kaftan E4405",
    brandId: 1,
    xs: 2,
    s: 4,
    m: 4,
    l: 3,
    pricePkr: 6990,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 4,
    name: "Casual Suit E7792",
    brandId: 1,
    xs: 4,
    s: 4,
    m: 2,
    l: 1,
    pricePkr: 8490,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 5,
    name: "Casual Kurti E7968",
    brandId: 1,
    xs: 2,
    s: 2,
    m: 2,
    l: 2,
    pricePkr: 4990,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 6,
    name: "Casual Dress E7811",
    brandId: 1,
    xs: 1,
    s: 3,
    m: 3,
    l: 1,
    pricePkr: 6990,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 7,
    name: "Casual Suit E7794",
    brandId: 1,
    xs: 3,
    s: 4,
    m: 4,
    l: 4,
    pricePkr: 9490,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 8,
    name: "Casual Dress E7546",
    brandId: 1,
    xs: 0,
    s: 2,
    m: 2,
    l: 2,
    pricePkr: 6490,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 9,
    name: "Casual Shirt E7577",
    brandId: 1,
    xs: 1,
    s: 3,
    m: 3,
    l: 1,
    pricePkr: 4490,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
  {
    id: 10,
    name: "Additional Casual Shirt",
    brandId: 1,
    xs: 1,
    s: 1,
    m: 1,
    l: 1,
    pricePkr: 5990,
    extraPkr: 250,
    extraBdt: 0,
    weightKg: 0.7,
    status: "Ordered",
    sold: 0,
  },
];

const statuses = [
  "Ordered",
  "Paid",
  "Shipped",
  "Arrived BD",
  "In Stock",
  "Partially Sold",
  "Sold Out",
];

function qty(p: Product): number {
  return (
    Number(p.xs || 0) + Number(p.s || 0) + Number(p.m || 0) + Number(p.l || 0)
  );
}

function bdt(n: number): string {
  return new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(
    Number(n || 0),
  );
}

interface DressInventoryTrackerProps {
  triggerHome?: boolean;
}

export default function DressInventoryTracker({
  triggerHome = false,
}: DressInventoryTrackerProps) {
  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem("brands");
    return saved ? JSON.parse(saved) : initialBrands;
  });
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Migrate old data that might not have brandId or extraBdt
      return parsed.map((p: any) => ({
        ...p,
        brandId: p.brandId || 1, // Default to Gulljee (id: 1) if missing
        extraBdt: p.extraBdt !== undefined ? p.extraBdt : 0, // Default to 0 if missing
      }));
    }
    return initialProducts;
  });
  const [rate, setRate] = useState(0.44);
  const [shippingPerKg, setShippingPerKg] = useState(1650);
  const [margin, setMargin] = useState(35);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState<
    "brands" | "inventory" | "sell" | "utility"
  >("brands");
  const [currentBrandId, setCurrentBrandId] = useState<number | null>(null);
  const [editingBrandId, setEditingBrandId] = useState<number | null>(null);
  const [editingBrandName, setEditingBrandName] = useState<string>("");
  const [utilities, setUtilities] = useState<UtilityItem[]>(() => {
    const saved = localStorage.getItem("utilities");
    return saved ? JSON.parse(saved) : [];
  });

  // Save brands to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem("brands", JSON.stringify(brands));
  }, [brands]);

  // Handle home button click - navigate to brands page
  React.useEffect(() => {
    if (triggerHome) {
      setCurrentPage("brands");
      setCurrentBrandId(null);
      setSearch("");
    }
  }, [triggerHome]);

  // Save products to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Check for low stock on component mount only if on utility page
  React.useEffect(() => {
    if (currentPage === "utility") {
      const bagsItem = utilities.find((u) => u.name.toLowerCase() === "bags");
      if (bagsItem && bagsItem.qty > 0 && bagsItem.qty <= 50) {
        Swal.fire({
          icon: "warning",
          title: "Low Stock Alert",
          text: `Bags quantity is ${bagsItem.qty}. Please restock as soon as possible.`,
          confirmButtonText: "OK",
          confirmButtonColor: "#d33",
        });
      }
    }
  }, [currentPage]);

  // Save utilities to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem("utilities", JSON.stringify(utilities));
  }, [utilities]);

  const filtered: Product[] = products
    .filter(
      (p: Product) => currentBrandId === null || p.brandId === currentBrandId,
    )
    .filter(
      (p: Product) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.status.toLowerCase().includes(search.toLowerCase()),
    );

  const brandProducts = (brandId: number) =>
    products.filter((p: Product) => p.brandId === brandId);

  const brandQty = (brandId: number) => {
    return brandProducts(brandId).reduce((sum, p) => sum + qty(p), 0);
  };

  const getProductSerial = (productId: number, brandId: number): number => {
    const brandProds = products
      .filter((p) => p.brandId === brandId)
      .sort((a, b) => a.id - b.id);
    const index = brandProds.findIndex((p) => p.id === productId);
    return index + 1;
  };

  const totals = useMemo(() => {
    let totalQty = 0;
    let totalWeight = 0;
    let totalPkr = 0;
    let totalSold = 0;
    let totalSellPrice = 0;
    const productsToCount = currentPage === "brands" ? products : filtered;
    for (const p of productsToCount) {
      const q = qty(p);
      totalQty += q;
      totalWeight += q * Number(p.weightKg || 0);
      totalPkr += q * (Number(p.pricePkr || 0) + Number(p.extraPkr || 0));
      totalSold += p.sold;
      const landed =
        (Number(p.pricePkr) + Number(p.extraPkr)) * Number(rate) +
        Number(p.weightKg) * Number(shippingPerKg) +
        Number(p.extraBdt || 0);
      const sell = landed / (1 - Number(margin) / 100);
      totalSellPrice += p.sold * sell;
    }
    const productBdt = totalPkr * Number(rate || 0);
    const shippingBdt = totalWeight * Number(shippingPerKg || 0);
    return {
      totalQty,
      totalWeight,
      totalPkr,
      productBdt,
      shippingBdt,
      landedBdt: productBdt + shippingBdt,
      totalSold,
      totalSell: totalSellPrice,
    };
  }, [products, filtered, rate, shippingPerKg, currentPage, margin]);

  const update = (id: number, field: keyof Product, value: string | number) => {
    setProducts(
      products.map((p: Product) => {
        if (p.id === id) {
          const newP = { ...p, [field]: value };
          // When size quantities change, track sold items
          if (["xs", "s", "m", "l"].includes(field)) {
            const oldQty = qty(p);
            const newQty = qty(newP);
            if (newQty < oldQty) {
              newP.sold += oldQty - newQty;
            }
          }
          return newP;
        }
        return p;
      }),
    );
  };

  const addBrand = () => {
    const id =
      brands.length > 0 ? Math.max(...brands.map((b: Brand) => b.id)) + 1 : 1;
    setBrands([...brands, { id, name: "New Brand" }]);
  };

  const removeBrand = (id: number) => {
    setBrands(brands.filter((b: Brand) => b.id !== id));
    setProducts(products.filter((p: Product) => p.brandId !== id));
  };

  const updateBrand = (id: number, name: string) => {
    setBrands(brands.map((b: Brand) => (b.id === id ? { ...b, name } : b)));
  };

  const startEditBrand = (id: number, currentName: string) => {
    setEditingBrandId(id);
    setEditingBrandName(currentName);
  };

  const saveEditBrand = (id: number) => {
    if (editingBrandName.trim()) {
      updateBrand(id, editingBrandName);
    }
    setEditingBrandId(null);
    setEditingBrandName("");
  };

  const resetAllData = () => {
    if (
      window.confirm(
        "Are you sure you want to reset all data to defaults? This cannot be undone.",
      )
    ) {
      localStorage.removeItem("products");
      localStorage.removeItem("brands");
      localStorage.removeItem("utilities");
      setBrands(initialBrands);
      setProducts(initialProducts);
      setUtilities([]);
      setCurrentPage("brands");
      setCurrentBrandId(null);
      setSearch("");
    }
  };

  const addProduct = () => {
    if (currentBrandId === null) return;
    const id = Math.max(...products.map((p: Product) => p.id)) + 1;
    setProducts([
      ...products,
      {
        id,
        name: "New Product",
        brandId: currentBrandId,
        xs: 0,
        s: 0,
        m: 0,
        l: 0,
        pricePkr: 0,
        extraPkr: 250,
        extraBdt: 0,
        weightKg: 0.7,
        status: "Ordered",
        sold: 0,
      },
    ]);
  };

  const removeProduct = (id: number) =>
    setProducts(products.filter((p: Product) => p.id !== id));

  const addUtility = () => {
    const id =
      utilities.length > 0
        ? Math.max(...utilities.map((u: UtilityItem) => u.id)) + 1
        : 1;
    const newUtility = { id, name: "New Item", qty: 0, charge: 0 };
    setUtilities([...utilities, newUtility]);
  };

  const removeUtility = (id: number) =>
    setUtilities(utilities.filter((u: UtilityItem) => u.id !== id));

  const updateUtility = (
    id: number,
    field: keyof UtilityItem,
    value: string | number,
  ) => {
    setUtilities(
      utilities.map((u: UtilityItem) =>
        u.id === id ? { ...u, [field]: value } : u,
      ),
    );
  };

  const checkLowStockAlert = (name: string, qty: number) => {
    if (
      currentPage === "utility" &&
      name.toLowerCase() === "bags" &&
      qty > 0 &&
      qty <= 50
    ) {
      Swal.fire({
        icon: "warning",
        title: "Low Stock Alert",
        text: `Bags quantity is ${qty}. Please restock as soon as possible.`,
        confirmButtonText: "OK",
        confirmButtonColor: "#d33",
      });
    }
  };

  const exportCSV = () => {
    const rows: (string | number)[][] = [
      [
        "SL",
        "Product",
        "XS",
        "S",
        "M",
        "L",
        "Total Qty",
        "Unit PKR",
        "Extra PKR",
        "Extra BDT",
        "Weight KG",
        "Landed/Piece BDT",
        "Suggested Sell BDT",
        "Status",
      ],
    ];
    products.forEach((p: Product) => {
      const landed =
        (Number(p.pricePkr) + Number(p.extraPkr)) * Number(rate) +
        Number(p.weightKg) * Number(shippingPerKg) +
        Number(p.extraBdt);
      const sell = landed / (1 - Number(margin) / 100);
      rows.push([
        getProductSerial(p.id, p.brandId),
        p.name,
        p.xs,
        p.s,
        p.m,
        p.l,
        qty(p),
        p.pricePkr,
        p.extraPkr,
        p.extraBdt,
        p.weightKg,
        Math.round(landed),
        Math.round(sell),
        p.status,
      ]);
    });
    const csv = rows
      .map((r) =>
        r.map((x) => `"${String(x).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dress_tracker.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-50 to-blue-50 p-4 text-yellow-900">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="rounded-2xl bg-gradient-to-r from-yellow-50 via-yellow-50 to-amber-50 p-4 sm:p-6 lg:p-8 shadow-lg border border-yellow-100 relative overflow-hidden">
          {/* Decorative animated background elements */}
          {currentPage === "brands" && (
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div
                className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-300 to-amber-300 rounded-full blur-3xl"
                style={{ animation: "pulse 4s ease-in-out infinite" }}
              />
              <div
                className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-300 to-yellow-300 rounded-full blur-3xl"
                style={{ animation: "pulse 4s ease-in-out infinite 2s" }}
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div className="w-full">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-900 drop-shadow-sm transition-all duration-500">
                {currentPage === "brands" ? (
                  <span className="inline-block">
                    <span className="block">GLINTORA</span>
                  </span>
                ) : currentPage === "inventory" ? (
                  "Dress Inventory & Cost Tracker"
                ) : currentPage === "sell" ? (
                  "Sell Inventory & Cost Tracker"
                ) : (
                  "Utility & Billing Management"
                )}
              </h1>
              <p className="mt-1 sm:mt-2 text-sm sm:text-base text-yellow-700 font-medium">
                {currentPage === "brands"
                  ? "ELEGANCE IN EVERY THREAD"
                  : "Track quantity, purchase cost, shipping, landed cost, selling price, and delivery status."}
              </p>
            </div>
            {currentPage === "brands" && (
              <div className="h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 flex-shrink-0 relative group">
                {/* Outer glowing ring */}
                <div
                  className="absolute inset-0 rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(201,169,110,0.4), transparent 70%)",
                  }}
                />

                {/* Logo with animations */}
                <img
                  src="/glintora-logo.svg"
                  alt="GLINTORA Logo"
                  className="h-full w-full object-contain logo-glow logo-float drop-shadow-xl transition-transform duration-300 hover:scale-105"
                />

                {/* Subtle shine effect */}
                <div
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-blue-50 p-4 shadow border-l-4 border-blue-400">
            <p className="text-sm font-semibold text-blue-600">Total Pieces</p>
            <p className="text-2xl font-bold text-blue-700">
              {totals.totalQty}
            </p>
          </div>
          {currentPage === "sell" ? (
            <>
              <div className="rounded-2xl bg-green-50 p-4 shadow border-l-4 border-green-400">
                <p className="text-sm font-semibold text-green-600">
                  Total Sold
                </p>
                <p className="text-2xl font-bold text-green-700">
                  {totals.totalSold}
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50 p-4 shadow border-l-4 border-purple-400">
                <p className="text-sm font-semibold text-purple-600">
                  Landed Cost
                </p>
                <p className="text-2xl font-bold text-purple-700">
                  ৳{bdt(totals.landedBdt)}
                </p>
              </div>
              <div className="rounded-2xl bg-amber-50 p-4 shadow border-l-4 border-amber-400">
                <p className="text-sm font-semibold text-amber-600">
                  Total Sell
                </p>
                <p className="text-2xl font-bold text-amber-700">
                  ৳{bdt(totals.totalSell)}
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl bg-teal-50 p-4 shadow border-l-4 border-teal-400">
                <p className="text-sm font-semibold text-teal-600">
                  Total Weight
                </p>
                <p className="text-2xl font-bold text-teal-700">
                  {totals.totalWeight.toFixed(1)} kg
                </p>
              </div>
              <div className="rounded-2xl bg-orange-50 p-4 shadow border-l-4 border-orange-400">
                <p className="text-sm font-semibold text-orange-600">
                  Shipping
                </p>
                <p className="text-2xl font-bold text-orange-700">
                  ৳{bdt(totals.shippingBdt)}
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50 p-4 shadow border-l-4 border-purple-400">
                <p className="text-sm font-semibold text-purple-600">
                  Landed Cost
                </p>
                <p className="text-2xl font-bold text-purple-700">
                  ৳{bdt(totals.landedBdt)}
                </p>
              </div>
            </>
          )}
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-yellow-50 to-amber-50 p-4 shadow border border-yellow-100">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {currentPage !== "brands" && (
              <>
                <label className="text-sm">
                  PKR to BDT
                  <input
                    className="mt-1 w-full rounded-xl border p-2"
                    type="number"
                    step="0.01"
                    value={rate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setRate(Number(e.target.value))
                    }
                  />
                </label>
                <label className="text-sm">
                  Shipping / kg
                  <input
                    className="mt-1 w-full rounded-xl border p-2"
                    type="number"
                    value={shippingPerKg}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setShippingPerKg(Number(e.target.value))
                    }
                  />
                </label>
                <label className="text-sm">
                  Profit Margin %
                  <input
                    className="mt-1 w-full rounded-xl border p-2"
                    type="number"
                    value={margin}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setMargin(Number(e.target.value))
                    }
                  />
                </label>
                <label className="text-sm sm:col-span-2 lg:col-span-1">
                  Search Product / Status
                  <input
                    className="mt-1 w-full rounded-xl border p-2"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                  />
                </label>
              </>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {currentPage === "brands" ? (
              <>
                <button
                  onClick={addBrand}
                  className="rounded-xl bg-black px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Add Brand
                </button>
                <button
                  onClick={() => setCurrentPage("sell")}
                  className="rounded-xl bg-blue-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Sell Inventory
                </button>
                <button
                  onClick={() => setCurrentPage("utility")}
                  className="rounded-xl bg-purple-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Utility Management
                </button>
                <button
                  onClick={exportCSV}
                  className="rounded-xl bg-green-200 px-3 py-2 sm:px-4 text-green-700 font-semibold hover:bg-green-300 text-sm sm:text-base"
                >
                  Export CSV
                </button>
              </>
            ) : currentPage === "inventory" ? (
              <>
                <button
                  onClick={() => {
                    setCurrentPage("brands");
                    setCurrentBrandId(null);
                    setSearch("");
                  }}
                  className="rounded-xl bg-gray-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Back to Brands
                </button>
                <button
                  onClick={addProduct}
                  className="rounded-xl bg-black px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Add Product
                </button>
                <button
                  onClick={() => setCurrentPage("sell")}
                  className="rounded-xl bg-blue-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Sell Inventory
                </button>
                <button
                  onClick={() => setCurrentPage("utility")}
                  className="rounded-xl bg-purple-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Utility Management
                </button>
                <button
                  onClick={exportCSV}
                  className="rounded-xl bg-green-200 px-3 py-2 sm:px-4 text-green-700 font-semibold hover:bg-green-300 text-sm sm:text-base"
                >
                  Export CSV
                </button>
              </>
            ) : currentPage === "sell" ? (
              <>
                <button
                  onClick={() => {
                    setCurrentPage("brands");
                    setCurrentBrandId(null);
                    setSearch("");
                  }}
                  className="rounded-xl bg-gray-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Back to Brands
                </button>
                <button
                  onClick={() => setCurrentPage("utility")}
                  className="rounded-xl bg-purple-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Utility Management
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setCurrentPage("brands");
                    setCurrentBrandId(null);
                    setSearch("");
                  }}
                  className="rounded-xl bg-gray-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Back to Brands
                </button>
                <button
                  onClick={addUtility}
                  className="rounded-xl bg-black px-3 py-2 sm:px-4 text-white text-sm sm:text-base"
                >
                  Add Items
                </button>
              </>
            )}
          </div>
        </div>

        {currentPage === "brands" ? (
          <div className="overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100">
            <table className="w-full text-sm">
              <thead
                className="border-b-2"
                style={{ backgroundColor: "#592989" }}
              >
                <tr>
                  {["SL", "Brand Name", "Products", "Qty", "Remove"].map(
                    (h) => (
                      <th
                        key={h}
                        className="whitespace-nowrap p-2 text-center text-white font-bold"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {brands.map((brand, index) => {
                  const productCount = brandProducts(brand.id).length;
                  return (
                    <tr key={brand.id} className="border-t">
                      <td className="p-2 text-center">{index + 1}</td>
                      <td className="p-2">
                        {editingBrandId === brand.id ? (
                          <div className="flex justify-center gap-2">
                            <input
                              type="text"
                              value={editingBrandName}
                              onChange={(e) =>
                                setEditingBrandName(e.target.value)
                              }
                              className="rounded-lg border p-2 text-center"
                              autoFocus
                            />
                            <button
                              onClick={() => saveEditBrand(brand.id)}
                              className="rounded-lg bg-green-100 px-2 py-1 text-xs text-green-700 hover:bg-green-200"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingBrandId(null)}
                              className="rounded-lg bg-red-100 px-2 py-1 text-xs text-red-700 hover:bg-red-200"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => {
                                setCurrentPage("inventory");
                                setCurrentBrandId(brand.id);
                              }}
                              className="font-semibold text-blue-600 hover:underline cursor-pointer"
                            >
                              {brand.name}
                            </button>
                            <button
                              onClick={() =>
                                startEditBrand(brand.id, brand.name)
                              }
                              className="rounded-lg bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200"
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="p-2 text-center font-bold">
                        {productCount}
                      </td>
                      <td className="p-2 text-center font-bold">
                        {brandQty(brand.id)}
                      </td>
                      <td className="p-2 text-center">
                        <button
                          onClick={() => removeBrand(brand.id)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-red-700"
                        >
                          X
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : currentPage === "inventory" ? (
          <div className="overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100">
            <table className="w-full text-sm">
              <thead
                className="border-b-2"
                style={{ backgroundColor: "#592989" }}
              >
                <tr>
                  {[
                    "SL",
                    "Product",
                    "XS",
                    "S",
                    "M",
                    "L",
                    "Qty",
                    "Sold",
                    "Price PKR",
                    "+PKR",
                    "+BDT",
                    "Kg",
                    "Landed/Piece",
                    "Sell Price",
                    "Profit",
                    "Status",
                    "Remove",
                  ].map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap p-2 text-center text-white font-bold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const q = qty(p);
                  const landed =
                    (Number(p.pricePkr || 0) + Number(p.extraPkr || 0)) *
                      Number(rate || 0) +
                    Number(p.weightKg || 0) * Number(shippingPerKg || 0) +
                    Number(p.extraBdt || 0);
                  const sell = landed / (1 - Number(margin || 0) / 100);
                  return (
                    <tr key={p.id} className="border-t">
                      <td className="p-2 text-center">
                        {getProductSerial(p.id, p.brandId)}
                      </td>
                      <td className="p-2 text-center">
                        <input
                          className="w-52 rounded-lg border p-2 text-center"
                          value={p.name}
                          onChange={(e) => update(p.id, "name", e.target.value)}
                        />
                      </td>
                      {[
                        ["xs", p.xs],
                        ["s", p.s],
                        ["m", p.m],
                        ["l", p.l],
                      ].map(([field, value]) => (
                        <td key={field} className="p-2 text-center">
                          <input
                            className="w-16 rounded-lg border p-2 text-center"
                            type="number"
                            value={value}
                            onChange={(e) =>
                              update(
                                p.id,
                                field as keyof Product,
                                Number(e.target.value),
                              )
                            }
                          />
                        </td>
                      ))}
                      <td className="p-2 text-center font-bold">{q}</td>
                      <td className="p-2 text-center flex items-center justify-center gap-2">
                        <span className="font-bold text-blue-600">
                          {p.sold}
                        </span>
                        <button
                          onClick={() =>
                            p.sold > 0 && update(p.id, "sold", p.sold - 1)
                          }
                          disabled={p.sold === 0}
                          className="rounded bg-red-100 px-2 py-1 text-xs text-red-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-200"
                        >
                          −
                        </button>
                      </td>
                      <td className="p-2 text-center">
                        <input
                          className="w-24 rounded-lg border p-2 text-center"
                          type="number"
                          value={p.pricePkr}
                          onChange={(e) =>
                            update(p.id, "pricePkr", Number(e.target.value))
                          }
                        />
                      </td>
                      <td className="p-2 text-center">
                        <input
                          className="w-20 rounded-lg border p-2 text-center"
                          type="number"
                          value={p.extraPkr}
                          onChange={(e) =>
                            update(p.id, "extraPkr", Number(e.target.value))
                          }
                        />
                      </td>
                      <td className="p-2 text-center">
                        <input
                          className="w-20 rounded-lg border p-2 text-center"
                          type="number"
                          value={p.extraBdt}
                          onChange={(e) =>
                            update(p.id, "extraBdt", Number(e.target.value))
                          }
                        />
                      </td>
                      <td className="p-2 text-center">
                        <input
                          className="w-20 rounded-lg border p-2 text-center"
                          type="number"
                          step="0.1"
                          value={p.weightKg}
                          onChange={(e) =>
                            update(p.id, "weightKg", Number(e.target.value))
                          }
                        />
                      </td>
                      <td className="whitespace-nowrap p-2 text-center font-semibold">
                        ৳{bdt(landed)}
                      </td>
                      <td className="whitespace-nowrap p-2 text-center font-bold">
                        ৳{bdt(sell)}
                      </td>
                      <td className="whitespace-nowrap p-2 text-center font-bold text-green-600">
                        ৳{bdt(sell - landed)}
                      </td>
                      <td className="p-2 text-center">
                        <select
                          className="rounded-lg border p-2 text-center"
                          value={p.status}
                          onChange={(e) =>
                            update(p.id, "status", e.target.value)
                          }
                        >
                          {statuses.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-2 text-center">
                        <button
                          onClick={() => removeProduct(p.id)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-red-700"
                        >
                          X
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : currentPage === "sell" ? (
          <div className="overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100">
            <table className="w-full text-sm">
              <thead
                className="border-b-2"
                style={{ backgroundColor: "#592989" }}
              >
                <tr>
                  {["SL", "Product", "Sell Qty", "Sell Price", "Profit"].map(
                    (h) => (
                      <th
                        key={h}
                        className="whitespace-nowrap p-2 text-center text-white font-bold"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {products
                  .filter((p) => p.sold > 0)
                  .map((p) => {
                    const landed =
                      (Number(p.pricePkr || 0) + Number(p.extraPkr || 0)) *
                        Number(rate || 0) +
                      Number(p.weightKg || 0) * Number(shippingPerKg || 0) +
                      Number(p.extraBdt || 0);
                    const sell = landed / (1 - Number(margin || 0) / 100);
                    return (
                      <tr key={p.id} className="border-t">
                        <td className="p-2 text-center">
                          {getProductSerial(p.id, p.brandId)}
                        </td>
                        <td className="p-2 text-center">{p.name}</td>
                        <td className="p-2 text-center font-bold text-blue-600">
                          {p.sold}
                        </td>
                        <td className="whitespace-nowrap p-2 text-center font-bold">
                          ৳{bdt(sell)}
                        </td>
                        <td className="whitespace-nowrap p-2 text-center font-bold text-green-600">
                          ৳{bdt((sell - landed) * p.sold)}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100">
            <table className="w-full text-sm">
              <thead
                className="border-b-2"
                style={{ backgroundColor: "#592989" }}
              >
                <tr>
                  {["SL", "Items", "Qty", "Charge", "Remove"].map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap p-2 text-center text-white font-bold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {utilities.map((u) => (
                  <tr key={u.id} className="border-t">
                    <td className="p-2 text-center">{u.id}</td>
                    <td className="p-2 text-center">
                      <input
                        className="w-40 rounded-lg border p-2 text-center"
                        value={u.name}
                        onChange={(e) =>
                          updateUtility(u.id, "name", e.target.value)
                        }
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        className="w-20 rounded-lg border p-2 text-center"
                        type="number"
                        value={u.qty}
                        onChange={(e) =>
                          updateUtility(u.id, "qty", Number(e.target.value))
                        }
                        onBlur={() => checkLowStockAlert(u.name, u.qty)}
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        className="w-24 rounded-lg border p-2 text-center"
                        type="number"
                        value={u.charge}
                        onChange={(e) =>
                          updateUtility(u.id, "charge", Number(e.target.value))
                        }
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        onClick={() => removeUtility(u.id)}
                        className="rounded-lg bg-red-50 px-3 py-2 text-red-700"
                      >
                        X
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
