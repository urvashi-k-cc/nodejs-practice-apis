import{ createUserService } from "../services/UserServices.js";
import messages from "../constants/messages.js";

export const createUser = async (req, res) => {
  try {
    console.log("controller getting>>>>>>>>>>>>>", req.body);

    if (!req.body) {
      return res.status(400).json({ success: false, error: "Missing request body" });
    }

    const { name, email, password, role, adminPassword } = req.body;

    // call your service here
    const user = await createUserService(req.body);

    res.status(201).json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ success: false, error: error.message });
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
