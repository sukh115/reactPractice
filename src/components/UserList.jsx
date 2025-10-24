function User({user, onSelect, onRemove}) {
  return (<>
      <li key={user.id}>
        <span onClick={()=> onSelect(user)}>{user.username} : {user.email} </span>
        <button onClick={()=>onRemove(user.id)}>삭제</button>
      </li>
  </>)
}

const UserList = ({users, onSelect, onRemove}) => {
  return (<>
    {users.map((user) =>(
          <User
            user = {user}
            onSelect = {onSelect}
            onRemove = {onRemove}
          />
        ))}
  </>)
}
export default UserList