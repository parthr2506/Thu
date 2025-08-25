import { createContext } from 'react';
export const UserContext = createContext();

const UserProvider = (children: boolean) => {

    const user = { name: 'pr', id: 1 };

    return (
        <UserContext.Provider value={user}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;