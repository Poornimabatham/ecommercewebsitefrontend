import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();
/* The AuthContext is a React context that is created using the createContext function. The useAuth
  hook is defined to provide access to the context value using the useContext hook.*/
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('name');
    return token ? { token, name } : null;
  });
/*The AuthProvider component is a higher-order component that wraps its children with the AuthContext.Provider component. It initializes the user state by checking for a token and name in localStorage. It also provides the 
login and logout functions to update the user state.To use the AuthContext, you need to wrap your application or a specific part of it with the AuthProvider component.This makes the user, login, and logoutvalues available to any component that consumes the context using the useAuthhook.By using the AuthContext, you can manage the authentication state and functions in a centralized way, making it easier to share and update the authentication - related data across different components in your application.*/
  
  const login = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('name', data.name);
    setUser(data);
  };
  /*By storing the token and name in the localStorage, the login function ensures that the user remains authenticated even after refreshing the page or navigating to different parts of the application.The user state is updated with the relevant information, allowing components to access the user's authentication status and perform actions accordingly.

Overall, the login function is an essential part of the authentication process, as it allows the application to remember the user's authentication state and provide a seamless user experience.*/

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
    /*The value prop of the <AuthContext.Provider> component is set to an object containing the user, login, and logout values. This means that any component that consumes the AuthContext using the useAuth hook will have access to these values.

The {children} prop is a special prop in React that allows you to pass any number of child components or elements to the <AuthContext.Provider> component. This is useful when you want to wrap multiple components or elements with the context provider.

So, in summary, the <AuthContext.Provider> component is wrapping the children prop, which represents the content that should be wrapped by the provider. This content can be any number of child components or elements. The value prop is used to provide the user, login, and logout values to the consuming components.*/
  );
};

export const useAuth = () => useContext(AuthContext);

// The AuthContext file is a React context that provides authentication-related data and functions to its consumers.