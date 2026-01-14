h## 1. OBJETIVO DO APLICATIVO

Criar um aplicativo profissional voltado para **prestadores de serviços e profissionais da construção**, que permita:

- Criar **orçamentos detalhados e profissionais**
    
- Manter um **catálogo reutilizável** de serviços, produtos e observações
    
- Executar **cálculos simples e avançados de medidas**, inclusive personalizados
    
- Integrar orçamentos a um **calendário inteligente**
    
- Gerar **documentos claros, organizados e confiáveis** para clientes
    
- Manter **informações internas separadas das informações compartilhadas**
    

O aplicativo deve **resolver o problema real do dia a dia da obra**, sem exigir conhecimento técnico do usuário.

---

## 2. PRINCÍPIOS FUNDAMENTAIS DO SISTEMA

Esses princípios são obrigatórios e devem guiar TODAS as decisões técnicas e visuais:

1. **Nada pode ser obrigatório além do essencial**
    
2. **O usuário nunca deve precisar fazer contas fora do app**
    
3. **O cliente nunca vê informações internas**
    
4. **Tudo que for complexo deve ser visual**
    
5. **Tudo que for visual deve ser explicável**
    
6. **O sistema deve prevenir erro antes de corrigir erro**
    
7. **O usuário deve sempre entender o que está acontecendo**
    

---

## 3. ARQUITETURA DE NAVEGAÇÃO (BARRA INFERIOR)

O app possui **barra inferior fixa**, com quatro áreas:

### 3.1 Orçamentos (Principal)

Centro do app. Onde o usuário passa mais tempo.

### 3.2 Catálogo

Repositório reutilizável de:

- Serviços
    
- Produtos
    
- Observações
    

### 3.3 Calendário

Gestão de compromissos, prazos e lembretes.

### 3.4 Configurações

Personalização, regras, temas e padrões de medida.

---

## 4. MÓDULO DE ORÇAMENTOS – VISÃO GERAL

O módulo de orçamentos é composto por **quatro estados principais**:

1. Lista inicial
    
2. Criação
    
3. Visualização (modo leitura)
    
4. Histórico
    

Cada estado tem regras próprias.

---

## 5. TELA INICIAL DE ORÇAMENTOS

### 5.1 Estrutura Visual

- Layout em **cards**
    
- Cards organizados verticalmente
    
- Design limpo, com respiro visual
    

### 5.2 Conteúdo de cada card

Cada card deve conter **exatamente**:

- **Título do orçamento** (maior hierarquia)
    
- **Valor total**
    
- **Data de criação**
    
- **Data de agendamento**, se existir:
    
    - Envolvida por uma **div discreta**
        
    - Cor da div representa o estado do calendário
        

### 5.3 Estados visuais da data agendada

- Verde → concluído
    
- Amarelo → atenção
    
- Vermelho → expirado
    
- Azul → lembrete simples
    
- Vermelho persistente → obrigatório não concluído
    

A data:

- Deve ser legível
    
- Não deve chamar mais atenção que o título
    
- Deve ser visualmente elegante
    

---

## 6. PESQUISA DE ORÇAMENTOS

### 6.1 Regras da pesquisa

- Pesquisa em tempo real
    
- Case insensitive
    
- Não exige título completo
    
- Palavra pode estar em qualquer posição
    

Exemplo:

> “Casa Paulo” → buscar “Paulo” retorna o item

### 6.2 Onde a pesquisa existe

- Tela inicial de orçamentos
    
- Tela de histórico
    

---

## 7. HISTÓRICO DE ORÇAMENTOS

### 7.1 Layout

- Layout em **lista**
    
- Agrupado por **MÊS + ANO**
    
- Ordem decrescente (mais recente no topo)
    

### 7.2 Conteúdo de cada item da lista

- Título
    
- Valor total
    
- Data de criação
    
- Data de agendamento (se houver)
    
- Indicador de estado do calendário
    

---

## 8. CRIAÇÃO DE ORÇAMENTO – ESTRUTURA COMPLETA

### 8.1 Dados iniciais (topo)

Campos:

- Título do orçamento (obrigatório)
    
- Nome do cliente (opcional)
    
- Número do cliente (opcional)
    
- Localização (opcional – uso interno)
    

Esses dados **não interferem nos cálculos**.

---

## 9. LOCALIZAÇÃO – REGRAS ABSOLUTAS

### 9.1 Uso exclusivo interno

- Nunca aparece no PDF
    
- Nunca aparece na imagem
    
- Nunca é enviada ao cliente
    

### 9.2 Formas de definir

1. Texto manual
    
2. Localização atual (GPS)
    
3. Link compartilhado (Google Maps)
    

### 9.3 Botão Localização (visualização)

- Se houver coordenadas:
    
    - Abre app de mapas padrão
        
- Se for apenas texto:
    
    - Abre área expansível
        
    - Mostra texto
        
    - Botão copiar
        

---

## 10. SEÇÕES DO ORÇAMENTO

Existem **três seções principais**, sempre nesta ordem:

1. Prestação de serviços
    
2. Produtos
    
3. Observações
    

Cada seção:

- Começa vazia
    
- Possui botão “+”
    
- É independente das outras
    

---

## 11. ADIÇÃO DE SERVIÇOS E PRODUTOS

### 11.1 Modos de adição

- Manual
    
- Catálogo
    

---

### 11.2 Criação manual

Campos possíveis:

- Título
    
- Descrição
    
- Tipo
    
- Unidade
    
