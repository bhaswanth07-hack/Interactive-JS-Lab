
"use strict";

// =====================================
// 1. VARIABLES AND APPLICATION SETTINGS
// =====================================

const canteenName = "RGUKT Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

let cart = [];
let cartCount = 0;
let customerName = "";

var legacyMessage = "This is a var example";

const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80, category: "Rice", icon: "🍚" },
    { id: 2, name: "Chicken Biryani", price: 150, category: "Rice", icon: "🍗" },
    { id: 3, name: "Masala Dosa", price: 60, category: "Tiffin", icon: "🥞" },
    { id: 4, name: "Sandwich", price: 50, category: "Snacks", icon: "🥪" },
    { id: 5, name: "Fresh Juice", price: 40, category: "Beverages", icon: "🧃" }
];

// =====================================
// 2. OUTPUT HELPER
// =====================================

function writeOutput(elementId, message) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }

    console.log(message);
}

// =====================================
// 3. INITIALIZATION (IIFE)
// =====================================

(function initializeCanteen() {
    console.log(canteenName + " application initialized.");

    renderFoodItems();
    updateCart();

    const orderInfo = document.getElementById("customerOrderInfo");

    if (orderInfo) {
        orderInfo.textContent = "Welcome to " + canteenName + "!";
    }
})();

// =====================================
// 4. VARIABLES AND SCOPE
// =====================================

function exploreScope() {
    let message = "Global Scope: " + canteenName;

    function functionScopeDemo() {
        var functionVariable = "Function Scope: Accessible inside function";
        return functionVariable;
    }

    let blockMessage = "";

    if (true) {
        let blockVariable = "Block Scope: Accessible inside if block";
        blockMessage = blockVariable;
    }

    function outerFunction() {
        let outerVariable = "Lexical Scope: Outer variable";

        function innerFunction() {
            return outerVariable;
        }

        return innerFunction();
    }

    const result =
        message + "\n" +
        "GST Rate: " + (gstRate * 100) + "%\n" +
        "Function: " + functionScopeDemo() + "\n" +
        blockMessage + "\n" +
        outerFunction() + "\n" +
        "Legacy var: " + legacyMessage;

    writeOutput("scopeOutput", result);
}

document.getElementById("scopeBtn")?.addEventListener("click", exploreScope);

// =====================================
// 5. JAVASCRIPT FUNCTIONS
// =====================================

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function Expression
const calculateGST = function(amount) {
    return amount * gstRate;
};

// Arrow Function
const calculateDiscount = amount => amount * discountRate;

// Function to add items to cart
function addToCart(item, quantity = 1) {
    const existingItem = cart.find(entry => entry.id === item.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...item,
            quantity: quantity
        });
    }

    updateCart();
}

// Function without parameters
function welcome() {
    return "Welcome to RGUKT Canteen!";
}

// Function with return value
function calculateBill(price, quantity) {
    return calculateTotal(price, quantity);
}

// Function without return value
function showMessage() {
    console.log("Thank you for visiting RGUKT Canteen.");
}

// Function Declaration button
document.getElementById("declarationBtn")?.addEventListener("click", function() {
    const result = calculateTotal(80, 2);

    writeOutput("functionOutput",
        "Function Declaration\n80 × 2 = ₹" + result);
});

// Function Expression button
document.getElementById("expressionBtn")?.addEventListener("click", function() {
    const result = calculateGST(1000);

    writeOutput("functionOutput",
        "Function Expression\nGST of ₹1000 = ₹" + result);
});

// Arrow Function button
document.getElementById("arrowBtn")?.addEventListener("click", function() {
    const result = calculateDiscount(1000);

    writeOutput("functionOutput",
        "Arrow Function\n10% Discount on ₹1000 = ₹" + result);
});

// Anonymous Function callback
document.getElementById("anonymousBtn")?.addEventListener("click", function() {
    writeOutput("functionOutput", "Anonymous Function\n" + welcome());
    showMessage();
});

// IIFE demonstration
document.getElementById("iifeBtn")?.addEventListener("click", function() {
    (function() {
        writeOutput("functionOutput",
            "IIFE executed successfully!\n" + welcome());
    })();
});

