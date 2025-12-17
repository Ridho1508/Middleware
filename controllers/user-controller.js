const userModel = require('../models/user-model')

const getAllUser =async (req,res)=>{
    try{
        const users = await userModel.getAllUser()
        if(users.lenght > 0){
            res.status(200).json({
                result : user,
                msg : "Succes get All Data"
            })
        }
        else{
            res.status(200).json({
                result : users,
                msg : "Data Not Found"
            })
        }
    }
    catch(error){
        res.status(500).json({
            msg : error
        })
    }
}

const getUserById =async (req,res)=>{
    try{
        console.log(req.params.id);
        
        const user = await userModel.getUserById(req.params.id)

        if(user.length==1){
            res.status(200).json({
                data : user,
                msg : "User Found"
            })
        }
        else{
            res.status(200).json({
                msg : "User Not Found"
            })
        }
    } catch(error){
        res.status(500).json({
            msg : error
        })
    }
}

module.exports = {getAllUser, getUserById}