- Quantidade ou medidas
    
- Valor unitário
    
- Desconto (opcional)
    

---

### 11.3 Uso de catálogo

Ao puxar um item:

- Medidas aparecem automaticamente
    
- Preço vem pré-configurado
    
- Usuário pode:
    
    - Alterar título
        
    - Alterar valores
        
    - Alterar desconto
        

---

## 12. TIPOS DE PREÇO

- Fixo
    
- Por unidade
    
- A combinar
    

### A combinar:

- Pode ter medidas
    
- Não entra no cálculo
    
- Apenas descritivo
    

---

## 13. DESCONTOS – REGRA CRÍTICA

Descontos podem existir em **três níveis**:

1. Item
    
2. Seção
    
3. Total geral
    

Campos:

- Valor em R$
    
- Valor em %
    

Ambos:

- Sempre sincronizados
    
- Alterar um atualiza o outro
    

---

## 14. TOTAL EM TEMPO REAL

- Sempre visível
    
- Atualiza com qualquer mudança
    
- Não exige salvar
    

---

## 15. FINALIZAÇÃO DO ORÇAMENTO

Fluxo idêntico a PIX bancário:

1. Usuário confirma
    
2. Orçamento é criado
    
3. Visualização abre automaticamente
    
4. App pergunta se deseja compartilhar
    

---

## 16. VISUALIZAÇÃO DO ORÇAMENTO (MODO LEITURA)

### 16.1 Botões disponíveis

- Editar
    
- Compartilhar
    
- Apagar
    
- Localização (condicional)
    
- Contato do cliente (condicional)
    

---

### 16.2 Botão contato

Opções:

- Ligar
    
- WhatsApp
    
- Copiar número
    

---

## 17. DOCUMENTO FINAL – PDF / IMAGEM

### 17.1 Cabeçalho

**Prestador**

- Logo
    
- Empresa
    
- Responsável
    
- CPF/CNPJ
    
- Contato
    

**Cliente**

- Título
    
- Nome
    
- Data
    

---

### 17.2 Corpo

- Serviços (tabela)
    
- Produtos (tabela)
    
- Observações (texto)
    

---

### 17.3 Resumo financeiro

- Subtotais
    
- Descontos
    
- Total final (destaque máximo)
    

---

## 18. CATÁLOGO

### 18.1 Tipos

- Serviços
    
- Produtos
    
- Observações
    

### 18.2 Campos

- Foto (opcional)
    
- Título
    
- Unidade
    
- Preço (opcional)
    
- Padrão de medida (opcional)
    

---

## 19. PADRÕES DE MEDIDA CUSTOMIZADOS

### 19.1 Criação visual

- Nenhuma fórmula textual
    
- Blocos visuais
    
- Exemplo:
    

`[ Largura ] elevado a [ Altura ]`

### 19.2 Validações humanas

- “Esse cálculo não fecha”
    
- “Falta uma medida”
    

---

## 20. CALENDÁRIO

### 20.1 Estados

- Concluído
    
- Atenção
    
- Expirado
    
- Lembrete
    
- Obrigatório persistente
    

---

### 20.2 Integração com orçamento

- Criar
    
- Apagar em conjunto
    
- Ícones de alerta no menu
    

---

## 21. CONFIGURAÇÕES

### 21.1 Tema

- Claro
    
- Escuro
    
- Customizado:
    
    - Fundo
        
    - Destaque
        
    - Texto
        

Tema global.

---

## 22. OBJETIVO FINAL DO PRODUTO

Criar um **sistema profissional**, confiável, flexível e intuitivo, que:

- Reduza erro humano
    
- Padronize orçamentos
    
- Aumente credibilidade
    
- Economize tempo
    
- Resolva problemas reais

## 23. FILOSOFIA DE UX (EXPLÍCITA)

Este aplicativo **não é um formulário**.  
Ele deve se comportar como um **assistente guiado**, onde:

- O usuário **entende o próximo passo naturalmente**
    
- O sistema **antecipa erros comuns**
    
- O usuário **não precisa “descobrir” funcionalidades**
    
- Elementos avançados **não poluem a interface básica**
    

### Regra-chave:

> Se o usuário precisar perguntar “como faz”, o design falhou.

---

## 24. HIERARQUIA VISUAL OBRIGATÓRIA

Em TODAS as telas, a hierarquia deve seguir:

1. **Ação principal** (ex: “Criar orçamento”, “Confirmar”)
    
2. **Informação essencial** (título, valor, status)
    
3. **Informação contextual** (datas, localização, observações)
    
4. **Ações secundárias** (editar, copiar, compartilhar)
    

Nunca:

- Colocar ações destrutivas próximas da ação principal
    
- Usar a mesma cor para ações com impacto diferente
    

---

## 25. COMPORTAMENTO DOS CAMPOS (DETALHADO)

### 25.1 Campos obrigatórios

- Devem ser **claramente identificáveis**
    
- Nunca podem ser todos obrigatórios
    
- Devem validar **antes** de tentar salvar
    

Exemplo:

- Título do orçamento: obrigatório
    
- Nome do cliente: opcional
    
- Número do cliente: opcional
    

### 25.2 Campos opcionais

- Nunca podem impedir salvamento
    
- Nunca podem gerar erro silencioso
    
- Se vazios, **simplesmente não aparecem no documento final**
    

---

## 26. NÚMERO DO CLIENTE — COMPORTAMENTO ESPECÍFICO

### 26.1 Entrada

- Aceita apenas números, espaços e “+”
    