// =====================================
// 6. MOUSE EVENTS
// =====================================

const eventCard = document.getElementById("eventCard");
const mouseInfo = document.getElementById("mouseInfo");
const mouseArea = document.getElementById("mouseArea");

eventCard?.addEventListener("click", function() {
    mouseInfo.textContent = "Click event detected!";
});

eventCard?.addEventListener("dblclick", function() {
    mouseInfo.textContent = "Food Demo Card: Veg Fried Rice - ₹80";
});

eventCard?.addEventListener("mouseover", function() {
    eventCard.classList.add("highlight");
});

eventCard?.addEventListener("mouseout", function() {
    eventCard.classList.remove("highlight");
});

document.getElementById("mouseTestBtn")?.addEventListener("click", function() {
    writeOutput("eventOutput",
        "Mouse Events: click, dblclick, mouseover and mouseout are active.");
});

document.querySelectorAll(".btn").forEach(function(button) {
    button.addEventListener("mousedown", function() {
        button.style.opacity = "0.65";
    });

    button.addEventListener("mouseup", function() {
        button.style.opacity = "1";
    });

    button.addEventListener("mouseleave", function() {
        button.style.opacity = "1";
    });
});

mouseArea?.addEventListener("mousemove", function(event) {
    const rect = mouseArea.getBoundingClientRect();

    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);

    mouseArea.textContent = "Mouse Position: X = " + x + ", Y = " + y;
});

// =====================================
// 7. KEYBOARD EVENTS
// =====================================

const keyboardInput = document.getElementById("keyboardInput");

keyboardInput?.addEventListener("keydown", function(event) {
    document.getElementById("keyboardInfo").textContent =
        "Key pressed: " + event.key;
});

keyboardInput?.addEventListener("keyup", function() {
    document.getElementById("keyboardInfo").textContent =
        "Current text: " + keyboardInput.value;
});

document.getElementById("keyboardBtn")?.addEventListener("click", function() {
    writeOutput("eventOutput",
        "Keyboard events are active. Type in the input box.");
});

// =====================================
// 8. FORM EVENTS
// =====================================

const demoForm = document.getElementById("demoForm");
const demoName = document.getElementById("demoName");
const demoQuantity = document.getElementById("demoQuantity");

demoName?.addEventListener("focus", function() {
    demoName.style.background = "#fff3cd";
});

demoName?.addEventListener("blur", function() {
    demoName.style.background = "white";

    if (!demoName.value.trim()) {
        document.getElementById("formInfo").textContent =
            "Please enter your name.";
    }
});

demoQuantity?.addEventListener("input", function() {
    document.getElementById("formInfo").textContent =
        "Quantity: " + demoQuantity.value;
});

demoForm?.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = demoName.value.trim();
    const quantity = Number(demoQuantity.value);

    if (!name || !Number.isInteger(quantity) || quantity < 1) {
        document.getElementById("formInfo").textContent =
            "Please enter valid details.";
        return;
    }

    document.getElementById("formInfo").textContent =
        "Demo order submitted by " + name +
        " for " + quantity + " items.";
});

document.getElementById("formTestBtn")?.addEventListener("click", function() {
    writeOutput("eventOutput", "Form events are active.");
});

// =====================================
// 9. WINDOW AND DOCUMENT EVENTS
// =====================================

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM content loaded.");
});

window.addEventListener("load", function() {
    console.log("Window load event executed.");
});

function updateViewport() {
    const viewportInfo = document.getElementById("viewportInfo");

    if (viewportInfo) {
        viewportInfo.textContent =
            "Window Size: " + window.innerWidth +
            " × " + window.innerHeight;
    }
}

window.addEventListener("resize", updateViewport);
updateViewport();

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (backToTop) {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    }
});

backToTop?.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =====================================
// 10. EVENT TRIGGERING AND HANDLING
// =====================================

// Inline event function
function inlineDemo() {
    writeOutput("triggerOutput",
        "Inline event handling executed!");
}

// DOM Event Property
const propertyBtn = document.getElementById("propertyBtn");

if (propertyBtn) {
    propertyBtn.onclick = function() {
        writeOutput("triggerOutput",
            "DOM event property executed!");
    };
}

