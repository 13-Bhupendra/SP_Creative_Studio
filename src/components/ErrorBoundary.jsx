import { Component } from "react";
import { LogoMark } from "@/components/LogoMark";

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error) {
        console.error("SP Studio ErrorBoundary:", error);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="grid min-h-screen place-items-center bg-base px-6 text-center">
                    <div>
                        <LogoMark className="mx-auto h-14 w-auto opacity-80" />
                        <h1 className="mt-8 font-display text-3xl font-light">Something went off-frame.</h1>
                        <p className="mt-3 text-sm text-mutd">An unexpected error occurred. A refresh usually fixes it.</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-8 rounded-full bg-acc px-8 py-3 text-sm font-semibold text-base"
                        >
                            Reload
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}
