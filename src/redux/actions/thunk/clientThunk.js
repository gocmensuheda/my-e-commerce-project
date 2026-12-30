import { setRoles } from "../clientActions";
import { toast } from "react-toastify";
import axiosInstance from "../../../api/axiosInstance";
import { setUser } from "../clientActions";

export const getRoles = () => async (dispatch, getState) => {
    const currentRoles = getState().client.roles;

    if (!currentRoles || currentRoles.length === 0) {
        try {
            const response = await axiosInstance.get("/roles");
            dispatch(setRoles(response.data));
        } catch (error) {
            console.error("Roles fetch failed:", error);
        }
    }
};

export const loginUser = (credantials, rememberMe, onSuccess) => async (dispatch) => {
    try {
        const response = await axiosInstance.post("/login", credantials);
        const { token, ...user } = response.data;

        dispatch(setUser(user));

        if (rememberMe && token) {
            localStorage.setItem("token", token);
        }

        if(typeof onSuccess === "function"){
            onSuccess();
        }
    } catch(error) {
        const message = error.response?.data?.message || "Giriş başarısız. Bilgilerini kontrol et.";
        toast.error(message);

    }

}