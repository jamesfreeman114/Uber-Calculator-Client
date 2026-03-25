import { Form } from "../Design/Form";
import { useNavigate } from "react-router-dom";

export const Homepage = () => {

    const navigate = useNavigate();

    // Placeholder for inputs and totals, to be replaced with state management and calculations later on.
    
    const inputs = [
        "Fare",
        "Promotions",
        "Tips",
        "Mileage",
        "Gas Price",
        "MPG",
        "Hours",
        "Rides"
    ];

    const handleClick = () => { 
        navigate("/totals");
    };


    return (

    <Form />

    
    // <section className="container">
    //   <h1 className="header">Uber Calculator</h1>
    //     <span className="my-text">
    //         {inputs.map((input) => (
    //             <Input key={input} name={input} />
    //         ))}

    //         <button 
    //             className="my-button"
    //             onClick={handleClick}>Calculate
    //         </button>
    //     </span>
    // </section>
  );
};
