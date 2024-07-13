class ApiError extends Error {
  constructor(
    statusCode,
    message = "Somthing went Wrong",
    errors = [],
    stack = ""
  ) {
    super(message); // this message is inheriting from ERROR class
    this.statusCode = statusCode;
    this.message = message;
    this.errors = errors;
    this.data = null;
    this.success = false;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };

