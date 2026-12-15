function Button({ children, onClick }) {
  return <button onClick={onClick}>{children}</button>;
}

//export button so other components can use it
export default Button;
