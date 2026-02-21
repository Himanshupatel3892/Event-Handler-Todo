import { useState, useEffect } from "react";
import './Todoo.css'

export const Todoo = () => {

    const [form,setForm]=useState({text:"",status:""});
    const [tasks,setTasks] = useState([]);
    const [error,setError] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks"));
        if(storedTasks){
            setTasks(storedTasks);
        }
    }, []);

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }

    const handleSubmit = (e)=>{
        e.preventDefault();

        if(form.text === ""){
            setError("Todo name is required.!!");
            return;
        }

        if(editIndex !== null){
            const updatedTasks = [...tasks];
            updatedTasks[editIndex] = form;
            setTasks(updatedTasks);
            localStorage.setItem("tasks", JSON.stringify(updatedTasks));
            setEditIndex(null);
        }
        else{
            const updatedTasks = [...tasks, form];
            setTasks(updatedTasks);
            localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        }

        setForm({text:"",status:""});
        setError("");
    }

    const handleDelete = (index) => {
        const updatedTasks = tasks.filter((_,i) => i !== index);
        setTasks(updatedTasks);
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    };

    const handleEdit = (index) => {
        setForm(tasks[index]);
        setEditIndex(index);
    };

    if(error) return <h2>{error}</h2>;

  return (
    <>
     <h2>Todo Management</h2>
     <p>Manage your daily tasks efficiently and stay organized</p>

    <form onSubmit={handleSubmit} >
        <input type="text" name="text" value={form.text} onChange={handleChange} placeholder="Enter Todo name" />
        <input type="text" name="status" value={form.status} onChange={handleChange} placeholder="Enter Todo status"/>
        <button>{editIndex !== null ? "Update Task" : "Add Task"}</button>
    </form>

    <table>
        <tr>
            <th>No.</th>
            <th>Task Name</th>
            <th>Task Status</th>
            <th>Action</th>
        </tr>

        {
            tasks.map((t,i)=>(
                <tr key={i}>
                    <td>{i+1}</td>
                    <td>{t.text}</td>
                    <td>{t.status}</td>
                    <td>
                        <button onClick={()=>handleEdit(i)}>Edit</button>
                        <button onClick={()=>handleDelete(i)}>Delete</button>
                    </td>
                </tr>
            ))
        }
    </table>
    </>
  )
}

export default Todoo;
