import React, { useState } from "react";

function Alert() {
    const [isOpen, setIsOpen] = useState(false);

    const alertInfo = {
        title: "Hi",
        type: "success",
        // autoclose
    };

    const alertColor = {
        success: "bg-green-100 border-green-500 text-green-800",
        error: "bg-red-100 border-red-500 text-red-800",
        warning: "bg-yellow-100 border-yellow-500 text-yellow-900",
    };

    const handleAlert = () => {
        setIsOpen(true);
    };

    const closeAlert = () => {
        setIsOpen(false);
    };

    return (
        <div className="p-6">
            <button
                onClick={handleAlert}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
            >
                Click Me
            </button>

            {isOpen && (
                <div className={`fixed top-5 right-5 min-w-[250px] p-4 rounded-lg shadow-lg border-l-4 animate-slide-in flex items-center justify-between ${alertColor[alertInfo.type]}`}>
                    <div className="font-semibold text-lg">{alertInfo.title}</div>

                    <button
                        onClick={closeAlert}
                        className="ml-4 text-sm px-2 py-1 hover:bg-black/10 rounded transition"
                    >
                        ✕
                    </button>
                </div>


            )}
        </div>
    );
}

export default Alert;