- Não formata agressivamente
    
- Não exige DDD
    

### 26.2 Botão de contato (no orçamento criado)

Ao tocar no botão de contato:

O sistema **não executa ação direta**.  
Ele abre um **menu de ações** com três opções:

1. **Ligar para**
    
    - Abre discador padrão
        
    - Número já preenchido
        
2. **WhatsApp**
    
    - Abre WhatsApp
        
    - Se não existir WhatsApp → mensagem clara
        
    - Exemplo: “WhatsApp não encontrado neste dispositivo”
        
3. **Copiar número**
    
    - Copia para área de transferência
        
    - Feedback visual: “Número copiado”
        

---

## 27. ÁREAS EXPANSÍVEIS (TEXTO SIMPLES)

Quando o conteúdo for **apenas texto** (ex: observações, localização textual):

- Usar **área expansível**
    
- Começa recolhida
    
- Indicar claramente que pode expandir
    
- Ao expandir:
    
    - Texto completo
        
    - Botão “Copiar”
        

Nunca:

- Abrir nova tela só para texto
    
- Forçar rolagem longa sem opção de recolher
    

---

## 28. BOTÕES DE COPIAR — PADRÃO GLOBAL

Todo botão de copiar deve:

- Executar em **um toque**
    
- Não abrir modal
    
- Não exigir confirmação
    

Feedback obrigatório:

- Visual (toast/snackbar)
    
- Texto claro:
    
    - “Copiado”
        
    - “Texto copiado”
        
    - “Número copiado”
        

---

## 29. COMPORTAMENTO DE SALVAMENTO

### 29.1 Salvamento automático

Durante a criação:

- O orçamento **existe como rascunho**
    
- Alterações são persistidas automaticamente
    
- Fechar o app não perde dados
    

### 29.2 Confirmação final

Somente ao confirmar:

- Ele entra no histórico
    
- Ele passa a ter status “criado”
    
- Ele pode ser compartilhado
    

---

## 30. FLUXO DE CONFIRMAÇÃO (DETALHE UX)

Fluxo visual:

1. Botão “Confirmar orçamento”
    
2. Tela intermediária:
    
    - Resumo rápido
        
    - Total final
        
    - Aviso: “Após confirmar, o orçamento será criado”
        
3. Botão final “Confirmar”
    

Após confirmar:

- Abre visualização do orçamento
    
- Modal pergunta:
    
    > “Deseja compartilhar este orçamento agora?”
    

Opções:

- Compartilhar
    
- Agora não
    

---

## 31. COMPARTILHAMENTO — REGRAS CRÍTICAS

### 31.1 Conteúdo compartilhado

O cliente **NUNCA** recebe:

- Localização interna
    
- Observações internas
    
- Marcação de calendário
    
- Notas privadas
    

### 31.2 Formatos

- PDF (prioritário)
    
- Imagem (alternativa)
    

---

## 32. DOCUMENTO FINAL — DESIGN PROFISSIONAL

### 32.1 Leitura humana

O documento deve ser compreensível para alguém que:

- Não entende construção
    
- Nunca pediu orçamento antes
    

### 32.2 Estrutura visual

- Espaçamento claro
    
- Separadores visuais
    
- Tipografia legível
    
- Destaques apenas no essencial
    

Nada deve parecer:

- Confuso
    
- Apertado
    
- Técnico demais
    

---

## 33. TABELAS DE SERVIÇOS E PRODUTOS

Cada linha contém:

- Nome
    
- Descrição (se existir)
    
- Unidade
    
- Quantidade
    
- Valor unitário
    
- Subtotal
    

Alinhamento:

- Texto à esquerda
    
- Valores à direita
    

---

## 34. OBSERVAÇÕES — COMPORTAMENTO

- Texto livre
    
- Não influencia cálculos
    
- Pode conter:
    
    - Prazos
        
    - Condições
        
    - Avisos legais
        

Visual:

- Caixa separada
    
- Menor hierarquia que valores
    

---

## 35. CATÁLOGO — USO AVANÇADO

### 35.1 Atualizações futuras

Alterar item do catálogo:

- Não altera orçamentos antigos
    
- Apenas novos usos
    

### 35.2 Exclusão

- Só pode excluir se não estiver em uso
    
- Caso contrário:
    
    - Avisar
        
    - Oferecer arquivamento
        

---

## 36. MEDIDAS CUSTOMIZADAS — COMPORTAMENTO INTERNO

### 36.1 Criação

Usuário define:

- Quantidade de inputs
    
- Nome de cada input
    
- Relação visual entre eles
    

Exemplo:

```
[ Comprimento ] x [ Largura ] + [ Altura ]
```

---

### 36.2 Visualização do cálculo

O app deve:

- Mostrar visualmente o cálculo
    
- Mostrar o resultado final
    
- Registrar a fórmula aplicada
    

Nunca:

- Esconder cálculo
    
- Executar cálculo “mágico”
    

---

## 37. VALIDAÇÕES DE MEDIDA

Antes de aceitar:

- Todos inputs preenchidos
    
- Valores coerentes (> 0)
    
- Resultado numérico válido
    

Mensagens humanas:

- “Esse valor não faz sentido”
    
- “Falta preencher uma medida”
    

---

## 38. CALENDÁRIO — COMPORTAMENTO AVANÇADO

### 38.1 Obrigações persistentes

- Não desaparecem
    
- Não podem ser ignoradas
    
- Exigem ação explícita
    

---

### 38.2 Lembretes

