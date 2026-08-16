import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getData, deleteUser, addUser,editUser ,completed} from "./store/toDoSlice";

const api2 = "https://to-dos-api.softclub.tj/images/";

export default function App() {
  const [open, setOpen] = useState(false);
  const [openE, setOpenE] = useState(false);
const [state,setState]=useState({id:null,name:"",description:""})
  const { value, isLoading } = useSelector((state) => state.redux);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getData());
  }, []);

  if (isLoading) {
    return <h1>LOADING....</h1>;
  }

  function addF(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append("Name", e.target["name"].value);
    formData.append("Description", e.target["desc"].value);
    formData.append("images", e.target["file"].files[0]);
    dispatch(addUser(formData));
    setOpen(false);
    e.target.reset();
  }

function editF(e){
  e.preventDefault()
  let obj={
    id:state.id,
    name:e.target["name"].value,
    description:e.target["description"].value
  }
  dispatch(editUser(obj))
  setOpenE(false)
  setState({id:null,name:"",description:""})
  e.target.reset()
}



  return (
    <div>

 <dialog open={openE}>
        <form onSubmit={(e)=>editF(e)}>
          
          <input type="text" name="name" placeholder="Name" defaultValue={state.name}/>
          <input type="text" name="description" placeholder="Description" defaultValue={state.description}/>
          <button type="submit">Save</button>
          <button onClick={() => setOpenE(false)} type="button">
            Cancel
          </button>
        </form>
      </dialog>


      <dialog open={open}>
        <form onSubmit={(e) => addF(e)}>
          <input type="file" multiple name="file" />
          <input type="text" name="name" placeholder="Name" />
          <input type="text" name="desc" placeholder="Description" />
          <button type="submit">Save</button>
          <button onClick={() => setOpen(false)} type="button">
            Cancel
          </button>
        </form>
      </dialog>

      <button onClick={() => setOpen(true)}>+ Add</button>

      <div>
        {value.map((user) => (
          <div key={user.id}>
            <img
              style={{ width: "200px" }}
              src={`${api2}${user.images[0].imageName}`}
              alt=""
            />
            <h1>{user.name}</h1>
            <p>{user.description}</p>
            <button onClick={() => dispatch(deleteUser(user.id))}>
              Delete
            </button>
            <button onClick={()=>{setState({id:user.id,name:user.name,description:user.description} ),setOpenE(true)}}>Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}
