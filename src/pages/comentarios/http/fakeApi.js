export default async function FakeApi(comment) {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  if (!comment.message || (comment.message && comment.message.length < 5)) {
    throw Error("O comentário deve ter ao menos 5 caracteres.");
  }

  return comment;
}
