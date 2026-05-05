import { useEffect , useState } from "react";
function FetchData() {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(result => setData(result));
    }, []);
    return (
        <div>
            {data.map(user => (
                <div key={user.id}>
                    <h3>{"name: " + user.name}</h3>
                    <p>{ "website: " + user.website }</p>
                </div>
             ))}
        </div>
    );
}
export default FetchData;