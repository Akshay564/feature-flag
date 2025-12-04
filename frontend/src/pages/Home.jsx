import Card from "../Card/Card";
import Feature from "../Feature";

function Home() {
  return (
    <div className="home">
      <h2>Feature Flag Demo</h2>
      <div className="features">
        <Feature name="newDashboard">
          <Card>
            <h3>Dashboard</h3>
          </Card>
        </Feature>
        <Feature name="betaFeature">
          <Card>
            <h3>Beta Features</h3>
          </Card>
        </Feature>
      </div>
    </div>
  );
}

export default Home;
