function Button(props) {
  return (
    <button
      {...props}
      className="bg-slate-400 hover:bg-slate-500 transition-colors text-white p-2 rounded-md"
    >
      {props.children}
    </button>
  );
}

export default Button;
