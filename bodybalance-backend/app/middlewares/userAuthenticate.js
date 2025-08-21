import jwt from 'jsonwebtoken'
const userAuthenticate=async(req,res,next)=>{
    const token=req.headers['authorization']
    console.log("token",token)
    if(!token){
        res.status(404).json({error:'please enter the token'})
    }
    try{
        const tokenData = jwt.verify(token, process.env.SECRET_KEY);
        console.log('tokenData',tokenData)
    req.userId = tokenData.userId;
    req.role = tokenData.role;
    next();

    }catch(err){
        return res.status(500).json(err);
    }
}
export default userAuthenticate
