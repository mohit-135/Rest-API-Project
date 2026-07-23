const express = require('express');
const fs = require('fs');
const mongoose = require('mongoose');

// const users = require('./MOCK_DATA.json');

const app = express();
const PORT = 3000;

//connect to MongoDB
mongoose
.connect('mongodb://127.0.0.1:27017/test-app-1')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

//Schema for user data
const userSchema = new mongoose.Schema({
    first_name:{
        type: String,
        required: true
    },
    last_name:{
        type: String,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    job_title:{
        type: String,
    },
    gender:{
        type: String,
    },
},
    {timestamps: true}
);

const User = mongoose.model('User', userSchema);

//middleware to parse incoming request bodies
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

//Routes

app.get('/users', async (req, res)=>{
    const allDbUsers = await User.find({});
    const html = `
    <ul>
    ${allDbUsers.map(user => `<li>${user.first_name} ${user.last_name} - ${user.email}</li>`).join('')}
    </ul>`
    return res.send(html);
})

//Rest API endpoint to return the users in JSON format
app.get('/api/users', (req, res)=>{
    res.setHeader('X-my-name', 'mohitsuthar'); 
    return res.json(users);
})

app.route('/api/users/:id')
    .get((req, res) => {
        const id = Number(req.params.id);
        const user = users.find((user) => user.id === id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        return res.json(user);
    })
    // .patch((req, res) => {
    //     const id = Number(req.params.id);
    //     const userIndex = users.findIndex((user) => user.id === id);
    //     if (userIndex === -1) {
    //         return res.status(404).json({ error: 'User not found' });
    //     }
        
    //     return res.json(users[userIndex]);
    // })
    // .put((req, res) => {
    //     return res.json({status : 'PUT request received'});
    // })
    // .delete((req, res) => {
    //     const id = Number(req.params.id);
    //     const userIndex = users.findIndex((user) => user.id === id);
    //     if (userIndex === -1) {
    //         return res.status(404).json({ error: 'User not found' });
    //     }
    //     // Delete the user here (for simplicity, we are just returning a success message)
    //     return res.json({ message: 'User deleted successfully' });
    // });

    //POST REQ BEFORE MONGODB IMPLEMENTATION
    // app.post('/api/users', (req, res) => {
    //     const body = req.body; // Get the request body data
    //     users.push({...body, id: users.length + 1}); // Add the new user data to the users array
    //     fs.writeFile('./RestAPIProject/MOCK_DATA.json', JSON.stringify(users), (err ,data) => {
    //         if (err) {
    //             console.error('Error writing to file:', err);
    //             return res.status(500).json({ error: 'Failed to save user data' });
    //         }else{
    //             return res.status(201).json({status:"success" , id: users.length });
    //         }
    //     });
    // });

    //POST REQ AFTER MONGODB IMPLEMENTATION
    app.post('/api/users', async (req, res) => {
        const body = req.body; // Get the request body data
        if (!body.first_name || !body.email) {
            return res.status(400).json({ error: 'First name and email are required' });
        }
        const result = await User.create({
            first_name: body.first_name,
            last_name: body.last_name,
            email: body.email,
            job_title: body.job_title,
            gender: body.gender
        })
        return res.status(201).json({ msg: "User created successfully" });
    });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});