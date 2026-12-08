//OOP programming based on real life objects
//Objects= user, channel, video and their interacitons
const chalk = require('chalk')
const video = require('./video')
const user = require('./user')
const channel = require('./channel')
// #CREATIONS
const selma = new user('selma','selma@gmail.com')
selma.createChannel('selmasCooking','Cooking Vids');
selma.createVideo('Menemen Tarifi',60,'Sogansiz menemen nasil yapilir ogren')
selma.createVideo('Yaprak Sarma',80,'Sarmanin incelikleri ...')
selma.likeVideo(selma.channel.videos[0],'like')
selma.commentVideo(selma.channel.videos[1],"Sarma dedigin ince olur dostimm")

// functionality check = console.log(selma.channel)
// #VIDEO
function printVideos(usr){
  usr.channel.videos.forEach(printVideo)
}

function printVideo(video){
  console.log(` *${chalk.blue(video.name)} which is about "${chalk.gray(video.description)}" is ${chalk.yellow(video.length)} minutes long`)
}
console.log("VIDEOS =")
printVideos(selma)
// #COMMENT
function printComment(comment){
  console.log(comment)
}

function printCommentVideo(vid){
  if(vid.comments.length===1){
  console.log(` -${chalk.blue(vid.name)}, has  ${chalk.yellow(vid.comments.length)} comment :`)}
  else if(vid.comments.length>1){
  console.log(` -${chalk.blue(vid.name)}, has  ${chalk.yellow(vid.comments.length)} comments :`)} 
  vid.comments.forEach(printComment)

  //specify the video
}

function printCommentAll(usr){
  // Prints all comments in the users channel
   usr.channel.videos.forEach(printCommentVideo)
}
console.log("COMMENTS =")
printCommentAll(selma)
