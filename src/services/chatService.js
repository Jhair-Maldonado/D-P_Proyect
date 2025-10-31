// Simular servicio de chat
export const sendMessage = async (message) => {
  // Simular envío de mensaje
  console.log("Enviando mensaje:", message);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Date.now(),
        text: "Gracias por tu mensaje. Un agente te responderá pronto.",
        sender: "bot",
        timestamp: new Date(),
      });
    }, 1000);
  });
};

export const getChatHistory = async () => {
  // Simular obtener historial de chat
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, text: "¡Hola! ¿En qué puedo ayudarte?", sender: "bot", timestamp: new Date() },
      ]);
    }, 500);
  });
};
