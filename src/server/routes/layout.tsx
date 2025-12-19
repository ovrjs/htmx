import { Render, type JSX } from "ovr";
import * as script from "client:script";
import * as style from "client:style";

export const Layout = (props: { children: JSX.Element }) => {
	return (
		<html lang="en">
			<head>
				<meta charset="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<link rel="icon" type="image/svg+xml" href="/circle.svg" />
				{Render.html(script.tags + style.tags)}
				<title>htmx</title>
			</head>
			<body>{props.children}</body>
		</html>
	);
};
