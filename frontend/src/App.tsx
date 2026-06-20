import {
  useEffect,
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from "react";
import Input from "./components/shared/Input";

// interface ObjInterface {
//   name: string;
//   age: number;
//   salary: number;
// }

interface ApiInterface {
  username: string;
  email: string;
}

const App = () => {
  const [api, setApi] = useState([]);
  const [inputVal, setInputVal] = useState({
    name: "",
    age: "",
  });
  // let username = "amit";
  // username = 45;

  // const obj:ObjInterface = {
  //   name: "rahul",
  //   age: 69,
  //   salary: 5000,
  // };

  // console.log(obj);

  // console.log(inputVal);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputVal({ ...inputVal, [name]: value });
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(inputVal);
  };

  const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
    setApi(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-8xl">hello browser: </h1>
      <Input type="text" placeholder="enter your name..." name="name" />
      <Input name="age" placeholder="enter age" type="number" />
      <Input type="number" name="name" />
      <Input />
      <Input />

      {api.map((item: ApiInterface, index) => (
        <p key={index}>{item.username}</p>
      ))}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="name"
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          type="text"
          name="age"
          placeholder="age"
          onChange={handleChange}
        />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;