// addEventListener
function namedListener() {
    writeOutput("triggerOutput",
        "Named addEventListener executed!");
}

const listenerBtn = document.getElementById("listenerBtn");

listenerBtn?.addEventListener("click", namedListener);

document.getElementById("removeListenerBtn")?.addEventListener("click", function() {
    listenerBtn?.removeEventListener("click", namedListener);

    writeOutput("triggerOutput",
        "Named event listener removed.");
});

// Programmatic click
const autoAddBtn = document.getElementById("autoAddBtn");

autoAddBtn?.addEventListener("click", function() {
    const friedRiceButton = document.querySelector('[data-add-item="1"]');

    if (friedRiceButton) {
        friedRiceButton.click();

        writeOutput("triggerOutput",
            "Programmatic click() executed. Veg Fried Rice added.");
    }
});

document.getElementById("autoItemBtn")?.addEventListener("click", function() {
    autoAddBtn?.click();
});

// Custom cart event
const cartEventElement = document.getElementById("cartEvent");

cartEventElement?.addEventListener("itemAdded", function() {
    writeOutput("cartEvent",
        "Custom itemAdded event received! Cart updated successfully.");
});

// Custom order event
document.addEventListener("orderPlaced", function(event) {
    const details = event.detail;

    writeOutput("triggerOutput",
        "Custom Order Event\nOrder ID: " + details.orderId +
        "\nStatus: " + details.status);
});

document.getElementById("customEventBtn")?.addEventListener("click", function() {
    const event = new CustomEvent("orderPlaced", {
        detail: {
            orderId: "DEMO" + Date.now(),
            status: "Success"
        }
    });

    document.dispatchEvent(event);
});

// =====================================
// 11. POPUP BOXES
// =====================================

document.getElementById("alertBtn")?.addEventListener("click", function() {
    alert("Welcome to RGUKT Canteen!");
    writeOutput("popupOutput", "Alert box displayed.");
});

document.getElementById("confirmBtn")?.addEventListener("click", function() {
    const result = confirm("Do you want to place a demo order?");

    writeOutput("popupOutput",
        "Confirm result: " + result);
});

document.getElementById("promptBtn")?.addEventListener("click", function() {
    const name = prompt("Enter your customer name:");

    if (name === null) {
        writeOutput("popupOutput", "Customer name entry cancelled.");
    } else if (!name.trim()) {
        writeOutput("popupOutput", "Please enter a valid name.");
    } else {
        customerName = name.trim();

        const customerDisplay = document.getElementById("customerDisplay");

        if (customerDisplay) {
            customerDisplay.textContent =
                "Customer Name: " + customerName;
        }

        writeOutput("popupOutput", "Welcome, " + customerName + "!");
    }
});

// =====================================
// 12. FOOD MENU RENDERING
// =====================================

function renderFoodItems() {
    const foodGrid = document.getElementById("foodGrid");

    if (!foodGrid) return;

    const search = document.getElementById("foodSearch")?.value
        .trim().toLowerCase() || "";

    const category = document.getElementById("categoryFilter")?.value || "All";

    const filteredItems = foodItems.filter(function(item) {
        const matchesSearch = item.name.toLowerCase().includes(search);
        const matchesCategory =
            category === "All" || item.category === category;

        return matchesSearch && matchesCategory;
    });

    foodGrid.innerHTML = "";

    if (filteredItems.length === 0) {
        foodGrid.textContent = "No food items found.";
        return;
    }

    filteredItems.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "food-card";

        const icon = document.createElement("div");
        icon.className = "food-icon";
        icon.textContent = item.icon;

        const name = document.createElement("h3");
        name.textContent = item.name;

        const categoryText = document.createElement("p");
        categoryText.textContent = item.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + item.price;

        const button = document.createElement("button");
        button.className = "btn";
        button.textContent = "Add to Cart";
        button.dataset.addItem = item.id;

        button.addEventListener("click", function() {
            addToCart(item, 1);
        });

        card.append(icon, name, categoryText, price, button);
        foodGrid.appendChild(card);
    });
}

document.getElementById("foodSearch")?.addEventListener("input", renderFoodItems);

