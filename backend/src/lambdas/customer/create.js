const { createCustomer } = require("../../services/customer.service");

module.exports.handler = async (event) => {

    try {

        const customer = JSON.parse(event.body);

        if (!customer.customer_code) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Customer code is required"
                })
            };
        }

        const result = await createCustomer(customer);

        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "Customer created successfully",
                data: result
            })
        };

    } catch (error) {

        if (error.name === "ConditionalCheckFailedException") {
            return {
                statusCode: 409,
                body: JSON.stringify({
                    message: "Customer code already exists"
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
                message: "Error creating customer"
            })
        };

    }
};