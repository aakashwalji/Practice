import Card from "./Card.jsx";

function ProfileBar() {
  let specs = ["Height: 6'0", "Weight: 85 Kg", "Age: 25"];
  return (
    <div className="profile-bar">
      <Card title="Aakash Walji" description="I am a web developer." specs={specs} className="card"/>
      
    </div>
  );
}

export default ProfileBar;
