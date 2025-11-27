import React, { createContext, useCallback, useReducer } from "react";
import apiService from "../services/apiService";

export const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem("token"),
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_START":
    case "REGISTER_START":
      return { ...state, loading: true, error: null };

    case "LOGIN_SUCCESS":
    case "REGISTER_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case "LOGIN_ERROR":
    case "REGISTER_ERROR":
      return { ...state, error: action.payload, loading: false };

    case "LOGOUT":
      return { ...initialState, isAuthenticated: false };

    case "SET_USER":
      return { ...state, user: action.payload };

    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = useCallback(async (email, password) => {
    dispatch({ type: "LOGIN_START" });
    try {
      const response = await apiService.login(email, password);
      apiService.setToken(response.token);
      dispatch({
        type: "LOGIN_SUCCESS",
        payload: response,
      });
      return response;
    } catch (error) {
      dispatch({ type: "LOGIN_ERROR", payload: error.message });
      throw error;
    }
  }, []);

  const register = useCallback(
    async (name, email, password, confirmPassword) => {
      dispatch({ type: "REGISTER_START" });
      try {
        const response = await apiService.register(
          name,
          email,
          password,
          confirmPassword
        );
        apiService.setToken(response.token);
        dispatch({
          type: "REGISTER_SUCCESS",
          payload: response,
        });
        return response;
      } catch (error) {
        dispatch({ type: "REGISTER_ERROR", payload: error.message });
        throw error;
      }
    },
    []
  );

  const logout = useCallback(() => {
    apiService.logout();
    dispatch({ type: "LOGOUT" });
  }, []);

  const value = {
    ...state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
