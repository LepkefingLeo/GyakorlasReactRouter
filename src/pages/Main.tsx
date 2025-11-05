import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface User {
  id: number;
  Name: string;
  Age: string;
  Email: string;
  Address: string;
  WhereIamWorkAt: string;
}

const Main = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("https://retoolapi.dev/sbbwUF/data")
      .then(res => res.json())
      .then((data: User[]) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Felhasználók</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>Név</th>
            <th>Életkor</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td><Link to={`/user/${user.id}`}>{user.Name}</Link></td>
              <td>{user.Age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Main;
