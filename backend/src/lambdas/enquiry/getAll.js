const { getAllEnquiries } = require("../../services/enquiry.service");

module.exports.handler = async (event) => {

    try {

        const enquiries = await getAllEnquiries();

        return {
            statusCode: 200,
            body: JSON.stringify(enquiries)
        };

    } catch (error) {

        console.error("GET ALL ENQUIRIES ERROR:", error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Unable to fetch enquiries"
            })
        };

    }

};