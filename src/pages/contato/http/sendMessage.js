export default async function sendMessage(previousState, actionPayload) {
  if (!actionPayload) return previousState;

  const name = actionPayload.get("name");
  const email = actionPayload.get("email");
  const message = actionPayload.get("message");

  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  if (!name || !email || !message) {
    return {
      status: 422,
      message: "Seus dados estão incompletos.",
    };
  }

  return {
    status: 200,
    message: "Messagem enviada com sucesso.",
  };
}
