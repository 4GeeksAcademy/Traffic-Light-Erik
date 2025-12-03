import React from "react";
import { useState } from "react";
import "../../styles/TrafficLight.css";



//create your first component
const TrafficLight = () => {

	const [light, setLight] = useState("")

	return (
		<div className="traffic-light">
			<div className="cable"></div>
			<div className="container">
			<div className="wrapper">
				<div className="btn-container">
					<button 
						className={`red button ${light == "red" ? "redActive" : ""}`}
						onClick={() => {
							setLight("red");
						}}
					>	
					</button>
					<button 
						className={`yellow button ${light == "yellow" ? "yellowActive" : ""}`}
						onClick={() => {
							setLight("yellow");
						}}
					>
					</button>
					<button 
						className={`green button ${light == "green" ? "greenActive" : ""}`}
						onClick={() => {
							setLight("green");
						}}
					>
					</button>
				</div>
				
			</div>
		</div>

		<button 
			className="alternate"
			onClick={() => {
				if (light == "green") setLight("yellow")
				if (light == "yellow") setLight("red")
				if (light == "red") setLight("green")
			}}
		>Alternate!
		</button>
		</div>
		
	);
};

export default TrafficLight;