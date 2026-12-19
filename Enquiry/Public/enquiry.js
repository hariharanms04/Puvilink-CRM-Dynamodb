const API_URL = "/enquiries";

const form = document.getElementById("enquiryForm");

const enquiryNo = document.getElementById("enquiryNo");
const enquiryDate = document.getElementById("enquiryDate");
const companyName = document.getElementById("companyName");
const mobileNo = document.getElementById("mobileNo");
const leadSource = document.getElementById("leadSource");
const enquiryCategory = document.getElementById("enquiryCategory");
const submitBtn = document.getElementById("submitBtn");

// Read URL parameters
const params = new URLSearchParams(window.location.search);

const mode = params.get("mode");
const selectedEnquiryNo = params.get("enquiry_no");

const isEditMode = mode === "edit" && selectedEnquiryNo;


// Load existing enquiry for editing
async function loadEnquiry() {
    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(selectedEnquiryNo)}`
        );

        const result = await response.json();

        if (!response.ok || !result) {
            throw new Error("Enquiry not found");
        }

        enquiryNo.value = result.enquiry_no;
        enquiryDate.value = result.enquiry_date || "";
        companyName.value = result.company_name || "";
        mobileNo.value = result.mobile_no || "";
        leadSource.value = result.leadsource || "";
        enquiryCategory.value = result.enquiry_category || "";

        enquiryNo.readOnly = true;

        submitBtn.textContent = "Update Enquiry";

    } catch (error) {
        console.error("LOAD ERROR:", error);
        alert(error.message || "Unable to load enquiry");
        window.location.href = "enquirylist.html";
    }
}


// Decide Create or Edit mode
if (isEditMode) {
    loadEnquiry();
} else {
    submitBtn.textContent = "Create Enquiry";
}


// Submit form
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const enquiryData = {
        enquiry_no: enquiryNo.value,
        enquiry_date: enquiryDate.value,
        company_name: companyName.value,
        mobile_no: mobileNo.value,
        leadsource: leadSource.value,
        enquiry_category: enquiryCategory.value
    };

    try {

        let url;
        let method;

        if (isEditMode) {
            url = `${API_URL}/${encodeURIComponent(selectedEnquiryNo)}`;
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
            body: JSON.stringify(enquiryData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to save enquiry");
        }

        alert(
            isEditMode
                ? "Enquiry updated successfully!"
                : "Enquiry created successfully!"
        );

        window.location.href = "enquirylist.html";

    } catch (error) {
        console.error("SAVE ERROR:", error);
        alert(error.message || "Unable to save enquiry");
    }
});