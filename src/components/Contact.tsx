import { useState } from 'react';
import Section from './Section';
import Rule from './Rule';
const field = 'w-full rounded-none border-0 border-b border-ouro bg-transparent px-0.5 py-2 text-marfim';
export default function Contact() {
  const [n, setN] = useState(''); const [e, setE] = useState(''); const [msg, setMsg] = useState('');
  const send = () => setMsg(!n.trim() || !/^\S+@\S+\.\S+$/.test(e.trim()) ? 'Informe seu nome e um e-mail válido para enviar.' : `Mensagem enviada, ${n.trim()}. Responderemos em breve.`);
  return (
    <Section id="contact">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Rule />
          <h2 className="h2">Contact</h2>
          <p className="max-w-[62ch]">Envie uma mensagem para conversar sobre o projeto, parcerias ou novas coleções.</p>
          <p className="mono !leading-loose">atelier@thegoldenera.example<br />Segunda a sexta, 9h às 18h</p>
        </div>
        <div role="group" aria-label="Formulário de contato">
          <label className="mb-5 block"><span className="mono mb-1.5 block">NOME</span><input className={field} value={n} onChange={x => setN(x.target.value)} autoComplete="name" /></label>
          <label className="mb-5 block"><span className="mono mb-1.5 block">E-MAIL</span><input className={field} type="email" value={e} onChange={x => setE(x.target.value)} autoComplete="email" /></label>
          <label className="mb-5 block"><span className="mono mb-1.5 block">MENSAGEM</span><textarea className={`${field} min-h-28`} /></label>
          <button className="btn" onClick={send}>ENVIAR MENSAGEM</button>
          <p role="status" className="mt-4 min-h-7 italic text-champagne">{msg}</p>
        </div>
      </div>
    </Section>
  );
}
