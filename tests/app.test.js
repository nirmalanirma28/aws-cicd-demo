const { getDeliveryStatus } = require("../src/app");

describe("Delivery API", () => {
    test("should return success status", () => {
        const result = getDeliveryStatus();

        expect(result.status).toBe("SUCCESS");
        expect(result.message).toBe("Delivery API is working");
    });

    test("should return staging environment", () => {
        const result = getDeliveryStatus("staging");

        expect(result.environment).toBe("staging");
    });

    test("should return production environment", () => {
        const result = getDeliveryStatus("production");

        expect(result.environment).toBe("production");
    });
});
