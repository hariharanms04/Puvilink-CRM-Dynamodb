const { updateEnquiry } = require("../../services/enquiry.service");

module.exports.handler = async (event) => {

    try {

        const enquiry_no = event.pathParameters.enquiry_no;

        const enquiry = JSON.parse(event.body);

        const result = await updateEnquiry(enquiry_no, enquiry);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Enquiry updated successfully",
                data: result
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

        if (error instanceof SyntaxError) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Invalid JSON request body"
                })
            };
        }

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error updating enquiry"
            })
        };

    }
};