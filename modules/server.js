const http = require("http")


const server= http.createServer((req,res)=>{
    res.write("hello from node js");
    res.write("\nhello from two");
    res.write("\nnew line");
    res.end();
})



server.listen(3000,()=>{
    console.log("server is running on http://localhost:3000")
}
)