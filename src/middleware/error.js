import { errPayload } from "../utils.js";

export const errorHandler = (err, req, res, next) => {
  res
    .status(err.status ?? 500)
    .json(
      errPayload(
        err.code ?? "INTERNAL_ERROR",
        err.message ?? "Internal server error",
        err.details ?? {},
      ),
    );
};
