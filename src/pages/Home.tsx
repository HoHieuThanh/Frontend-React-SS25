import Header from "../components/Header"

function Home() {
  const userData = localStorage.getItem("currentUser");
  return (
    <div>
      <Header></Header>
      <h2>Home page</h2>
      <p>Emal: {userData}</p>
      </div>
  )
}

export default Home