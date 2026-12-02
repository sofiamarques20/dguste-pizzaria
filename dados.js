/*
  DADOS DA D'GUSTE
  Antes de apresentar/publicar, confirme com a pizzaria:
  - número do WhatsApp com DDI e DDD (somente números)
  - Instagram oficial
  - endereço e horários
  - sabores, descrições e preços atualizados
*/
window.DGUSTE = {
  whatsapp: "", // Exemplo: "5585999999999" — preencher com o número oficial
  instagram: "", // Exemplo: "https://www.instagram.com/perfil"
  endereco: "Endereço a confirmar com a pizzaria.",
  horarios: "Consulte os horários de atendimento.",
  categorias: [
    {
      nome: "Tradicionais",
      itens: [
        { nome: "Sabores tradicionais", descricao: "Consulte as opções clássicas disponíveis." },
        { nome: "Combinações especiais", descricao: "Consulte os sabores e ingredientes do dia." }
      ]
    },
    {
      nome: "Especiais",
      itens: [
        { nome: "Sabores especiais", descricao: "Consulte as combinações especiais da casa." },
        { nome: "Inspiração nordestina", descricao: "Consulte as opções com ingredientes regionais." }
      ]
    },
    {
      nome: "Vegetarianas",
      itens: [
        { nome: "Pizzas vegetarianas", descricao: "Opções sem carne. Consulte os sabores, ingredientes e disponibilidade." }
      ]
    },
    {
      nome: "Doces",
      itens: [
        { nome: "Pizzas doces", descricao: "Consulte as opções doces disponíveis." }
      ]
    }
  ]
};
