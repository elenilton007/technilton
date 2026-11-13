# TechNilton

Site de **Elenilton Santos da Silveira**: desenvolvimento de sistemas, automação de processos, análise de dados, suporte de TI e automação industrial.

Endereço: https://elenilton007.github.io/technilton/

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página principal (todo o conteúdo) |
| `app.js` | Menu do celular, diagnóstico, formulário e animação do topo |
| `styles.css` | Estilo gerado pelo Tailwind (não editar à mão) |
| `privacidade.html` | Política de privacidade (LGPD) |
| `favicon.svg`, `og.png` | Ícone e imagem de compartilhamento |
| `dev/` | Configuração para gerar o `styles.css` |

## Editar o site

1. Altere os textos em `index.html`.
2. Se usou uma classe do Tailwind que ainda não existia, gere o CSS de novo:
   ```bash
   cd dev
   npm install
   npm run css
   ```
3. Faça commit e push. O GitHub Pages atualiza o site em cerca de 1 minuto.

## Formulário

O site é estático, sem servidor. O formulário valida os campos e abre o WhatsApp com a mensagem pronta; o envio acontece no WhatsApp. Para receber também por e-mail, é preciso um serviço externo (por exemplo, Formspree) com conta própria.

## Domínio próprio

Para usar `technilton.com.br`: registre o domínio no Registro.br, crie um arquivo `CNAME` com o texto `technilton.com.br`, configure o DNS conforme a documentação do GitHub Pages e troque `https://elenilton007.github.io/technilton/` pelo novo endereço nas tags `canonical` e `og:` do `index.html`.
