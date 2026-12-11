class AppError extends Error {
  constructor(message, status, code) {
    this.code = code;
    this.status = status;
    this.message = message;
    this.name = this.constructor.name;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

class ServerError extends AppError {
  constructor(message = null, code = null) {
    super(message ?? "Internal server error", 500, code ?? "INTERNAL_ERROR");
  }
}

export class AuthenticationError extends AppError {
  constructor(message = null, code = null) {
    super(message ?? "Not authenticated", 401, code ?? "TOKEN_INVALID");
  }
}

export class AuthorizationError extends AppError {
  constructor(message = null, code = null) {
    super(message ?? "Not authorized", 403, code ?? "NOT_PERMITTED");
  }
}

export class NotFoundError extends AppError {
  constructor(message = null, code = null) {
    super(message ?? "Not found", 404, code ?? "NOT_FOUND");
  }
}

export class RequestValidationError extends AppError {
  constructor(message = null, code = null, details) {
    super(message ?? "Validation error", 400, code ?? "INVALID_PAYLOAD_ERROR");
    this.details = details;
  }
}

export class EntityExistsError extends AppError {
  constructor(message = null, code = null) {
    super(message ?? "Entity exists", 409, code ?? "ENTITY_EXISTS");
  }
}
