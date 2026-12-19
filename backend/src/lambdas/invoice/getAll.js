const { getAllInvoices } = require("../../services/invoice.service");

module.exports.handler = async (event) => {

    try {

        const invoices = await getAllInvoices();

        return {
            statusCode: 200,
            body: JSON.stringify(invoices)
        };

    } catch (error) {

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error fetching invoices",
                error: error.message
            })
        };

    }
};