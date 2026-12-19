const dynamodb = require("../appconfigs/dynamodb");

const {
    PutCommand,
    GetCommand,
    ScanCommand,
    UpdateCommand,
    DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = "Invoice";


// CREATE INVOICE
async function createInvoice(invoice) {

    const params = {
        TableName: TABLE_NAME,
        Item: invoice,
        ConditionExpression: "attribute_not_exists(invoice_no)"
    };

    await dynamodb.send(new PutCommand(params));

    return invoice;
}


// GET ALL INVOICES
async function getAllInvoices() {

    const params = {
        TableName: TABLE_NAME
    };

    const result = await dynamodb.send(new ScanCommand(params));

    return result.Items || [];
}


// GET INVOICE BY ID
async function getInvoiceById(invoice_no) {

    const params = {
        TableName: TABLE_NAME,
        Key: {
            invoice_no: invoice_no
        }
    };

    const result = await dynamodb.send(new GetCommand(params));

    return result.Item;
}


// UPDATE INVOICE
async function updateInvoice(invoice_no, invoice) {

    const params = {
        TableName: TABLE_NAME,

        Key: {
            invoice_no: invoice_no
        },

        UpdateExpression: `
            SET invoice_date = :invoice_date,
                customer_name = :customer_name,
                customer_contact = :customer_contact,
                mail = :mail,
                gstin = :gstin
        `,

        ExpressionAttributeValues: {
            ":invoice_date": invoice.invoice_date,
            ":customer_name": invoice.customer_name,
            ":customer_contact": invoice.customer_contact,
            ":mail": invoice.mail,
            ":gstin": invoice.gstin
        },

        ConditionExpression: "attribute_exists(invoice_no)",

        ReturnValues: "ALL_NEW"
    };

    const result = await dynamodb.send(new UpdateCommand(params));

    return result.Attributes;
}


// DELETE INVOICE
async function deleteInvoice(invoice_no) {

    const params = {
        TableName: TABLE_NAME,

        Key: {
            invoice_no: invoice_no
        },

        ConditionExpression: "attribute_exists(invoice_no)"
    };

    await dynamodb.send(new DeleteCommand(params));

    return {
        message: "Invoice deleted successfully"
    };
}


module.exports = {
    createInvoice,
    getAllInvoices,
    getInvoiceById,
    updateInvoice,
    deleteInvoice
};