- Não bloqueiam fluxo
    
- Apenas informam
    

---

## 39. CONFIGURAÇÕES — EXPERIÊNCIA

Configurações devem:

- Ser organizadas por categoria
    
- Ter exemplos visuais
    
- Ter pré-visualização quando possível
    

Nunca:

- Texto técnico
    
- Termos matemáticos sem explicação
    

---

## 40. MENSAGENS DE ERRO — PADRÃO

Sempre:

- Linguagem humana
    
- Diretas
    
- Sem códigos
    

Exemplo ruim:

> Erro 403

Exemplo correto:

> Não foi possível concluir agora. Verifique os dados.

---

## 41. ESTADO FINAL DO PRODUTO

Ao final, o aplicativo deve transmitir:

- Profissionalismo
    
- Organização
    
- Confiança
    
- Clareza
    
- Controle
    

Para o usuário:

> “Eu sei exatamente o que estou fazendo.”

Para o cliente:

> “Esse profissional é organizado.”

---

## CONCLUSÃO DEFINITIVA

Este **não é apenas um app de orçamento**.  
É uma **ferramenta de trabalho**, com impacto direto em:

- Credibilidade
    
- Fechamento de serviços
    
- Redução de erros
    
- Padronização profissional
    

Este documento deve ser tratado como **fonte de verdade** do produto.

# VISÃO SISTÊMICA GERAL

## INTERAÇÕES ENTRE OS MENUS DO APLICATIVO

## 1. ARQUITETURA GLOBAL DO APLICATIVO

O aplicativo é estruturado em torno de uma **barra de navegação inferior fixa**, composta por quatro menus principais:

1. **Orçamentos** – núcleo funcional do sistema
    
2. **Catálogo** – base reutilizável de itens, serviços e observações
    
3. **Calendário** – planejamento, controle de prazos e compromissos
    
4. **Configurações** – camada global de regras, aparência e comportamento
    

Esses menus **não funcionam de forma isolada**. O aplicativo deve ser entendido como um **ecossistema integrado**, onde cada menu tem uma responsabilidade específica, mas compartilha dados, estados e regras com os demais.

---

## 2. PAPEL FUNCIONAL DE CADA MENU NO ECOSSISTEMA

### Orçamentos — Centro do Sistema

- É o **principal objetivo do app**
    
- Tudo converge para ele:
    
    - Catálogo fornece dados
        
    - Calendário organiza compromissos
        
    - Configurações moldam comportamento e aparência
        

Sem orçamentos, os outros menus perdem sua razão de existir prática.

---

### Catálogo — Fonte de Dados Reutilizável

- Serve como **biblioteca de modelos**
    
- Alimenta os orçamentos
    
- Nunca representa um valor final ou transação
    

---

### Calendário — Sistema Híbrido de Planejamento

- Funciona como:
    
    - Calendário integrado a orçamentos
        
    - Calendário independente (uso livre)
        

---

### Configurações — Camada Governante

- Define regras globais
    
- Afeta todos os menus
    
- Nunca cria dados de negócio diretamente
    

---

## 3. INTERAÇÃO ENTRE ORÇAMENTOS E CATÁLOGO

### Relação conceitual

- **Catálogo = modelo**
    
- **Orçamento = instância**
    

Quando um item é usado em um orçamento:

- Ele é **copiado**
    
- Torna-se independente
    
- Não sofre alterações futuras do catálogo
    

### Fluxo típico

`Catálogo → Seleção → Personalização → Orçamento`

Regras:

- O orçamento preserva um “snapshot” do item
    
- O catálogo pode ser alterado livremente depois
    

---

## 4. INTERAÇÃO ENTRE ORÇAMENTOS E CALENDÁRIO

### 4.1 Compromissos vinculados a orçamentos

Criados quando:

- O usuário confirma um orçamento
    
- O sistema pergunta se deseja agendar
    

Características:

- Mantêm vínculo direto com o orçamento
    
- Podem ser:
    
    - Obrigatórios (persistentes)
        
    - Expiráveis
        
    - Apenas lembretes
        
- Possuem estados e cores herdados da lógica do calendário
    

Comportamento:

- Ao tocar no evento → abre o orçamento
    
- Ao apagar o orçamento → eventos vinculados são apagados
    
- Ao editar datas → calendário reflete a alteração
    

---

### 4.2 Compromissos avulsos (independentes)

O calendário **não depende exclusivamente de orçamentos**.

O usuário pode:

- Criar compromissos manuais via botão “+”
    
- Usar o calendário como um calendário comum
    

Esses compromissos:

- Não estão ligados a nenhum orçamento
    
- Possuem:
    
    - Título
        
    - Data e hora
        
    - Prioridade
        
    - Tipo (obrigatório, expirável, lembrete)
        
- Seguem **as mesmas regras visuais e de estado** dos compromissos vinculados
    

Regra importante:

- Compromissos avulsos **nunca são apagados** por ações em orçamentos
    

---

## 5. INTERAÇÃO ENTRE CALENDÁRIO E ORÇAMENTOS (BIDIRECIONAL)

- Do orçamento → cria ou altera eventos no calendário
    
- Do calendário → pode abrir o orçamento correspondente (se existir)
    

Essa relação é:

- Clara
    
- Rastreável
    
- Reversível apenas quando há vínculo
    

---

## 6. INTERAÇÃO ENTRE CONFIGURAÇÕES E TODOS OS MENUS

As configurações atuam como **regra-mãe do sistema**.

Elas influenciam:

