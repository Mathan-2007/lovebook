export default function Spinner() {
  return (
    <div style={{
      width: 32,
      height: 32,
      border: "4px solid #E3D7F8",
      borderTopColor: "#7B4DAA",
      borderRadius: "50%",
      animation: "spin 0.6s linear infinite",
      margin: "auto"
    }} />
  );
}
