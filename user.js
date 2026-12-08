const video = require('./video')
const channel = require('./channel')
class user {
  constructor(name,email){
    this.name = name
    this.email = email
    this.channel = null
  }
  createChannel(name,description){
    this.channel = new channel(name,description,this)
  }
  createVideo(name,length,description){
    const user = new video(name,length,description,this.channel)
    this.channel.videos.push(user);
  }

  likeVideo(video,action){
      if (action === 'like') {  
    video.likeCount = video.likeCount + 1;  
  } else if (action === 'dislike') {  
    video.likeCount = video.likeCount - 1;  
  }
  }
  commentVideo(video,comment){
  video.comments.push(comment)
  }
}
module.exports = user
