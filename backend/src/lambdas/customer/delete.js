const { deleteCustomer } = require("../../services/customer.service");

module.exports.handler = async (event) => {

    try {

        const customer_code = event.pathParameters.customer_code;

        await deleteCustomer(customer_code);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Customer deleted successfully"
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

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error deleting customer"
            })
        };

    }
};