import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";

const isAuth = asyncHandler(async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken || req.headers.authorization?.split(" ")[1];

    console.log(req.cookies);
    console.log(req.headers.cookie);

    if (!token) {
      throw new ApiError(401, "Unauthorized request ");
    }

    const isDecoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(isDecoded?._id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, "Invalid Access Token");
    }

    req.user = user;
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({
      message: error.message,
      stack: error.stack,
    });
  }
});

export default isAuth;
