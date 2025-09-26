import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Sikemas from "../projects/sikemas/Sikemas";
import { Labrent } from "../projects/labrent/Labrent";

export const router = createBrowserRouter([
	{
		path 	: '/',
		element : <App/> 
	},
	
	{
		path 	: '/project',
		children : [
			// SIKEMAS
			{
				path 	: 'sikemas',
				element : <Sikemas/>
			},
			// LABRENT
			{
				path 	: 'labrent',
				element : <Labrent/>
			},
		]
	},


])