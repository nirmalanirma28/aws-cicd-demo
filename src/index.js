const { getDeliveryStatus } = require("./app");

exports.handler = async (event) => {
    const environment = process.env.ENVIRONMENT || "local";

    const result = getDeliveryStatus(environment);

    return {
        statusCode: 200,
        body: JSON.stringify(result),
    };
};
