const { deleteEnquiry } = require("../../services/enquiry.service");

module.exports.handler = async (event) => {

    try {

        const enquiry_no = event.pathParameters.enquiry_no;

        await deleteEnquiry(enquiry_no);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Enquiry deleted successfully"
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Enquiry not found"
                })
            };
        }

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error deleting enquiry"
            })
        };

    }
};