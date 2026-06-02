import MapView from "../components/MapView";

function HomePage() {
return (
<div className="container mt-4">
<h2>Find Cycling Routes Near You</h2>

<p className="text-muted">
Your cycling companion.
</p>

<MapView />
</div>
);
}

export default HomePage;
