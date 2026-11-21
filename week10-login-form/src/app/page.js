import Student from "./student";
import College from "./college";

export default function Home() {
  let collegeDetails = {
    name: "ABC College",
    location: "New York",
    established: 1990,
  };

  return (
    <div>
      <h1>We're using webhooks for login details. I guess.</h1>
      <LoginForm />
    </div>
  );
}
