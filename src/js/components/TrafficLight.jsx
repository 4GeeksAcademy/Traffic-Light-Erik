import React from "react";
import { useState } from "react";
import "../../styles/TrafficLight.css";



//create your first component
const TrafficLight = () => {
	return (
		<div>
			<div className="cable"></div>
			<div className="container">
			<div className="wrapper">
				<div className="btn-container">
					<button className="button red"></button>
					<button className="button yellow"></button>
					<button className="button green"></button>
				</div>
				
			</div>
		</div>
		</div>
		
	);
};

export default TrafficLight;