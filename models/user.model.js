const mongoose =require('mongoose');

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    gender: String,
    password: {
        type: String,
        required: true,
        select: false
    }
});

const UserModel = mongoose.model('user', userSchema);

module.exports = UserModel;