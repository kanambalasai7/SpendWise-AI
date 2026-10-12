import {Navigate} from "react-router-dom";

function ProtectedRoute({children}){

const token=localStorage.getItem("token");

console.log("ProtectedRoute Token:",token);

if(!token){
console.log("Redirecting...");
return <Navigate to="/login" replace/>;
}

return children;

}

export default ProtectedRoute;