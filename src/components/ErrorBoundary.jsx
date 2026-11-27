import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#171715] text-white flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="w-16 h-16 rounded-2xl bg-[#ae886b]/20 text-[#dfc4ad] flex items-center justify-center mb-4 text-2xl font-bold">
            ⚠️
          </div>
          <h2 className="text-xl font-bold text-white mb-2">
            काहीतरी अडचण आली आहे / कुछ समस्या आई है / Something went wrong
          </h2>
          <p className="text-xs text-[#bcb8af] max-w-md mb-5">
            कृपया पेज रीलोड करा. समस्या कायम राहिल्यास कॅशे साफ करा. / कृपया पेज
            रीलोड करें।
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-full bg-[#dfc4ad] hover:bg-[#ead3be] text-[#171715] font-bold text-xs cursor-pointer shadow-lg transition-all"
          >
            Reload Page / रीलोड करें
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