- Aparência (tema claro, escuro, custom)
    
- Estrutura de medidas
    
- Fórmulas personalizadas
    
- Tipos de unidade
    
- Comportamento de descontos
    
- Visualização (lista ou card)
    

Regras:

- Não alteram orçamentos já fechados
    
- Afetam:
    
    - Criações futuras
        
    - Interface
        
    - Cálculos novos
        

---

## 7. CONSISTÊNCIA DE REGRAS ENTRE OS MENUS

Estados e conceitos devem ser interpretados **da mesma forma em todo o app**:

- Estados do calendário
    
- Tipos de item (preço fixo / a combinar)
    
- Descontos (item / seção / total)
    
- Medidas e unidades
    
- Tema e cores
    

Não pode haver:

- Lógica duplicada
    
- Significados diferentes para o mesmo estado
    

---

## 8. FLUXOS DE USO CRUZADOS (EXEMPLOS)

### Exemplo 1 — Fluxo completo

`Catálogo → Orçamento → Confirmação → Calendário → Compartilhamento`

### Exemplo 2 — Calendário independente

`Calendário → Criar compromisso → Definir prioridade → Salvar`

### Exemplo 3 — Navegação reversa

`Calendário → Evento → Abrir orçamento → Editar`

---

## 9. PRINCÍPIOS DE UX ENTRE OS MENUS

- Nenhuma ação deve levar a um beco sem saída
    
- Sempre existir:
    
    - Retorno claro
        
    - Continuidade de fluxo
        
    - Preservação de contexto
        
- Mesma lógica de pesquisa em:
    
    - Orçamentos
        
    - Histórico
        
    - Catálogo
        

---

## 10. RESUMO EXECUTIVO (MAPA MENTAL)

> **O Catálogo define, o Orçamento constrói, o Calendário organiza (integrado ou livre) e as Configurações governam tudo.**

Essa é a **base conceitual obrigatória** para o desenvolvimento correto do aplicativo.

# TELA DE ORÇAMENTO

## EXPERIÊNCIA COMPLETA, INTERFACE, REGRAS, ESTADOS E SALVAMENTO AUTOMÁTICO

---

## 1. PAPEL DA TELA DE ORÇAMENTO NO APLICATIVO

A tela de orçamento é o **núcleo funcional do aplicativo**, responsável por transformar informações dispersas em um **documento profissional, organizado e compartilhável**.

Ela deve permitir:

- Criação progressiva
    
- Edição contínua
    
- Visualização final estruturada
    
- Recuperação segura em qualquer cenário
    

---

## 2. ESTADOS DO ORÇAMENTO

Todo orçamento pode existir nos seguintes estados:

### 2.1 Rascunho (salvo automaticamente)

- Estado padrão durante a criação
    
- Salvo em tempo real
    
- Pode ser interrompido a qualquer momento
    

### 2.2 Confirmado

- Estado final após confirmação explícita
    
- Valores consolidados
    
- Pronto para compartilhamento e agendamento
    

---

## 3. SALVAMENTO AUTOMÁTICO EM TEMPO REAL (AUTO-SAVE)

### 3.1 Princípio fundamental

Nenhuma informação digitada pelo usuário pode ser perdida.

O orçamento deve ser salvo:

- Automaticamente
    
- Em tempo real
    
- Sem exigir ação manual do usuário
    

---

### 3.2 Quando o salvamento ocorre

O salvamento acontece:

- A cada alteração de campo
    
- Ao adicionar ou remover itens
    
- Ao alterar valores, medidas ou descontos
    
- Ao mudar de tela
    
- Ao minimizar ou fechar o app
    
- Em quedas inesperadas
    

---

### 3.3 Identificação de rascunho ativo

- Sempre que um orçamento estiver em criação ou edição:
    
    - Ele é marcado como **Rascunho**
        
- Um rascunho:
    
    - Não aparece como confirmado
        
    - Não gera eventos automáticos no calendário
        

---

### 3.4 Retorno ao app após interrupção

Ao abrir o app novamente, se existir:

- Um orçamento em rascunho não finalizado
    

O sistema deve perguntar:

> “Você estava editando um orçamento. O que deseja fazer?”

Opções:

1. **Continuar editando**
    
2. **Descartar rascunho**
    

---

### 3.5 Comportamento das opções

#### Continuar editando

- Abre exatamente o ponto onde o usuário parou
    
- Mantém:
    
    - Campos
        
    - Cálculos
        
    - Scroll
        
    - Estados visuais
        

#### Descartar rascunho

- Remove o rascunho salvo
    
- Não afeta orçamentos confirmados
    
- Retorna à lista de orçamentos
    

---

### 3.6 Edição de orçamentos já confirmados

- Ao tocar em **Editar**:
    
    - O orçamento entra novamente em estado de rascunho
        
- O original permanece intacto até nova confirmação
    
- Ao confirmar novamente:
    
    - O orçamento é atualizado
        

---

## 4. ESTRUTURA VISUAL GERAL DA TELA (CRIAÇÃO / EDIÇÃO)

A tela é organizada em blocos verticais bem definidos:

1. Dados iniciais
    
2. Prestação de serviços
    
3. Produtos
    
4. Observações
    
5. Resumo financeiro fixo
    
6. Ações finais
    

Cada bloco:

- É independente
    
- Pode estar vazio
    
- Possui botão “+” visível
    
- Salva alterações automaticamente
    

---

## 5. DADOS INICIAIS DO ORÇAMENTO

### 5.1 Campos

