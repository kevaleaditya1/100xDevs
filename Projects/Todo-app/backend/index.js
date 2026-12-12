const express = require('express');
const { createTodo, updateTodo } = require('./types');
const { todo } = require('./db');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/todos', async(req,res)=>{
const result = await todo.find()
  res.json(result);
})

app.post('/todos', async (req,res)=>{
    const createpayload = req.body;
    const pasredPayload = createTodo.safeParse(createpayload);
    if(!pasredPayload.success){
      res.status(411).json({
        message: "Wrong Inputs",
      })
      return;
    }
    // Logic to create a new todo item 
    await todo.create({
      title: createpayload.title,
      description: createpayload.description,
      completed: false,
    })
})

app.put('/completed', async (req,res)=>{
    const updatepayload = req.body;
    const parsedPayload = createTodo.safeParse(updatepayload);
    if(!parsedPayload.success){
      res.status(411).json({
        message: "Wrong Inputs",
      })
      return;
    }
    await todo.update({
     _id: req.body.id
    },{
      completed: true
    })
    res.json({
      message: "Todo updated successfully"
    })
})
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
