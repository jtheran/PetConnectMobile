export const useApiClient = () => {
  const getPosts = async () => [
    { id: 1, author: "Max", text: "Paseando por el parque 🐾" },
    { id: 2, author: "Luna", text: "Hora de comer 😋" },
  ];

  const getProfile = async (userId: string) => ({
    id: userId,
    name: "Max",
    bio: "Amante de los paseos y las croquetas 🐶",
  });

  const login = async (email: string, password: string) => {
    if (email === "demo@petconnect.com" && password === "123456") {
      return { token: "demo-token", userId: "1" };
    }
    throw new Error("Credenciales inválidas");
  };

  return { getPosts, getProfile, login };
};