- Título do orçamento (obrigatório)
    
- Nome do cliente (opcional)
    
- Telefone do cliente (opcional)
    
- Endereço ou localização (opcional)
    

---

### 5.2 Telefone do cliente — Ações

Na visualização:

- Botão de contato
    

Ao tocar:

- **Ligar**
    
- **Abrir WhatsApp**
    
- **Copiar número**
    

---

### 5.3 Endereço / Localização

- Texto simples:
    
    - Área expansível
        
    - Botão copiar
        
- Localização:
    
    - Abre app de mapas com pino
        

---

## 6. PRESTAÇÃO DE SERVIÇOS

(estrutura mantida, agora com auto-save implícito em cada ação)

- Adição manual ou via catálogo
    
- Medidas simples ou customizadas
    
- Serviços com preço ou “a combinar”
    
- Salvamento automático a cada ajuste
    

---

## 7. PRODUTOS / ITENS

- Quantidade × valor unitário
    
- Cálculo automático
    
- Desconto opcional
    
- Auto-save contínuo
    

---

## 8. OBSERVAÇÕES

- Texto livre
    
- Modelos do catálogo
    
- Não interferem no cálculo
    
- Salvas em tempo real
    

---

## 9. DESCONTOS

- Por item
    
- Por seção
    
- Total
    
- Campos sincronizados (R$ / %)
    
- Atualização e salvamento imediatos
    

---

## 10. RESUMO FINANCEIRO

- Sempre atualizado
    
- Sempre salvo
    
- Reflete o estado atual do rascunho
    

---

## 11. CONFIRMAÇÃO DO ORÇAMENTO

Ao tocar em **Confirmar orçamento**:

1. O rascunho é consolidado
    
2. O orçamento muda para **Confirmado**
    
3. Abre visualização final
    
4. Pergunta se deseja compartilhar (modelo PIX)
    

---

## 12. VISUALIZAÇÃO FINAL (DOCUMENTO)

- Layout profissional
    
- Hierarquia clara
    
- Dados do prestador e cliente
    
- Serviços, produtos, observações
    
- Totais e descontos claros
    

---

## 13. BOTÕES DE AÇÃO

- Editar
    
- Compartilhar
    
- Apagar
    
- Localização
    
- Contato do cliente
    

---

## 14. INTEGRAÇÃO COM CALENDÁRIO

- Pergunta pós-confirmação
    
- Criação de evento vinculada
    
- Estados refletidos visualmente
    

---

## 15. PRINCÍPIOS DE UX FUNDAMENTAIS

- Nada se perde
    
- Tudo é reversível até confirmar
    
- Feedback constante
    
- Segurança psicológica para o usuário
    
- Aparência sempre profissional
    

---

## 16. RESUMO EXECUTIVO

> A tela de orçamento deve funcionar como um **editor seguro, tolerante a falhas e orientado à confiança**, onde o usuário pode interromper, retomar e finalizar um orçamento sem medo de perder trabalho.

## 0. BARRA SUPERIOR GLOBAL DO APLICATIVO

### 0.1 Função

- Visível em **todas as telas do aplicativo**, inclusive na tela de orçamentos, catálogo, calendário e configurações.
    
- Serve como **identidade e contexto do usuário**, fornecendo informações rápidas e consistentes em todo o app.
    
- Garante que o usuário saiba **quem está logado** e possa ter acesso rápido a informações de contato da empresa.
    

---

### 0.2 Elementos exibidos

A barra deve conter, de forma fixa e organizada:

1. **Logo da empresa**
    
    - Alinhada à esquerda
        
    - Tamanho discreto, apenas para identificação visual
        
    - Opcional (usuário pode carregar ou não)
        
2. **Nome da empresa**
    
    - Em destaque, ao lado da logo
        
    - Fonte visível mas sem competir com a tela principal
        
3. **Nome do usuário**
    
    - Informativo, abaixo ou ao lado do nome da empresa
        
    - Ex.: “Usuário: João Silva”
        
4. **Número de contato do prestador**
    
    - Exibe telefone principal
        
    - Botão de ação ao tocar (abrindo menu rápido):
        
        - Compartilhar numero
            
        - compartilhar WhatsApp
            
        - Copiar número
            

---

### 0.3 Comportamento e regras

- **Fixa no topo** de todas as telas do aplicativo
    
- **Não é editável** diretamente da barra
    
- Alterações só podem ser feitas em **Configurações do usuário**
    
- Mantém responsividade:
    
    - Em telas menores: elementos podem ser empilhados verticalmente
        
    - Em telas maiores: disposição horizontal
        

---

### 0.4 Integração com a tela de Orçamento

- Na tela de orçamento, essa barra **permanece visível**, dando contexto sobre o prestador e usuário do app.
    
- No **documento final do orçamento** (PDF ou imagem), as informações do prestador continuam sendo exibidas **na tabela de dados dentro do orçamento**, separadas da barra global.
    
- A barra serve apenas como **referência constante**, não interfere nos cálculos ou layout do orçamento em si.




# PÁGINA DE CATÁLOGO

## EXPERIÊNCIA COMPLETA, INTERFACE, REGRAS E INTEGRAÇÕES

---

## 1. PAPEL DO CATÁLOGO

O **Catálogo** é a **biblioteca central de itens, serviços e observações**. Ele serve como fonte de dados para os orçamentos e deve permitir:

1. **Navegar pelos itens e serviços existentes**
    
2. **Pesquisar rapidamente itens**
    
