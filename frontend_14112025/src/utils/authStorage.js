export const authStorage = {
    getToken: () => localStorage.getItem("token"),
    setToken: (t) => localStorage.setItem("token", t),
    removeToken: () => localStorage.removeItem("token"),
    removeAll: () => localStorage.clear(),

    getUser: () => localStorage.getItem("user") || "null",
    setUser: (u) => localStorage.setItem("user", u),
    removeUser: () => localStorage.removeItem("user"),

    getEmail: () => localStorage.getItem("email") || "null",
    setEmail: (u) => localStorage.setItem("email", u),
    removeEmail: () => localStorage.removeItem("email"),
};
