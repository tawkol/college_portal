export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US');
};

export const generateToken = (length) => {
    return [...Array(length)].map(() => Math.random().toString(36)[2]).join('');
};