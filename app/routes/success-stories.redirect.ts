import { redirect } from "react-router";

// The page moved from /success-stories to /our-clients. Old links and search results still arrive here.
export function loader() {
	return redirect("/our-clients", 301);
}
