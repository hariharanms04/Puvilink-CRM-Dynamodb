const { getEnquiryById } = require("../../services/enquiry.service");

module.exports.handler = async (event) => {

    try {

        const enquiry_no = event.pathParameters.enquiry_no;

        const enquiry = await getEnquiryById(enquiry_no);

        if (!enquiry) {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Enquiry not found"
                })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(enquiry)
        };

    } catch (error) {

        console.error("GET ENQUIRY ERROR:", error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Unable to fetch enquiry"
            })
        };

    }

};