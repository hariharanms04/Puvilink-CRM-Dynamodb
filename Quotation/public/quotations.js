const API_URL = "/quotations";


// GET ALL QUOTATIONS
async function getQuotations() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch quotations");
        }

        const quotations = await response.json();

        const tableBody = document.getElementById("quotationTable");

        let rows = "";

        quotations.forEach(function(quotation) {

            rows += `
                <tr>
                    <td>${quotation.quotation_no ?? ""}</td>
                    <td>${String(quotation.proposal_date ?? "").substring(0, 10)}</td>
                    <td>${quotation.status ?? ""}</td>
                    <td>${quotation.customer_name ?? ""}</td>
                    <td>${quotation.customer_contact ?? ""}</td>
                    <td>${quotation.customer_mail ?? ""}</td>
                    <td>${quotation.gstin ?? ""}</td>
                    <td>
                        <button onclick="updateQuotation('${encodeURIComponent(quotation.quotation_no)}')">
                            Update
                        </button>

                        <button onclick="deleteQuotation('${encodeURIComponent(quotation.quotation_no)}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `;

        });

        tableBody.innerHTML = rows;

    } catch (error) {

        console.error("FETCH ERROR:", error);

        alert("Unable to load quotations");

    }

}


// UPDATE QUOTATION
function updateQuotation(quotationNo) {

    window.location.href =
        "quotation.html?mode=edit&quotation_no=" +
        encodeURIComponent(quotationNo);

}


// DELETE QUOTATION
async function deleteQuotation(quotationNo) {

    const confirmDelete = confirm(
        "Are you sure you want to delete quotation " + quotationNo + "?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(quotationNo)}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete quotation");
        }

        alert("Quotation deleted successfully!");

        getQuotations();

    } catch (error) {

        console.error("DELETE ERROR:", error);

        alert(error.message || "Unable to delete quotation");

    }

}


// LOAD QUOTATIONS WHEN PAGE OPENS
getQuotations();