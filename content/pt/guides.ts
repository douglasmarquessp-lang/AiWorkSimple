/**
 * Portuguese versions of the tool guides, for the owner to read in the panel.
 * They are never shown on the site. Update them together with lib/resources.ts.
 */
export interface PtGuide {
  title: string;
  description: string;
  body: string;
}

export const PT_GUIDES: Record<string, PtGuide> = {
  'ai-writing': {
    title: 'Melhores ferramentas de IA para escrever: uma comparação honesta',
    description:
      'Compara ChatGPT, Claude, Grammarly e Jasper para e-mails, posts e documentos: pontos fortes, limites, planos grátis e para quem é cada uma.',
    body: `
As ferramentas de escrita com IA são melhores nos primeiros 70% de um texto: colocar um rascunho na página, reorganizar um esboço bagunçado ou sugerir três assuntos de e-mail. Os últimos 30% (fatos, julgamento e a sua voz) ainda precisam de você.

As ferramentas abaixo formam dois grupos. Assistentes de uso geral (ChatGPT, Claude) escrevem quase tudo se você der boas instruções. Ferramentas especializadas (Grammarly, Jasper) usam a IA em um trabalho específico, como corrigir textos onde você já escreve ou produzir textos de marketing no estilo da marca.

## 1. ChatGPT (OpenAI)

**Melhor para:** rascunhos em geral, ideias e reescrita. **Plano grátis:** sim.

É o assistente de uso geral mais usado. Faz de respostas de e-mail a esboços de textos longos, e as instruções personalizadas guardam um tom padrão, para você não se repetir toda vez.

- **Pontos fortes:** muito flexível, uma ferramenta para várias tarefas; muitos tutoriais, modelos e integrações; trabalha com arquivos que você envia, como notas ou um relatório anterior.
- **Limites:** o texto pode soar genérico sem orientação clara; pode afirmar fatos errados com confiança, então confira o que importa.
- **Preço:** plano grátis; planos pagos individuais e de equipe, com limites maiores e modelos mais novos.

## 2. Claude (Anthropic)

**Melhor para:** documentos longos, edição cuidadosa e texto natural. **Plano grátis:** sim.

Assistente de uso geral de que muitos escritores gostam para textos longos. Lida bem com materiais extensos, o que ajuda a resumir e editar documentos grandes ou manter a mesma voz em um texto longo.

- **Pontos fortes:** lida bem com documentos longos e instruções detalhadas; o texto costuma precisar de menos edição para soar natural; os projetos guardam material de referência para tarefas repetidas.
- **Limites:** no plano grátis, o limite de uso pode chegar rápido em tarefas longas; como em qualquer IA, fatos e números precisam ser conferidos.
- **Preço:** plano grátis; Pro US$ 20 por mês (US$ 17 no plano anual); Max US$ 100 e Ultra US$ 200 por mês; Team a partir de US$ 25 por pessoa por mês (US$ 20 no plano anual).

## 3. Grammarly (Superhuman)

**Melhor para:** melhorar textos dentro dos aplicativos que você já usa. **Plano grátis:** sim.

Funciona como extensão do navegador e aplicativo de computador, então as sugestões aparecem no e-mail, nos documentos e no chat, sem copiar e colar. Também escreve ou reescreve um parágrafo no próprio lugar.

- **Pontos fortes:** funciona onde você já escreve, quase sem configurar; bom para achar pequenos erros e frases confusas; recursos de equipe ajudam a manter o mesmo estilo.
- **Limites:** menos indicado para criar textos longos do zero; algumas sugestões apagam o estilo pessoal se aceitas sem pensar.
- **Preço:** plano grátis; Pro a partir de US$ 12 por mês; Enterprise sob consulta.

## 4. Jasper (Jasper AI)

**Melhor para:** equipes de marketing que precisam de muitos textos no estilo da marca. **Plano grátis:** só período de teste.

Feito para conteúdo de marketing. Configurações de voz da marca, modelos e fluxos de campanha ajudam equipes a manter textos consistentes em vários canais, em vez de respostas soltas em um chat.

- **Pontos fortes:** voz da marca e guia de estilo; modelos para formatos comuns de marketing; recursos de colaboração.
- **Limites:** custa mais que os assistentes gerais para uso individual; é exagero se você só precisa de ajuda de vez em quando.
- **Preço:** Pro US$ 69 por mês (US$ 59 no plano anual), com teste grátis de 7 dias; Business sob consulta.

## Como escolher

- Se você quer uma ferramenta para várias tarefas, comece pelo plano grátis de um assistente geral (ChatGPT ou Claude) e use por uma semana em trabalho de verdade.
- Se o que mais precisa é escrever melhor no dia a dia, uma ferramenta que funciona dentro dos seus aplicativos (Grammarly) dá menos trabalho.
- Se você cuida do marketing de uma marca, veja se a voz da marca e os recursos de equipe (Jasper) justificam o preço maior.
- Em qualquer caso, tenha um pequeno "resumo de estilo" para colar: público, tom e palavras a evitar. Isso melhora mais o resultado do que trocar de ferramenta.

## Perguntas frequentes

**Texto feito com IA prejudica meu SEO?** Os buscadores dizem que olham se o conteúdo é útil, não como foi produzido. Texto de IA raso e sem edição costuma ir mal porque acrescenta pouco. Use a IA para rascunho e estrutura e acrescente sua experiência, exemplos e conferência dos fatos.

**É seguro colar documentos confidenciais?** Confira antes as configurações de dados e privacidade. Planos para empresas costumam dar garantias melhores, como não usar seus dados para treinamento. Na dúvida, tire nomes, números e outros detalhes sensíveis.

**Preciso de um plano pago?** Para começar, não. Os planos grátis bastam para descobrir o que funciona para você. Assine quando bater no limite com frequência ou precisar de recursos de equipe.
`,
  },

  'ai-productivity': {
    title: 'Melhores ferramentas de IA para produtividade no dia a dia',
    description:
      'Compara Notion AI, Microsoft 365 Copilot, Gemini para Google Workspace e Otter.ai: qual assistente combina com suas notas, reuniões e rotina.',
    body: `
A ferramenta de IA mais útil para produtividade costuma ser a que já vem no programa que você usa todo dia. Um assistente dentro das suas notas, documentos ou e-mail resume, escreve e pesquisa sem você trocar de janela.

Comece perguntando para onde vai o seu tempo de verdade (reuniões, e-mail, procurar informação, escrever relatórios) e escolha a ferramenta que ataca esse ponto.

## 1. Notion AI (Notion)

**Melhor para:** equipes que guardam notas, documentos e manuais no Notion. **Plano grátis:** teste limitado.

Resume páginas, escreve documentos, preenche campos de bancos de dados e responde perguntas usando o que está no seu espaço. Vale mais quando a equipe já registra o trabalho no Notion.

- **Pontos fortes:** responde com base no seu próprio conteúdo; útil para notas de reunião, resumos de projeto e manuais; nenhum aplicativo novo se você já usa o Notion.
- **Limites:** o valor depende de quanto do seu trabalho está no Notion; os resultados são tão bons quanto as páginas que ele consegue pesquisar.
- **Preço:** teste limitado de IA nos planos Free e Plus; a IA está incluída no Business, a US$ 20 por pessoa por mês.

## 2. Microsoft 365 Copilot (Microsoft)

**Melhor para:** empresas que usam Outlook, Word, Excel e Teams. **Plano grátis:** não (alguns recursos em planos para consumidores).

Trabalha nos aplicativos do Microsoft 365: resume reuniões do Teams, escreve respostas no Outlook, cria primeiros rascunhos no Word e ajuda a analisar dados no Excel. A administração é centralizada.

- **Pontos fortes:** integração profunda com os aplicativos e dados do Microsoft 365; resumos de reuniões e e-mails economizam tempo de verdade; segurança e controles para empresas.
- **Limites:** a licença para empresas é um custo extra alto por usuário; funciona melhor com arquivos e permissões bem organizados.
- **Preço:** adicional por usuário para empresas; alguns recursos vêm em certos planos para consumidores.

## 3. Gemini para Google Workspace (Google)

**Melhor para:** equipes que usam Gmail, Docs, Sheets e Meet. **Plano grátis:** incluído em muitos planos do Workspace.

Ajuda a escrever no Docs e no Gmail, resume conversas longas de e-mail, organiza dados no Sheets e toma notas no Meet. Como o Copilot, a maior vantagem é estar dentro do que você já usa.

- **Pontos fortes:** embutido no Gmail, Docs, Sheets e Meet; bons resumos de conversas e documentos; jeito familiar para quem usa o Google.
- **Limites:** os recursos variam por plano e região; menos útil se a equipe trabalha fora das ferramentas do Google.
- **Preço:** disponível nos planos do Workspace para empresas; confira os recursos do seu plano.

## 4. Otter.ai

**Melhor para:** transcrever reuniões e ter notas pesquisáveis. **Plano grátis:** sim (300 minutos por mês).

Entra nas suas chamadas de vídeo, transcreve e gera resumos e tarefas. Funciona nas plataformas de reunião mais comuns, então é boa se a equipe usa mais de uma.

- **Pontos fortes:** funciona com várias plataformas de reunião; transcrições pesquisáveis e resumos automáticos; fácil de compartilhar com quem faltou.
- **Limites:** a precisão cai com áudio ruim ou sotaques fortes; sempre avise os participantes que a reunião está sendo gravada.
- **Preço:** plano grátis; Pro US$ 16,99 por usuário por mês (US$ 8,33 no plano anual); Business US$ 30 (US$ 19,99 no plano anual).

## Como escolher

- Faça um mapa da sua semana: se as reuniões dominam, comece por um assistente de reunião; se os documentos dominam, comece pela IA que já vem neles.
- Prefira o assistente do pacote que você já tem (Microsoft 365 ou Google Workspace) antes de somar um aplicativo novo.
- Teste por duas semanas em um único trabalho, como o relatório semanal, e meça o tempo antes e depois.
- Confira os controles de administração e privacidade antes de levar qualquer coisa para a equipe.

## Perguntas frequentes

**A IA pode mesmo me poupar horas por semana?** Pode poupar bastante tempo em tarefas repetidas, como resumir reuniões ou escrever e-mails de rotina, mas varia muito conforme a função. Meça um trabalho antes e depois, em vez de confiar na propaganda.

**É legal gravar e transcrever reuniões?** As regras mudam por país e estado, e muitas exigem o consentimento de todos. Sempre avise que a reunião está sendo gravada e siga a política da sua empresa.

**Devo usar vários assistentes ao mesmo tempo?** No começo, geralmente não. Cada ferramenta nova traz mais um login, mais custo e mais um lugar para procurar informação. Escolha uma, crie o hábito e só depois some outra para uma falta clara.
`,
  },

  'ai-automation': {
    title: 'Melhores ferramentas de automação com IA: Zapier, Make, n8n e Power Automate',
    description:
      'Compara Zapier, Make, n8n e Microsoft Power Automate para conectar aplicativos e automatizar trabalhos com etapas de IA: facilidade, flexibilidade e custo.',
    body: `
Plataformas de automação conectam os aplicativos que você usa e passam informação entre eles: um formulário enviado vira um contato, um anexo de e-mail vai para uma pasta, um novo interessado gera uma mensagem no Slack. As etapas de IA acrescentam a capacidade de classificar, resumir ou escrever textos dentro desses fluxos.

A escolha principal é entre facilidade de uso, de um lado, e flexibilidade e custo em grande volume, do outro. Ferramentas visuais para iniciantes são rápidas de começar; as mais técnicas dão mais controle e podem sair mais baratas em volumes altos.

## 1. Zapier

**Melhor para:** quem não é técnico e quer a maior cobertura de aplicativos. **Plano grátis:** sim (100 tarefas por mês).

Conecta milhares de aplicativos com fluxos simples de gatilho e ação, chamados Zaps. A IA embutida ajuda a descrever um fluxo em linguagem comum e a somar etapas para resumir ou categorizar dados.

- **Pontos fortes:** biblioteca enorme de integrações; a mais fácil de aprender do grupo; etapas de IA e criação de fluxos em linguagem comum.
- **Limites:** o custo sobe rápido com muitas tarefas; caminhos complexos são mais difíceis que nas ferramentas técnicas.
- **Preço:** plano grátis só com fluxos de dois passos; Professional a partir de US$ 19,99 e Team a partir de US$ 69 por mês, no plano anual.

## 2. Make

**Melhor para:** quem pensa visualmente e monta fluxos de vários passos. **Plano grátis:** sim (1.000 créditos por mês).

O Make (antigo Integromat) usa uma tela visual em que você vê os dados passando entre os passos. Lida bem com caminhos, repetições e transformação de dados, e muitas vezes custa menos que o Zapier em fluxos complexos.

- **Pontos fortes:** construtor visual claro para fluxos complexos; boas ferramentas para organizar e transformar dados; costuma ter bom custo em fluxos de vários passos.
- **Limites:** mais difícil de aprender que o Zapier; menos integrações prontas, embora conexões HTTP cubram muita coisa.
- **Preço:** plano grátis com 1.000 créditos por mês; planos pagos Core, Pro e Teams cobrados por créditos.

## 3. n8n

**Melhor para:** equipes técnicas que querem controle ou hospedagem própria. **Plano grátis:** edição da comunidade, que você mesmo hospeda.

Ferramenta de automação com código aberto para consulta, que você pode hospedar. É popular para criar agentes de IA porque junta um editor visual, blocos de código e integrações flexíveis.

- **Pontos fortes:** hospedagem própria para controlar os dados e gastar menos em volume alto; blocos de código quando o editor visual não basta; bom suporte a IA e agentes.
- **Limites:** com hospedagem própria, as atualizações e o funcionamento são por sua conta; melhor para quem se sente à vontade com conceitos técnicos.
- **Preço:** a edição da comunidade é grátis; na nuvem, Starter 20 euros e Pro 50 euros por mês no plano anual, com teste grátis.

## 4. Power Automate (Microsoft)

**Melhor para:** empresas que já usam o Microsoft 365. **Plano grátis:** incluído em alguns planos do Microsoft 365.

Automatiza trabalhos entre aplicativos da Microsoft, como Outlook, SharePoint, Teams e Excel, e também tarefas no computador. O Copilot ajuda a criar fluxos a partir de uma descrição.

- **Pontos fortes:** encaixe natural com o Microsoft 365 e os controles da empresa; automação de computador para sistemas antigos; talvez já esteja na sua licença.
- **Limites:** conectores e recursos premium complicam o licenciamento; pode parecer pesado para automações pequenas.
- **Preço:** conectores padrão vêm em muitos planos do Microsoft 365; recursos premium são pagos.

## Como escolher

- Escreva um fluxo que você repete toda semana e os aplicativos envolvidos. Veja se cada um tem integração na ferramenta que está avaliando.
- Se você está começando, use o Zapier ou o Make no plano grátis.
- Se lida com dados sensíveis ou espera volume alto, considere o n8n hospedado por você ou a licença da Microsoft que já tem.
- Use IA só onde é preciso julgamento (classificar, resumir). Regras simples são mais baratas e previsíveis.

## Perguntas frequentes

**Preciso saber programar?** Não. Zapier e Make foram feitos para quem não programa. Saber um pouco ajuda nos casos avançados, principalmente no n8n.

**Qual a diferença entre tarefa e operação?** As duas são unidades de cobrança que contam os passos das suas automações. O que conta exatamente muda por plataforma, então estime o volume do mês antes de escolher um plano.

**Automações com IA podem errar?** Sim. A IA pode classificar ou ler dados errado. Mantenha uma revisão humana em tudo o que vai para clientes ou envolve dinheiro, até confiar no fluxo.
`,
  },

  'ai-marketing': {
    title: 'Melhores ferramentas de IA para marketing em equipes pequenas',
    description:
      'Compara HubSpot, Semrush, Copy.ai e Surfer: IA para contatos de clientes, pesquisa de SEO, textos de marketing e otimização de conteúdo, com prós e contras honestos.',
    body: `
Ferramentas de IA para marketing ajudam em pesquisa, planejamento e produção: achar palavras-chave, escrever campanhas, otimizar páginas e personalizar e-mails. Elas não substituem conhecer o seu cliente.

Em equipes pequenas, os melhores resultados costumam vir de juntar uma ferramenta de pesquisa (para decidir o que fazer) com uma de produção (para fazer mais rápido), em vez de comprar um pacote completo logo no primeiro dia.

## 1. HubSpot (Breeze AI)

**Melhor para:** pequenas empresas que querem contatos, e-mail e IA em um só lugar. **Plano grátis:** sim (até 2 usuários).

Junta cadastro de clientes, e-mail marketing e ferramentas de conteúdo, com IA (Breeze) para escrever e-mails, resumir contatos e criar conteúdo. Serve para equipes que querem os dados de marketing em um só sistema.

- **Pontos fortes:** contatos, e-mail e conteúdo em uma plataforma; ferramentas grátis generosas para começar; a IA usa o contexto dos seus contatos.
- **Limites:** recursos avançados ficam nos planos mais caros; pode ser grande demais para quem trabalha sozinho.
- **Preço:** ferramentas grátis para até 2 usuários; planos pagos Starter, Professional e Enterprise. Professional e Enterprise cobram também uma taxa única de implantação.

## 2. Semrush

**Melhor para:** SEO e pesquisa de concorrentes. **Plano grátis:** conta grátis limitada.

Pacote de pesquisa para SEO, anúncios de busca e conteúdo. Mostra em quais palavras os concorrentes aparecem e onde há oportunidade, e tem ferramentas de conteúdo com IA.

- **Pontos fortes:** dados profundos de palavras-chave e concorrentes; auditorias que mostram problemas técnicos de SEO; útil para planejar conteúdo com base em buscas reais.
- **Limites:** caro para uso ocasional; muitos recursos, leva tempo para aprender.
- **Preço:** plano SEO US$ 139 por mês (US$ 117,33 no plano anual); pacotes com busca por IA a partir de US$ 199 por mês.

## 3. Copy.ai

**Melhor para:** produção repetida de textos de vendas e marketing. **Plano grátis:** nenhum anunciado.

Focada em textos de marketing e vendas, com fluxos que transformam um material (página de produto, lista de contatos) em outro (variações de anúncio, e-mails de abordagem) de forma repetível.

- **Pontos fortes:** fluxos para tarefas repetidas de marketing e vendas; variações rápidas para anúncios, e-mails e redes sociais.
- **Limites:** o texto ainda precisa de edição; em tarefas simples, faz o mesmo que os assistentes gerais; salto grande de preço do plano Chat para o Growth.
- **Preço:** a página de preços não mostra plano grátis. Chat US$ 29 por mês (US$ 24 no plano anual); Growth a partir de US$ 1.000 por mês.

## 4. Surfer

**Melhor para:** otimizar artigos para buscas específicas. **Plano grátis:** só período de teste.

Analisa as páginas mais bem colocadas em uma busca e orienta sobre assuntos, estrutura e termos a cobrir. Funciona bem como lista de conferência para quem já conhece o tema.

- **Pontos fortes:** orientações de conteúdo e notas claras; integra com ferramentas de escrita comuns; ajuda a cobrir bem um assunto.
- **Limites:** correr atrás da nota pode deixar o texto inchado; não tem plano grátis permanente.
- **Preço:** planos pagos, com teste grátis para contas novas; veja o preço atual no site.

## Como escolher

- Descubra o que trava o seu crescimento hoje: não saber o que criar (pesquisa), não ter tempo de criar (produção) ou não dar retorno aos interessados (contatos).
- Comece pelo grátis: as ferramentas do HubSpot e a conta limitada do Semrush bastam para saber se você precisa de mais.
- Trate o texto de IA como primeiro rascunho. A sua oferta, as provas e o que você sabe do cliente é que fazem o marketing funcionar.
- Evite comprar ferramentas repetidas. Um assistente geral mais uma ferramenta especializada cobre quase tudo em uma equipe pequena.

## Perguntas frequentes

**A IA pode escrever meus anúncios e páginas de venda?** Pode gerar bons rascunhos e variações para testar. Confira se cada afirmação é verdadeira e siga as regras de publicidade da plataforma e do seu país.

**Preciso de ferramenta de SEO se estou começando?** Não de imediato. Fontes grátis, como o Google Search Console, levam você longe. As pagas valem quando você publica com frequência e quer priorizar assuntos.

**Conteúdo feito com IA é permitido nas redes sociais?** Em geral sim, mas algumas plataformas exigem aviso em imagens ou vídeos realistas, principalmente em anúncios. Confira a regra atual de cada uma.
`,
  },

  'ai-research': {
    title: 'Melhores ferramentas de IA para pesquisar e resumir informação',
    description:
      'Compara Perplexity, Gemini Notebook, Elicit e Consensus: ferramentas de IA que pesquisam, citam fontes e resumem documentos e artigos científicos.',
    body: `
Ferramentas de pesquisa com IA são mais úteis quando mostram as fontes. Uma boa ferramenta deixa você abrir a página ou o artigo original e conferir se o resumo está certo.

Há dois tipos aqui: as que pesquisam a internet ou a literatura científica para você e as que trabalham principalmente com documentos que você adiciona. Muita gente usa uma de cada.

## 1. Perplexity (Perplexity AI)

**Melhor para:** pesquisa rápida na internet com fontes citadas. **Plano grátis:** sim.

Responde perguntas pesquisando na internet e resumindo o que encontra, com citações numeradas ao lado de cada afirmação. É um jeito rápido de se situar em um assunto novo.

- **Pontos fortes:** as citações facilitam conferir; perguntas seguintes mantêm o contexto; bom para notícias e assuntos que mudam rápido.
- **Limites:** o resumo pode distorcer uma fonte, então abra para conferir; a qualidade depende das páginas que ele encontra.
- **Preço:** plano grátis; plano pago com pesquisas e modelos mais avançados.

## 2. Gemini Notebook (Google)

**Melhor para:** trabalhar com seus próprios documentos e notas. **Plano grátis:** sim.

O Gemini Notebook (chamado NotebookLM até julho de 2026) responde usando as fontes do seu caderno, como PDFs, documentos e páginas, e cita os trechos usados. Também pesquisa na internet fontes para adicionar. Você pode transformar o material em guias de estudo e resumos em áudio.

- **Pontos fortes:** baseado nas suas fontes, o que reduz respostas inventadas; as citações levam ao trecho exato; útil para relatórios, material de curso e pesquisas.
- **Limites:** as respostas são tão boas quanto as fontes do caderno; confira se a sua empresa permite enviar aqueles documentos.
- **Preço:** grátis; limites maiores em alguns planos do Google.

## 3. Elicit

**Melhor para:** revisão de literatura e pesquisa acadêmica. **Plano grátis:** sim (básico).

Pesquisa artigos científicos, resume os achados e tira dados como tamanho da amostra ou método para uma tabela. Acelera o começo de uma revisão de literatura.

- **Pontos fortes:** pesquisa uma base grande de artigos; organiza os detalhes em tabelas comparáveis; poupa tempo na triagem.
- **Limites:** não substitui a leitura completa dos artigos principais; a cobertura varia por área.
- **Preço:** plano básico grátis; os pagos começam no Plus, a US$ 11 por mês.

## 4. Consensus

**Melhor para:** ver o que a pesquisa diz sobre uma pergunta específica. **Plano grátis:** sim.

Responde perguntas de sim ou não e do tipo "o que dizem as evidências" pesquisando estudos revisados por especialistas e resumindo os achados, com link para cada artigo.

- **Pontos fortes:** foco em fontes revisadas por especialistas; visão rápida de para onde apontam as evidências; simples, começa pela pergunta.
- **Limites:** simplifica pesquisas complexas em respostas curtas; menos útil para negócios ou notícias.
- **Preço:** plano grátis com limites; plano pago para pesquisas avançadas ilimitadas.

## Como escolher

- Para perguntas gerais e assuntos atuais, use uma ferramenta que pesquisa a internet e cita fontes (Perplexity).
- Para seus relatórios, contratos ou material de curso, use uma que se baseia nos seus documentos (Gemini Notebook).
- Para trabalho acadêmico, junte uma ferramenta de busca de artigos (Elicit ou Consensus) com a leitura dos mais importantes.
- Sempre abra a fonte citada antes de confiar em uma afirmação, principalmente em números, citações e datas.

## Perguntas frequentes

**Posso confiar nos resumos da IA?** Trate como ponto de partida. As citações facilitam conferir, mas o resumo ainda pode ler errado ou exagerar uma fonte.

**Posso citar uma ferramenta de IA em um trabalho acadêmico?** Cite as fontes originais, não a ferramenta. Confira a regra da sua instituição sobre declarar o uso de IA.

**O que eu envio fica privado?** Depende da empresa e do seu plano. Leia as configurações de privacidade e evite enviar dados confidenciais ou pessoais, a menos que a sua empresa tenha aprovado a ferramenta.
`,
  },

  'ai-design': {
    title: 'Melhores ferramentas de IA para design, para quem não é designer',
    description:
      'Compara Canva, Adobe Firefly, Midjourney e Figma: ferramentas de IA para posts, geração de imagens, materiais da marca e telas de aplicativos.',
    body: `
As ferramentas de design com IA vão de editores completos com recursos de IA a geradores de imagem puros. Para a maior parte do uso em empresas (posts, apresentações, anúncios simples), um editor com modelos prontos e ajuda de IA leva você mais longe do que só um gerador.

Antes de usar imagens de IA em algo comercial, confira os termos de licença e evite gerar imagens que imitem um artista vivo, uma pessoa real ou uma marca registrada.

## 1. Canva (Magic Studio)

**Melhor para:** posts, apresentações e materiais simples de marketing. **Plano grátis:** sim.

Junta uma biblioteca enorme de modelos com IA para gerar imagens, tirar fundos, redimensionar para cada rede e escrever textos. É o lugar mais fácil para quem não é designer começar.

- **Pontos fortes:** modelos para quase todo formato; IA dentro de um editor simples; o kit da marca mantém cores e fontes iguais.
- **Limites:** designs feitos de modelo podem parecer genéricos; recursos avançados de IA e alguns elementos exigem plano pago.
- **Preço:** plano grátis; os pagos liberam conteúdo premium, kits de marca e mais uso de IA.

## 2. Adobe Firefly

**Melhor para:** gerar e editar imagens com mais segurança para uso comercial. **Plano grátis:** sim (créditos limitados).

Família de ferramentas de IA da Adobe, também embutida no Photoshop e no Illustrator. A Adobe diz que foi pensada para uso comercial, o que importa para empresas preocupadas com licenças.

- **Pontos fortes:** pensada para uso comercial; integra com Photoshop, Illustrator e Express; boas ferramentas de edição, como o preenchimento com IA.
- **Limites:** os limites de créditos podem confundir; só compensa de verdade se você já usa a Adobe.
- **Preço:** créditos grátis limitados; planos pagos e assinaturas do Creative Cloud incluem mais.

## 3. Midjourney

**Melhor para:** imagens marcantes e de alta qualidade. **Plano grátis:** não.

Conhecida por imagens artísticas e impactantes, com bom controle do estilo. É uma das preferidas para artes de conceito, painéis de referência e campanhas criativas.

- **Pontos fortes:** qualidade e variedade visual; controles de estilo e referência; comunidade ativa para inspiração.
- **Limites:** sem plano grátis; não serve para diagramar, você ainda precisa de um editor para finalizar.
- **Preço:** planos pagos por assinatura.

## 4. Figma

**Melhor para:** telas de sites e aplicativos, protótipos e trabalho em equipe. **Plano grátis:** sim.

É a ferramenta padrão para desenhar sites e aplicativos. A IA ajuda a criar primeiros esboços, renomear camadas, criar conteúdo e transformar designs em protótipos mais rápido.

- **Pontos fortes:** padrão do mercado para telas e produtos; colaboração excelente em tempo real; a IA acelera tarefas repetidas.
- **Limites:** leva tempo para quem não é designer aprender; mais do que você precisa para posts simples.
- **Preço:** plano inicial grátis; Professional US$ 15 por editor por mês (US$ 12 no plano anual); Organization US$ 45 por editor, no plano anual.

## Como escolher

- Para artes de marketing do dia a dia, comece pelo plano grátis do Canva.
- Se a licença importa em trabalhos comerciais, prefira ferramentas com termos claros (como o Adobe Firefly) e leia esses termos.
- Use geradores de imagem (Midjourney) para ideias e visuais e finalize em um editor.
- Para sites e aplicativos, aprenda Figma; a IA é um extra, não o motivo principal.

## Perguntas frequentes

**Posso usar imagens de IA comercialmente?** Muitas vezes sim, mas depende dos termos da ferramenta e do seu plano. A proteção de direitos autorais para imagens feitas só com IA é limitada em muitos países, então talvez você não consiga impedir que outros reutilizem.

**A IA vai substituir designers?** Ela acelera a produção, mas a estratégia da marca, o julgamento do layout e entender o público ainda precisam de uma pessoa. Muitos designers já usam a IA como mais uma ferramenta.

**Qual é a melhor para logotipos?** A IA ajuda a explorar ideias, mas um logotipo precisa ser simples, original e seguro para registrar. Use o resultado como inspiração e refine, de preferência com um designer.
`,
  },
};
