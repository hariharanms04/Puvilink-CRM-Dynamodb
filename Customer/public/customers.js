const API_URL = "/customers";

const customerTableBody = document.getElementById("customerTableBody");


// GET ALL CUSTOMERS
async function getCustomers() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch customers");
        }

        const customers = await response.json();

        let rows = "";

        customers.forEach(function(customer) {

            rows += `
                <tr>
                    <td>${customer.customer_code ?? ""}</td>
                    <td>${customer.customer_type ?? ""}</td>
                    <td>${customer.customer_name ?? ""}</td>
                    <td>${customer.number ?? ""}</td>
                    <td>${customer.mail ?? ""}</td>
                    <td>${customer.gstin ?? ""}</td>
                    <td>
                        <button onclick="editCustomer('${encodeURIComponent(customer.customer_code)}')">
                            Update
                        </button>

                        <button onclick="deleteCustomer('${encodeURIComponent(customer.customer_code)}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `;

        });

        customerTableBody.innerHTML = rows;

    } catch (error) {

        console.error("FETCH ERROR:", error);

        alert("Unable to load customers");

    }

}


// UPDATE CUSTOMER
function editCustomer(code) {

    window.location.href =
        "customer.html?mode=edit&customer_code=" +
        encodeURIComponent(code);

}


// DELETE CUSTOMER
async function deleteCustomer(code) {

    const confirmDelete = confirm(
        "Are you sure you want to delete customer " + code + "?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(code)}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete customer");
        }

        alert("Customer deleted successfully!");

        getCustomers();

    } catch (error) {

        console.error("DELETE ERROR:", error);

        alert(error.message || "Unable to delete customer");

    }

}


// LOAD CUSTOMERS WHEN PAGE OPENS
getCustomers();