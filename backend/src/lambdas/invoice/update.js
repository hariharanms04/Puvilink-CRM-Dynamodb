const { updateInvoice } = require("../../services/invoice.service");

module.exports.handler = async (event) => {

    try {

        const invoice_no = event.pathParameters.invoice_no;

        const invoice = JSON.parse(event.body);

        const result = await updateInvoice(invoice_no, invoice);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Invoice updated successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Invoice not found"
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
                message: "Error updating invoice"
            })
        };

    }
};