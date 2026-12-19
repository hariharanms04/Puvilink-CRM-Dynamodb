const { updateQuotation } = require("../../services/quotation.service");

module.exports.handler = async (event) => {

    try {

        const quotation_no = event.pathParameters.quotation_no;

        const quotation = JSON.parse(event.body);

        const result = await updateQuotation(quotation_no, quotation);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Quotation updated successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Quotation not found"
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
                message: "Error updating quotation"
            })
        };

    }
};