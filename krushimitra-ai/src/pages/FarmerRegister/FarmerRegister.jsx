import { useState } from "react";
import "./FarmerRegister.css";

function FarmerRegister() {

    const [step, setStep] = useState(1);

    const nextStep = () => {
        setStep(step + 1);
    };

    const prevStep = () => {
        setStep(step - 1);
    };

    return (

        <div className="register-container">

            <div className="register-card">

                <h1>🌾 Farmer Registration</h1>

                <p>Step {step} of 5</p>

                <div className="progress">

                    <div
                        className="progress-bar"
                        style={{ width: `${step * 20}%` }}
                    ></div>

                </div>

                {
                    step === 1 && (

                        <div>

                            <input
                                type="text"
                                placeholder="Full Name"
                            />

                            <input
                                type="text"
                                placeholder="Mobile Number"
                            />

                            <input
                                type="email"
                                placeholder="Email"
                            />

                            <input
                                type="password"
                                placeholder="Password"
                            />

                            <input
                                type="password"
                                placeholder="Confirm Password"
                            />

                            <button onClick={nextStep}>

                                Next →

                            </button>

                        </div>

                    )
                }

                {
                    step === 2 && (

                        <div>

                            <input placeholder="State" />

                            <input placeholder="District" />

                            <input placeholder="Taluka" />

                            <input placeholder="Village" />

                            <input placeholder="Pincode" />

                            <div className="btns">

                                <button onClick={prevStep}>

                                    ← Back

                                </button>

                                <button onClick={nextStep}>

                                    Next →

                                </button>

                            </div>

                        </div>

                    )
                }

            </div>

        </div>

    );

}

export default FarmerRegister;