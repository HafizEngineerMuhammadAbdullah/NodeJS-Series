// client ki request ke according client ko serve kre ya response dei
// request and response ko handle krna.
const http = require("http");
const PORT = 1000;
http.createServer((request, response) => {
    // either plain text or html 
    // provide the data info to the client browser so that the content render in a correct way. 
    response.writeHead(200, {"Content-Type" : "text/html"})
    response.write("<h1>Wow!,NodeJs a Backend Language!</h1>");
    response.end();
}).listen(PORT, () => {
    console.log("Server is running on port no " + PORT);
});

