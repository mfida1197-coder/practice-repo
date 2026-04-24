
const http = require('http')
const server =  http.createServer((req,res)=>{
    if(req.url === '/'){

        res.end('welcome to our homepage')
    }
   if(req.url === '/about'){
    res.end('this is about our website')
   }
res.end(`<p>this does not exist</p>`)
})
server.listen(5000)