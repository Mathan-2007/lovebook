import Spinner from "./Spinner";

export default function PageLoader() {
  return (
    <div style={{
      height: "70vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <Spinner />
    </div>
  );
}
