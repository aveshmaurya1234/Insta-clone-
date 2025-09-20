const mongoose = require('mongoose')

const postSchema = mongoose.Schema({
  picture:{
    type: String,
    default: "download.png"
  },
  caption:String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user' // must match the name of your user model
  },
  // user: [{ type: mongoose.Schema.Types.ObjectId, ref: "user"}],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user"}],
  date:{
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("post", postSchema)