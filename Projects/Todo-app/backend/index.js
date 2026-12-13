const express = require('express');
const { createTodo, updateTodo } = require('./types');
const { todo } = require('./db');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/todo', async(req,res)=>{
const result = await todo.find()
  res.json(result);
})

app.post('/todo', async (req,res)=>{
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
    res.json({
      message: "Todo created successfully"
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
    }, {
      completed: true  
    })

    res.json({
        msg: "Todo marked as completed"
    })
})
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
