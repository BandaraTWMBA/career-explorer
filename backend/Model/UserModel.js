const mongoose = require('mongoose');
//add karagatta mongoose eka schema ekakata assign karagannw
const Schema = new mongoose.Schema;

const userSchema = new mongoose.Schema({
    //input araganna data tka
      firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);