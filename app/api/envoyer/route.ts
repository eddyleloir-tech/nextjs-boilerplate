import { Resend } from "resend";

export async function POST(request: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { to, mois, nb_visites, nb_promenades, commentaire } = await request.json();

  const { error } = await resend.emails.send({
    from: "Rapport <onboarding@resend.dev>",
    to,
    subject: `Votre bilan du mois : ${mois}`,
    html: `<h2>Bilan du mois : ${mois}</h2>
<p>Visites : ${nb_visites}</p>
<p>Promenades : ${nb_promenades}</p>
<p>${commentaire ?? ""}</p>`,
  });

  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true });
}
