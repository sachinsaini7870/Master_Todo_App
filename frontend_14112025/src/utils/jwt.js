export function isTokenExpired(token) {
    if (!token) return true;

    try {
        // JWT structure: header.payload.signature
        const payload = JSON.parse(atob(token.split(".")[1]));
        const exp = payload.exp;

        if (!exp) return true;

        // Convert to ms
        const expiryDate = exp * 1000;

        return Date.now() > expiryDate;

    } catch (err) {
        console.error("Invalid token:", err);
        return true; // treat invalid tokens as expired
    }
}
