const express = require('express');
const fs = require('fs');
const users = require('./MOCK_DATA.json');
const app = express();
const PORT = 3000;

//middleware to parse incoming request bodies
app.use(express.urlencoded({ extended: false }));

app.get('/users', (req, res)=>{
    const html = `
    <ul>
    ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
    </ul>`
    return res.send(html);
})

//Rest API endpoint to return the users in JSON format
app.get('/api/users', (req, res)=>{
    return res.json(users);
})

// app.get('/api/users/:id', (req, res)=>{
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id);
//     if (!user) {
//         return res.status(404).json({ error: 'User not found' });
//     }
//     return res.json(user);
// });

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

    app.post('/api/users', (req, res) => {
        const body = req.body; // Get the request body data
        users.push({...body, id: users.length + 1}); // Add the new user data to the users array
        fs.writeFile('./RestAPIProject/MOCK_DATA.json', JSON.stringify(users), (err ,data) => {
            if (err) {
                console.error('Error writing to file:', err);
                return res.status(500).json({ error: 'Failed to save user data' });
            }else{
                return res.json({status:"success" , id: users.length });
            }
        });
    });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});