const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://kevaleaditya1_db_user:QUKWNGC2tPW0ukb1@cluster0.4qb8enl.mongodb.net/todo-app')

const TodoSchema = new mongoose.Schema({
    title: String,
    description : String,
    completed: {
        type: Boolean, 
        default: false},
})

const todo = mongoose.model('Todo', TodoSchema);

module.exports = {
    todo
};