3. **Adicionar novos itens ou observações**
    
4. **Gerenciar preços, unidades e descrições**
    
5. **Salvar modelos reutilizáveis**
    

---

## 2. ESTRUTURA GERAL DA PÁGINA

A tela é dividida em:

1. **Barra superior global do app**
    
    - Mesma barra fixa do restante do app
        
    - Contém logo, nome da empresa, nome do usuário e telefone com ações rápidas
        
2. **Campo de pesquisa**
    
    - Sempre visível no topo do catálogo
        
    - Pesquisa em tempo real
        
    - Insensível a maiúsculas/minúsculas
        
    - Localiza palavras em qualquer posição do título do item
        
3. **Filtros opcionais**
    
    - Ex.: Prestação de serviços / Produtos / Observações
        
    - Pode ser um menu dropdown ou botões tipo “abas”
        
4. **Lista ou card de itens**
    
    - Dependendo da configuração do usuário
        
    - Cada item exibido com:
        
        - Foto opcional
            
        - Título
            
        - Unidade de medida (se aplicável)
            
        - Tipo (serviço, produto, observação)
            
        - Preço (fixo ou “a combinar”)
            
    - Botão para **editar ou duplicar** o item
        
5. **Botão + fixo**
    
    - Adicionar novo item
        
    - Sempre visível, acessível
        
    - Exibe modal de criação
        

---

## 3. CRIAÇÃO E EDIÇÃO DE ITENS

### 3.1 Campos de criação/edição

1. **Título**
    
2. **Descrição**
    
3. **Foto opcional**
    
4. **Tipo de item**
    
    - Produto, serviço ou observação
        
5. **Unidade de medida**
    
    - Opcional
        
6. **Preço por unidade**
    
    - Pode ser fixo ou “a combinar”
        
7. **Observações adicionais**
    
    - Campo livre para instruções ou notas do item
        
8. **Salvar**
    
    - Salva em tempo real enquanto o usuário digita
        
    - Permite interrupção sem perda de dados
        

---

### 3.2 Observações pré-definidas

- Área de **observações salvas** dentro do catálogo
    
- Usuário pode selecionar e **puxar modelos prontos** para o orçamento
    
- Não afetam o cálculo ou valores, apenas informativos
    
- Podem ser editadas antes de serem usadas no orçamento
    

---

### 3.3 Integração com Orçamentos

- Ao criar ou selecionar um item:
    
    - Ele é **copiado para o orçamento**
        
    - Os dados originais do catálogo permanecem intactos
        
- Permite que o usuário:
    
    - Ajuste título (ex.: “Forro quarto 1”)
        
    - Ajuste medidas ou quantidade
        
    - Ajuste preços (se permitido)
        
- Evita conflito de dados entre catálogo e orçamentos já existentes
    

---

## 4. PESQUISA

### 4.1 Campo de pesquisa

- Sempre no topo da tela
    
- Pesquisa em tempo real
    
- Funciona em:
    
    - Lista completa
        
    - Filtro ativo (tipo de item)
        
- Insensível a maiúsculas/minúsculas
    
- Palavras podem aparecer em qualquer posição do título
    

### 4.2 Comportamento da pesquisa

- Mostra resultados adaptados ao layout (card ou lista)
    
- Não altera o catálogo original
    
- Pode ser resetada com botão de limpar
    

---

## 5. LAYOUT E VISUALIZAÇÃO

- **Card view:** cada item é exibido em bloco com foto, título, unidade, tipo e preço
    
- **List view:** cada item ocupa uma linha, mantendo mesmas informações
    
- O usuário pode alternar a visualização em Configurações
    
- Botão “+” sempre fixo e visível
    

---

## 6. REGRAS DE USO

1. Itens podem ou não ter preço
    
2. Campos são opcionais, permitindo flexibilidade
    
3. Todos os itens salvos são **reutilizáveis em orçamentos**
    
4. Observações são independentes de preços e unidades
    
5. Salvar é automático e contínuo, evitando perda de dados
    
6. Edição de itens existentes atualiza **somente futuros usos**, não orçamentos já criados
    

---

## 7. INTEGRAÇÃO COM OUTROS MENUS

1. **Orçamentos**
    
    - Catálogo fornece todos os itens
        
    - Cada item copiado mantém histórico de origem
        
2. **Configurações**
    
    - Define visualização (lista ou card)
        
    - Define unidades padrão, medidas e fórmulas
        
3. **Calendário**
    
    - Indiretamente, via itens do orçamento que geram eventos
        
4. **Barra superior global**
    
    - Sempre visível
        
    - Dá contexto do usuário em qualquer ação
        

---

## 8. PRINCÍPIOS DE UX

- Interação rápida, visual e intuitiva
    
- Pesquisa e filtros facilitam encontrar qualquer item
    
- Adição de itens rápida, sem necessidade de preencher todos os campos
    
- Salvar em tempo real, sem risco de perda
    
- Layout responsivo, adaptável a dispositivos menores e maiores



# PÁGINA DE CALENDÁRIO

## EXPERIÊNCIA COMPLETA, INTERFACE, REGRAS E INTEGRAÇÕES

---

## 1. PAPEL DO CALENDÁRIO

O Calendário é um **sistema híbrido**, combinando:

1. **Eventos vinculados a orçamentos**
    
    - Criados automaticamente ou por confirmação do usuário
        
    - Mantêm vínculo direto com orçamentos
        
    - Herdam títulos, datas, horários, tipos e estados do orçamento
        
