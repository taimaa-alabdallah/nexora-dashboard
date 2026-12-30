import { Link } from "react-router-dom";

export default function PageNotFound() {
    return (
        <div className="rounded-2xl border border-border bg-white p-8">
            <h2 className="text-2xl font-bold text-foreground mb-10">
                "404 - Page Not Found"
            </h2>
            <Link
                to="/dashboard"
                className="rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
            >
                Go To The Home Page
            </Link>
        </div>
    );
}
