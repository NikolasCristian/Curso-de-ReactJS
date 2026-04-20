function Input(propos) {
  return (
    <input
      className="w-full p-2 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
        {...propos}
    />
  );
}

export default Input;
