type User = {
    credentials: {
        username: string;
        password: string;
    };
    profile: {
        firstName: string;
        lastName: string;
        postalCode: string;
    };
}

export const user: User = {
    credentials: {
        username: 'standard_user',
        password: 'secret_sauce',
    },
    profile: {
        firstName: 'John',
        lastName: 'Doe',
        postalCode: '12345'
    }
};
