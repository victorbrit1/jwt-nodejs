const jwt = require('jsonwebtoken');
const { contains } = require('validator');

const requireAuth = (req,res,next) =>{
  const token = req.cookies.jwt;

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

module.exports = requireAuth;