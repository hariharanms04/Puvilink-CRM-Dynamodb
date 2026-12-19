const { getAllCustomers } = require("../../services/customer.service");

module.exports.handler = async (event) => {

    try {

        const customers = await getAllCustomers();

        return {
            statusCode: 200,
            body: JSON.stringify(customers)
        };

    } catch (error) {

        console.error("GET ALL CUSTOMERS ERROR:", error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Unable to fetch customers"
            })
        };
    }
};