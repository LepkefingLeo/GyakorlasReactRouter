import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface DataOfPepole {
  id: number;
  Name: string;
  Age: string;
  Email: string;
  Address: string;
  WhereIamWorkAt: string;
}

const User = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<DataOfPepole | null>(null);

  useEffect(() => {
    fetch(`https://retoolapi.dev/sbbwUF/data/${id}`)
      .then(res => res.json())
      .then((data: DataOfPepole) => setUser(data));
  }, [id]);

  if (!user) return <p>Betöltés...</p>;

  return (
    <div>
      <h2>Felhasználó adatai:</h2>
      <p><strong>Név:</strong> {user.Name}</p>
      <p><strong>Életkor:</strong> {user.Age}</p>
      <p><strong>Email:</strong> {user.Email}</p>
      <p><strong>Lakcím:</strong> {user.Address}</p>
      <p><strong>Munkahely:</strong> {user.WhereIamWorkAt}</p>
    </div>
  );
};

export default User;
