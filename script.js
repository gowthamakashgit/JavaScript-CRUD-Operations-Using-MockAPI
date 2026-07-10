const api_base_url = "https://6a4f96f1f45d5352b611a1b2.mockapi.io/api";


// Fetching all users data from the API
async function getUsers() {
    const res = await fetch(`${api_base_url}/users`);
    const data = await res.json();
    console.log("All users data");
    console.log(data);
    
}


// Fetching a single user data from the API
async function getUser(id) {
    const res = await fetch(`${api_base_url}/users/${id}`);
    const data = await res.json();
    console.log(`User data for ID ${id}`);
    console.log(data);
}


// Creating a new user in the API
async function createUser(userData) {
    const res = await fetch(`${api_base_url}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });
    const data = await res.json();
    console.log("New user created:");   
    console.log(data);
}
const newUser = {
    name: "Gowtham Sharma",
    mobileNumber: "1234567890"
};


// Updating an existing user in the API
async function updateUser(id, updatedData) {
    const res = await fetch(`${api_base_url}/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
    });
    const data = await res.json();
    console.log(`User data updated for ID ${id}:`);
    console.log(data);
}
const updatedUser = {
    name: "Gowtham Shanmugam",
    mobileNumber: "0987654321" 
};

// Deleting a user from the API
async function deleteUser(id) {
    const res = await fetch(`${api_base_url}/users/${id}`, {
        method: 'DELETE'
    });
    const data = await res.json();
    console.log("User deleted");
    console.log(data);
}

// Function Call

getUsers();

getUser(2);

//createUser(newUser);

//updateUser(4, updatedUser);

//deleteUser(3);