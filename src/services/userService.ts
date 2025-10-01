import { API_CONFIG } from "@/config/endpoints";
import { apiService, authService } from "@/services";
import { User } from "@/types";

class UserService {

    async fetchUserDetails(userIds: number[]): Promise<User[]> {
        try {
            const userDetails = await Promise.all(userIds.map(async (userId) => {
                return await authService.getUserById(userId);
            }));
            return userDetails.filter((user): user is User => user !== undefined);
        } catch (error) {
            console.error('Error fetching user details:', error);
            return [];
        }
    }

    async fetchMySavings(): Promise<any> {
        try {
            const response = await apiService.get(API_CONFIG.ENDPOINTS.USER.MY_SAVINGS, {}, { loader: false });
            return response;
        } catch (error) {
            console.error('Error fetching my savings:', error);
            return 0;
        }
    }
}

export const userService = new UserService();