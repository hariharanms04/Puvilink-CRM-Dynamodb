const { createEnquiry } = require("../../services/enquiry.service");

module.exports.handler = async (event) => {

    try {

        const enquiry = JSON.parse(event.body);

        if (!enquiry.enquiry_no) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Enquiry number is required"
                })
            };
        }

        const result = await createEnquiry(enquiry);

        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "Enquiry created successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 409,
                body: JSON.stringify({
                    message: "Enquiry number already exists"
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
                message: "Error creating enquiry"
            })
        };

    }
};