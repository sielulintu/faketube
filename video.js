class Video {
  constructor(name, length, description, channel){
    this.name = name
    this.description = description
    this.channel = channel
    this.length = length
    this.likeCount = 0
    this.comments = []
    //File Location
  }
}
module.exports = Video
