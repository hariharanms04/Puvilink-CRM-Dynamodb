const { getInvoiceById } = require("../../services/invoice.service");

module.exports.handler = async (event) => {

    try {

        const invoice_no = event.pathParameters.invoice_no;

        const invoice = await getInvoiceById(invoice_no);

        if (!invoice) {

            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Invoice not found"
                })
            };

        }

        return {
            statusCode: 200,
            body: JSON.stringify(invoice)
        };

    } catch (error) {

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error fetching invoice",
                error: error.message
            })
        };

    }
};