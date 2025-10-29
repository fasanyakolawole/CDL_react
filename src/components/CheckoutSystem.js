import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const CheckoutSystem = () => {
    /** Local pricing rules (for subtotal calculation)
     * Ideally this will come from the backend but am just hardcoding for the sake of this technical test
     */

    const pricingRules = {
        A: { unit: 50, special: { qty: 3, price: 130 } },
        B: { unit: 30, special: { qty: 2, price: 45 } },
        C: { unit: 20 },
        D: { unit: 15 },
    };

    const [basket, setBasket] = useState([]);
    const [inputItem, setInputItem] = useState("");
    const [subtotals, setSubtotals] = useState([]);
    const [finalTotal, setFinalTotal] = useState(null);
    const [loading, setLoading] = useState(false);


    const handleAddItem = () => {
        const sku = inputItem.trim().toUpperCase();
        if (!sku) return;
        if (!pricingRules[sku]) {
            alert("Invalid item. Please enter A, B, C, or D.");
            return;
        }

        const updatedBasket = [...basket, sku];
        setBasket(updatedBasket);
        updateSubtotals(updatedBasket);
        setInputItem("");
    };

    // Here we calculate subtotals for each unique item
    const updateSubtotals = (items) => {
        const counts = items.reduce((acc, sku) => {
            acc[sku] = (acc[sku] || 0) + 1;
            return acc;
        }, {});

        const subs = Object.entries(counts).map(([sku, qty]) => {
            const rule = pricingRules[sku];
            let subtotal = 0;
            if (rule.special) {
                const specialSets = Math.floor(qty / rule.special.qty);
                const remainder = qty % rule.special.qty;
                subtotal = specialSets * rule.special.price + remainder * rule.unit;
            } else {
                subtotal = qty * rule.unit;
            }
            return { sku, qty, subtotal };
        });

        setSubtotals(subs);
    };

    /** Send basket to backend to get final total
     * We send to the Java spring-boot app in my other repo
     * @returns {Promise<void>}
     */
    const handleCalculateFinalTotal = async () => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8080/api/checkout/total", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items: basket }),
            });

            if (!response.ok) throw new Error("Failed to fetch total");

            const data = await response.json();
            setFinalTotal(data.total);
        } catch (error) {
            console.error("Error:", error);
            alert("Error contacting backend.");
        } finally {
            setLoading(false);
        }
    };

    // Reset basket
    const handleReset = () => {
        setBasket([]);
        setSubtotals([]);
        setFinalTotal(null);
    };

    return (
        <div className="container py-5">
            <div className="card shadow-sm mx-auto" style={{ maxWidth: "550px" }}>
                <div className="card-body">
                    <h3 className="card-title text-center mb-4">Checkout System</h3>

                    <div className="mb-3">
                        <h5>Pricing Rules</h5>
                        <ul className="list-unstyled small text-muted mb-0">
                            <li>A – 50p each, 3 for £1.30</li>
                            <li>B – 30p each, 2 for 45p</li>
                            <li>C – 20p each</li>
                            <li>D – 15p each</li>
                        </ul>
                    </div>

                    <div className="input-group mb-3">
                        <input
                            type="text"
                            value={inputItem}
                            onChange={(e) => setInputItem(e.target.value)}
                            placeholder="Enter item (A–D)"
                            className="form-control"
                        />
                        <div className="input-group-append">
                            <button onClick={handleAddItem} className="btn btn-primary">
                                Add
                            </button>
                        </div>
                    </div>

                    <div className="bg-light p-3 rounded mb-3">
                        <h6>Basket:</h6>
                        <p className="mb-0">
                            {basket.length > 0 ? basket.join(", ") : "No items added yet."}
                        </p>
                    </div>

                    {/* Subtotals per item */}
                    {subtotals.length > 0 && (
                        <div className="mt-3">
                            <h5>Item Subtotals</h5>
                            <ul className="list-group mb-3">
                                {subtotals.map((item) => (
                                    <li
                                        key={item.sku}
                                        className="list-group-item d-flex justify-content-between"
                                    >
                    <span>
                      {item.sku} × {item.qty}
                    </span>
                                        <strong>£{(item.subtotal / 100).toFixed(2)}</strong>
                                    </li>
                                ))}
                            </ul>

                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <button
                                    onClick={handleCalculateFinalTotal}
                                    className="btn btn-success"
                                    disabled={basket.length === 0 || loading}
                                >
                                    {loading ? "Calculating..." : "Calculate Final Total"}
                                </button>
                                <button onClick={handleReset} className="btn btn-outline-danger">
                                    Reset
                                </button>
                            </div>
                        </div>
                    )}

                    {finalTotal !== null && (
                        <div className="alert alert-info text-center">
                            <strong>Final Total:</strong> £{(finalTotal / 100).toFixed(2)}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CheckoutSystem;
