const { getQuotationById } = require("../../services/quotation.service");

module.exports.handler = async (event) => {

    try {

        const quotation_no = event.pathParameters.quotation_no;

        const quotation = await getQuotationById(quotation_no);

        if (!quotation) {

            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Quotation not found"
                })
            };

        }

        return {
            statusCode: 200,
            body: JSON.stringify(quotation)
        };

    } catch (error) {

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error fetching quotation",
                error: error.message
            })
        };

    }
};