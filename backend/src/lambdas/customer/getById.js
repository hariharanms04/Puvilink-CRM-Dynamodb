const { getCustomerById } = require("../../services/customer.service");

module.exports.handler = async (event) => {

    try {

        const customer_code = event.pathParameters.customer_code;

        const customer = await getCustomerById(customer_code);

        if (!customer) {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Customer not found"
                })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(customer)
        };

    } catch (error) {

        console.error("GET CUSTOMER ERROR:", error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Unable to fetch customer"
            })
        };
    }
};