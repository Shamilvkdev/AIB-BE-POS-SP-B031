import Customer from "../models/customerModel.js";

const customerService = {
  addCustomer: async (data) => {
    try {
      const customer = await Customer.create(data);
      return {
        status: 201,
        success: true,
        message: "Customer Added succesfully.",
        data: customer,
      };
    } catch (err) {
      return {
        status: 400,
        success: false,
        message: "Customer could not add. Please Try again",
        data: { error: err.message },
      };
    }
  },
};

export default customerService;
