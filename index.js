const http = require("http");
const port = 3000;

const server = http.createServer((req, res)=>{
    res.setHeader("Content-Type", "text/html")
if (req.url==="/"){
    res.write("<h1>welcome to williams computers home page</>")
}else if (req.url==="/about"){
    res.write("<h2>this is about our page</>")
}else if(req.url==="/contact"){
    res.write("<h1> get our contact from the contact page</>")

}else{
    res.statusCode = 404
    res.write("<h1> page not found</>")
}res.end


})
server.listen (port, ()=>{
    console.log("server runing on port 3000")
})