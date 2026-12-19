const { createQuotation } = require("../../services/quotation.service");

module.exports.handler = async (event) => {

    try {

        const quotation = JSON.parse(event.body);

        if (!quotation.quotation_no) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Quotation number is required"
                })
            };
        }

        const result = await createQuotation(quotation);

        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "Quotation created successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 409,
                body: JSON.stringify({
                    message: "Quotation number already exists"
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
                message: "Error creating quotation"
            })
        };

    }
};