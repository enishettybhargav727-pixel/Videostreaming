export const validatedata =(email,password,name,issignin) =>{

const emailvalid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
const passwordvalid =/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/.test(password)

 if (!issignin) { // signup
    if (!name || name.trim() === "")
      return "Please Enter Your Name";
  }
if(!emailvalid) return "Email is not valid";
if(!passwordvalid) return "Password is not avlid";
return null;
};