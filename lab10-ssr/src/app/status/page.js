export default function StatusPage() {
  const serverTime = new Date().toLocaleString();

  return (
    <div>
      <h1>System Status</h1>
      <p>Server Time: {serverTime}</p>
    </div>
  );
}