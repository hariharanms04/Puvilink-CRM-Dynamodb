const API_URL = "/customers";

const form = document.getElementById("customerForm");

const customerCode = document.getElementById("customerCode");
const customerType = document.getElementById("customerType");
const customerName = document.getElementById("customerName");
const customerContact = document.getElementById("customerContact");
const customerMail = document.getElementById("customerMail");
const gstin = document.getElementById("gstin");

const submitBtn = document.getElementById("submitBtn");


// Get URL parameters
const params = new URLSearchParams(window.location.search);

const mode = params.get("mode");
const code = params.get("customer_code");

const isEditMode = mode === "edit" && code;


// Load existing customer for editing
async function loadCustomer() {

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(code)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Customer not found");
        }

        customerCode.value = data.customer_code;
        customerType.value = data.customer_type || "";
        customerName.value = data.customer_name || "";
        customerContact.value = data.number || "";
        customerMail.value = data.mail || "";
        gstin.value = data.gstin || "";

        customerCode.readOnly = true;

        submitBtn.textContent = "Update Customer";

    } catch (error) {

        console.error("LOAD ERROR:", error);

        alert(error.message || "Unable to load customer");

        window.location.href = "customers.html";

    }

}


// Create or Edit mode
if (isEditMode) {

    loadCustomer();

} else {

    submitBtn.textContent = "Create Customer";

}


// Submit form
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const customer = {

        customer_code: customerCode.value,
        customer_type: customerType.value,
        customer_name: customerName.value,
        number: customerContact.value,
        mail: customerMail.value,
        gstin: gstin.value

    };

    try {

        let url;
        let method;

        if (isEditMode) {

            url = `${API_URL}/${encodeURIComponent(code)}`;
            method = "PUT";

        } else {

            url = API_URL;
            method = "POST";

        }

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(customer)

        });

        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message || "Unable to save customer");

        }

        alert(
            isEditMode
                ? "Customer updated successfully!"
                : "Customer created successfully!"
        );

        window.location.href = "customers.html";

    } catch (error) {

        console.error("SAVE ERROR:", error);

        alert(error.message || "Unable to save customer");

    }

});