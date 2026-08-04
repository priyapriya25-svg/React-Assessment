function ProfileCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt="profile" className="image" />

      <h2>{props.name}</h2>

      <p>Age : {props.age}</p>

      <p>Role : {props.role}</p>
    </div>
  );
}

export default ProfileCard;