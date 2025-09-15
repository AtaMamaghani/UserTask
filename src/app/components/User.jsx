export default function User({ gender, name }) {
  return (
    <div className="">
      <p>
        Name:{name.first} {name.last}
      </p>
      <p>Gender:{gender}</p>
    </div>
  );
}
