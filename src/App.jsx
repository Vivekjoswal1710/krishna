// import React from "react";
// // function App() {
// //   const products = [
// //     { id: 1, name: "Laptop" },
// //     { id: 2, name: "Mobile" }
// //   ];

// //   return (
// //     <div>
// //       <h1>Product List</h1>

// //       {products.map((item) => (
// //         <h2 key={item.id}>{item.name}</h2>
// //       ))}
// //     </div>
// //   );
// // }

// // export default App;


// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCount((prev) => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <h1>{count}</h1>
//   );
// }



// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCount((prev) => (prev >= 20 ? 0 : prev + 2));
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return <h1>{count}</h1>;
// }

// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCount((prev) => {
//         if (prev >= 5) {
//           return prev; // Stay at 20
//         }
//         return prev + 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return <h1>{count}</h1>;
// }

// import { useState, useRef } from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);
//   const timerRef = useRef(null);

//   const startTimer = () => {
//     if (timerRef.current) return;

//     timerRef.current = setInterval(() => {
//       setCount((prev) => prev + 1);
//     }, 1000);
//   };

//   const stopTimer = () => {
//     clearInterval(timerRef.current);
//     timerRef.current = null;
//   };

//   const resetTimer = () => {
//     stopTimer();
//     setCount(0);
//   };

//   return (
//     <div className="container">
//       <h1 className="counter">{count}</h1>

//       <div className="btn-group">
//         <button className="start-btn" onClick={startTimer}>
//           ▶ Start
//         </button>

//         <button className="stop-btn" onClick={stopTimer}>
//           ⏸ Stop
//         </button>

//         <button className="reset-btn" onClick={resetTimer}>
//           🔄 Reset
//         </button>
//       </div>
//     </div>
//   );
// }








// import { useRef } from "react";

// function App() {
//   const inputRef = useRef();

//   const focusInput = () => {
//     inputRef.current	  };

//   return (
//     <>
// //       <input ref={inputRef} />
// //       <button onClick={focusInput}>Focus</button>
// //     </>
// //   );
// }
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link
// } from "react-router-dom";

// function Home() {
//   return <h1>Home Page</h1>;
// }

// function About() {
//   return <h1>About Page</h1>;
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <nav>
//         <Link to="/">Home</Link> |{" "}
//         <Link to="/about">About</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


// import axios from "axios";
// import { useState, useEffect } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/users")
//       .then((res) => setUsers(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <div>
//       <h1>Users</h1>

//       {users.map((user) => (
//         <h2 key={user.id}>{user.name}</h2>
//       ))}
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import axios from "axios";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/users")
//       .then((res) => {
//         setUsers(res.data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(true));
//   }, []);

//   if (loading) return <h1>Loading...</h1>;

//   return (
//     <div>
//       {users.map((user) => (
//         <div key={user.id}>
//           <h2>{user.name}</h2>
//           <p>{user.email}</p>
//            <p> "         hello    "</p> 
//           <h1 style={{ color: "red" }}>Hello</h1>
//         </div>
//       ))}
//     </div>
//   );
// }
// import React from "react";

// function App() {
//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <div className="p-6 bg-white rounded-xl shadow-md">
//         <h1 className="text-2xl font-bold">Vivek</h1>
//         <p className="text-gray-500">React Developer</p>
//       </div>
//     </div>
//   );
// }





// export default App;



import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running) {
      timer = setInterval(() => {
        setCount((prev) => prev +1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [running]);

  return (
    <div className="container">
      <h1>React Timer</h1>

      <h2>{count}</h2>

      <div className="buttons">
        <button className="start" onClick={() => setRunning(true)}>
          Start
        </button>

        <button className="stop" onClick={() => setRunning(false)}>
          Stop
        </button>

        <button
          className="reset"
          onClick={() => {
            setRunning(false);
            setCount(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;

// import React from "react";
// import Button from "./Button";

// function App() {
//   return (
//     <div>
//       <h1>React Testing Demo</h1>
//       <Button />
//     </div>
//   );
// }

// export default App;

