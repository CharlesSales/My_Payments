export function parseData(dataString) {
  const hoje = new Date();

  if (!dataString || dataString === "hoje") {
    return hoje;
  }

  if (dataString === "ontem") {
    const ontem = new Date();
    ontem.setDate(hoje.getDate() - 1);
    return ontem;
  }

  if (dataString.includes("/")) {
    const [dia, mes, ano] = dataString.split("/");
    return new Date(`${ano}-${mes}-${dia}`);
  }

  return hoje;
}