2. **Compromissos avulsos**
    
    - Criados manualmente pelo usuário
        
    - Independentes de orçamentos
        
    - Funcionam como em qualquer calendário comum
        

Função principal: **organizar visualmente prazos, lembretes e eventos**, oferecendo **prioridade, cores, horários e estados claros**.

---

## 2. ESTRUTURA VISUAL GERAL

### 2.1 Barra superior global

- Mesma do restante do app: logo, nome da empresa, nome do usuário e telefone com ações rápidas
    
- Sempre visível
    

### 2.2 Cabeçalho do calendário

- Mês e ano atuais em destaque
    
- Botões de navegação entre meses (anterior/próximo)
    

### 2.3 Corpo do calendário

- Visão mensal padrão
    
- Cada célula representa um dia
    
- **Indicadores de cores discretos** se houver eventos no dia
    
- **Múltiplos eventos por dia**:
    
    - Caso haja mais de um evento no mesmo dia (mesmo orçamento ou diferentes):
        
        - Exibir **lista interna dentro do dia**
            
        - Cada item da lista:
            
            - Horário
                
            - Título resumido
                
            - Cor do estado
                
        - Lista expansível ou scroll interno discreto, mantendo o layout limpo
            
- Permite distinção visual rápida de cada compromisso
    

### 2.4 Barra inferior de ações

- Botão “+” para criar compromisso avulso
    
- Filtros por tipo de evento
    
- Indicadores visuais de proximidade:
    
    - Ícone amarelo → pendentes próximos 2 dias
        
    - Ícone vermelho → pendentes obrigatórios
        
    - Ícone verde pequeno → tudo ok
        

---

## 3. TIPOS DE EVENTOS

### 3.1 Eventos vinculados a orçamentos

- Herdam dados do orçamento:
    
    - Título do orçamento
        
    - Cliente
        
    - Data e horário
        
    - Tipo: obrigatório (persistente), expirável ou apenas lembrete
        
- Estado visual:
    
    - Verde → concluído
        
    - Amarelo → atenção
        
    - Vermelho → expirado
        
    - Vermelho persistente → obrigatório não concluído
        
    - Azul → lembrete simples
        
- Interação:
    
    - Tocar abre o orçamento correspondente
        
    - Alterar horário ou prioridade → reflete automaticamente no orçamento
        
    - Apagar orçamento → evento vinculado apagado automaticamente
        

---

### 3.2 Compromissos avulsos

- Criados via botão “+”
    
- Campos:
    
    - Título
        
    - Data e horário
        
    - Tipo de evento
        
    - Prioridade
        
    - Observações (opcional)
        
- Salvamento automático
    
- Permite múltiplos eventos no mesmo dia
    
- Lista de horários organizada dentro do dia
    

---

## 4. CRIAÇÃO DE EVENTOS

1. Botão “+” abre modal de criação
    
2. Campos:
    
    - Título do evento
        
    - Data e horário
        
    - Tipo de evento
        
    - Prioridade
        
    - Observações
        
    - Link para orçamento (opcional)
        
3. Auto-save em tempo real
    
4. Se houver múltiplos eventos no mesmo dia:
    
    - Cada evento recebe seu horário
        
    - Lista organizada por horário (decrescente ou crescente, configurável)
        

---

## 5. CORES E ESTADOS

- Verde → concluído
    
- Amarelo → atenção
    
- Vermelho → expirado
    
- Vermelho persistente → obrigatório não concluído
    
- Azul → lembrete simples
    

**Aplicáveis a todos os eventos, incluindo múltiplos no mesmo dia.**

---

## 6. INTERAÇÕES

- Tocar no dia → lista de eventos do dia
    
- Tocar no evento → abre o orçamento ou detalhes do compromisso avulso
    
- Deslizar para outros meses → mantém filtros e cores
    
- Pesquisa em tempo real:
    
    - Inclui todos os eventos do mês
        
    - Insensível a maiúsculas/minúsculas
        
    - Resultados organizados por data e horário
        

---

## 7. HISTÓRICO

- Lista separada por mês (decrescente)
    
- Cada evento exibe:
    
    - Título
        
    - Data e horário
        
    - Estado
        
    - Link para orçamento (se houver)
        
- Pesquisa disponível dentro do histórico, funcionando igual à tela principal
    
- Eventos múltiplos no mesmo dia listados por horário
    

---

## 8. INTEGRAÇÃO COM ORÇAMENTOS

- Eventos vinculados refletem:
    
    - Mudanças de data ou horário no orçamento
        
    - Conclusão ou exclusão de orçamento → evento atualizado/apagado
        
- Eventos avulsos **não afetam orçamentos**
    
- Ao criar um orçamento, app pergunta se deseja gerar evento:
    
    - Define tipo (obrigatório, expirável, lembrete)
        
    - Pode gerar mais de um horário se necessário
        

---

## 9. PRINCÍPIOS DE UX

- Clareza máxima nos estados, cores e horários
    
- Ações reversíveis até confirmação
    
- Múltiplos eventos organizados visualmente dentro do dia
    
- Feedback visual constante
    
- Barra superior global sempre visível para contexto do usuário
    

---

## 10. RESUMO EXECUTIVO

> O Calendário é uma **central de planejamento híbrida**, capaz de exibir múltiplos compromissos por dia em horários diferentes, vinculados a orçamentos ou avulsos, com **cores, prioridades e estados claros**, salvamento automático, integração completa com a tela de Orçamento e ferramentas de pesquisa e histórico em tempo real.