export default function ListToggle({ isOpen, setToggle }) {
  return (
    <span className="toggle" onClick={() => setToggle()}>
      {isOpen ? "-" : "+"}
    </span>
  );
}
