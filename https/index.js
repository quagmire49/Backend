import http from "http";

const PORT = 5000;

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.end("welcome to home page");
  } else if (req.url == "/about") {
    res.end("welcome to about page");
  } else if (req.url == "/contact") {
    res.end("welcome to Contact page");
  } else {
    res.end("Server error 404 Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
