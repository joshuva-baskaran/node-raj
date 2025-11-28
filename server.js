const exp = require("express")
const path =require("path")



const  app = exp()

// app.use(exp.static("project"));


app.get("/home",(req,res)=>{
    res.sendFile(path.join(__dirname,"./project/index.html"))
})


app.get("/about",(req,res)=>{
    res.send("<h1> built by josh</h1>");
})
app.get("/contact",(req,res)=>{
    res.send("<h1> contact via josh @gmail.com</h1>");
})
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
