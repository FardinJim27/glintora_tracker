import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useMemo, useState } from "react";
import Swal from "sweetalert2";
import "./main.css";
const initialBrands = [
    { id: 1, name: "Gulljee" },
    { id: 2, name: "Ethnic" },
];
const initialProducts = [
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
function qty(p) {
    return (Number(p.xs || 0) + Number(p.s || 0) + Number(p.m || 0) + Number(p.l || 0));
}
function bdt(n) {
    return new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(Number(n || 0));
}
export default function DressInventoryTracker({ triggerHome = false, }) {
    const [brands, setBrands] = useState(() => {
        const saved = localStorage.getItem("brands");
        return saved ? JSON.parse(saved) : initialBrands;
    });
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem("products");
        if (saved) {
            const parsed = JSON.parse(saved);
            // Migrate old data that might not have brandId or extraBdt
            return parsed.map((p) => ({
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
    const [currentPage, setCurrentPage] = useState("brands");
    const [currentBrandId, setCurrentBrandId] = useState(null);
    const [editingBrandId, setEditingBrandId] = useState(null);
    const [editingBrandName, setEditingBrandName] = useState("");
    const [utilities, setUtilities] = useState(() => {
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
    const filtered = products
        .filter((p) => currentBrandId === null || p.brandId === currentBrandId)
        .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.status.toLowerCase().includes(search.toLowerCase()));
    const brandProducts = (brandId) => products.filter((p) => p.brandId === brandId);
    const brandQty = (brandId) => {
        return brandProducts(brandId).reduce((sum, p) => sum + qty(p), 0);
    };
    const getProductSerial = (productId, brandId) => {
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
            const landed = (Number(p.pricePkr) + Number(p.extraPkr)) * Number(rate) +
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
    const update = (id, field, value) => {
        setProducts(products.map((p) => {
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
        }));
    };
    const addBrand = () => {
        const id = brands.length > 0 ? Math.max(...brands.map((b) => b.id)) + 1 : 1;
        setBrands([...brands, { id, name: "New Brand" }]);
    };
    const removeBrand = (id) => {
        setBrands(brands.filter((b) => b.id !== id));
        setProducts(products.filter((p) => p.brandId !== id));
    };
    const updateBrand = (id, name) => {
        setBrands(brands.map((b) => (b.id === id ? { ...b, name } : b)));
    };
    const startEditBrand = (id, currentName) => {
        setEditingBrandId(id);
        setEditingBrandName(currentName);
    };
    const saveEditBrand = (id) => {
        if (editingBrandName.trim()) {
            updateBrand(id, editingBrandName);
        }
        setEditingBrandId(null);
        setEditingBrandName("");
    };
    const resetAllData = () => {
        if (window.confirm("Are you sure you want to reset all data to defaults? This cannot be undone.")) {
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
        if (currentBrandId === null)
            return;
        const id = Math.max(...products.map((p) => p.id)) + 1;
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
    const removeProduct = (id) => setProducts(products.filter((p) => p.id !== id));
    const addUtility = () => {
        const id = utilities.length > 0
            ? Math.max(...utilities.map((u) => u.id)) + 1
            : 1;
        const newUtility = { id, name: "New Item", qty: 0, charge: 0 };
        setUtilities([...utilities, newUtility]);
    };
    const removeUtility = (id) => setUtilities(utilities.filter((u) => u.id !== id));
    const updateUtility = (id, field, value) => {
        setUtilities(utilities.map((u) => u.id === id ? { ...u, [field]: value } : u));
    };
    const checkLowStockAlert = (name, qty) => {
        if (currentPage === "utility" &&
            name.toLowerCase() === "bags" &&
            qty > 0 &&
            qty <= 50) {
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
        const rows = [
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
        products.forEach((p) => {
            const landed = (Number(p.pricePkr) + Number(p.extraPkr)) * Number(rate) +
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
            .map((r) => r.map((x) => `"${String(x).replaceAll('"', '""')}"`).join(","))
            .join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "dress_tracker.csv";
        a.click();
        URL.revokeObjectURL(url);
    };
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-r from-pink-50 to-blue-50 p-4 text-yellow-900", children: _jsxs("div", { className: "mx-auto max-w-7xl space-y-5", children: [_jsxs("div", { className: "rounded-2xl bg-gradient-to-r from-yellow-50 via-yellow-50 to-amber-50 p-4 sm:p-6 lg:p-8 shadow-lg border border-yellow-100 relative overflow-hidden", children: [currentPage === "brands" && (_jsxs("div", { className: "absolute inset-0 opacity-5 pointer-events-none", children: [_jsx("div", { className: "absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-300 to-amber-300 rounded-full blur-3xl", style: { animation: "pulse 4s ease-in-out infinite" } }), _jsx("div", { className: "absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-300 to-yellow-300 rounded-full blur-3xl", style: { animation: "pulse 4s ease-in-out infinite 2s" } })] })), _jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10", children: [_jsxs("div", { className: "w-full", children: [_jsx("h1", { className: "text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-900 drop-shadow-sm transition-all duration-500", children: currentPage === "brands" ? (_jsx("span", { className: "inline-block", children: _jsx("span", { className: "block", children: "GLINTORA" }) })) : currentPage === "inventory" ? ("Dress Inventory & Cost Tracker") : currentPage === "sell" ? ("Sell Inventory & Cost Tracker") : ("Utility & Billing Management") }), _jsx("p", { className: "mt-1 sm:mt-2 text-sm sm:text-base text-yellow-700 font-medium", children: currentPage === "brands"
                                                ? "ELEGANCE IN EVERY THREAD"
                                                : "Track quantity, purchase cost, shipping, landed cost, selling price, and delivery status." })] }), currentPage === "brands" && (_jsxs("div", { className: "h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 flex-shrink-0 relative group", children: [_jsx("div", { className: "absolute inset-0 rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse", style: {
                                                background: "radial-gradient(circle, rgba(201,169,110,0.4), transparent 70%)",
                                            } }), _jsx("img", { src: "/glintora-logo.svg", alt: "GLINTORA Logo", className: "h-full w-full object-contain logo-glow logo-float drop-shadow-xl transition-transform duration-300 hover:scale-105" }), _jsx("div", { className: "absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300", style: {
                                                background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)",
                                                pointerEvents: "none",
                                            } })] }))] })] }), _jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4", children: [_jsxs("div", { className: "rounded-2xl bg-blue-50 p-4 shadow border-l-4 border-blue-400", children: [_jsx("p", { className: "text-sm font-semibold text-blue-600", children: "Total Pieces" }), _jsx("p", { className: "text-2xl font-bold text-blue-700", children: totals.totalQty })] }), currentPage === "sell" ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "rounded-2xl bg-green-50 p-4 shadow border-l-4 border-green-400", children: [_jsx("p", { className: "text-sm font-semibold text-green-600", children: "Total Sold" }), _jsx("p", { className: "text-2xl font-bold text-green-700", children: totals.totalSold })] }), _jsxs("div", { className: "rounded-2xl bg-purple-50 p-4 shadow border-l-4 border-purple-400", children: [_jsx("p", { className: "text-sm font-semibold text-purple-600", children: "Landed Cost" }), _jsxs("p", { className: "text-2xl font-bold text-purple-700", children: ["\u09F3", bdt(totals.landedBdt)] })] }), _jsxs("div", { className: "rounded-2xl bg-amber-50 p-4 shadow border-l-4 border-amber-400", children: [_jsx("p", { className: "text-sm font-semibold text-amber-600", children: "Total Sell" }), _jsxs("p", { className: "text-2xl font-bold text-amber-700", children: ["\u09F3", bdt(totals.totalSell)] })] })] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "rounded-2xl bg-teal-50 p-4 shadow border-l-4 border-teal-400", children: [_jsx("p", { className: "text-sm font-semibold text-teal-600", children: "Total Weight" }), _jsxs("p", { className: "text-2xl font-bold text-teal-700", children: [totals.totalWeight.toFixed(1), " kg"] })] }), _jsxs("div", { className: "rounded-2xl bg-orange-50 p-4 shadow border-l-4 border-orange-400", children: [_jsx("p", { className: "text-sm font-semibold text-orange-600", children: "Shipping" }), _jsxs("p", { className: "text-2xl font-bold text-orange-700", children: ["\u09F3", bdt(totals.shippingBdt)] })] }), _jsxs("div", { className: "rounded-2xl bg-purple-50 p-4 shadow border-l-4 border-purple-400", children: [_jsx("p", { className: "text-sm font-semibold text-purple-600", children: "Landed Cost" }), _jsxs("p", { className: "text-2xl font-bold text-purple-700", children: ["\u09F3", bdt(totals.landedBdt)] })] })] }))] }), _jsxs("div", { className: "rounded-2xl bg-gradient-to-r from-yellow-50 to-amber-50 p-4 shadow border border-yellow-100", children: [_jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5", children: currentPage !== "brands" && (_jsxs(_Fragment, { children: [_jsxs("label", { className: "text-sm", children: ["PKR to BDT", _jsx("input", { className: "mt-1 w-full rounded-xl border p-2", type: "number", step: "0.01", value: rate, onChange: (e) => setRate(Number(e.target.value)) })] }), _jsxs("label", { className: "text-sm", children: ["Shipping / kg", _jsx("input", { className: "mt-1 w-full rounded-xl border p-2", type: "number", value: shippingPerKg, onChange: (e) => setShippingPerKg(Number(e.target.value)) })] }), _jsxs("label", { className: "text-sm", children: ["Profit Margin %", _jsx("input", { className: "mt-1 w-full rounded-xl border p-2", type: "number", value: margin, onChange: (e) => setMargin(Number(e.target.value)) })] }), _jsxs("label", { className: "text-sm sm:col-span-2 lg:col-span-1", children: ["Search Product / Status", _jsx("input", { className: "mt-1 w-full rounded-xl border p-2", value: search, onChange: (e) => setSearch(e.target.value), placeholder: "Search..." })] })] })) }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: currentPage === "brands" ? (_jsxs(_Fragment, { children: [_jsx("button", { onClick: addBrand, className: "rounded-xl bg-black px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Add Brand" }), _jsx("button", { onClick: () => setCurrentPage("sell"), className: "rounded-xl bg-blue-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Sell Inventory" }), _jsx("button", { onClick: () => setCurrentPage("utility"), className: "rounded-xl bg-purple-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Utility Management" }), _jsx("button", { onClick: exportCSV, className: "rounded-xl bg-green-200 px-3 py-2 sm:px-4 text-green-700 font-semibold hover:bg-green-300 text-sm sm:text-base", children: "Export CSV" })] })) : currentPage === "inventory" ? (_jsxs(_Fragment, { children: [_jsx("button", { onClick: () => {
                                            setCurrentPage("brands");
                                            setCurrentBrandId(null);
                                            setSearch("");
                                        }, className: "rounded-xl bg-gray-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Back to Brands" }), _jsx("button", { onClick: addProduct, className: "rounded-xl bg-black px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Add Product" }), _jsx("button", { onClick: () => setCurrentPage("sell"), className: "rounded-xl bg-blue-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Sell Inventory" }), _jsx("button", { onClick: () => setCurrentPage("utility"), className: "rounded-xl bg-purple-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Utility Management" }), _jsx("button", { onClick: exportCSV, className: "rounded-xl bg-green-200 px-3 py-2 sm:px-4 text-green-700 font-semibold hover:bg-green-300 text-sm sm:text-base", children: "Export CSV" })] })) : currentPage === "sell" ? (_jsxs(_Fragment, { children: [_jsx("button", { onClick: () => {
                                            setCurrentPage("brands");
                                            setCurrentBrandId(null);
                                            setSearch("");
                                        }, className: "rounded-xl bg-gray-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Back to Brands" }), _jsx("button", { onClick: () => setCurrentPage("utility"), className: "rounded-xl bg-purple-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Utility Management" })] })) : (_jsxs(_Fragment, { children: [_jsx("button", { onClick: () => {
                                            setCurrentPage("brands");
                                            setCurrentBrandId(null);
                                            setSearch("");
                                        }, className: "rounded-xl bg-gray-600 px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Back to Brands" }), _jsx("button", { onClick: addUtility, className: "rounded-xl bg-black px-3 py-2 sm:px-4 text-white text-sm sm:text-base", children: "Add Items" })] })) })] }), currentPage === "brands" ? (_jsx("div", { className: "overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { className: "border-b-2", style: { backgroundColor: "#592989" }, children: _jsx("tr", { children: ["SL", "Brand Name", "Products", "Qty", "Remove"].map((h) => (_jsx("th", { className: "whitespace-nowrap p-2 text-center text-white font-bold", children: h }, h))) }) }), _jsx("tbody", { children: brands.map((brand, index) => {
                                    const productCount = brandProducts(brand.id).length;
                                    return (_jsxs("tr", { className: "border-t", children: [_jsx("td", { className: "p-2 text-center", children: index + 1 }), _jsx("td", { className: "p-2", children: editingBrandId === brand.id ? (_jsxs("div", { className: "flex justify-center gap-2", children: [_jsx("input", { type: "text", value: editingBrandName, onChange: (e) => setEditingBrandName(e.target.value), className: "rounded-lg border p-2 text-center", autoFocus: true }), _jsx("button", { onClick: () => saveEditBrand(brand.id), className: "rounded-lg bg-green-100 px-2 py-1 text-xs text-green-700 hover:bg-green-200", children: "Save" }), _jsx("button", { onClick: () => setEditingBrandId(null), className: "rounded-lg bg-red-100 px-2 py-1 text-xs text-red-700 hover:bg-red-200", children: "Cancel" })] })) : (_jsxs("div", { className: "flex items-center justify-center gap-2", children: [_jsx("button", { onClick: () => {
                                                                setCurrentPage("inventory");
                                                                setCurrentBrandId(brand.id);
                                                            }, className: "font-semibold text-blue-600 hover:underline cursor-pointer", children: brand.name }), _jsx("button", { onClick: () => startEditBrand(brand.id, brand.name), className: "rounded-lg bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200", children: "Edit" })] })) }), _jsx("td", { className: "p-2 text-center font-bold", children: productCount }), _jsx("td", { className: "p-2 text-center font-bold", children: brandQty(brand.id) }), _jsx("td", { className: "p-2 text-center", children: _jsx("button", { onClick: () => removeBrand(brand.id), className: "rounded-lg bg-red-50 px-3 py-2 text-red-700", children: "X" }) })] }, brand.id));
                                }) })] }) })) : currentPage === "inventory" ? (_jsx("div", { className: "overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { className: "border-b-2", style: { backgroundColor: "#592989" }, children: _jsx("tr", { children: [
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
                                    ].map((h) => (_jsx("th", { className: "whitespace-nowrap p-2 text-center text-white font-bold", children: h }, h))) }) }), _jsx("tbody", { children: filtered.map((p) => {
                                    const q = qty(p);
                                    const landed = (Number(p.pricePkr || 0) + Number(p.extraPkr || 0)) *
                                        Number(rate || 0) +
                                        Number(p.weightKg || 0) * Number(shippingPerKg || 0) +
                                        Number(p.extraBdt || 0);
                                    const sell = landed / (1 - Number(margin || 0) / 100);
                                    return (_jsxs("tr", { className: "border-t", children: [_jsx("td", { className: "p-2 text-center", children: getProductSerial(p.id, p.brandId) }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-52 rounded-lg border p-2 text-center", value: p.name, onChange: (e) => update(p.id, "name", e.target.value) }) }), [
                                                ["xs", p.xs],
                                                ["s", p.s],
                                                ["m", p.m],
                                                ["l", p.l],
                                            ].map(([field, value]) => (_jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-16 rounded-lg border p-2 text-center", type: "number", value: value, onChange: (e) => update(p.id, field, Number(e.target.value)) }) }, field))), _jsx("td", { className: "p-2 text-center font-bold", children: q }), _jsxs("td", { className: "p-2 text-center flex items-center justify-center gap-2", children: [_jsx("span", { className: "font-bold text-blue-600", children: p.sold }), _jsx("button", { onClick: () => p.sold > 0 && update(p.id, "sold", p.sold - 1), disabled: p.sold === 0, className: "rounded bg-red-100 px-2 py-1 text-xs text-red-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-200", children: "\u2212" })] }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-24 rounded-lg border p-2 text-center", type: "number", value: p.pricePkr, onChange: (e) => update(p.id, "pricePkr", Number(e.target.value)) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-20 rounded-lg border p-2 text-center", type: "number", value: p.extraPkr, onChange: (e) => update(p.id, "extraPkr", Number(e.target.value)) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-20 rounded-lg border p-2 text-center", type: "number", value: p.extraBdt, onChange: (e) => update(p.id, "extraBdt", Number(e.target.value)) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-20 rounded-lg border p-2 text-center", type: "number", step: "0.1", value: p.weightKg, onChange: (e) => update(p.id, "weightKg", Number(e.target.value)) }) }), _jsxs("td", { className: "whitespace-nowrap p-2 text-center font-semibold", children: ["\u09F3", bdt(landed)] }), _jsxs("td", { className: "whitespace-nowrap p-2 text-center font-bold", children: ["\u09F3", bdt(sell)] }), _jsxs("td", { className: "whitespace-nowrap p-2 text-center font-bold text-green-600", children: ["\u09F3", bdt(sell - landed)] }), _jsx("td", { className: "p-2 text-center", children: _jsx("select", { className: "rounded-lg border p-2 text-center", value: p.status, onChange: (e) => update(p.id, "status", e.target.value), children: statuses.map((s) => (_jsx("option", { value: s, children: s }, s))) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("button", { onClick: () => removeProduct(p.id), className: "rounded-lg bg-red-50 px-3 py-2 text-red-700", children: "X" }) })] }, p.id));
                                }) })] }) })) : currentPage === "sell" ? (_jsx("div", { className: "overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { className: "border-b-2", style: { backgroundColor: "#592989" }, children: _jsx("tr", { children: ["SL", "Product", "Sell Qty", "Sell Price", "Profit"].map((h) => (_jsx("th", { className: "whitespace-nowrap p-2 text-center text-white font-bold", children: h }, h))) }) }), _jsx("tbody", { children: products
                                    .filter((p) => p.sold > 0)
                                    .map((p) => {
                                    const landed = (Number(p.pricePkr || 0) + Number(p.extraPkr || 0)) *
                                        Number(rate || 0) +
                                        Number(p.weightKg || 0) * Number(shippingPerKg || 0) +
                                        Number(p.extraBdt || 0);
                                    const sell = landed / (1 - Number(margin || 0) / 100);
                                    return (_jsxs("tr", { className: "border-t", children: [_jsx("td", { className: "p-2 text-center", children: getProductSerial(p.id, p.brandId) }), _jsx("td", { className: "p-2 text-center", children: p.name }), _jsx("td", { className: "p-2 text-center font-bold text-blue-600", children: p.sold }), _jsxs("td", { className: "whitespace-nowrap p-2 text-center font-bold", children: ["\u09F3", bdt(sell)] }), _jsxs("td", { className: "whitespace-nowrap p-2 text-center font-bold text-green-600", children: ["\u09F3", bdt((sell - landed) * p.sold)] })] }, p.id));
                                }) })] }) })) : (_jsx("div", { className: "overflow-x-auto rounded-2xl bg-white shadow border border-yellow-100", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { className: "border-b-2", style: { backgroundColor: "#592989" }, children: _jsx("tr", { children: ["SL", "Items", "Qty", "Charge", "Remove"].map((h) => (_jsx("th", { className: "whitespace-nowrap p-2 text-center text-white font-bold", children: h }, h))) }) }), _jsx("tbody", { children: utilities.map((u) => (_jsxs("tr", { className: "border-t", children: [_jsx("td", { className: "p-2 text-center", children: u.id }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-40 rounded-lg border p-2 text-center", value: u.name, onChange: (e) => updateUtility(u.id, "name", e.target.value) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-20 rounded-lg border p-2 text-center", type: "number", value: u.qty, onChange: (e) => updateUtility(u.id, "qty", Number(e.target.value)), onBlur: () => checkLowStockAlert(u.name, u.qty) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("input", { className: "w-24 rounded-lg border p-2 text-center", type: "number", value: u.charge, onChange: (e) => updateUtility(u.id, "charge", Number(e.target.value)) }) }), _jsx("td", { className: "p-2 text-center", children: _jsx("button", { onClick: () => removeUtility(u.id), className: "rounded-lg bg-red-50 px-3 py-2 text-red-700", children: "X" }) })] }, u.id))) })] }) }))] }) }));
}
//# sourceMappingURL=index.js.map