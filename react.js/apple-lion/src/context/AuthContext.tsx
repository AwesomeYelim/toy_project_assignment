import { createContext, useState, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import clayful from "clayful/client-js";
interface AuthContextValue {
  isAuth: boolean;
  isAuthenticated: () => void;
  signOut: () => void;
}

// 기본값은 원래처럼 undefined 다. Provider 안에서만 쓰인다.
export const AuthContext = createContext<AuthContextValue>(undefined!);

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(false);

  const isAuthenticated = () => {
    let Customer = clayful.Customer;
    let options = {
      customer: localStorage.getItem("accessToken"),
    };

    Customer.isAuthenticated(options, function (err, result) {
      if (err) {
        // Error case
        console.log(err.code);
        setIsAuth(false);
        return;
      }

      let data = result.data;

      if (data.authenticated) {
        setIsAuth(true);
      } else {
        setIsAuth(false);
      }
    });
  };

  const signOut = () => {
    setIsAuth(false);
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  const AuthContextData: AuthContextValue = {
    isAuth,
    isAuthenticated,
    signOut,
  };
  return (
    <AuthContext.Provider value={AuthContextData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
