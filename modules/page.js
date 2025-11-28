const  fs= require("fs");
fs.writeFileSync("file.txt","this is third  time")
fs.appendFileSync("file.txt","\nthis is five time")


// const  fs= require("fs");

// fs.readFile("file.txt","utf8",(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// })

// fs.unlinkSync("file.txt")

fs.renameSync("file.txt","files.txt");


fs.mkdir("new_folder",()=>{});


const files=fs.readdirSync("new_folder")

console.log(files)



if (fs.existsSync("files.txt")){
    console.log("exists")
}