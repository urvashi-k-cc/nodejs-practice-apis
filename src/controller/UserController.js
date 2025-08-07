import * as userServices from "../services/UserServices.js";
import messages from "../constants/messages.js";

//create user 
export const createUser = async (req, res, next) => {
  try {
    const user = await userServices.createUserService(req.body);
    res.status(201).json({
      success: messages.USER_CREATED,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Sign in user controller
export const signinUser = async (req, res, next) => {
  try {
    const user = await userServices.signinUserService(req.body);

    res.status(200).json({
      success: messages.USER_FETCHED,
      data: {
        user: user.user,
        token: user.token,
      },
    });
  } catch (error) {
    next(error);
  }
};

