const API_URL="http://localhost:5000";

export async function apiFetch(endpoint,options={}){

const token=localStorage.getItem("token");

const headers={
...(options.headers||{}),
Authorization:`Bearer ${token}`,
};

const response=await fetch(`${API_URL}${endpoint}`,{
...options,
headers,
});

return response;

}