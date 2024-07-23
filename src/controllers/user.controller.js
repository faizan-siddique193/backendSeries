import { asyncHandler } from "../utils/asyncHandler.js";

const userRegister = asyncHandler( async (req, res)=>{
    await res.status(200).json({
        message: "I am using postman"
      })

})

export {userRegister}