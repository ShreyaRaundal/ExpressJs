// import http from "node:http";

// const server = http.createServer((req, res) => {
//     if (req.url === "/employees" && req.methods === "GET") {
//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });
//         res.end(JSON.stringify([
//             { id: 1, name: "Shreya" }
//         ]));
//     }
// });
// server.listen(3000);

import http from "node:http";
const server = http.createServer((req, res) => {
    if (req.url === "/employee" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "application/json"
        });
        res.end(JSON.stringify({
            message: "Employee fetched"
        }));
    } else if (req.url === "/employees" && req.method === "POST") {

    } else {
        res.writeHead(404);
        res.end("Routing not found");

    }
});
server.listen(3000);