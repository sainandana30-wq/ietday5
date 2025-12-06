import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var [data, setdata] = useState({ name: "", age: "", department: "", year: "" })
  var navigate = useNavigate()
  var location = useLocation()
  console.log(location.state)
  
  const handleinput = ((e) => {
    setdata({ ...data, [e.target.name]: e.target.value })
  })

  const handleadd = () => {
    if (location.state != null) {
      //update
      axios.put("http://localhost:3004/edit/" + location.state.val._id, data)
        .then((res) => {
          alert(res.data)
          navigate("/")
        })
    }
    else {
      //add

    
      axios.post("http://localhost:3004/add", data)
        .then((res) => {
          alert(res.data)
          navigate("/")
        })
    }
  }
  useEffect(() => {
    if (location.state != null)
    {
      setdata({...data,
        name:location.state.val.name,
        age:location.state.val.age,
        department:location.state.val.department,
        year:location.state.val.year,

      })
      }
  },[])
  return (
    <div><br></br> <h2>STUDENT SIGN UP</h2>
      <br /><br /><TextField label="Name" variant="outlined"
      name="name" value={data.name} onChange={handleinput}/>
      <br /><br />
      <TextField label="Age" varient="outlined"
      name="age" value={data.age} onChange={handleinput}/>
      <br /><br />
      <TextField label="Department" varient="outlined"
        name="department" value={data.department} onChange={handleinput}/>
      <br /><br />
      <TextField label="Year" varient="outlined"
      name="year" value={data.year} onChange={handleinput}/>
      <br /><br />
      <Button varient="contained" onClick={()=>{ handleadd(data) }} >add</Button>
    </div>
  )
}

export default Add