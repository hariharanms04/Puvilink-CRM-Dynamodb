const API_URL = "/invoices";

const form = document.getElementById("invoiceForm");

const invoiceNo = document.getElementById("invoice_no");
const invoiceDate = document.getElementById("invoice_date");
const customerName = document.getElementById("customer_name");
const customerContact = document.getElementById("customer_contact");
const customerMail = document.getElementById("customer_mail");
const gstin = document.getElementById("gstin");
const submitBtn = document.getElementById("submitBtn");

// Read URL parameters
const params = new URLSearchParams(window.location.search);

const mode = params.get("mode");
const selectedInvoiceNo = params.get("invoice_no");

const isEditMode = mode === "edit" && selectedInvoiceNo;

// LOAD EXISTING INVOICE
async function loadInvoice() {
    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(selectedInvoiceNo)}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Invoice not found");
        }

        invoiceNo.value = result.invoice_no;
        invoiceDate.value = String(result.invoice_date || "").substring(0, 10);
        customerName.value = result.customer_name || "";
        customerContact.value = result.customer_contact || "";
        customerMail.value = result.mail || "";
        gstin.value = result.gstin || "";

        // Prevent changing invoice number
        invoiceNo.readOnly = true;

        submitBtn.value = "Update Invoice";

    } catch (error) {
        console.error("LOAD ERROR:", error);

        alert(error.message || "Unable to load invoice");

        window.location.href = "invoices.html";
    }
}

// CREATE OR UPDATE MODE
if (isEditMode) {
    loadInvoice();
} else {
    submitBtn.value = "Create Invoice";
}

// SUBMIT FORM
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const invoiceData = {
        invoice_no: invoiceNo.value,
        invoice_date: invoiceDate.value,
        customer_name: customerName.value,
        customer_contact: customerContact.value,
        mail: customerMail.value,
        gstin: gstin.value
    };

    try {

        let url;
        let method;

        if (isEditMode) {
            url = `${API_URL}/${encodeURIComponent(selectedInvoiceNo)}`;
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
            body: JSON.stringify(invoiceData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to save invoice");
        }

        alert(
            isEditMode
                ? "Invoice updated successfully!"
                : "Invoice created successfully!"
        );

        window.location.href = "invoices.html";

    } catch (error) {
        console.error("SAVE ERROR:", error);

        alert(error.message || "Unable to save invoice");
    }
});