const dynamodb = require("../appconfigs/dynamodb");

const {
    PutCommand,
    GetCommand,
    ScanCommand,
    UpdateCommand,
    DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = "Customer";

// CREATE CUSTOMER
async function createCustomer(customer) {

    await dynamodb.send(
        new PutCommand({
            TableName: TABLE_NAME,
            Item: customer,
            ConditionExpression: "attribute_not_exists(customer_code)"
        })
    );

    return customer;
}

// GET ALL CUSTOMERS
async function getAllCustomers() {

    const result = await dynamodb.send(
        new ScanCommand({
            TableName: TABLE_NAME
        })
    );

    return result.Items || [];
}

// GET CUSTOMER BY ID
async function getCustomerById(customer_code) {

    const result = await dynamodb.send(
        new GetCommand({
            TableName: TABLE_NAME,
            Key: {
                customer_code: customer_code
            }
        })
    );

    return result.Item;
}

// UPDATE CUSTOMER
async function updateCustomer(customer_code, customer) {

    const result = await dynamodb.send(
        new UpdateCommand({
            TableName: TABLE_NAME,

            Key: {
                customer_code: customer_code
            },

            UpdateExpression:
                "SET customer_type = :customer_type, customer_name = :customer_name, #number = :number, mail = :mail, gstin = :gstin",

            ExpressionAttributeNames: {
                "#number": "number"
            },

            ExpressionAttributeValues: {
                ":customer_type": customer.customer_type,
                ":customer_name": customer.customer_name,
                ":number": customer.number,
                ":mail": customer.mail,
                ":gstin": customer.gstin
            },

            ConditionExpression: "attribute_exists(customer_code)",

            ReturnValues: "ALL_NEW"
        })
    );

    return result.Attributes;
}

// DELETE CUSTOMER
async function deleteCustomer(customer_code) {

    await dynamodb.send(
        new DeleteCommand({
            TableName: TABLE_NAME,

            Key: {
                customer_code: customer_code
            },

            ConditionExpression: "attribute_exists(customer_code)"
        })
    );

    return {
        message: "Customer deleted successfully"
    };
}

module.exports = {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};