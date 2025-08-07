import * as userModel from '../models/studentsdata.js';
import { userSchema, loginSchema } from '../validation/userschema.js';


export const createUserService = async (body) => {
  console.log(' Sign up Service received:', body); 

  // Validate input
  const { error, value } = userSchema.validate(body);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }

  const { name, email, password } = value; 
  const user = await userModel.createUser({ name, email, password });
  return user;
};

// sign in user service
export const signinUserService = async (body) => {
  console.log('signin service received :', body);

  const { error, value } = loginSchema.validate(body);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }
  const { email, password } = value; 
  const { user, token } = await userModel.loginUser({ email, password });
  return { user,token};
}
