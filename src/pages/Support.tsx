export default function Support() {
  return (
    <div>
      <h2>Support / Segítségkérés</h2>
      <form className="support-form">
        <div>
          <label>Email:</label><br />
          <input type="email" placeholder="pl. valaki@email.hu" required />
        </div>
        <div>
          <label>Üzenet:</label><br />
          <textarea rows={5} cols={40} placeholder="Ide írd a kérdésed..." />
        </div>
        <button type="button">Küldés</button>
      </form>
    </div>
  );
}
