const { updateCustomer } = require("../../services/customer.service");

module.exports.handler = async (event) => {

    try {

        const customer_code = event.pathParameters.customer_code;

        const customer = JSON.parse(event.body);

        const result = await updateCustomer(customer_code, customer);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Customer updated successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Customer not found"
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
                message: "Error updating customer"
            })
        };

    }
};