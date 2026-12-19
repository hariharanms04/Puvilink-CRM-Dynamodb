const dynamodb = require("../appconfigs/dynamodb");

const {
    PutCommand,
    GetCommand,
    ScanCommand,
    UpdateCommand,
    DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = "Quotation";


// CREATE QUOTATION
async function createQuotation(quotation) {

    const params = {
        TableName: TABLE_NAME,
        Item: quotation,
        ConditionExpression: "attribute_not_exists(quotation_no)"
    };

    await dynamodb.send(new PutCommand(params));

    return quotation;
}


// GET ALL QUOTATIONS
async function getAllQuotations() {

    const params = {
        TableName: TABLE_NAME
    };

    const result = await dynamodb.send(new ScanCommand(params));

    return result.Items || [];
}


// GET QUOTATION BY ID
async function getQuotationById(quotation_no) {

    const params = {
        TableName: TABLE_NAME,
        Key: {
            quotation_no: quotation_no
        }
    };

    const result = await dynamodb.send(new GetCommand(params));

    return result.Item;
}


// UPDATE QUOTATION
async function updateQuotation(quotation_no, quotation) {

    const params = {
        TableName: TABLE_NAME,

        Key: {
            quotation_no: quotation_no
        },

        UpdateExpression: `
            SET proposal_date = :proposal_date,
                #status = :status,
                customer_name = :customer_name,
                customer_contact = :customer_contact,
                customer_mail = :customer_mail,
                gstin = :gstin
        `,

        ExpressionAttributeNames: {
            "#status": "status"
        },

        ExpressionAttributeValues: {
            ":proposal_date": quotation.proposal_date,
            ":status": quotation.status,
            ":customer_name": quotation.customer_name,
            ":customer_contact": quotation.customer_contact,
            ":customer_mail": quotation.customer_mail,
            ":gstin": quotation.gstin
        },

        ConditionExpression: "attribute_exists(quotation_no)",

        ReturnValues: "ALL_NEW"
    };

    const result = await dynamodb.send(new UpdateCommand(params));

    return result.Attributes;
}


// DELETE QUOTATION
async function deleteQuotation(quotation_no) {

    const params = {
        TableName: TABLE_NAME,

        Key: {
            quotation_no: quotation_no
        },

        ConditionExpression: "attribute_exists(quotation_no)"
    };

    await dynamodb.send(new DeleteCommand(params));

    return {
        message: "Quotation deleted successfully"
    };
}


module.exports = {
    createQuotation,
    getAllQuotations,
    getQuotationById,
    updateQuotation,
    deleteQuotation
};