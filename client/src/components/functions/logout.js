export function createLogout({ socket, setSocket, setId, setUsername }) {
  return async function logout() {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

     
      await fetch(`${backendUrl}/user/logout`, {
        method: 'POST',
        credentials: 'include', 
      });

      if (socket) socket.disconnect();

      setSocket(null);
      setId(null);
      setUsername(null);

    } catch (err) {
      console.error('Logout failed:', err);
    }
  };
}
