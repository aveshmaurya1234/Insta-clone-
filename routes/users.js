const mongoose = require('mongoose')
const plm = require("passport-local-mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/instagram")

const userSchema = mongoose.Schema({
  username: String,
  name: String,
  email: String,
  password: String,
  bio: String,
  profileImage:{
    type: String,
    default: "download.png"
  },
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "post"}]
})

userSchema.plugin(plm)

module.exports = mongoose.model("user", userSchema)