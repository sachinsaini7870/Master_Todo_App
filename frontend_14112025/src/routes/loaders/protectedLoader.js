// frontend_14112025\src\routes\loaders\protectedLoader.js
import { redirect } from "react-router-dom";
import { isTokenExpired } from "../../utils/jwt";

export async function protectedLoader() {
    const token = localStorage.getItem("token");

    // No token → logout
    if (!token) {
        return redirect("/auth/login");
    }

    // Token exists → check expiry
    if (isTokenExpired(token)) {
        localStorage.removeItem("token");
        localStorage.clear();

        return redirect("/");
    }

    // Token valid → continue
    return null;
}

