import { useEffect, useRef, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import InputUser from "../components/InputUser"
import UserList from "../components/UserList"
import QuantityButton from "../components/QuantityButton"

const Hello = ()=>{

  let msg = 'React Hello Js!!!'

  let seen = 'test'

  let todos = [
    {text: 'testtext111'},
    {text: 'testtext222'},
    {text: 'testtext333'}
  ]

  const [input, setInput] = useState({
    username: 'test',
    email: 'tesEmail'
  })

  const [users, setUsers] = useState([]) 

  const nextId = useRef(0)

  const {username, email} = input

  const onChange = (e) => {
    const {name, value} = e.target
    setInput({
      ...input,
      [name]: value
    })
  }

  const onCreate = () => {
    const user = {
      id:nextId.current,
      username,
      email
    }
    setUsers([...users, user])

    nextId.current ++

    setInput({
    username: '',
    email: ''
    })
  }

    const onUpdate = () => {
    setUsers(
      users.map(user => 
        user.id === input.id ? input : user
      )
    );

    setInput({
      username: '',
      email: ''
    });
  };

  const onRemove = (id) =>{
    setUsers(users.filter(user=>id !== user.id))
  }

  const onSelect = (obj) =>{
    setInput(obj)
  }

  const dataCall = async() => {
    const returnData = await axios.get('https://jsonplaceholder.typicode.com//users')
    setUsers(returnData.data)
  }

  useEffect(()=>{
    dataCall()
  },[])

  return(<>
    <Link to='/test'>Test</Link>
    <h1>Hello React Js!!!</h1>
    <h2>{msg}</h2>
    {seen == 'test1' && <p>true가 보입니다</p>}
    {seen == 'test1' ? <p>false가 보입니다</p> : <p>true가 보입니다</p>}
    {seen == 'test1' ? <p>if가 보입니다</p> 
    :seen == 'test'? <p>else if가 보입니다</p>
    :<p>else가 보입니다</p>}

    <ul>
      {todos.map((todo, idx) =>(
        <li key={idx}>{todo.text}</li>
      ))}
    </ul>

    <button onClick={dataCall}>데이터 호출</button>

    <InputUser 
      input = {input}
      onChange={onChange}
      onCreate={onCreate} 
      onUpdate={onUpdate}
    />


    <ul>
      <UserList 
        users={users} 
        onSelect={onSelect} 
        onRemove={onRemove}
      />
    </ul>

<QuantityButton />

  </>)
}

export default Hello