const http = require("http");

const PORT = 5173;
http.createServer((req,res) => {
    // response/data/info correct way mei send ho client ke paas browser correct way mei render krei
    res.writeHead(200, {'Content-Type': 'application\json'});
    res.write(JSON.stringify({name: 'DrAbdullah', dept_name: 'Artificial Intelligence'}));
    res.end();
}).listen(PORT, () => {
    console.log("Server is running...");
});