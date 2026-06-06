function Card(props) {
  console.log(props);
  return (
    <div>
      <h1> {props.Name} </h1>
      <h2> Price: {props.price} </h2>
    </div>
  );
}
export default Card;
