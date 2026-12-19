const { getAllQuotations } = require("../../services/quotation.service");

module.exports.handler = async (event) => {

    try {

        const quotations = await getAllQuotations();

        return {
            statusCode: 200,
            body: JSON.stringify(quotations)
        };

    } catch (error) {

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error fetching quotations",
                error: error.message
            })
        };

    }
};