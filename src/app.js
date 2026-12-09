function getDeliveryStatus(environment = "local") {
    return {
        message: "Delivery API is working",
        status: "SUCCESS",
        environment,
    };
}

module.exports = { getDeliveryStatus };
