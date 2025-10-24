const InputUser = ({input, onChange, onCreate, onUpdate}) => {

  const {username, email} = input
  return (<>
    <p>
      username : <input type="text" name="username" value={username} onChange={onChange}/> <br/>
      email : <input type="text" name="email" value={email} onChange={onChange}/> <br/>
      <button onClick={onCreate}>등록</button>
      <button onClick={onUpdate}>수정</button>
    </p>
  </>)
}

export default InputUser