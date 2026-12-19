const { deleteQuotation } = require("../../services/quotation.service");

module.exports.handler = async (event) => {

    try {

        const quotation_no = event.pathParameters.quotation_no;

        await deleteQuotation(quotation_no);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Quotation deleted successfully"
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

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error deleting quotation"
            })
        };

    }
};