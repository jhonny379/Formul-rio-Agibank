# Formulário Agibank - Cancelamento de Cartão

Aplicação web responsiva para solicitação de cancelamento de cartão de crédito Agibank, otimizada para dispositivos móveis Android.

## 🚀 Funcionalidades

- **Interface Responsiva**: Design otimizado para dispositivos móveis
- **Validação em Tempo Real**: Validação de CPF, e-mail, telefone e outros campos
- **Máscaras de Entrada**: Formatação automática para CPF e telefone
- **Armazenamento Local**: Dados salvos no localStorage do navegador
- **Animações Suaves**: Transições e animações para melhor experiência do usuário
- **Feedback Visual**: Estados de sucesso e erro nos campos
- **Tela de Confirmação**: Exibição de protocolo após envio

## 📱 Campos do Formulário

- Nome Completo
- CPF (com validação)
- E-mail
- Telefone
- Motivo do Cancelamento
- Observações (opcional)
- Aceite dos Termos e Condições

## 🎨 Design

- Cores baseadas na identidade visual Agibank
- Interface moderna e intuitiva
- Ícones Font Awesome
- Fonte Inter para melhor legibilidade
- Gradientes e sombras para profundidade

## 💾 Armazenamento de Dados

Os dados são salvos localmente no navegador usando localStorage:
- Histórico de solicitações
- Geração automática de protocolo
- Timestamp de cada solicitação

## 🔧 Como Usar

1. Abra o arquivo `index.html` em um navegador
2. Preencha todos os campos obrigatórios
3. Aguarde a validação automática
4. Clique em "Solicitar Cancelamento"
5. Anote o número do protocolo gerado

## 📂 Estrutura de Arquivos

```
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos CSS responsivos
├── script.js           # Lógica JavaScript
└── README.md           # Documentação
```

## 🌐 Compatibilidade

- Chrome (recomendado)
- Firefox
- Safari
- Edge
- Navegadores móveis Android/iOS

## 🔒 Segurança

- Validação de CPF com algoritmo oficial
- Sanitização de dados de entrada
- Não exposição de dados sensíveis
- Armazenamento apenas local (não enviado para servidor)

## 📞 Suporte

Esta é uma aplicação de demonstração. Para uso em produção, integre com APIs reais do Agibank.

---

**Desenvolvido para Agibank** 🏦