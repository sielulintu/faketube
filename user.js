const Video = require('./video')
class User {
  constructor(name, email){
    this.name = name
    this.email = email
    this.channel = null
    this.description = null
    this.videos = []
  }
  createChannel(channel, description){
    this.channel = channel
    this.description = description
  }
  createVideo(name, length, description){
    const vid = new Video(name, length, description, this.channel)
    this.videos.push(vid);
  }

  likeVideo(video, action){
      if (action === 'like') {  
    video.likeCount = video.likeCount + 1;  
  } else if (action === 'dislike') {  
    video.likeCount = video.likeCount - 1;  
  }
  }
  commentVideo(video, comment){
  video.comments.push(comment)
  }
}
module.exports = User
