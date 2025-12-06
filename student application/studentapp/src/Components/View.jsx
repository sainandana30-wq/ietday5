import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const View = () => {
    var [student, setStudent] = useState([])
    var navigate=useNavigate()
    axios.get("http://localhost:3004/view")
        .then((res) => {
            console.log(res.data)
            setStudent(res.data)
        })
    
    const handledelete = (id) => {
        console.log(id)
        axios.delete("http://localhost:3004/remove/" + id)
            .then((res) => {
            alert(res.data)
        })
    } 
    const handleupdate = (val) => {
        navigate("/add", { state: { val } })
    }
  return (
      <div>
          <br /><br /><br />
          <TableContainer>
          <Table>
              <TableHead>
                  <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Age</TableCell>
                      <TableCell>Department</TableCell>
                      < TableCell>Year</TableCell>
                  </TableRow>
              </TableHead>
              <TableBody>
                      {student.map((val) => {
                          return(
                          <TableRow>
                              <TableCell>{ val.name }</TableCell>
                              <TableCell>{ val.age }</TableCell>
                              <TableCell>{ val.department }</TableCell>
                                  <TableCell>{val.year}</TableCell>
                                  <Button onClick={() => { handledelete(val._id) }}>Delete</Button>
                                  <Button onClick={() => { handleupdate(val) }}>Update</Button>

                                  </TableRow>
                      )
                      })}
              </TableBody>
          </Table>
      </TableContainer>
      </div>
  )
}

export default View