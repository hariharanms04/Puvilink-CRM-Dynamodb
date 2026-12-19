async function getEnquiries() {

    try {

        const response = await fetch("/enquiries");

        if (!response.ok) {
            throw new Error("Unable to fetch enquiries");
        }

        const enquiries = await response.json();

        const tableBody = document.getElementById("enquiryTableBody");

        let rows = "";

        enquiries.forEach(function(enquiry) {

            rows += `
                <tr>
                    <td>${enquiry.enquiry_no ?? ""}</td>
                    <td>${String(enquiry.enquiry_date ?? "").substring(0, 10)}</td>
                    <td>${enquiry.company_name ?? ""}</td>
                    <td>${enquiry.mobile_no ?? ""}</td>
                    <td>${enquiry.leadsource ?? ""}</td>
                    <td>${enquiry.enquiry_category ?? ""}</td>
                    <td>
                        <button onclick="updateEnquiry('${encodeURIComponent(enquiry.enquiry_no)}')">Update</button>
                        <button onclick="deleteEnquiry('${encodeURIComponent(enquiry.enquiry_no)}')">Delete</button>
                    </td>
                </tr>
            `;

        });

        tableBody.innerHTML = rows;

    } catch (error) {

        console.error("FETCH ERROR:", error);

        alert("Unable to load enquiries");

    }

}


// UPDATE ENQUIRY
function updateEnquiry(enquiryNo) {

    window.location.href =
        "enquiry.html?mode=edit&enquiry_no=" +
        encodeURIComponent(enquiryNo);

}


// DELETE ENQUIRY
async function deleteEnquiry(enquiryNo) {

    const confirmDelete = confirm(
        "Are you sure you want to delete " + enquiryNo + "?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `/enquiries/${encodeURIComponent(enquiryNo)}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete enquiry");
        }

        alert("Enquiry deleted successfully!");

        getEnquiries();

    } catch (error) {

        console.error("DELETE ERROR:", error);

        alert(error.message || "Unable to delete enquiry");

    }

}


// Load enquiries when page opens
getEnquiries();