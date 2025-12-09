import React, { useState } from 'react';
import { Card } from '@mui/material';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

// ⭐️ FIX 1: Receive the API_BASE_URL prop
function TodoUi({ darkMode, setTodos, API_BASE_URL }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleTodo = (title, description) => {
        // ⭐️ FIX 2: Use the local server address for POST (Adding Todo)
        fetch(`${API_BASE_URL}/todos`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        }).then((resp) => {
            // After successful POST, fetch the updated list of todos
            // ⭐️ FIX 3: Use the local server address for the follow-up GET
            fetch(`${API_BASE_URL}/todos`, {
                method: "GET",
            }).then((resp) => {
                resp.json().then((data) => {
                    console.log(data)
                    setTodos(data)
                });
            });
            // Clear the input fields after successful addition
            setTitle('');
            setDescription('');
        })
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: 20 }}>
            <Card style={{ width: '30%' }}>
                <div style={{ padding: 16 }}>
                    <TextField
                        id="outlined-basic"
                        label="Title"
                        variant="outlined"
                        fullWidth
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        sx={{
                            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                borderColor: '#942fad'
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: '#942fad'
                            }
                        }}
                    />
                    <div style={{ paddingTop: 16 }} />
                    <TextField
                        id="outlined-basic"
                        label="Description"
                        variant="outlined"
                        fullWidth
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        sx={{
                            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                borderColor: '#942fad'
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: '#942fad'
                            }
                        }}
                    />
                </div>
                <div style={{ textAlign: 'center', paddingBottom: 16 }}>
                    <Button variant="contained" onClick={() => handleTodo(title, description)} sx={{
                        backgroundColor: '#942fad',
                        color: darkMode ? 'white' : 'white',
                        ":hover": {
                            backgroundColor: '#ada32f',
                            color: "black"
                        }
                    }}>Add Todo</Button>
                </div>
            </Card>
        </div>
    )
}

export default TodoUi;