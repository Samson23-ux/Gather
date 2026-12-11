export const errPayload = (code, message, details) => {
  return {
    status: "error",
    code: code,
    message: message,
    details: details,
  }
};
