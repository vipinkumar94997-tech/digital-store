interface InputInterface {
  name?: string;
  placeholder?: string;
  type?: string;
}

const Input = ({
  type = "text",
  placeholder = "default",
  name,
}: InputInterface) => {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className="border border-amber-400 py-2 px-3 rounded outline-0 w-full"
    />
  );
};

export default Input;
