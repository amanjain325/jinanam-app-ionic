import { storageService } from "@/services";

export const DynamicParamsUtil = {
    replaceDynamicParams: (str: string) => {
        if (!str) return str;

        // For demo/testing, using hardcoded orgDetails:
        const params = {
            orgDetails: storageService.getOrganizationDetails()
        };

        // Match patterns like {orgDetails.name} or {orgDetails.id}
        const regex = /{([^}]+)}/g;

        return str.replace(regex, (_, match) => {
            try {
                // Split "orgDetails.name" into ['orgDetails', 'name']
                const path = match.split(".");
                let value: any = params;

                for (const key of path) {
                    value = value?.[key];
                }

                return value !== undefined ? value : `{${match}}`;
            } catch (e) {
                return `{${match}}`; // return original if error
            }
        });
    }
};