const validator=require("validator")

const isValidData=(req)=>{
    const {firstName,lastName,emailId,password}=req.body
    if(!firstName || !lastName){
        throw new Error("First name and last Name shoudld be there")
    }else if(!firstName.length>3){
        throw new Error("Minimum length of firstName shoudld be greater than 3")
    }
    if(!validator.isEmail(emailId)){
        throw new Error("Enter valid emailId")
    }

    if(!validator.isStrongPassword(password)){
        throw new Error("PLease enter a Strong password")
    }
    
}

const validateEditProfileData=(req)=>{
    
    const allowedUpdates=["firstName","lastName","skills","gender","age","photoUrl"]
    const isEditAllowed=Object.keys(req.body).every((field)=> allowedUpdates.includes(field));
    return isEditAllowed
}

module.exports={
    isValidData,
    validateEditProfileData
}