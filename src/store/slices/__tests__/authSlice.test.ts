import authReducer, { signupSuccess, signupRequest, signupFailure, logout } from '../authSlice';

describe('authSlice', () => {
  const initialState = {
    isAuthenticated: false,
    loading: false,
    signupLoading: false,
    error: null,
  };

  describe('signupSuccess', () => {
    it('should set isAuthenticated to true and clear signupLoading', () => {
      const state = { ...initialState, signupLoading: true };
      const action = signupSuccess();
      const newState = authReducer(state, action);

      expect(newState.isAuthenticated).toBe(true);
      expect(newState.signupLoading).toBe(false);
      expect(newState.error).toBeNull();
    });
  });

  describe('signupRequest', () => {
    it('should set signupLoading to true and clear error', () => {
      const state = { ...initialState, error: 'Some error' };
      const action = signupRequest();
      const newState = authReducer(state, action);

      expect(newState.signupLoading).toBe(true);
      expect(newState.error).toBeNull();
    });
  });

  describe('signupFailure', () => {
    it('should set signupLoading to false and set error', () => {
      const state = { ...initialState, signupLoading: true };
      const errorMessage = 'Signup failed';
      const action = signupFailure(errorMessage);
      const newState = authReducer(state, action);

      expect(newState.signupLoading).toBe(false);
      expect(newState.error).toBe(errorMessage);
    });
  });

  describe('logout', () => {
    it('should set isAuthenticated to false and clear error', () => {
      const state = { ...initialState, isAuthenticated: true, error: 'Some error' };
      const action = logout();
      const newState = authReducer(state, action);

      expect(newState.isAuthenticated).toBe(false);
      expect(newState.error).toBeNull();
    });
  });
}); 