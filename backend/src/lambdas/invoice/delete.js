const { deleteInvoice } = require("../../services/invoice.service");

module.exports.handler = async (event) => {

    try {

        const invoice_no = event.pathParameters.invoice_no;

        await deleteInvoice(invoice_no);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Invoice deleted successfully"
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

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error deleting invoice"
            })
        };

    }
};