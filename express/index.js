import express from "express";
const app = express();
const PORT = 8000;

app.use(express.json())

let users=[
  {
    "id": 1,
    "name": "Alice Johnson",
    "age": 28,
    "department": "Engineering",
    "position": "Software Engineer",
    "salary": 75000,
    "email": "alice.johnson@example.com"
  },
  {
    "id": 2,
    "name": "Bob Smith",
    "age": 35,
    "department": "Human Resources",
    "position": "HR Manager",
    "salary": 68000,
    "email": "bob.smith@example.com"
  },
  {
    "id": 3,
    "name": "Charlie Brown",
    "age": 30,
    "department": "Marketing",
    "position": "Marketing Executive",
    "salary": 62000,
    "email": "charlie.brown@example.com"
  },
  {
    "id": 4,
    "name": "Diana Wilson",
    "age": 27,
    "department": "Finance",
    "position": "Financial Analyst",
    "salary": 70000,
    "email": "diana.wilson@example.com"
  },
  {
    "id": 5,
    "name": "Ethan Davis",
    "age": 40,
    "department": "Operations",
    "position": "Operations Manager",
    "salary": 85000,
    "email": "ethan.davis@example.com"
  }
]

// app.[httpmethod]("route",callback)

app.get("/", (req, res) => {
  res.send("<h1>Geetesh</h1>");
  res.json({ name: "geetesh", class: "4" });
});

app.post("/",(req,res)=>{
  let body=req.body
  console.log(body)
  
  res.send("hello");
})

app.get("/about", (req, res) => {
  res.send("about");
});

app.get("/contact", (req, res) => {
  res.send("contact");
});

app.get("/user/:id",(req,res)=>{
  let id=req.params.id
  let existinguser=users.find((user)=>(user.id==id))
  if(!existinguser){
    res.send("user does not exist")
  }
  res.json(existinguser)
})

app.get("/search",(req,res)=>{
  // console.log(req.query);
  let query=req.query
  res.json(query)
})
app.listen(PORT, (req, res) => {
  console.log(`server running on ${PORT}`);
});
