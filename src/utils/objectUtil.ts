export const ObjectUtil = {

    cloneObject: <T>(obj: any = {}): T => {
        return JSON.parse(JSON.stringify(obj));
    }
};