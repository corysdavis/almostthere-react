function TextField({ value, onChange, error }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Event name"
        value={value}
        onChange={onChange}
        maxLength={40}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default TextField;
