import { redirect } from "react-router";

// The page moved from /mountain-guide-services to /salesforce-consulting. Old links and search results still arrive here.
export function loader() {
	return redirect("/salesforce-consulting", 301);
}
