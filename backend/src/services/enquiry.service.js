const dynamodb = require("../appconfigs/dynamodb");

const {
    PutCommand,
    GetCommand,
    ScanCommand,
    UpdateCommand,
    DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = "Enquiry";

// CREATE ENQUIRY
async function createEnquiry(enquiry) {

    await dynamodb.send(
        new PutCommand({
            TableName: TABLE_NAME,
            Item: enquiry,
            ConditionExpression: "attribute_not_exists(enquiry_no)"
        })
    );

    return enquiry;
}


// GET ALL ENQUIRIES
async function getAllEnquiries() {

    const result = await dynamodb.send(
        new ScanCommand({
            TableName: TABLE_NAME
        })
    );

    return result.Items || [];
}


// GET ENQUIRY BY ID
async function getEnquiryById(enquiry_no) {

    const result = await dynamodb.send(
        new GetCommand({
            TableName: TABLE_NAME,
            Key: {
                enquiry_no: enquiry_no
            }
        })
    );

    return result.Item;
}


// UPDATE ENQUIRY
async function updateEnquiry(enquiry_no, enquiry) {

    const result = await dynamodb.send(
        new UpdateCommand({
            TableName: TABLE_NAME,

            Key: {
                enquiry_no: enquiry_no
            },

            UpdateExpression:
                "SET enquiry_date = :enquiry_date, company_name = :company_name, mobile_no = :mobile_no, leadsource = :leadsource, enquiry_category = :enquiry_category",

            ExpressionAttributeValues: {
                ":enquiry_date": enquiry.enquiry_date,
                ":company_name": enquiry.company_name,
                ":mobile_no": enquiry.mobile_no,
                ":leadsource": enquiry.leadsource,
                ":enquiry_category": enquiry.enquiry_category
            },

            ConditionExpression: "attribute_exists(enquiry_no)",

            ReturnValues: "ALL_NEW"
        })
    );

    return result.Attributes;
}


// DELETE ENQUIRY
async function deleteEnquiry(enquiry_no) {

    await dynamodb.send(
        new DeleteCommand({
            TableName: TABLE_NAME,

            Key: {
                enquiry_no: enquiry_no
            },

            ConditionExpression: "attribute_exists(enquiry_no)"
        })
    );

    return {
        message: "Enquiry deleted successfully"
    };
}


module.exports = {
    createEnquiry,
    getAllEnquiries,
    getEnquiryById,
    updateEnquiry,
    deleteEnquiry
};