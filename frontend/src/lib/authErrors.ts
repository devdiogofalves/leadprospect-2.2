// Traduz as mensagens de erro do Supabase Auth (GoTrue) para português.
export function traduzirErroAuth(msg: string | null | undefined): string {
  if (!msg) return "Ocorreu um erro. Tente novamente.";
  const m = msg.toLowerCase();

  const mapa: Array<[RegExp, string]> = [
    [/invalid login credentials|invalid email or password/, "E-mail ou senha incorretos."],
    [/email not confirmed|email_not_confirmed/, "E-mail não confirmado. Verifique sua caixa de entrada (e o spam)."],
    [/user not found|no user found|conta não encontrada|not found/, "Conta não encontrada."],
    [/already been registered|already exists|email already|já possui uma conta|já está cadastrado/, "Este e-mail já está cadastrado."],
    [/password should be at least|password is too short|mínimo/, "A senha deve ter pelo menos 6 caracteres."],
    [/password is too weak|senha muito fraca/, "A senha é muito fraca. Use letras, números e símbolos."],
    [/new password should be different|senha atual igual/, "A nova senha deve ser diferente da atual."],
    [/token.*expir|invalid_grant|link.*expir|otp.*expir/, "O link expirou ou é inválido. Solicite um novo."],
    [/rate.?limit|too many request|429/, "Muitas tentativas. Aguarde alguns minutos e tente de novo."],
    [/invalid email|email inválido|empty email/, "E-mail inválido."],
    [/unable to validate email|mailer|smtp/, "Não foi possível enviar o e-mail agora. Tente novamente em instantes."],
    [/session.*expired|session_missing|no session/, "Sua sessão expirou. Faça login novamente."],
    [/network|fetch failed|failed to fetch/, "Falha de conexão. Verifique sua internet e tente novamente."],
  ];

  for (const [re, txt] of mapa) {
    if (re.test(m)) return txt;
  }
  // Mensagens que já vêm em pt-BR passam direto
  if (/[áàâãéêíóôõúç]/i.test(msg) && !/[a-z]{6,}\s+[a-z]{6,}/i.test(msg)) return msg;
  return msg;
}
