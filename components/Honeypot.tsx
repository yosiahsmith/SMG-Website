export function Honeypot() {
  return (
    <label className="hp" aria-hidden="true">
      <span>Leave this field empty</span>
      <input name="botcheck" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </label>
  );
}