document.getElementById("categoryFilter")?.addEventListener("change", renderFoodItems);

// Events section live search
document.getElementById("eventSearch")?.addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const results = foodItems.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    document.getElementById("searchEventInfo").textContent =
        results.length + " food item(s) found.";

    console.log("Event search results:", results);
});

// =====================================
// 13. SHOPPING CART
// =====================================

function changeQuantity(id, amount) {
    const item = cart.find(entry => entry.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(entry => entry.id !== id);
    }

    updateCart();
}

function setQuantity(id, value) {
    const quantity = Number(value);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Quantity must be at least 1.");
        updateCart();
        return;
    }

    const item = cart.find(entry => entry.id === id);

    if (item) {
        item.quantity = quantity;
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// =====================================
// 14. UPDATE CART AND BILL
// =====================================

function updateCart() {
    const cartBody = document.getElementById("cartBody");

    if (!cartBody) return;

    cartBody.innerHTML = "";

    let subtotal = 0;
    cartCount = 0;

    cart.forEach(function(item) {
        const itemSubtotal = calculateTotal(item.price, item.quantity);

        subtotal += itemSubtotal;
        cartCount += item.quantity;

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = item.name;

        const priceCell = document.createElement("td");
        priceCell.textContent = "₹" + item.price;

        const quantityCell = document.createElement("td");

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.setAttribute("aria-label", "Decrease quantity");

        minus.addEventListener("click", function() {
            changeQuantity(item.id, -1);
        });

        const input = document.createElement("input");
        input.type = "number";
        input.min = "1";
        input.value = item.quantity;
        input.className = "quantity-input";
        input.setAttribute("aria-label", "Quantity for " + item.name);

        input.addEventListener("change", function() {
            setQuantity(item.id, this.value);
        });

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity");

        plus.addEventListener("click", function() {
            changeQuantity(item.id, 1);
        });

        controls.append(minus, input, plus);
        quantityCell.appendChild(controls);

        const subtotalCell = document.createElement("td");
        subtotalCell.textContent = "₹" + itemSubtotal.toFixed(2);

        const actionCell = document.createElement("td");

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-btn";
        remove.textContent = "Remove";

        remove.addEventListener("click", function() {
            removeItem(item.id);
        });

        actionCell.appendChild(remove);

        row.append(
            nameCell,
            priceCell,
            quantityCell,
            subtotalCell,
            actionCell
        );

        cartBody.appendChild(row);
    });

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const finalAmount = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("finalAmount").textContent =
        "₹" + finalAmount.toFixed(2);

    document.getElementById("cartBanner").textContent =
        cartCount > 0
            ? "🛒 " + cartCount + " item(s) in your cart."
            : "Your cart is empty.";

    // Dispatch custom event
    cartEventElement?.dispatchEvent(new Event("itemAdded"));
}

// =====================================
// 15. CHECKOUT
// =====================================

document.getElementById("checkoutBtn")?.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items first.");
        return;
    }

    if (!customerName) {
        const name = prompt("Enter your customer name:");

        if (name === null || !name.trim()) {
            alert("Please enter a valid customer name.");
            return;
        }

        customerName = name.trim();
    }

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const finalAmount = subtotal + gst - discount;

    const orderId = "RGUKT" + Date.now();

    alert(
        "Order placed successfully!\n\n" +
        "Customer: " + customerName + "\n" +
        "Order ID: " + orderId + "\n" +
        "Total Amount: ₹" + finalAmount.toFixed(2)
    );

    document.getElementById("customerOrderInfo").textContent =
        "Thank you, " + customerName + "! Your order is placed.";

    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: {
            orderId: orderId,
            status: "Success"
        }
    }));

    cart = [];
    updateCart();
});

// =====================================
// 16. CLEAR CART
// =====================================

document.getElementById("clearCartBtn")?.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is already empty.");
        return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        updateCart();
        alert("Cart cleared successfully!");
    }
});

// =====================================
// 17. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", function() {
    navLinks?.classList.toggle("active");
});

navLinks?.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// =====================================
// 18. FINAL INITIALIZATION
// =====================================

console.log("All RGUKT Canteen JavaScript features loaded successfully.");
