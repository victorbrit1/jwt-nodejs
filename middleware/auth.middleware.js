const jwt = require('jsonwebtoken');
const { contains } = require('validator');

const requireAuth = (req,res,next) =>{
  const token = req.cookies.jwt;

  //check josn web token exists & is verified
  if(token){
    jwt.verify(token, 'secret secret secret', (err,decodedToken) =>{
      if(err){
        console.log(err.message);
        res.redirect('/login');
      }else{
        console.log(decodedToken);
        next();
      }
    })
  }
  else{
    res.redirect('/login');
  }
}

//check current user
const checkUser = (req,res,next) =>{
  const token = req.cookies.jwt;

  if(token){
    jwt.verify(token, 'secret secret secret', async (err,decodedToken) =>{
      if(err){
        console.log(err.message);
        res.locals.user = null;
        next();
      }else{
        console.log(decodedToken);
        let user = await UserActivation.findById(decodedToken.id);
        res.locals.user = user;
        next();
      }
    })
  }
  else{
    res.locals.user = null;
    next();
  }
}

module.exports = {
  requireAuth,
  checkUser
};