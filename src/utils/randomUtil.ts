const randomColorObj: any = {};

export const RandomUtil = {

    randomString: (length = 8): string => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    },

    generateRandomColor: (str: string = RandomUtil.randomString()): string => {
        if (randomColorObj[str]) return randomColorObj[str];
        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        randomColorObj[str] = randomColor;
        return randomColor;
    },
}