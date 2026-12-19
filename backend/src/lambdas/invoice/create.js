const { createInvoice } = require("../../services/invoice.service");

module.exports.handler = async (event) => {

    try {

        const invoice = JSON.parse(event.body);

        if (!invoice.invoice_no) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Invoice number is required"
                })
            };
        }

        const result = await createInvoice(invoice);

        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "Invoice created successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 409,
                body: JSON.stringify({
                    message: "Invoice number already exists"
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
                message: "Error creating invoice"
            })
        };

    }
};