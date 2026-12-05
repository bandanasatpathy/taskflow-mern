import axios from "axios";

export function handleUnauthorized(status, authorization, redirect = () => window.location.assign("/login")) {
    const token = localStorage.getItem("token");
    if (status !== 401 || !token || authorization !== `Bearer ${token}`) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    redirect();
}

export function installSessionInterceptor() {
    axios.interceptors.response.use(
        (response) => response,
        (error) => {
            handleUnauthorized(error.response?.status, error.config?.headers?.Authorization);
            return Promise.reject(error);
        }
    );
}

export async function authenticatedFetch(url, options) {
    const response = await fetch(url, options);
    handleUnauthorized(response.status, options?.headers?.Authorization);
    return response;
}
