const mongoose = require('mongoose');
const { default: isEmail } = require('validator/lib/isEmail');


const userSchema = new mongoose.Schema({
  email:{
    type: String,
    required: [true, 'Please enter an email'],
    unique: true,
    lowercase:true,
    validate:[isEmail, 'Please enter a valid email']
  },
  password:{
    type:String,
    required: [true, 'PLease enter a password'],
    minlength: [6, 'Minimum password length is 6 caracheters']
  },
})

const User = mongoose.model('user', userSchema);

module.exports = User;