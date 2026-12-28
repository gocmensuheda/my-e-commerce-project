import { setRoles } from "../clientActions";
import axiosInstance from "../../../api/axiosInstance";
 export const getRoles = () => async (dispatch, getState) => {
    const currentRoles = getState().client.roles;

    if(!currentRoles || currentRoles.length === 0 ) {
        try {
            const response = await axiosInstance.get("/roles");
            dispatch(setRoles(response.data));
        } catch (error) {
            console.error("Roles fetch failed:", error);
        }
    }
 }; 